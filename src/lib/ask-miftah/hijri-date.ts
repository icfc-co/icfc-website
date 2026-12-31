// Hijri + Gregorian date utilities for Ask Miftah's welcome block.
//
// Uses the Intl `islamic-umalqura` calendar (Umm al-Qura), which is the
// tabular calendar used by Saudi Arabia and most modern software. We keep
// the calculation isolated here so ICFC can later adjust it (e.g. +/- 1
// day for local moonsighting) via `HIJRI_DAY_OFFSET`.
//
// A7 / A11: dates render entirely in the selected language — including the
// numbering system (Arabic-Indic, Extended Arabic-Indic, Bengali digits).
//
// Shared architecture notes (applies to every current and future language):
//  * The Gregorian line always forces `-u-ca-gregory`. Some locales (fa-IR,
//    ps-AF) default to the Solar Hijri / Afghan calendar, which would print a
//    completely different calendar day.
//  * The Hijri line never re-uses the Gregorian formatting. The day/month/year
//    are computed numerically from the Umm al-Qura calendar, then the month is
//    named from a per-language table, so no runtime can silently fall back to
//    Gregorian month names with a Hijri marker appended.
//  * If a runtime lacks CLDR data for a language, we fall back to bundled
//    weekday/month name tables instead of leaking English.

import { localizeDigits, numeralSystemFor } from "./miftah-numerals";

// Change this constant later if ICFC wants a fixed +1 / -1 day shift.
export const HIJRI_DAY_OFFSET = 0;

const RTL_LANGS = new Set(["ar", "ur", "fa", "ps", "he"]);

// Bundled fallbacks for runtimes whose ICU build lacks these locales.
const GREGORIAN_WEEKDAYS: Record<string, string[]> = {
  ps: ["يونۍ", "دونۍ", "درېنۍ", "څلرنۍ", "پينځنۍ", "جمعه", "اونۍ"],
  bm: ["kari", "ntɛnɛ", "tarata", "araba", "alamisa", "juma", "sibiri"],
};

const GREGORIAN_MONTHS: Record<string, string[]> = {
  ps: [
    "جنوري",
    "فېبروري",
    "مارچ",
    "اپریل",
    "مۍ",
    "جون",
    "جولای",
    "اګست",
    "سپتمبر",
    "اکتوبر",
    "نومبر",
    "دسمبر",
  ],
  bm: [
    "zanwuye",
    "feburuye",
    "marisi",
    "awirili",
    "mɛ",
    "zuwɛn",
    "zuluye",
    "uti",
    "sɛtanburu",
    "ɔkutɔburu",
    "nowanburu",
    "desanburu",
  ],
};

// Hijri month names per UI language. Index 0 = Muharram.
const HIJRI_MONTHS: Record<string, string[]> = {
  en: [
    "Muharram",
    "Safar",
    "Rabi al-Awwal",
    "Rabi al-Thani",
    "Jumada al-Ula",
    "Jumada al-Akhirah",
    "Rajab",
    "Sha'ban",
    "Ramadan",
    "Shawwal",
    "Dhu al-Qi'dah",
    "Dhu al-Hijjah",
  ],
  ar: [
    "محرم",
    "صفر",
    "ربيع الأول",
    "ربيع الآخر",
    "جمادى الأولى",
    "جمادى الآخرة",
    "رجب",
    "شعبان",
    "رمضان",
    "شوال",
    "ذو القعدة",
    "ذو الحجة",
  ],
  ur: [
    "محرم",
    "صفر",
    "ربیع الاول",
    "ربیع الثانی",
    "جمادی الاول",
    "جمادی الثانی",
    "رجب",
    "شعبان",
    "رمضان",
    "شوال",
    "ذوالقعدہ",
    "ذوالحجہ",
  ],
  fa: [
    "محرم",
    "صفر",
    "ربیع‌الاول",
    "ربیع‌الثانی",
    "جمادی‌الاول",
    "جمادی‌الثانی",
    "رجب",
    "شعبان",
    "رمضان",
    "شوال",
    "ذی‌القعده",
    "ذی‌الحجه",
  ],
  ps: [
    "محرم",
    "صفر",
    "ربیع الاول",
    "ربیع الثاني",
    "جمادی الاول",
    "جمادی الثاني",
    "رجب",
    "شعبان",
    "رمضان",
    "شوال",
    "ذی القعده",
    "ذی الحجه",
  ],
  bn: [
    "মহররম",
    "সফর",
    "রবিউল আউয়াল",
    "রবিউস সানি",
    "জমাদিউল আউয়াল",
    "জমাদিউস সানি",
    "রজব",
    "শাবান",
    "রমজান",
    "শাওয়াল",
    "জিলকদ",
    "জিলহজ",
  ],
  es: [
    "Muharram",
    "Safar",
    "Rabí al-Awwal",
    "Rabí al-Thani",
    "Yumada al-Ula",
    "Yumada al-Ájira",
    "Rayab",
    "Sha'bán",
    "Ramadán",
    "Shawwal",
    "Du al-Qi'da",
    "Du al-Hiyya",
  ],
  fr: [
    "Mouharram",
    "Safar",
    "Rabi al-Awwal",
    "Rabi al-Thani",
    "Joumada al-Oula",
    "Joumada al-Akhira",
    "Rajab",
    "Chaabane",
    "Ramadan",
    "Chawwal",
    "Dhou al-Qi'da",
    "Dhou al-Hijja",
  ],
  tr: [
    "Muharrem",
    "Safer",
    "Rebiülevvel",
    "Rebiülahir",
    "Cemaziyelevvel",
    "Cemaziyelahir",
    "Recep",
    "Şaban",
    "Ramazan",
    "Şevval",
    "Zilkade",
    "Zilhicce",
  ],
  bm: [
    "Muharam",
    "Safar",
    "Rabi al-Awal",
    "Rabi al-Tani",
    "Jumada al-Fɔlɔ",
    "Jumada al-Laban",
    "Rajab",
    "Sabani",
    "Sunkalo (Ramadan)",
    "Sawali",
    "Zul-Kayida",
    "Zul-Hija",
  ],
};

