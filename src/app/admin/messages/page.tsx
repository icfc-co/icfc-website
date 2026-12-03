'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArchiveBoxArrowDownIcon, ArchiveBoxIcon, ArrowDownTrayIcon, ArrowLeftIcon, ArrowUturnLeftIcon, ChatBubbleLeftRightIcon,
  CheckCircleIcon, ChevronLeftIcon, ChevronRightIcon, EnvelopeIcon, ExclamationTriangleIcon, FunnelIcon,
  MagnifyingGlassIcon, PaperAirplaneIcon, PhoneIcon, XMarkIcon,
} from '@heroicons/react/24/outline';
import {
  ContactMessage, MESSAGE_REASONS, MESSAGE_STATUSES, MessageReply, MessageStatus, reasonLabel, statusInfo, timeAgo,
} from '@/lib/messages';
import { SITE } from '@/lib/site';

type View = 'inbox' | 'archived';
type ListResp = {
  data: ContactMessage[];
  total: number;
  page: number;
  pageSize: number;
  counts: Record<MessageStatus, number>;
  archivedTotal: number;
  doneInInbox: number;
};

const PAGE_SIZE = 25;

async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(path, { ...init, headers: { 'Content-Type': 'application/json', ...(init.headers ?? {}) }, cache: 'no-store' });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(json?.error || `Request failed (${res.status})`), { data: json });
  return json as T;
}

const fmtFull = (iso: string) =>
  new Date(iso).toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Denver' });

/* ------------------------------- Detail pane ------------------------------- */

