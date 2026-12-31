// Native numeral rendering for Ask Miftah (A7 / A11).
//
// Every language selected by the user renders digits in the numbering system
// that is natural for that language. English/Spanish/French/Turkish use
// Western Arabic digits; Arabic uses Arabic-Indic; Persian and Urdu use
// Extended Arabic-Indic; Bangla uses Bengali digits.

export type NumeralSystem = "latn" | "arab" | "arabext" | "beng";

const DIGITS: Record<NumeralSystem, string> = {
  latn: "0123456789",
  arab: "٠١٢٣٤٥٦٧٨٩",
  arabext: "۰۱۲۳۴۵۶۷۸۹",
  beng: "০১২৩৪৫৬৭৮৯",
};

const LANG_NUMERALS: Record<string, NumeralSystem> = {
  en: "latn",
  es: "latn",
  fr: "latn",
  tr: "latn",
  ar: "arab",
  fa: "arabext",
  ur: "arabext",
  ps: "arabext",
  bn: "beng",

};

export function numeralSystemFor(code: string): NumeralSystem {
  return LANG_NUMERALS[code] ?? "latn";
}

/** Replace every ASCII digit in `input` with the native digit for `code`. */
export function localizeDigits(input: string, code: string): string {
  const system = numeralSystemFor(code);
  if (system === "latn") return input;
  const table = DIGITS[system];
  return input.replace(/[0-9]/g, (d) => table[Number(d)]);
}

/** Format a number in the selected language's natural numbering system. */
export function localizeNumber(value: number, code: string): string {
  const system = numeralSystemFor(code);
  try {
    return new Intl.NumberFormat(`und-u-nu-${system}`).format(value);
  } catch {
    return localizeDigits(String(value), code);
  }
}

/**
 * BCP-47 locale extended with the `-u-nu-<system>` numbering extension so
 * Intl.DateTimeFormat emits native digits directly.
 */
export function localeWithNumerals(locale: string, code: string): string {
  const system = numeralSystemFor(code);
  if (system === "latn") return locale;
  return `${locale}-u-nu-${system}`;
}
