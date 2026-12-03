// Contact messages inbox API (/admin/messages). Staff: admins, super admins, volunteers.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import type { SupabaseClient } from '@supabase/supabase-js';
import { requireAdmin } from '@/lib/require-admin';
import { MESSAGE_STATUSES } from '@/lib/messages';
import { zonedInputToIso } from '@/lib/events';

const STATUSES = MESSAGE_STATUSES.map((s) => s.value) as string[];
const COLS = 'id, created_at, name, email, phone, reason, subject, status, message, notes, archived_at, last_replied_at';

const int = (v: string | null, d: number, max = 200) => {
  const n = v ? parseInt(v, 10) : NaN;
  return Number.isFinite(n) && n > 0 ? Math.min(n, max) : d;
};
// PostgREST .or() treats , ( ) as syntax: strip them from search text
const cleanSearch = (s: string) => s.replace(/[,()%*\\]/g, ' ').trim().slice(0, 100);

/**
 * GET ?view=inbox|archived &status &reason &from &to &search &page &pageSize
 * Returns the page of messages plus counts for the status tabs.
 */
export async function GET(req: NextRequest) {
  const gate = await requireAdmin(req, { alsoAllow: ['volunteer'] });
  if (!gate.ok) return NextResponse.json({ error: gate.error }, { status: gate.status });
  const db = gate.service as unknown as SupabaseClient;

  const url = new URL(req.url);
  const archived = url.searchParams.get('view') === 'archived';
  const status = url.searchParams.get('status') || '';
  const reason = url.searchParams.get('reason') || '';
  const from = url.searchParams.get('from') || '';
  const to = url.searchParams.get('to') || '';
  const search = cleanSearch(url.searchParams.get('search') || '');
  const page = int(url.searchParams.get('page'), 1, 10_000);
  const pageSize = int(url.searchParams.get('pageSize'), 25, 100);

  // Filters shared by the list and the tab counts (everything except status)
  const scoped = (q: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
    q = archived ? q.not('archived_at', 'is', null) : q.is('archived_at', null);
    if (reason) q = q.eq('reason', reason);
    // Dates are Fort Collins calendar days
    if (/^\d{4}-\d{2}-\d{2}$/.test(from)) q = q.gte('created_at', zonedInputToIso(`${from}T00:00`));
    if (/^\d{4}-\d{2}-\d{2}$/.test(to)) q = q.lte('created_at', new Date(Date.parse(zonedInputToIso(`${to}T23:59`)!) + 59_999).toISOString());
    if (search) {
      const like = `%${search}%`;
      q = q.or(`name.ilike.${like},email.ilike.${like},subject.ilike.${like},message.ilike.${like}`);
    }
    return q;
  };

  let list = scoped(db.from('contact_messages').select(COLS, { count: 'exact' }));
  if (STATUSES.includes(status)) list = list.eq('status', status);
  list = list.order(archived ? 'archived_at' : 'created_at', { ascending: false })
    .range((page - 1) * pageSize, page * pageSize - 1);

  const countOf = (f: (q: any) => any) => // eslint-disable-line @typescript-eslint/no-explicit-any
    f(db.from('contact_messages').select('id', { count: 'exact', head: true })).then((r: { count: number | null }) => r.count ?? 0);

  const [{ data, count, error }, ...nums] = await Promise.all([
    list,
    ...STATUSES.map((s) => countOf((q) => scoped(q).eq('status', s))),
    countOf((q) => q.not('archived_at', 'is', null)),
    countOf((q) => q.is('archived_at', null).eq('status', 'closed')),
  ]);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const counts = Object.fromEntries(STATUSES.map((s, i) => [s, nums[i]]));
  return NextResponse.json({
    data: data ?? [],
    total: count ?? 0,
    page,
    pageSize,
    counts,                                     // per status, for the current view + filters
    archivedTotal: nums[STATUSES.length],       // all archived messages
    doneInInbox: nums[STATUSES.length + 1],     // done messages that could be archived
  });
}

/**
 * PATCH { id, status?, notes?, archived? }       one message
 * PATCH { archiveAllDone: true }                 archive every done message in the inbox
 */
export async function PATCH(req: NextRequest) {
  const gate = await requireAdmin(req, { alsoAllow: ['volunteer'] });
  if (!gate.ok) return NextResponse.json({ error: gate.error }, { status: gate.status });
  const db = gate.service as unknown as SupabaseClient;

  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid request' }, { status: 400 });

  if (body.archiveAllDone === true) {
    const { data, error } = await db.from('contact_messages')
      .update({ archived_at: new Date().toISOString(), archived_by: gate.user.id })
      .is('archived_at', null).eq('status', 'closed')
      .select('id');
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, archived: data?.length ?? 0 });
  }

  if (typeof body.id !== 'string' || !/^[0-9a-f-]{36}$/i.test(body.id)) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }
  const patch: Record<string, unknown> = {};
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    patch.status = body.status;
  }
  if (body.notes !== undefined) patch.notes = typeof body.notes === 'string' ? body.notes.slice(0, 5000) || null : null;
  if (body.archived === true) {
    patch.archived_at = new Date().toISOString();
    patch.archived_by = gate.user.id;
    patch.status = 'closed'; // only done messages are archived
  } else if (body.archived === false) {
    patch.archived_at = null;
    patch.archived_by = null;
  }
  if (!Object.keys(patch).length) return NextResponse.json({ error: 'Nothing to update' }, { status: 400 });

  const { data, error } = await db.from('contact_messages').update(patch).eq('id', body.id).select(COLS).maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!data) return NextResponse.json({ error: 'Message not found' }, { status: 404 });
  return NextResponse.json({ ok: true, data });
}
