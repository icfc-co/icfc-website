// Email replies to a contact message, sent from the inbox (/admin/messages).
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import type { SupabaseClient } from '@supabase/supabase-js';
import { requireAdmin } from '@/lib/require-admin';
import { fromAddress, getMailer, oneLine } from '@/lib/mailer';
import { SITE } from '@/lib/site';
import type { ContactMessage } from '@/lib/messages';
import { renderReply } from '@/lib/message-reply';

type Ctx = { params: Promise<{ id: string }> };
const isUuid = (s: string) => /^[0-9a-f-]{36}$/i.test(s);
const REPLY_COLS = 'id, created_at, sent_by_name, to_email, cc, subject, body, status, error';

// GET: replies already sent for this message
export async function GET(req: NextRequest, { params }: Ctx) {
  const gate = await requireAdmin(req, { alsoAllow: ['volunteer'] });
  if (!gate.ok) return NextResponse.json({ error: gate.error }, { status: gate.status });
  const db = gate.service as unknown as SupabaseClient;
  const { id } = await params;
  if (!isUuid(id)) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const { data, error } = await db.from('contact_message_replies').select(REPLY_COLS).eq('message_id', id).order('created_at');
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data: data ?? [] });
}

const MAX_CC = 10;
const PLAIN_EMAIL = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

/** CC addresses from "a@x.org, b@y.org" (or an array): plain addresses only, deduped, max 10. */
function parseCc(v: unknown, exclude: string): { ok: true; list: string[] } | { ok: false; error: string } {
  const raw = Array.isArray(v) ? v.map(String) : typeof v === 'string' ? v.split(/[,;\s]+/) : [];
  const list: string[] = [];
  const bad: string[] = [];
  for (const r of raw) {
    const e = r.trim().toLowerCase();
    if (!e) continue;
    if (!PLAIN_EMAIL.test(e) || e.length > 200) bad.push(r.trim());
    else if (e !== exclude.toLowerCase() && !list.includes(e)) list.push(e);
  }
  if (bad.length) return { ok: false, error: `Not a valid email address: ${bad.slice(0, 3).join(', ')}` };
  if (list.length > MAX_CC) return { ok: false, error: `You can CC up to ${MAX_CC} people.` };
  return { ok: true, list };
}

/**
 * POST { body, subject?, cc?, markDone?, copyMe? }: email the reply to the sender of the message,
 * optionally CC'ing others. The reply comes from the ICFC account; answers go to the office
 * address (Reply-To).
 */
export async function POST(req: NextRequest, { params }: Ctx) {
  const gate = await requireAdmin(req, { alsoAllow: ['volunteer'] });
  if (!gate.ok) return NextResponse.json({ error: gate.error }, { status: gate.status });
  const db = gate.service as unknown as SupabaseClient;
  const { id } = await params;
  if (!isUuid(id)) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const b = await req.json().catch(() => ({}));
  const body = typeof b.body === 'string' ? b.body.replace(/\r\n/g, '\n').trim().slice(0, 10000) : '';
  if (!body) return NextResponse.json({ error: 'Please write a reply.' }, { status: 400 });

  const { data: found } = await db.from('contact_messages')
    .select('id, created_at, name, email, phone, reason, subject, message, status, notes, archived_at, last_replied_at')
    .eq('id', id).maybeSingle();
  if (!found) return NextResponse.json({ error: 'Message not found' }, { status: 404 });
  const msg = found as ContactMessage;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(msg.email)) {
    return NextResponse.json({ error: 'This message has no valid email address to reply to.' }, { status: 400 });
  }

  const cc = parseCc(b.cc, msg.email);
  if (!cc.ok) return NextResponse.json({ error: cc.error }, { status: 400 });
  // The office inbox is always copied, so it keeps a record of every reply
  const office = (process.env.ALWAYS_CC_EMAIL ?? SITE.email).trim().toLowerCase();
  const ccAll = office && office !== msg.email.toLowerCase() && !cc.list.includes(office) ? [...cc.list, office] : cc.list;

  const mail = getMailer();
  if (!mail) return NextResponse.json({ error: 'Email is not set up on the server (SMTP_USER / SMTP_PASS).' }, { status: 500 });

  const { data: prof } = await db.from('profiles').select('name').eq('id', gate.user.id).maybeSingle();
  const senderName = (prof as { name?: string } | null)?.name?.trim() || '';
  const subject = oneLine(typeof b.subject === 'string' && b.subject.trim() ? b.subject : `Re: ${msg.subject}`, 200);
  const { html, text } = renderReply(body, senderName, msg);

  let status: 'sent' | 'failed' = 'sent';
  let errMsg: string | null = null;
  try {
    await mail.sendMail({
      from: fromAddress(process.env.ANNOUNCE_FROM_NAME || SITE.name),
      to: { name: msg.name, address: msg.email },
      replyTo: process.env.REPLY_TO_EMAIL || SITE.email,
      ...(ccAll.length ? { cc: ccAll } : {}),
      ...(b.copyMe === true && gate.user.email ? { bcc: gate.user.email } : {}),
      subject,
      html,
      text,
    });
  } catch (e) {
    status = 'failed';
    errMsg = String((e as Error)?.message ?? e).slice(0, 300);
  }

  const { data: reply } = await db.from('contact_message_replies').insert({
    message_id: id, sent_by: gate.user.id, sent_by_name: senderName || gate.user.email || null,
    to_email: msg.email, cc: ccAll, subject, body, status, error: errMsg,
  }).select(REPLY_COLS).single();

  if (status === 'failed') {
    return NextResponse.json({ error: `The email could not be sent: ${errMsg}`, reply }, { status: 502 });
  }

  const patch: Record<string, unknown> = { last_replied_at: new Date().toISOString() };
  patch.status = b.markDone === true ? 'closed' : msg.status === 'new' ? 'seen' : msg.status;
  const { data: updated } = await db.from('contact_messages').update(patch).eq('id', id)
    .select('id, created_at, name, email, phone, reason, subject, status, message, notes, archived_at, last_replied_at').single();

  return NextResponse.json({ ok: true, reply, message: updated });
}
