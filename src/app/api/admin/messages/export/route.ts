// ----------
// FILE: src/app/api/admin/messages/export/route.ts
// ----------
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { requireAdmin } from '@/lib/require-admin';
import { zonedInputToIso } from '@/lib/events';

const E_URL = process.env.NEXT_PUBLIC_SUPABASE_URL as string | undefined;
const E_KEY = process.env.SUPABASE_SERVICE_ROLE as string | undefined;
const eadmin = E_URL && E_KEY ? createClient(E_URL, E_KEY) : null;

function csvEscape(val: any) {
  const s = (val ?? '').toString();
  if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

export async function GET(req: NextRequest) {
  const gate = await requireAdmin(req, { alsoAllow: ['volunteer'] });
  if (!gate.ok) return NextResponse.json({ error: gate.error }, { status: gate.status });

  try {
    if (!eadmin) return NextResponse.json({ error: 'Server DB not configured.' }, { status: 501 });
    const url = new URL(req.url);
    const reason = url.searchParams.get('reason') || undefined;
    const status = url.searchParams.get('status') || undefined;
    const from = url.searchParams.get('from') || undefined;
    const to = url.searchParams.get('to') || undefined;
    const search = (url.searchParams.get('search') || '').replace(/[,()%*\\]/g, ' ').trim().slice(0, 100);
    const archived = url.searchParams.get('view') === 'archived';

    let query = eadmin
      .from('contact_messages')
      .select('created_at, name, email, phone, reason, subject, status, message, notes, last_replied_at, archived_at')
      .order('created_at', { ascending: false });

    // Same view as the inbox page: the inbox or the archive
    query = archived ? query.not('archived_at', 'is', null) : query.is('archived_at', null);
    if (reason) query = query.eq('reason', reason);
    if (status) query = query.eq('status', status);
    if (from && /^\d{4}-\d{2}-\d{2}$/.test(from)) query = query.gte('created_at', zonedInputToIso(`${from}T00:00`)!);
    if (to && /^\d{4}-\d{2}-\d{2}$/.test(to)) query = query.lte('created_at', new Date(Date.parse(zonedInputToIso(`${to}T23:59`)!) + 59_999).toISOString());
    if (search) query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%,subject.ilike.%${search}%,message.ilike.%${search}%`);

    const { data, error } = await query.limit(5000);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    const header = ['created_at','name','email','phone','reason','subject','status','message','notes','last_replied_at','archived_at'];
    const rows = [header.join(',')].concat(
      (data || []).map(r => header.map(h => csvEscape((r as any)[h])).join(','))
    );
    const csv = rows.join('\n');

    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="contact_messages.csv"',
        'Cache-Control': 'no-store',
      },
    });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Unexpected error' }, { status: 500 });
  }
}