function primary(code: string): string {
  return (code.split("-")[0] || "en").toLowerCase();
}

/** Locale string with the requested calendar and the language's numbering system. */
function intlLocale(locale: string, langCode: string, calendar: string): string {
  const base = locale.split("-u-")[0];
  const nu = numeralSystemFor(langCode);
  return `${base}-u-ca-${calendar}${nu === "latn" ? "" : `-nu-${nu}`}`;
}

/** True when the runtime actually has data for this language (no silent English fallback). */
function localeSupported(locale: string): boolean {
  try {
    const want = primary(locale);
    const got = new Intl.DateTimeFormat(locale).resolvedOptions().locale;
    return primary(got) === want;
  } catch {
    return false;
  }
}

// Local Gregorian date, e.g. "Saturday, July 25, 2026" or
// "শনিবার, ২৫ জুলাই, ২০২৬", formatted in the mosque's timezone.
export function formatGregorianDate(
  date: Date = new Date(),
  timeZone = "America/Denver",
  locale = "en-US",
  langCode = "en",
): string {
  const lang = primary(langCode);
  // Always pin the Gregorian calendar — fa/ps default to solar calendars.
  if (localeSupported(locale)) {
    try {
      return new Intl.DateTimeFormat(intlLocale(locale, langCode, "gregory"), {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone,
        calendar: "gregory",
      } as Intl.DateTimeFormatOptions).format(date);
    } catch {
      /* fall through to bundled names */
    }
  }
  // Bundled fallback so unsupported locales never leak English names.
  const weekdays = GREGORIAN_WEEKDAYS[lang];
  const months = GREGORIAN_MONTHS[lang];
  try {
    const parts = new Intl.DateTimeFormat("en-US-u-ca-gregory", {
      weekday: "long",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      timeZone,
    }).formatToParts(date);
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
    const monthIdx = Number(get("month")) - 1;
    const weekdayIdx = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ].indexOf(get("weekday"));
    const weekday = weekdays?.[weekdayIdx] ?? get("weekday");
    const month = months?.[monthIdx] ?? get("month");
    const sep = RTL_LANGS.has(lang) ? "، " : ", ";
    return localizeDigits(`${weekday}${sep}${get("day")} ${month} ${get("year")}`, langCode);
  } catch {
    return localizeDigits(date.toDateString(), langCode);
  }
}

/** Numeric Umm al-Qura date parts — independent of any display locale. */
function hijriParts(
  date: Date,
  timeZone: string,
): { day: number; month: number; year: number } | null {
  try {
    const fmt = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura-nu-latn", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
      timeZone,
    });
    if (fmt.resolvedOptions().calendar !== "islamic-umalqura") return null;
    const parts = fmt.formatToParts(date);
    const num = (t: string) => Number((parts.find((p) => p.type === t)?.value ?? "").replace(/\D/g, ""));
    const day = num("day");
    const month = num("month");
    const year = num("year");
    if (!day || !month || !year) return null;
    return { day, month, year };
  } catch {
    return null;
  }
}

// Hijri date formatted in the caller's UI language and numbering system,
// e.g. "9 Rabi al-Awwal 1448 AH", "٩ ربيع الأول ١٤٤٨ هـ" or
// "৯ রবিউল আউয়াল ১৪৪৮ হিজরি". The calculation is always the real Umm al-Qura
// date; only the naming/numerals are localized.
export function formatHijriDate(
  date: Date = new Date(),
  timeZone = "America/Denver",
  _locale = "en",
  eraSuffix = "AH",
  langCode = "en",
): string {
  const shifted = new Date(date.getTime() + HIJRI_DAY_OFFSET * 86400000);
  const parts = hijriParts(shifted, timeZone);
  if (!parts) return "";
  const lang = primary(langCode);
  const months = HIJRI_MONTHS[lang] ?? HIJRI_MONTHS["en"];
  const month = months[parts.month - 1] ?? String(parts.month);
  const era = eraSuffix ? ` ${eraSuffix}` : "";
  return localizeDigits(`${parts.day} ${month} ${parts.year}${era}`, langCode);
}