function Detail({
  m, onChange, onArchive, onClose, toast,
}: {
  m: ContactMessage;
  onChange: (next: ContactMessage, prevStatus: MessageStatus) => void;
  onArchive: (m: ContactMessage, archived: boolean) => void;
  onClose: () => void;
  toast: (t: string, kind?: 'ok' | 'err') => void;
}) {
  const [replies, setReplies] = useState<MessageReply[] | null>(null);
  const [notes, setNotes] = useState(m.notes ?? '');
  const [notesState, setNotesState] = useState<'' | 'saving' | 'saved'>('');
  const [body, setBody] = useState('');
  const [subject, setSubject] = useState(`Re: ${m.subject}`);
  const [markDone, setMarkDone] = useState(true);
  const [copyMe, setCopyMe] = useState(false);
  const [cc, setCc] = useState('');
  const [showCc, setShowCc] = useState(false);
  const [sending, setSending] = useState(false);
  const [composing, setComposing] = useState(false);
  const replyRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setNotes(m.notes ?? '');
    setNotesState('');
    setBody('');
    setSubject(`Re: ${m.subject}`);
    setComposing(false);
    setCc('');
    setShowCc(false);
    setReplies(null);
    api<{ data: MessageReply[] }>(`/api/admin/messages/${m.id}/replies`)
      .then((j) => setReplies(j.data))
      .catch(() => setReplies([]));
  }, [m.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const setStatus = async (status: MessageStatus) => {
    if (status === m.status) return;
    const prev = m.status;
    onChange({ ...m, status }, prev);
    try {
      await api('/api/admin/messages', { method: 'PATCH', body: JSON.stringify({ id: m.id, status }) });
    } catch (e) {
      onChange({ ...m, status: prev }, status);
      toast((e as Error).message, 'err');
    }
  };

  const saveNotes = async () => {
    if ((m.notes ?? '') === notes) return;
    setNotesState('saving');
    try {
      await api('/api/admin/messages', { method: 'PATCH', body: JSON.stringify({ id: m.id, notes }) });
      onChange({ ...m, notes }, m.status);
      setNotesState('saved');
    } catch (e) {
      setNotesState('');
      toast((e as Error).message, 'err');
    }
  };

  const send = async () => {
    if (!body.trim()) return;
    setSending(true);
    try {
      const j = await api<{ reply: MessageReply; message: ContactMessage }>(`/api/admin/messages/${m.id}/replies`, {
        method: 'POST', body: JSON.stringify({ body, subject, cc, markDone, copyMe }),
      });
      setReplies((r) => [...(r ?? []), j.reply]);
      setBody('');
      setCc('');
      setShowCc(false);
      setComposing(false);
      onChange(j.message, m.status);
      toast(`Reply sent to ${m.email}`);
    } catch (e) {
      const failed = (e as { data?: { reply?: MessageReply } }).data?.reply;
      if (failed) setReplies((r) => [...(r ?? []), failed]);
      toast((e as Error).message, 'err');
    } finally {
      setSending(false);
    }
  };

  const archived = !!m.archived_at;

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-gray-100 p-5">
        <div className="flex items-start gap-3">
          <button onClick={onClose} className="-ml-1 rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 lg:hidden" aria-label="Back to list">
            <ArrowLeftIcon className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">{reasonLabel(m.reason)}</span>
              {archived && <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs font-medium text-gray-700">Archived</span>}
              {m.last_replied_at && <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-800">Replied {timeAgo(m.last_replied_at)}</span>}
            </div>
            <h2 className="mt-1.5 break-words font-heading text-xl font-bold text-gray-900">{m.subject}</h2>
            <p className="mt-1 text-sm text-gray-700">
              <span className="font-semibold">{m.name}</span>{' '}
              <a href={`mailto:${m.email}`} className="text-gray-500 hover:underline">&lt;{m.email}&gt;</a>
            </p>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
              <span>{fmtFull(m.created_at)}</span>
              {m.phone && <a href={`tel:${m.phone}`} className="inline-flex items-center gap-1 hover:text-gray-800"><PhoneIcon className="h-4 w-4" />{m.phone}</a>}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!archived && (
            <div className="inline-flex rounded-xl border border-gray-200 bg-gray-50 p-0.5" role="group" aria-label="Status">
              {MESSAGE_STATUSES.map((s) => (
                <button key={s.value} onClick={() => setStatus(s.value)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition ${m.status === s.value ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}>
                  <span className={`h-2 w-2 rounded-full ${s.dot}`} /> {s.label}
                </button>
              ))}
            </div>
          )}
          <button onClick={() => { setComposing(true); setTimeout(() => replyRef.current?.focus(), 50); }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#006400] px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90">
            <EnvelopeIcon className="h-4 w-4" /> Reply
          </button>
          {archived ? (
            <button onClick={() => onArchive(m, false)} className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 px-3.5 py-2 text-sm font-medium hover:bg-gray-50">
              <ArrowUturnLeftIcon className="h-4 w-4" /> Restore to inbox
            </button>
          ) : (
            <button onClick={() => onArchive(m, true)} title="Marks it done and moves it to Archived"
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 px-3.5 py-2 text-sm font-medium hover:bg-gray-50">
              <ArchiveBoxArrowDownIcon className="h-4 w-4" /> Archive
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 space-y-6 overflow-y-auto p-5">
        <div className="whitespace-pre-wrap break-words rounded-2xl bg-gray-50 p-4 text-[15px] leading-relaxed text-gray-800">{m.message}</div>

        {/* Replies */}
        {replies && replies.length > 0 && (
          <div>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">Replies</h3>
            <ul className="space-y-3">
              {replies.map((r) => (
                <li key={r.id} className={`rounded-2xl border p-4 ${r.status === 'failed' ? 'border-red-200 bg-red-50' : 'border-green-100 bg-green-50/50'}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
                    <span>
                      <strong className="text-gray-800">{r.sent_by_name || 'Staff'}</strong> → {r.to_email}
                      {r.cc && r.cc.length > 0 && <span className="block sm:inline"> · Cc: {r.cc.join(', ')}</span>}
                    </span>
                    <span>{fmtFull(r.created_at)}</span>
                  </div>
                  {r.status === 'failed' && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700"><ExclamationTriangleIcon className="h-4 w-4" /> Not sent: {r.error}</p>
                  )}
                  <p className="mt-2 whitespace-pre-wrap break-words text-sm text-gray-800">{r.body}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Composer */}
        {composing && (
          <div className="rounded-2xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900">Reply to {m.name}</h3>
              <button onClick={() => setComposing(false)} className="rounded-lg p-1 text-gray-400 hover:bg-gray-100" aria-label="Close reply"><XMarkIcon className="h-5 w-5" /></button>
            </div>
            <p className="mt-3 text-sm text-gray-600">To: <span className="font-medium text-gray-800">{m.name} &lt;{m.email}&gt;</span></p>
            {m.email.toLowerCase() !== SITE.email.toLowerCase() && (
              <p className="mt-1 text-sm text-gray-600">
                Cc: <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">{SITE.email}</span>
                <span className="ml-1 text-xs text-gray-400">always copied</span>
              </p>
            )}
            {showCc && (
              <>
                <label className="mt-3 block text-xs font-medium text-gray-500" htmlFor="rcc">Cc <span className="font-normal">(more people, separated by commas)</span></label>
                <input id="rcc" type="text" inputMode="email" autoComplete="off" value={cc} onChange={(e) => setCc(e.target.value)}
                  placeholder="imam@icfc.org, someone@example.com"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#006400] focus:outline-none" />
              </>
            )}
            <div className="mt-3 flex items-center justify-between">
              <label className="block text-xs font-medium text-gray-500" htmlFor="rsub">Subject</label>
              {!showCc && (
                <button type="button" onClick={() => setShowCc(true)} className="text-xs font-semibold text-[#006400] hover:underline">+ Cc</button>
              )}
            </div>
            <input id="rsub" value={subject} maxLength={200} onChange={(e) => setSubject(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#006400] focus:outline-none" />
            <textarea ref={replyRef} value={body} onChange={(e) => setBody(e.target.value)} rows={7} maxLength={10000}
              placeholder={`Assalamu alaikum ${m.name.split(' ')[0]},\n\n`}
              onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') send(); }}
              className="mt-3 w-full rounded-lg border border-gray-300 px-3 py-2 text-[15px] leading-relaxed focus:border-[#006400] focus:outline-none" />
            <p className="mt-1 text-xs text-gray-500">
              Sent to {m.email} (copy to {SITE.email}{cc.trim() ? ' and the people you CC' : ''}) from the ICFC email account with your name and the original message underneath. Their answers go to {SITE.email}.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-[#006400]" checked={markDone} onChange={(e) => setMarkDone(e.target.checked)} /> Mark as done</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="accent-[#006400]" checked={copyMe} onChange={(e) => setCopyMe(e.target.checked)} /> Send me a copy</label>
              <button onClick={send} disabled={sending || !body.trim()}
                className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-[#006400] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90 disabled:opacity-50">
                <PaperAirplaneIcon className="h-4 w-4" /> {sending ? 'Sending…' : 'Send reply'}
              </button>
            </div>
          </div>
        )}

        {/* Notes */}
        <div>
          <div className="mb-1 flex items-center justify-between">
            <label htmlFor="notes" className="text-sm font-semibold uppercase tracking-wide text-gray-500">Internal notes</label>
            <span className="text-xs text-gray-400">{notesState === 'saving' ? 'Saving…' : notesState === 'saved' ? 'Saved' : 'Only staff see these'}</span>
          </div>
          <textarea id="notes" value={notes} onChange={(e) => { setNotes(e.target.value); setNotesState(''); }} onBlur={saveNotes} rows={3}
            placeholder="Who is handling it, calls made, follow-ups…"
            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#006400] focus:outline-none" />
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- Page ---------------------------------- */

export default function AdminMessagesPage() {
  const [view, setView] = useState<View>('inbox');
  const [status, setStatus] = useState<'' | MessageStatus>('');
  const [reason, setReason] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const [resp, setResp] = useState<ListResp | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selId, setSelId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<{ t: string; kind: 'ok' | 'err' } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toast = useCallback((t: string, kind: 'ok' | 'err' = 'ok') => {
    setToastMsg({ t, kind });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(null), kind === 'err' ? 6000 : 3000);
  }, []);

  // Debounce search typing
  useEffect(() => {
    const t = setTimeout(() => { setSearch(searchInput.trim()); setPage(1); }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const qs = useMemo(() => {
    const p = new URLSearchParams({ view, page: String(page), pageSize: String(PAGE_SIZE) });
    if (status) p.set('status', status);
    if (reason) p.set('reason', reason);
    if (from) p.set('from', from);
    if (to) p.set('to', to);
    if (search) p.set('search', search);
    return p.toString();
  }, [view, status, reason, from, to, search, page]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setResp(await api<ListResp>(`/api/admin/messages?${qs}`));
      setError('');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [qs]);
  useEffect(() => { load(); }, [load]);

  const rows = resp?.data ?? [];
  const sel = rows.find((r) => r.id === selId) ?? null;
  const counts = resp?.counts ?? { new: 0, seen: 0, closed: 0 };
  const allCount = counts.new + counts.seen + counts.closed;

  // Apply a change to one message locally (and keep the tab counts right)
  const applyChange = (next: ContactMessage, prevStatus: MessageStatus) => {
    setResp((r) => {
      if (!r) return r;
      const c = { ...r.counts };
      if (prevStatus !== next.status) { c[prevStatus] = Math.max(0, c[prevStatus] - 1); c[next.status] += 1; }
      const doneDelta = (next.status === 'closed' ? 1 : 0) - (prevStatus === 'closed' ? 1 : 0);
      return {
        ...r, counts: c, doneInInbox: view === 'inbox' ? r.doneInInbox + doneDelta : r.doneInInbox,
        data: r.data.map((x) => (x.id === next.id ? next : x)),
      };
    });
  };

  const open = (m: ContactMessage) => {
    setSelId(m.id);
    if (m.status === 'new' && !m.archived_at) {
      applyChange({ ...m, status: 'seen' }, 'new');
      api('/api/admin/messages', { method: 'PATCH', body: JSON.stringify({ id: m.id, status: 'seen' }) }).catch(() => {});
    }
  };

  const archive = async (m: ContactMessage, archived: boolean) => {
    const idx = rows.findIndex((r) => r.id === m.id);
    const nextSel = rows[idx + 1] ?? rows[idx - 1] ?? null;
    try {
      await api('/api/admin/messages', { method: 'PATCH', body: JSON.stringify({ id: m.id, archived }) });
      setSelId(nextSel && nextSel.id !== m.id ? nextSel.id : null);
      toast(archived ? 'Archived' : 'Restored to inbox');
      await load();
    } catch (e) {
      toast((e as Error).message, 'err');
    }
  };

  const archiveAllDone = async () => {
    const n = resp?.doneInInbox ?? 0;
    if (!n || !window.confirm(`Archive all ${n} done message${n === 1 ? '' : 's'}? They move to Archived and can be restored any time.`)) return;
    try {
      const j = await api<{ archived: number }>('/api/admin/messages', { method: 'PATCH', body: JSON.stringify({ archiveAllDone: true }) });
      toast(`Archived ${j.archived} message${j.archived === 1 ? '' : 's'}`);
      setSelId(null);
      await load();
    } catch (e) {
      toast((e as Error).message, 'err');
    }
  };

  const switchView = (v: View) => { setView(v); setStatus(''); setPage(1); setSelId(null); };
  const filtersOn = !!(reason || from || to);
  const totalPages = Math.max(1, Math.ceil((resp?.total ?? 0) / PAGE_SIZE));
  const firstRow = resp?.total ? (page - 1) * PAGE_SIZE + 1 : 0;

  const tabs: { key: '' | MessageStatus; label: string; n: number; dot?: string }[] = [
    { key: '', label: 'All', n: allCount },
    ...MESSAGE_STATUSES.map((s) => ({ key: s.value, label: s.label, n: counts[s.value], dot: s.dot })),
  ];

  return (
    <main className="min-h-screen bg-gray-50 font-body text-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="flex items-center gap-2 font-heading text-2xl font-bold">
              <ChatBubbleLeftRightIcon className="h-7 w-7 text-[#006400]" /> Messages
            </h1>
            <p className="text-sm text-gray-600">Contact form and Ask the Imam messages.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-gray-200 bg-white p-0.5 shadow-sm">
              <button onClick={() => switchView('inbox')} className={`rounded-lg px-3.5 py-1.5 text-sm font-medium ${view === 'inbox' ? 'bg-[#006400] text-white' : 'text-gray-600 hover:text-gray-900'}`}>Inbox</button>
              <button onClick={() => switchView('archived')} className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium ${view === 'archived' ? 'bg-[#006400] text-white' : 'text-gray-600 hover:text-gray-900'}`}>
                <ArchiveBoxIcon className="h-4 w-4" /> Archived{resp ? ` (${resp.archivedTotal})` : ''}
              </button>
            </div>
            <a href={`/api/admin/messages/export?${qs}`} className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium shadow-sm hover:bg-gray-50">
              <ArrowDownTrayIcon className="h-4 w-4" /> Export CSV
            </a>
          </div>
        </div>

        {/* Toolbar */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {tabs.map((t) => (
            <button key={t.key || 'all'} onClick={() => { setStatus(t.key); setPage(1); }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition ${status === t.key ? 'border-[#006400] bg-[#006400] text-white' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}>
              {t.dot && <span className={`h-2 w-2 rounded-full ${t.dot}`} />} {t.label}
              <span className={`rounded-full px-1.5 text-xs ${status === t.key ? 'bg-white/20' : 'bg-gray-100 text-gray-600'}`}>{t.n}</span>
            </button>
          ))}
          <div className="relative ml-auto w-full sm:w-72">
            <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input value={searchInput} onChange={(e) => setSearchInput(e.target.value)} placeholder="Search name, email, subject, text…"
              className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-8 text-sm shadow-sm focus:border-[#006400] focus:outline-none" />
            {searchInput && (
              <button onClick={() => setSearchInput('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-gray-400 hover:text-gray-700" aria-label="Clear search">
                <XMarkIcon className="h-4 w-4" />
              </button>
            )}
          </div>
          <button onClick={() => setShowFilters((s) => !s)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium shadow-sm ${filtersOn ? 'border-[#006400] bg-green-50 text-[#006400]' : 'border-gray-200 bg-white text-gray-700'}`}>
            <FunnelIcon className="h-4 w-4" /> Filters{filtersOn ? ' •' : ''}
          </button>
        </div>

        {showFilters && (
          <div className="mt-3 flex flex-wrap items-end gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <div>
              <label className="block text-xs font-medium text-gray-500" htmlFor="reason">Reason</label>
              <select id="reason" value={reason} onChange={(e) => { setReason(e.target.value); setPage(1); }} className="mt-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm">
                <option value="">All reasons</option>
                {MESSAGE_REASONS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500" htmlFor="from">From</label>
              <input id="from" type="date" value={from} onChange={(e) => { setFrom(e.target.value); setPage(1); }} className="mt-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500" htmlFor="to">To</label>
              <input id="to" type="date" value={to} onChange={(e) => { setTo(e.target.value); setPage(1); }} className="mt-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm" />
            </div>
            {filtersOn && (
              <button onClick={() => { setReason(''); setFrom(''); setTo(''); setPage(1); }} className="text-sm font-medium text-[#006400] underline">Clear filters</button>
            )}
          </div>
        )}

        {/* Archive-all banner */}
        {view === 'inbox' && (resp?.doneInInbox ?? 0) > 0 && (status === 'closed' || status === '') && (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900">
            <CheckCircleIcon className="h-5 w-5 shrink-0" />
            <span className="flex-1">{resp!.doneInInbox} done message{resp!.doneInInbox === 1 ? '' : 's'} still in the inbox.</span>
            <button onClick={archiveAllDone} className="inline-flex items-center gap-1.5 rounded-lg bg-[#006400] px-3 py-1.5 font-semibold text-white hover:opacity-90">
              <ArchiveBoxArrowDownIcon className="h-4 w-4" /> Archive all done
            </button>
          </div>
        )}

        {error && <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        {/* Two panes */}
        <div className="mt-4 grid gap-4 lg:h-[calc(100vh-15rem)] lg:min-h-[32rem] lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
          {/* List */}
          <section className={`flex min-h-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm ${sel ? 'hidden lg:flex' : 'flex'}`}>
            <ul className={`flex-1 divide-y divide-gray-100 overflow-y-auto transition-opacity ${loading ? 'opacity-60' : ''}`}>
              {rows.map((m) => {
                const st = statusInfo(m.status);
                const active = m.id === selId;
                const unread = m.status === 'new' && !m.archived_at;
                return (
                  <li key={m.id}>
                    <button onClick={() => open(m)}
                      className={`block w-full border-l-4 px-4 py-3 text-left transition ${active ? 'border-[#006400] bg-green-50/70' : 'border-transparent hover:bg-gray-50'}`}>
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 shrink-0 rounded-full ${st.dot}`} title={st.label} />
                        <span className={`min-w-0 flex-1 truncate text-sm ${unread ? 'font-bold text-gray-900' : 'font-medium text-gray-800'}`}>{m.name}</span>
                        {m.last_replied_at && <EnvelopeIcon className="h-3.5 w-3.5 shrink-0 text-green-700" title="Replied" />}
                        <span className="shrink-0 text-xs text-gray-500">{timeAgo(m.created_at)}</span>
                      </div>
                      <p className={`mt-0.5 truncate pl-4 text-sm ${unread ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>{m.subject}</p>
                      <p className="truncate pl-4 text-xs text-gray-500">{m.message}</p>
                      <span className="ml-4 mt-1 inline-block rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-600">{reasonLabel(m.reason)}</span>
                    </button>
                  </li>
                );
              })}
              {!loading && rows.length === 0 && (
                <li className="p-10 text-center text-sm text-gray-500">
                  {view === 'archived' ? 'No archived messages.' : search || filtersOn || status ? 'No messages match.' : 'Inbox is empty. All caught up!'}
                </li>
              )}
              {loading && !resp && <li className="p-10 text-center text-sm text-gray-500">Loading…</li>}
            </ul>
            <div className="flex items-center justify-between border-t border-gray-100 px-3 py-2 text-sm text-gray-600">
              <span>{resp?.total ? `${firstRow}–${Math.min(page * PAGE_SIZE, resp.total)} of ${resp.total}` : '0 messages'}</span>
              <div className="flex gap-1">
                <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg p-1.5 hover:bg-gray-100 disabled:opacity-40" aria-label="Previous page"><ChevronLeftIcon className="h-4 w-4" /></button>
                <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)} className="rounded-lg p-1.5 hover:bg-gray-100 disabled:opacity-40" aria-label="Next page"><ChevronRightIcon className="h-4 w-4" /></button>
              </div>
            </div>
          </section>

          {/* Detail */}
          <section className={`min-h-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm ${sel ? 'block' : 'hidden lg:block'}`}>
            {sel ? (
              <Detail m={sel} onChange={applyChange} onArchive={archive} onClose={() => setSelId(null)} toast={toast} />
            ) : (
              <div className="flex h-full min-h-[20rem] flex-col items-center justify-center p-8 text-center text-gray-500">
                <EnvelopeIcon className="h-12 w-12 text-gray-300" />
                <p className="mt-3 font-medium">Select a message to read it</p>
                <p className="mt-1 text-sm">New messages are marked as seen when you open them.</p>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Toast */}
      {toastMsg && (
        <div role="status" className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl px-4 py-2.5 text-sm font-medium text-white shadow-lg ${toastMsg.kind === 'err' ? 'bg-red-600' : 'bg-gray-900'}`}>
          {toastMsg.t}
        </div>
      )}
    </main>
  );
}
