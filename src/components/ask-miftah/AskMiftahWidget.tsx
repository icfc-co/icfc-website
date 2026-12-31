"use client";

import { Component, useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { XMarkIcon, Cog6ToothIcon, PaperAirplaneIcon, MicrophoneIcon, ArrowPathIcon, ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { LANGUAGE_OPTIONS, type FullLangCode, isRTL, t, getSuggestedQuestions, getMoreSuggestedQuestions, uiLocale } from "@/lib/ask-miftah/miftah-i18n";
import { CLOSING_MESSAGES, IDLE_FAREWELL_MESSAGES, isClosingIntent, jazakAllah } from "@/lib/ask-miftah/miftah-closing";
import { formatGregorianDate, formatHijriDate } from "@/lib/ask-miftah/hijri-date";
import styles from "./AskMiftahWidget.module.css";

type Answer = { text: string; showGreeting: boolean; local?: boolean };
const ENABLED_LANGS = new Set(["en", "ar", "bn", "ur", "es", "fr", "tr"]);
const GREETINGS = new Set(["Assalamo-Alaikom!", "আসসালামু আলাইকুম!", "السلام عليكم!", "السلام علیکم!", "Selamün Aleyküm!"]);
const API = "/api/ask-miftah/chat";
const BACK_HOME: Record<string, string> = {
  en: "Back to home", ar: "العودة إلى الرئيسية", bn: "হোমে ফিরে যান", ur: "ہوم پر واپس جائیں",
  es: "Volver al inicio", fr: "Retour à l’accueil", tr: "Ana sayfaya dön",
};

function displayAnswer(answer: Answer): string {
  if (answer.showGreeting || answer.local) return answer.text;
  const i = answer.text.indexOf("\n\n");
  return i >= 0 && GREETINGS.has(answer.text.slice(0, i).trim()) && answer.text.slice(i + 2).trim()
    ? answer.text.slice(i + 2) : answer.text;
}
function farewell(lang: FullLangCode, idle = false) {
  const choices = idle ? IDLE_FAREWELL_MESSAGES[lang] : CLOSING_MESSAGES[lang];
  return choices[Math.floor(Math.random() * choices.length)] + "\n\n" + jazakAllah(lang);
}
function SafeAnswer({ text }: { text: string }) {
  // Only link the known official website, never render raw HTML or arbitrary links.
  return <>{text.split(/(https:\/\/www\.icfc\.org(?:\/[a-zA-Z0-9_./-]*)?)/g).map((part, i) => (
    part.startsWith("https://www.icfc.org") ? <a key={i} href={part} target="_blank" rel="noopener noreferrer">{part}</a> : <span key={i}>{part}</span>
  ))}</>;
}

// If the widget ever fails in a visitor's browser, hide it instead of
// taking down the whole page with "Application error".
type BoundaryState = { failed: boolean; attempt: number; message: string };
class MiftahErrorBoundary extends Component<object, BoundaryState> {
  state: BoundaryState = { failed: false, attempt: 0, message: "" };
  static getDerivedStateFromError(error: unknown): Partial<BoundaryState> {
    const e = error as { name?: string; message?: string };
    return { failed: true, message: `${e?.name ?? "Error"}: ${e?.message ?? String(error)}` };
  }
  componentDidCatch(error: unknown, info: { componentStack?: string | null }) {
    console.error("[Ask Miftah] widget error", error, info?.componentStack);
    // A browser feature that rewrites page text (translation, address/phone
    // detection) can break React's DOM. A fresh mount usually recovers.
    if (this.state.attempt < 2) setTimeout(() => this.setState(s => ({ failed: false, attempt: s.attempt + 1 })), 0);
  }
  render() {
    if (!this.state.failed) return <AskMiftahWidgetInner key={this.state.attempt} />;
    // Diagnostics: open the site with ?miftahdebug=1 to see the error on screen.
    const debug = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("miftahdebug");
    return debug ? (
      <div role="alert" style={{ position: "fixed", bottom: 12, left: 12, right: 12, zIndex: 1000, background: "#fff4f4", color: "#7a1010", border: "1px solid #e0a0a0", borderRadius: 8, padding: 10, fontSize: 12, wordBreak: "break-word" }}>
        <strong>Ask Miftah error (attempt {this.state.attempt + 1})</strong>
        <div>{this.state.message}</div>
        <div>{typeof navigator !== "undefined" ? navigator.userAgent : ""}</div>
      </div>
    ) : null;
  }
}

export default function AskMiftahWidget() {
  return <MiftahErrorBoundary />;
}

function AskMiftahWidgetInner() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<FullLangCode>("en");
  const [settings, setSettings] = useState(false);
  const [large, setLarge] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [more, setMore] = useState(false);
  const [input, setInput] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const original = useRef<{ question: string; answer: string | null; lang: FullLangCode } | null>(null);
  const [idle, setIdle] = useState<0|1|2>(0);
  const [idleText, setIdleText] = useState("");
  const [activity, setActivity] = useState(0);
  const [now, setNow] = useState<Date | null>(null);
  const greeted = useRef(false);
  const request = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const cancelPending = useCallback(() => {
    request.current?.abort();
    request.current = null;
    setBusy(false);
  }, []);
  const clear = useCallback(() => {
    cancelPending();
    greeted.current = false;
    original.current = null;
    setQuestion(""); setAnswer(null); setInput(""); setError(""); setNotice("");
    setSettings(false); setMore(false); setIdle(0); setIdleText("");
    setActivity(v => v + 1);
  }, [cancelPending]);
  // Return to the Ask Miftah start screen, keeping language and accessibility choices.
  const goHome = useCallback(() => {
    clear();
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [clear]);
  const close = useCallback(() => {
    clear(); setLang("en"); setLarge(false); setContrast(false);
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  }, [clear]);

  useEffect(() => { setNow(new Date()); }, []);
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, close]);
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (!open || busy) return;
    // Preserve the existing 30/30/30-second QA intervals.
    const a = setTimeout(() => setIdle(1), 30000);
    const b = setTimeout(() => { setIdle(2); setIdleText(farewell(lang, true)); }, 60000);
    const c = setTimeout(() => { clear(); setLang("en"); setContrast(false); setLarge(false); }, 90000);
    return () => { clearTimeout(a); clearTimeout(b); clearTimeout(c); };
  }, [open, busy, activity, lang, clear]);

  function touch() {
    if (idle === 2) return;
    if (idle === 1) setIdle(0);
    setActivity(v => v + 1);
  }
  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = 0; }, [question]);

  async function send(value: string) {
    const q = value.trim();
    if (!q || q.length > 2000 || request.current || idle === 2) return;
    original.current = { question: q, answer: null, lang };
    setQuestion(q); setAnswer(null); setInput(""); setError(""); setNotice("");
    setIdle(0); setIdleText(""); setMore(false); setActivity(v => v + 1);
    // Previous question/answer are replaced immediately, and only q is sent.
    if (isClosingIntent(q)) {
      const text = farewell(lang);
      original.current = { question: q, answer: text, lang };
      setAnswer({ text, showGreeting: true, local: true });
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    try {
      const res = await fetch(API, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ languageCode: lang, messages: [{ role: "user", parts: [{ type: "text", text: q }] }] }),
        signal: controller.signal, cache: "no-store", redirect: "error", credentials: "same-origin",
      });
      const data = await res.json();
      if (!res.ok || typeof data.answer !== "string") throw new Error("Answer unavailable");
      if (request.current !== controller || controller.signal.aborted) return;
      original.current = { question: q, answer: data.answer, lang };
      setAnswer({ text: data.answer, showGreeting: !greeted.current });
      greeted.current = true;
    } catch {
      if (!controller.signal.aborted && request.current === controller) setError(t(lang, "errorGeneric"));
    } finally {
      if (request.current === controller) { request.current = null; setBusy(false); }
    }
  }

  async function changeLanguage(target: FullLangCode) {
    if (!ENABLED_LANGS.has(target) || request.current || target === lang) return;
    setLang(target); setError(""); setNotice(""); setActivity(v => v + 1);
    if (idle === 1) setIdle(0);
    const source = original.current;
    if (!answer || !source || !source.answer) return;
    if (target === source.lang) {
      setQuestion(source.question);
      setAnswer({ ...answer, text: source.answer });
      return;
    }
    const retainedNotice: Partial<Record<FullLangCode, string>> = {
      en: "Some original text was kept because local translation is unavailable.",
      bn: "স্থানীয় অনুবাদ না থাকায় কিছু লেখা মূল ভাষায় রাখা হয়েছে।",
      ar: "تم الاحتفاظ ببعض النص الأصلي لأن الترجمة المحلية غير متاحة.",
      ur: "مقامی ترجمہ دستیاب نہ ہونے کی وجہ سے کچھ اصل متن برقرار رکھا گیا ہے۔",
      es: "Se conservó parte del texto original porque no hay traducción local.",
      fr: "Une partie du texte original a été conservée faute de traduction locale.",
      tr: "Yerel çeviri bulunmadığından bazı özgün metinler korundu.",
    };
    if (answer.local) {
      setQuestion(source.question);
      setAnswer({ ...answer, text: farewell(target) });
      setNotice(retainedNotice[target] ?? retainedNotice.en!);
      return;
    }
    const controller = new AbortController();
    request.current = controller; setBusy(true);
    try {
      const res = await fetch(API, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "translate", languageCode: target, question: source.question, answer: source.answer }),
        signal: controller.signal, cache: "no-store", redirect: "error", credentials: "same-origin",
      });
      const data = await res.json();
      const valid = (value: unknown) => value === null || (typeof value === "string" && value.trim().length > 0);
      if (!res.ok || !valid(data.question) || !valid(data.answer)) throw new Error("Unavailable");
      if (request.current === controller && !controller.signal.aborted) {
        setQuestion(data.question ?? source.question);
        setAnswer({ ...answer, text: data.answer ?? source.answer });
        if (data.question === null || data.answer === null) setNotice(retainedNotice[target] ?? retainedNotice.en!);
      }
    } catch {
      if (!controller.signal.aborted && request.current === controller) setError(t(target, "translationFailed"));
    } finally {
      if (request.current === controller) { request.current = null; setBusy(false); }
    }
  }

  const dir = isRTL(lang) ? "rtl" : "ltr";
  const formSubmit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); void send(input); };
  const gregorian = now ? formatGregorianDate(now, "America/Denver", uiLocale(lang), lang) : "";
  const hijri = now ? formatHijriDate(now, "America/Denver", uiLocale(lang), t(lang, "hijriEra"), lang) : "";

  return (
    // translate="no": the widget has its own language selector; browser page
    // translation rewrites React-owned text and crashes it (seen on Chrome Android).
    <div className={`${styles.root} notranslate`} translate="no">
      {!open ? (
        <button className={styles.launcher} ref={launcherRef} type="button" aria-label="Open Ask Miftah" onClick={() => setOpen(true)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ask-miftah/logo.png" alt="" /><span>Ask Miftah</span>
        </button>
      ) : (
        <aside className={`${styles.panel} ${large ? styles.large : ""} ${contrast ? styles.contrast : ""}`} role="dialog" aria-label="Ask Miftah" onPointerDown={touch} onKeyDown={touch}>
          <header className={styles.header}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ask-miftah/logo.png" alt="" className={styles.logo} />
            <div className={styles.brand}><strong>Ask Miftah</strong><span>{t(lang, "tagline")}</span></div>
            <select className={styles.language} aria-label={t(lang, "selectLanguage")} value={lang} onChange={e => void changeLanguage(e.target.value as FullLangCode)} disabled={busy || idle === 2}>
              {LANGUAGE_OPTIONS.filter(o => o.code !== "other").map(o =>
                <option key={o.code} value={o.code} disabled={!ENABLED_LANGS.has(o.code)}>{o.native + (!ENABLED_LANGS.has(o.code) ? " — " + t(lang, "comingSoon") : "")}</option>
              )}
            </select>
            <button type="button" className={styles.iconButton} aria-label={t(lang, "conversationSettings")} aria-expanded={settings} onClick={() => setSettings(v => !v)}><Cog6ToothIcon /></button>
            <button type="button" className={styles.iconButton} aria-label={t(lang, "close")} onClick={close}><XMarkIcon /></button>
          </header>
          {settings && <div className={styles.settings} dir={dir} lang={lang}>
            <div className={styles.settingsHeading}><strong>{t(lang, "conversationSettings")}</strong><button onClick={() => setSettings(false)}>{t(lang, "done")}</button></div>
            <label><span>{t(lang, "largerText")}</span><input type="checkbox" role="switch" checked={large} onChange={e => setLarge(e.target.checked)} /></label>
            <label><span>{t(lang, "highContrast")}</span><input type="checkbox" role="switch" checked={contrast} onChange={e => setContrast(e.target.checked)} /></label>
            <button className={styles.clear} type="button" onClick={clear}><ArrowPathIcon /><span>{t(lang, "clearConversation")}</span></button>
          </div>}
          <div ref={bodyRef} className={styles.body} dir={dir} lang={lang} aria-live="polite" aria-busy={busy} onScroll={touch}>
            {idle > 0 ? <div className={styles.answer}><p>{question ? t(lang, "idleCheckIn") : t(lang, "idlePrompt")}</p>{idle === 2 && <p>{idleText}</p>}</div> : question ? <>
              <div className={styles.question}>{question}</div>
              {answer && <div className={styles.answer}><SafeAnswer text={displayAnswer(answer)}/></div>}
              {busy && <p className={styles.thinking}>…</p>}
              {notice && <p role="status" className={styles.date}>{notice}</p>}
              {error && <p role="alert" className={styles.error}>{error}</p>}
              {!busy && <button type="button" className={styles.backHome} onClick={goHome}>
                {dir === "rtl" ? <ArrowRightIcon aria-hidden /> : <ArrowLeftIcon aria-hidden />}<span>{BACK_HOME[lang] ?? BACK_HOME.en}</span>
              </button>}
            </> : <>
              <h2 className={styles.welcome}>{t(lang, "welcomeGreeting")}</h2>
              <p>{t(lang, "welcomeBody")}</p>
              <div className={styles.date}><p>{gregorian}</p><p>{hijri}</p><p>{t(lang, "location")}</p></div>
              <p className={styles.suggested}>{t(lang, "suggestedQuestions")}</p>
              <div className={styles.chips}>
                {getSuggestedQuestions(lang).slice(0, 5).map(q => <button key={q} onClick={() => void send(q)}>{q}</button>)}
                <button onClick={() => setMore(v => !v)}>{t(lang, more ? "less" : "more")}</button>
                {more && getMoreSuggestedQuestions(lang).map((q, i) => <button key={i} onClick={() => void send(q)}>{q}</button>)}
              </div>
            </>}
          </div>
          <form className={styles.composer} onSubmit={formSubmit}>
            <button className={styles.mic} disabled type="button" aria-label={t(lang, "speak")} title={t(lang, "comingSoon")}><MicrophoneIcon /></button>
            <textarea ref={inputRef} rows={1} maxLength={2000} value={input} dir={dir} lang={lang} aria-label={t(lang, "ask")} placeholder={t(lang, "ask")} disabled={busy || idle === 2}
              onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(input); } }} />
            <button className={styles.send} disabled={busy || !input.trim() || idle === 2} type="submit" aria-label={t(lang, "send")}><PaperAirplaneIcon /></button>
          </form>
          <footer className={styles.disclaimer} dir={dir} lang={lang}>{t(lang, "disclaimer")}</footer>
        </aside>
      )}
    </div>
  );
}
