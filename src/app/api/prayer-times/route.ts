// Prayer and iqamah times from Masjidal (the same data the ICFC admins manage
// for the Masjidal widget), normalized and cached for 15 minutes.
//
// Masjidal retired the old masjid_id endpoint (masjidal.com/api/v1/time/range now
// answers "Not found"). The current API is api.masjidal.com/timings and needs the
// masjid's Server Key (begins msj_sk_), which also identifies the masjid. This is
// how Masjidal's own WordPress plugin calls it.
import { NextRequest, NextResponse } from 'next/server';
import { PrayerDay, parseMasjidalDate, to24 } from '@/lib/prayer';

export const revalidate = 900;

const API = 'https://api.masjidal.com/timings';
const CHUNK_DAYS = 31; // Masjidal's plugin never asks for more than 35 days at once

const isDate = (s: string | null) => !!s && /^\d{4}-\d{2}-\d{2}$/.test(s);

function addDays(key: string, n: number) {
  const d = new Date(`${key}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

type Times = Record<string, string | undefined>;
type Timing = {
  date?: string;
  day?: string;
  hijri_month?: string;
  hijri_date?: string;
  salah?: Times;
  iqamah?: Times;
};

async function fetchRange(key: string, from: string, to: string): Promise<Timing[]> {
  const res = await fetch(`${API}?start_date=${from}&end_date=${to}`, {
    headers: { Accept: 'application/vnd.masjidal.com.v1+json', 'x-api-key': key },
    next: { revalidate: 900 },
  });
  if (!res.ok) throw new Error(`Masjidal responded ${res.status}`);
  const json = await res.json();
  const payload = json?.data && typeof json.data === 'object' && !Array.isArray(json.data) ? json.data : json;
  const list = payload?.timings ?? payload?.times;
  if (!Array.isArray(list)) throw new Error('Masjidal response had no timings');
  return list;
}

function toDay(t: Timing): PrayerDay | null {
  const date = parseMasjidalDate(t.date ?? '');
  if (!date) return null;
  const s = t.salah ?? {};
  const iq = t.iqamah ?? {};
  return {
    date,
    weekday: t.day || new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' }),
    hijri: t.hijri_month && t.hijri_date ? `${t.hijri_month} ${t.hijri_date}` : null,
    adhan: {
      fajr: to24(s.fajr), sunrise: to24(s.sunrise), dhuhr: to24(s.zuhr),
      asr: to24(s.asr), maghrib: to24(s.maghrib), isha: to24(s.isha),
    },
    iqamah: {
      fajr: to24(iq.fajr), dhuhr: to24(iq.zuhr), asr: to24(iq.asr),
      maghrib: to24(iq.maghrib), isha: to24(iq.isha),
    },
    jumuah: [iq.jummah1, iq.jummah2, iq.jummah3].map(to24).filter((x): x is string => !!x),
  };
}

export async function GET(req: NextRequest) {
  const key = process.env.MASJIDAL_API_KEY?.trim();
  if (!key) return NextResponse.json({ error: 'Prayer times are not configured.' }, { status: 503 });

  const url = new URL(req.url);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  if (!isDate(from) || !isDate(to) || to! < from!) {
    return NextResponse.json({ error: 'Use ?from=YYYY-MM-DD&to=YYYY-MM-DD' }, { status: 400 });
  }
  if ((Date.parse(to!) - Date.parse(from!)) / 864e5 > 62) {
    return NextResponse.json({ error: 'Range too long (max 62 days).' }, { status: 400 });
  }

  const chunks: [string, string][] = [];
  for (let start = from!; start <= to!; start = addDays(start, CHUNK_DAYS)) {
    const end = addDays(start, CHUNK_DAYS - 1);
    chunks.push([start, end < to! ? end : to!]);
  }

  try {
    const lists = await Promise.all(chunks.map(([a, b]) => fetchRange(key, a, b)));
    const byDate = new Map<string, PrayerDay>();
    for (const t of lists.flat()) {
      const d = toDay(t);
      if (d && d.date >= from! && d.date <= to!) byDate.set(d.date, d);
    }
    const days = [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
    return NextResponse.json({ days });
  } catch (e) {
    console.error('prayer-times:', e instanceof Error ? e.message : e);
    return NextResponse.json({ error: 'Prayer times are temporarily unavailable.' }, { status: 502 });
  }
}
