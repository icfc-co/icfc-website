// Ask Miftah language options + UI translations.
//
// Every code listed in FULL_UI_LANGS has a complete translation set enforced by
// the compiler (see UI_STRINGS type). Every other code in LANGUAGE_OPTIONS is
// marked `comingSoon: true` and shown disabled in the selector so the user
// cannot land the interface in a mixed-language state.

export type LangCode = string;

export type LanguageOption = {
  code: LangCode;
  /** English descriptor sent to the AI as the desired response language. */
  label: string;
  /** Native name shown in the dropdown and on the collapsed selector button. */
  native: string;
  searchLabel: string; // used by the searchable combobox
  rtl: boolean;
  speech: string;
  /** When true the language cannot be selected yet — UI translations pending. */
  comingSoon?: boolean;
};

// Fully translated languages come first so the dropdown lists them at the top.
export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: "en",
    label: "English",
    native: "English",
    searchLabel: "English",
    rtl: false,
    speech: "en-US",
  },
  {
    code: "ar",
    label: "Arabic",
    native: "العربية",
    searchLabel: "Arabic العربية",
    rtl: true,
    speech: "ar",
  },
  {
    code: "bn",
    label: "Bangla",
    native: "বাংলা",
    searchLabel: "Bangla Bengali বাংলা",
    rtl: false,
    speech: "bn-BD",
  },
  {
    code: "ur",
    label: "Urdu",
    native: "اردو",
    searchLabel: "Urdu اردو",
    rtl: true,
    speech: "ur-PK",
  },
  {
    code: "es",
    label: "Spanish",
    native: "Español",
    searchLabel: "Spanish Español",
    rtl: false,
    speech: "es-ES",
  },
  {
    code: "fr",
    label: "French",
    native: "Français",
    searchLabel: "French Français",
    rtl: false,
    speech: "fr-FR",
  },
  {
    code: "tr",
    label: "Turkish",
    native: "Türkçe",
    searchLabel: "Turkish Türkçe",
    rtl: false,
    speech: "tr-TR",
  },
  {
    code: "fa",
    label: "Persian / Farsi",
    native: "فارسی",
    searchLabel: "Persian Farsi فارسی",
    rtl: true,
    speech: "fa-IR",
  },
  {
    code: "ps",
    label: "Pashto",
    native: "پښتو",
    searchLabel: "Pashto Pushto پښتو",
    rtl: true,
    speech: "ps-AF",
  },
  {
    code: "bm",
    label: "Bambara",
    native: "Bamanankan",
    searchLabel: "Bambara Bamanankan Bamana",
    rtl: false,
    speech: "bm",
  },
  // Coming soon — visible but disabled.
  {
    code: "id",
    label: "Indonesian",
    native: "Bahasa Indonesia",
    searchLabel: "Indonesian Bahasa",
    rtl: false,
    speech: "id-ID",
    comingSoon: true,
  },
  {
    code: "ms",
    label: "Malay",
    native: "Bahasa Melayu",
    searchLabel: "Malay Melayu",
    rtl: false,
    speech: "ms-MY",
    comingSoon: true,
  },
  {
    code: "hi",
    label: "Hindi",
    native: "हिन्दी",
    searchLabel: "Hindi हिन्दी",
    rtl: false,
    speech: "hi-IN",
    comingSoon: true,
  },
  {
    code: "pa",
    label: "Punjabi",
    native: "ਪੰਜਾਬੀ",
    searchLabel: "Punjabi Panjabi ਪੰਜਾਬੀ",
    rtl: false,
    speech: "pa-IN",
    comingSoon: true,
  },
  {
    code: "gu",
    label: "Gujarati",
    native: "ગુજરાતી",
    searchLabel: "Gujarati ગુજરાતી",
    rtl: false,
    speech: "gu-IN",
    comingSoon: true,
  },
  {
    code: "ta",
    label: "Tamil",
    native: "தமிழ்",
    searchLabel: "Tamil தமிழ்",
    rtl: false,
    speech: "ta-IN",
    comingSoon: true,
  },
  {
    code: "te",
    label: "Telugu",
    native: "తెలుగు",
    searchLabel: "Telugu తెలుగు",
    rtl: false,
    speech: "te-IN",
    comingSoon: true,
  },
  {
    code: "ml",
    label: "Malayalam",
    native: "മലയാളം",
    searchLabel: "Malayalam മലയാളം",
    rtl: false,
    speech: "ml-IN",
    comingSoon: true,
  },
  {
    code: "kn",
    label: "Kannada",
    native: "ಕನ್ನಡ",
    searchLabel: "Kannada ಕನ್ನಡ",
    rtl: false,
    speech: "kn-IN",
    comingSoon: true,
  },
  {
    code: "mr",
    label: "Marathi",
    native: "मराठी",
    searchLabel: "Marathi मराठी",
    rtl: false,
    speech: "mr-IN",
    comingSoon: true,
  },
  {
    code: "ne",
    label: "Nepali",
    native: "नेपाली",
    searchLabel: "Nepali नेपाली",
    rtl: false,
    speech: "ne-NP",
    comingSoon: true,
  },
  {
    code: "si",
    label: "Sinhala",
    native: "සිංහල",
    searchLabel: "Sinhala සිංහල",
    rtl: false,
    speech: "si-LK",
    comingSoon: true,
  },
  {
    code: "zh-CN",
    label: "Simplified Chinese",
    native: "简体中文",
    searchLabel: "Chinese Simplified 简体中文 Mandarin",
    rtl: false,
    speech: "zh-CN",
    comingSoon: true,
  },
  {
    code: "zh-TW",
    label: "Traditional Chinese",
    native: "繁體中文",
    searchLabel: "Chinese Traditional 繁體中文",
    rtl: false,
    speech: "zh-TW",
    comingSoon: true,
  },
  {
    code: "ja",
    label: "Japanese",
    native: "日本語",
    searchLabel: "Japanese 日本語",
    rtl: false,
    speech: "ja-JP",
    comingSoon: true,
  },
  {
    code: "ko",
    label: "Korean",
    native: "한국어",
    searchLabel: "Korean 한국어",
    rtl: false,
    speech: "ko-KR",
    comingSoon: true,
  },
  {
    code: "vi",
    label: "Vietnamese",
    native: "Tiếng Việt",
    searchLabel: "Vietnamese Tiếng Việt",
    rtl: false,
    speech: "vi-VN",
    comingSoon: true,
  },
  {
    code: "th",
    label: "Thai",
    native: "ไทย",
    searchLabel: "Thai ไทย",
    rtl: false,
    speech: "th-TH",
    comingSoon: true,
  },
  {
    code: "tl",
    label: "Filipino / Tagalog",
    native: "Filipino",
    searchLabel: "Filipino Tagalog",
    rtl: false,
    speech: "fil-PH",
    comingSoon: true,
  },
  {
    code: "ru",
    label: "Russian",
    native: "Русский",
    searchLabel: "Russian Русский",
    rtl: false,
    speech: "ru-RU",
    comingSoon: true,
  },
  {
    code: "uk",
    label: "Ukrainian",
    native: "Українська",
    searchLabel: "Ukrainian Українська",
    rtl: false,
    speech: "uk-UA",
    comingSoon: true,
  },
  {
    code: "pl",
    label: "Polish",
    native: "Polski",
    searchLabel: "Polish Polski",
    rtl: false,
    speech: "pl-PL",
    comingSoon: true,
  },
  {
    code: "de",
    label: "German",
    native: "Deutsch",
    searchLabel: "German Deutsch",
    rtl: false,
    speech: "de-DE",
    comingSoon: true,
  },
  {
    code: "it",
    label: "Italian",
    native: "Italiano",
    searchLabel: "Italian Italiano",
    rtl: false,
    speech: "it-IT",
    comingSoon: true,
  },
  {
    code: "pt",
    label: "Portuguese",
    native: "Português",
    searchLabel: "Portuguese Português",
    rtl: false,
    speech: "pt-PT",
    comingSoon: true,
  },
  {
    code: "nl",
    label: "Dutch",
    native: "Nederlands",
    searchLabel: "Dutch Nederlands",
    rtl: false,
    speech: "nl-NL",
    comingSoon: true,
  },
  {
    code: "el",
    label: "Greek",
    native: "Ελληνικά",
    searchLabel: "Greek Ελληνικά",
    rtl: false,
    speech: "el-GR",
    comingSoon: true,
  },
  {
    code: "ro",
    label: "Romanian",
    native: "Română",
    searchLabel: "Romanian Română",
    rtl: false,
    speech: "ro-RO",
    comingSoon: true,
  },
  {
    code: "sv",
    label: "Swedish",
    native: "Svenska",
    searchLabel: "Swedish Svenska",
    rtl: false,
    speech: "sv-SE",
    comingSoon: true,
  },
  {
    code: "no",
    label: "Norwegian",
    native: "Norsk",
    searchLabel: "Norwegian Norsk",
    rtl: false,
    speech: "nb-NO",
    comingSoon: true,
  },
  {
    code: "da",
    label: "Danish",
    native: "Dansk",
    searchLabel: "Danish Dansk",
    rtl: false,
    speech: "da-DK",
    comingSoon: true,
  },
  {
    code: "fi",
    label: "Finnish",
    native: "Suomi",
    searchLabel: "Finnish Suomi",
    rtl: false,
    speech: "fi-FI",
    comingSoon: true,
  },
  {
    code: "cs",
    label: "Czech",
    native: "Čeština",
    searchLabel: "Czech Čeština",
    rtl: false,
    speech: "cs-CZ",
    comingSoon: true,
  },
  {
    code: "sk",
    label: "Slovak",
    native: "Slovenčina",
    searchLabel: "Slovak Slovenčina",
    rtl: false,
    speech: "sk-SK",
    comingSoon: true,
  },
  {
    code: "hu",
    label: "Hungarian",
    native: "Magyar",
    searchLabel: "Hungarian Magyar",
    rtl: false,
    speech: "hu-HU",
    comingSoon: true,
  },
  {
    code: "bg",
    label: "Bulgarian",
    native: "Български",
    searchLabel: "Bulgarian Български",
    rtl: false,
    speech: "bg-BG",
    comingSoon: true,
  },
  {
    code: "hr",
    label: "Croatian",
    native: "Hrvatski",
    searchLabel: "Croatian Hrvatski",
    rtl: false,
    speech: "hr-HR",
    comingSoon: true,
  },
  {
    code: "sr",
    label: "Serbian",
    native: "Српски",
    searchLabel: "Serbian Српски",
    rtl: false,
    speech: "sr-RS",
    comingSoon: true,
  },
  {
    code: "bs",
    label: "Bosnian",
    native: "Bosanski",
    searchLabel: "Bosnian Bosanski",
    rtl: false,
    speech: "bs-BA",
    comingSoon: true,
  },
  {
    code: "sq",
    label: "Albanian",
    native: "Shqip",
    searchLabel: "Albanian Shqip",
    rtl: false,
    speech: "sq-AL",
    comingSoon: true,
  },
  {
    code: "mk",
    label: "Macedonian",
    native: "Македонски",
    searchLabel: "Macedonian Македонски",
    rtl: false,
    speech: "mk-MK",
    comingSoon: true,
  },
  {
    code: "sl",
    label: "Slovenian",
    native: "Slovenščina",
    searchLabel: "Slovenian Slovenščina",
    rtl: false,
    speech: "sl-SI",
    comingSoon: true,
  },
  {
    code: "so",
    label: "Somali",
    native: "Soomaali",
    searchLabel: "Somali Soomaali",
    rtl: false,
    speech: "so-SO",
    comingSoon: true,
  },
  {
    code: "sw",
    label: "Swahili",
    native: "Kiswahili",
    searchLabel: "Swahili Kiswahili",
    rtl: false,
    speech: "sw-KE",
    comingSoon: true,
  },
  {
    code: "am",
    label: "Amharic",
    native: "አማርኛ",
    searchLabel: "Amharic አማርኛ",
    rtl: false,
    speech: "am-ET",
    comingSoon: true,
  },
  {
    code: "ti",
    label: "Tigrinya",
    native: "ትግርኛ",
    searchLabel: "Tigrinya ትግርኛ",
    rtl: false,
    speech: "ti-ER",
    comingSoon: true,
  },
  {
    code: "ha",
    label: "Hausa",
    native: "Hausa",
    searchLabel: "Hausa",
    rtl: false,
    speech: "ha-NG",
    comingSoon: true,
  },
  {
    code: "yo",
    label: "Yoruba",
    native: "Yorùbá",
    searchLabel: "Yoruba Yorùbá",
    rtl: false,
    speech: "yo-NG",
    comingSoon: true,
  },
  {
    code: "ig",
    label: "Igbo",
    native: "Igbo",
    searchLabel: "Igbo",
    rtl: false,
    speech: "ig-NG",
    comingSoon: true,
  },
  {
    code: "af",
    label: "Afrikaans",
    native: "Afrikaans",
    searchLabel: "Afrikaans",
    rtl: false,
    speech: "af-ZA",
    comingSoon: true,
  },
  {
    code: "az",
    label: "Azerbaijani",
    native: "Azərbaycanca",
    searchLabel: "Azerbaijani Azərbaycanca",
    rtl: false,
    speech: "az-AZ",
    comingSoon: true,
  },
  {
    code: "kk",
    label: "Kazakh",
    native: "Қазақша",
    searchLabel: "Kazakh Қазақша",
    rtl: false,
    speech: "kk-KZ",
    comingSoon: true,
  },
  {
    code: "uz",
    label: "Uzbek",
    native: "Oʻzbekcha",
    searchLabel: "Uzbek Oʻzbekcha",
    rtl: false,
    speech: "uz-UZ",
    comingSoon: true,
  },
  {
    code: "ky",
    label: "Kyrgyz",
    native: "Кыргызча",
    searchLabel: "Kyrgyz Кыргызча",
    rtl: false,
    speech: "ky-KG",
    comingSoon: true,
  },
  {
    code: "tg",
    label: "Tajik",
    native: "Тоҷикӣ",
    searchLabel: "Tajik Тоҷикӣ",
    rtl: false,
    speech: "tg-TJ",
    comingSoon: true,
  },
  {
    code: "tk",
    label: "Turkmen",
    native: "Türkmençe",
    searchLabel: "Turkmen Türkmençe",
    rtl: false,
    speech: "tk-TM",
    comingSoon: true,
  },
  {
    code: "ku",
    label: "Kurdish",
    native: "Kurdî / کوردی",
    searchLabel: "Kurdish Kurdî کوردی",
    rtl: true,
    speech: "ku",
    comingSoon: true,
  },
  {
    code: "he",
    label: "Hebrew",
    native: "עברית",
    searchLabel: "Hebrew עברית",
    rtl: true,
    speech: "he-IL",
    comingSoon: true,
  },
  {
    code: "hy",
    label: "Armenian",
    native: "Հայերեն",
    searchLabel: "Armenian Հայերեն",
    rtl: false,
    speech: "hy-AM",
    comingSoon: true,
  },
  {
    code: "ka",
    label: "Georgian",
    native: "ქართული",
    searchLabel: "Georgian ქართული",
    rtl: false,
    speech: "ka-GE",
    comingSoon: true,
  },
  {
    code: "mn",
    label: "Mongolian",
    native: "Монгол",
    searchLabel: "Mongolian Монгол",
    rtl: false,
    speech: "mn-MN",
    comingSoon: true,
  },
  {
    code: "my",
    label: "Burmese",
    native: "မြန်မာ",
    searchLabel: "Burmese Myanmar မြန်မာ",
    rtl: false,
    speech: "my-MM",
    comingSoon: true,
  },
  {
    code: "km",
    label: "Khmer",
    native: "ខ្មែរ",
    searchLabel: "Khmer ខ្មែរ",
    rtl: false,
    speech: "km-KH",
    comingSoon: true,
  },
  {
    code: "lo",
    label: "Lao",
    native: "ລາວ",
    searchLabel: "Lao ລາວ",
    rtl: false,
    speech: "lo-LA",
    comingSoon: true,
  },
  {
    code: "jv",
    label: "Javanese",
    native: "Basa Jawa",
    searchLabel: "Javanese Basa Jawa",
    rtl: false,
    speech: "jv-ID",
    comingSoon: true,
  },
  {
    code: "su",
    label: "Sundanese",
    native: "Basa Sunda",
    searchLabel: "Sundanese Basa Sunda",
    rtl: false,
    speech: "su-ID",
    comingSoon: true,
  },
];

// Retained for backward-compat with previously persisted state. Selecting a
// custom "other" language is no longer offered in the UI per V1.1 spec.
export const OTHER_LANG_CODE = "other";

export function isRTL(code: LangCode): boolean {
  return LANGUAGE_OPTIONS.find((l) => l.code === code)?.rtl ?? false;
}

export function getLanguageLabel(code: LangCode, customLabel?: string): string {
  if (code === OTHER_LANG_CODE) return (customLabel && customLabel.trim()) || "English";
  return LANGUAGE_OPTIONS.find((l) => l.code === code)?.label ?? "English";
}

export function getNativeName(code: LangCode): string {
  return LANGUAGE_OPTIONS.find((l) => l.code === code)?.native ?? "English";
}

type BaseKey =
  | "selectLanguage"
  | "language"
  | "newChat"
  | "close"
  | "showMore"
  | "showLess"
  | "more"
  | "less"
  | "suggestedQuestions"
  | "ask"
  | "send"
  | "speak"
  | "type"
  | "errorGeneric"
  | "emptyChat"
  | "confirmNewTitle"
  | "confirmNewDesc"
  | "cancel"
  | "startNewChat"
  | "welcomeGreeting"
  | "welcomeBody"
  | "location"
  | "kids"
  | "kidsModeOn"
  | "kidsModeOff"
  | "accessibility"
  | "conversationSettings"
  | "closeSettings"
  | "done"
  | "largerText"
  | "highContrast"
  | "readAloud"
  | "clearConversation"
  | "startNewConversation"
  | "newChatStarted"
  | "inactivityClosed"
  | "chatOfflineDefault"
  | "chatMaintenanceDefault"
  | "tagline"
  | "today"
  | "todaysFridayLunch"
  | "announcementLabel"
  | "disclaimer"
  | "hijriEra"
  | "comingSoon"
  | "languagesButton"
  | "sqFirstVisit"
  | "sqJumuahToday"
  | "sqJumuahThisFriday"
  | "sqThisWeek"
  | "sqVolunteer"
  | "sqAboutIslam";

// Keys introduced in Version 1.2 (A6, A12, A13, A15, A16). These live in the
// V12_STRINGS table below, which also overrides a handful of BaseKey values.
type V12Key =
  | "chooseLanguageTitle"
  | "chooseLanguageBody"
  | "continueLabel"
  | "languageLocked"
  | "idleCheckIn"
  | "translationFailed"
  | "retry"
  | "idlePrompt"
  | "idleClosing"
  | "mayAllahBless"
  | "offlineBadge"
  | "onlineBadge"
  | "offlineMessage"
  | "sessionEnded"
  | "startConversation";

export type StringKey = BaseKey | V12Key;

// Enumeration of language codes with a complete UI translation set.
export type FullLangCode =
  | "en"
  | "ar"
  | "bn"
  | "ur"
  | "es"
  | "fr"
  | "tr"
  | "fa"
  | "ps"
  | "bm";

const EN: Record<BaseKey, string> = {
  selectLanguage: "Select language",
  language: "Language",
  newChat: "New chat",
  close: "Close",
  showMore: "Show more",
  showLess: "Show less",
  more: "More",
  less: "Show less",
  suggestedQuestions: "Suggested questions",
  ask: "Ask your question...",
  send: "Send",
  speak: "Speak",
  type: "Type",
  errorGeneric: "Something went wrong. Please try again.",
  emptyChat: "How can I help you today?",
  confirmNewTitle: "Start a new conversation?",
  confirmNewDesc: "This will clear the current questions and answers from this chat.",
  cancel: "Cancel",
  startNewChat: "Start new chat",
  welcomeGreeting: "Assalamu Alaikum!",
  welcomeBody: "Welcome to Ask Miftah. How may I assist you today?",
  location: "Fort Collins, Colorado",
  kids: "Kids",
  kidsModeOn: "Kids Mode On",
  kidsModeOff: "Kids Mode Off",
  accessibility: "Accessibility",
  conversationSettings: "Conversation settings",
  closeSettings: "Close settings",
  done: "Done",
  largerText: "Larger text",
  highContrast: "High contrast",
  readAloud: "Read aloud",
  clearConversation: "Clear conversation",
  startNewConversation: "Start a new conversation",
  newChatStarted: "A new Ask Miftah conversation has started.",
  inactivityClosed:
    "JazakAllahu Khair for visiting Ask Miftah. May Allah bless you and grant you a wonderful day. If we can serve you better, we'd love to hear your feedback.",
  chatOfflineDefault: "Ask Miftah is currently offline.",
  chatMaintenanceDefault: "Ask Miftah is briefly offline for maintenance. Please try again soon.",
  tagline: "Connecting Communities",
  today: "Today",
  todaysFridayLunch: "Today's Friday Lunch",
  announcementLabel: "Announcement",
  disclaimer:
    "Miftah is not an Imam or scholar. For detailed religious guidance, please consult a qualified scholar or the ICFC Imam.",
  hijriEra: "AH",
  comingSoon: "Coming soon",
  languagesButton: "Languages",
  sqFirstVisit: "I'm visiting for the first time.",
  sqJumuahToday: "What time is Jumu'ah today?",
  sqJumuahThisFriday: "What time is Jumu'ah this Friday?",
  sqThisWeek: "What's happening this week?",
  sqVolunteer: "How can I volunteer?",
  sqAboutIslam: "Tell me about Islam.",
};

const AR: Record<BaseKey, string> = {
  selectLanguage: "اختر اللغة",
  language: "اللغة",
  newChat: "محادثة جديدة",
  close: "إغلاق",
  showMore: "عرض المزيد",
  showLess: "عرض أقل",
  more: "المزيد",
  less: "عرض أقل",
  suggestedQuestions: "أسئلة مقترحة",
  ask: "اكتب سؤالك...",
  send: "إرسال",
  speak: "تحدّث",
  type: "اكتب",
  errorGeneric: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
  emptyChat: "كيف يمكنني مساعدتك اليوم؟",
  confirmNewTitle: "بدء محادثة جديدة؟",
  confirmNewDesc: "سيؤدي ذلك إلى مسح الأسئلة والإجابات الحالية من هذه المحادثة.",
  cancel: "إلغاء",
  startNewChat: "ابدأ محادثة جديدة",
  welcomeGreeting: "السلام عليكم!",
  welcomeBody: "مرحبًا بك في «اسأل مِفتاح». كيف يمكنني مساعدتك اليوم؟",
  location: "فورت كولنز، كولورادو",
  kids: "الأطفال",
  kidsModeOn: "وضع الأطفال مفعّل",
  kidsModeOff: "وضع الأطفال متوقف",
  accessibility: "إمكانية الوصول",
  conversationSettings: "إعدادات المحادثة",
  closeSettings: "إغلاق الإعدادات",
  done: "تم",
  largerText: "نص أكبر",
  highContrast: "تباين عالٍ",
  readAloud: "قراءة بصوت عالٍ",
  clearConversation: "مسح المحادثة",
  startNewConversation: "بدء محادثة جديدة",
  newChatStarted: "بدأت محادثة جديدة مع «اسأل مِفتاح».",
  inactivityClosed:
    "جزاكم الله خيرًا لزيارتكم «اسأل مِفتاح». بارك الله فيكم ومنحكم يومًا طيبًا. إن كان بوسعنا خدمتكم بشكل أفضل، يسعدنا سماع ملاحظاتكم.",
  chatOfflineDefault: "«اسأل مِفتاح» غير متاح حاليًا.",
  chatMaintenanceDefault: "«اسأل مِفتاح» متوقف مؤقتًا للصيانة. يرجى المحاولة لاحقًا.",
  tagline: "مساعد مجتمع المركز الإسلامي في فورت كولينز",
  today: "اليوم",
  todaysFridayLunch: "غداء الجمعة اليوم",
  announcementLabel: "إعلان",
  disclaimer:
    "مِفتاح ليس إمامًا ولا عالِمًا. للحصول على توجيهات دينية مفصّلة، يُرجى استشارة عالِم مؤهَّل أو إمام ICFC.",
  hijriEra: "هـ",
  comingSoon: "قريبًا",
  languagesButton: "اللغات",
  sqFirstVisit: "أنا أزور المركز لأول مرة.",
  sqJumuahToday: "ما وقت صلاة الجمعة اليوم؟",
  sqJumuahThisFriday: "ما وقت صلاة الجمعة هذا الأسبوع؟",
  sqThisWeek: "ما الفعاليات المقامة هذا الأسبوع؟",
  sqVolunteer: "كيف يمكنني التطوع؟",
  sqAboutIslam: "حدثني عن الإسلام.",
};

const BN: Record<BaseKey, string> = {
  selectLanguage: "ভাষা নির্বাচন করুন",
  language: "ভাষা",
  newChat: "নতুন চ্যাট",
  close: "বন্ধ করুন",
  showMore: "আরও দেখুন",
  showLess: "কম দেখান",
  more: "আরও",
  less: "কম দেখান",
  suggestedQuestions: "প্রস্তাবিত প্রশ্ন",
  ask: "আপনার প্রশ্ন লিখুন...",
  send: "পাঠান",
  speak: "বলুন",
  type: "টাইপ করুন",
  errorGeneric: "কিছু ভুল হয়েছে। আবার চেষ্টা করুন।",
  emptyChat: "আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
  confirmNewTitle: "নতুন কথোপকথন শুরু করবেন?",
  confirmNewDesc: "এটি এই চ্যাটের বর্তমান প্রশ্ন ও উত্তরগুলি মুছে দেবে।",
  cancel: "বাতিল",
  startNewChat: "নতুন চ্যাট শুরু করুন",
  welcomeGreeting: "আসসালামু আলাইকুম!",
  welcomeBody: "আস্ক মিফতাহতে স্বাগতম। আজ আমি আপনাকে কীভাবে সহায়তা করতে পারি?",
  location: "ফোর্ট কলিন্স, কলোরাডো",
  kids: "শিশু",
  kidsModeOn: "শিশু মোড চালু",
  kidsModeOff: "শিশু মোড বন্ধ",
  accessibility: "সহজপ্রাপ্যতা",
  conversationSettings: "কথোপকথনের সেটিংস",
  closeSettings: "সেটিংস বন্ধ করুন",
  done: "সম্পন্ন",
  largerText: "বড় লেখা",
  highContrast: "উচ্চ কনট্রাস্ট",
  readAloud: "পড়ে শোনান",
  clearConversation: "কথোপকথন মুছুন",
  startNewConversation: "নতুন কথোপকথন শুরু করুন",
  newChatStarted: "একটি নতুন আস্ক মিফতাহ কথোপকথন শুরু হয়েছে।",
  inactivityClosed:
    "আস্ক মিফতাহ পরিদর্শনের জন্য জাযাকাল্লাহু খাইরান। আল্লাহ আপনাকে বরকত দিন এবং একটি সুন্দর দিন দান করুন। আমরা আরও ভালোভাবে আপনার সেবা করতে পারলে আপনার মতামত জানতে পেরে খুশি হব।",
  chatOfflineDefault: "আস্ক মিফতাহ এখন অফলাইনে আছে।",
  chatMaintenanceDefault:
    "আস্ক মিফতাহ রক্ষণাবেক্ষণের জন্য সাময়িকভাবে অফলাইনে আছে। অনুগ্রহ করে কিছুক্ষণ পরে আবার চেষ্টা করুন।",
  tagline: "ইসলামিক সেন্টার অব ফোর্ট কলিন্স কমিউনিটি সহায়ক",
  today: "আজ",
  todaysFridayLunch: "আজকের জুমার দুপুরের খাবার",
  announcementLabel: "ঘোষণা",
  disclaimer:
    "মিফতাহ কোনো ইমাম বা আলেম নন। বিস্তারিত ধর্মীয় নির্দেশনার জন্য অনুগ্রহ করে যোগ্য আলেম বা আইসিএফসি ইমামের সাথে পরামর্শ করুন।",
  hijriEra: "হিজরি",
  comingSoon: "শীঘ্রই আসছে",
  languagesButton: "ভাষা",
  sqFirstVisit: "আমি প্রথমবার আসছি।",
  sqJumuahToday: "আজ জুমার নামাজ কখন?",
  sqJumuahThisFriday: "এই শুক্রবার জুমার নামাজ কখন?",
  sqThisWeek: "এই সপ্তাহে কী কী কর্মসূচি আছে?",
  sqVolunteer: "আমি কীভাবে স্বেচ্ছাসেবক হতে পারি?",
  sqAboutIslam: "ইসলাম সম্পর্কে বলুন।",
};

const UR: Record<BaseKey, string> = {
  selectLanguage: "زبان منتخب کریں",
  language: "زبان",
  newChat: "نئی گفتگو",
  close: "بند کریں",
  showMore: "مزید دیکھیں",
  showLess: "کم دیکھیں",
  more: "مزید",
  less: "کم",
  suggestedQuestions: "تجویز کردہ سوالات",
  ask: "اپنا سوال لکھیں...",
  send: "بھیجیں",
  speak: "بولیں",
  type: "لکھیں",
  errorGeneric: "کچھ غلط ہو گیا۔ دوبارہ کوشش کریں۔",
  emptyChat: "میں آج آپ کی کیسے مدد کر سکتا ہوں؟",
  confirmNewTitle: "نئی گفتگو شروع کریں؟",
  confirmNewDesc: "اس سے اس چیٹ کے موجودہ سوالات اور جوابات صاف ہو جائیں گے۔",
  cancel: "منسوخ کریں",
  startNewChat: "نئی گفتگو شروع کریں",
  welcomeGreeting: "السلام علیکم!",
  welcomeBody: "آسک مِفتاح میں خوش آمدید۔ آج میں آپ کی کیسے مدد کر سکتا ہوں؟",
  location: "فورٹ کولنز، کولوراڈو",
  kids: "بچے",
  kidsModeOn: "بچوں کا موڈ آن",
  kidsModeOff: "بچوں کا موڈ آف",
  accessibility: "رسائی",
  conversationSettings: "گفتگو کی ترتیبات",
  closeSettings: "ترتیبات بند کریں",
  done: "مکمل",
  largerText: "بڑا متن",
  highContrast: "زیادہ کنٹراسٹ",
  readAloud: "بلند آواز میں پڑھیں",
  clearConversation: "گفتگو صاف کریں",
  startNewConversation: "نئی گفتگو شروع کریں",
  newChatStarted: "ایک نئی آسک مِفتاح گفتگو شروع ہو گئی ہے۔",
  inactivityClosed:
    "آسک مِفتاح تشریف لانے کے لیے جزاک اللہ خیر۔ اللہ آپ کو برکت دے اور آپ کا دن بہترین گزرے۔ اگر ہم آپ کی بہتر خدمت کر سکتے ہیں تو ہم آپ کی رائے سننا پسند کریں گے۔",
  chatOfflineDefault: "آسک مِفتاح اس وقت آف لائن ہے۔",
  chatMaintenanceDefault:
    "آسک مِفتاح دیکھ بھال کے لیے مختصر وقت کے لیے آف لائن ہے۔ براہ کرم کچھ دیر بعد کوشش کریں۔",
  tagline: "اسلامک سینٹر آف فورٹ کولنز کا کمیونٹی معاون",
  today: "آج",
  todaysFridayLunch: "آج کا جمعہ کا کھانا",
  announcementLabel: "اعلان",
  disclaimer:
    "مِفتاح کوئی امام یا عالم نہیں ہیں۔ تفصیلی دینی رہنمائی کے لیے براہ کرم کسی مستند عالم یا ICFC امام سے رجوع کریں۔",
  hijriEra: "ہجری",
  comingSoon: "جلد آ رہا ہے",
  languagesButton: "زبانیں",
  sqFirstVisit: "میں پہلی بار آ رہا ہوں۔",
  sqJumuahToday: "آج جمعہ کا وقت کیا ہے؟",
  sqJumuahThisFriday: "اس جمعہ کو نمازِ جمعہ کا وقت کیا ہے؟",
  sqThisWeek: "اس ہفتے کیا ہو رہا ہے؟",
  sqVolunteer: "میں کیسے رضاکارانہ خدمات انجام دے سکتا ہوں؟",
  sqAboutIslam: "اسلام کے بارے میں بتائیں۔",
};

const ES: Record<BaseKey, string> = {
  selectLanguage: "Seleccionar idioma",
  language: "Idioma",
  newChat: "Nuevo chat",
  close: "Cerrar",
  showMore: "Mostrar más",
  showLess: "Mostrar menos",
  more: "Más",
  less: "Menos",
  suggestedQuestions: "Preguntas sugeridas",
  ask: "Escribe tu pregunta...",
  send: "Enviar",
  speak: "Hablar",
  type: "Escribir",
  errorGeneric: "Algo salió mal. Por favor, inténtalo de nuevo.",
  emptyChat: "¿Cómo puedo ayudarte hoy?",
  confirmNewTitle: "¿Iniciar una nueva conversación?",
  confirmNewDesc: "Esto borrará las preguntas y respuestas actuales de este chat.",
  cancel: "Cancelar",
  startNewChat: "Iniciar nuevo chat",
  welcomeGreeting: "¡Assalamu Alaikum!",
  welcomeBody: "Bienvenido a Ask Miftah. ¿Cómo puedo ayudarte hoy?",
  location: "Fort Collins, Colorado",
  kids: "Niños",
  kidsModeOn: "Modo niños activado",
  kidsModeOff: "Modo niños desactivado",
  accessibility: "Accesibilidad",
  conversationSettings: "Ajustes de la conversación",
  closeSettings: "Cerrar ajustes",
  done: "Listo",
  largerText: "Texto más grande",
  highContrast: "Alto contraste",
  readAloud: "Leer en voz alta",
  clearConversation: "Borrar conversación",
  startNewConversation: "Iniciar una nueva conversación",
  newChatStarted: "Se ha iniciado una nueva conversación con Ask Miftah.",
  inactivityClosed:
    "JazakAllahu Khair por visitar Ask Miftah. Que Allah te bendiga y te conceda un día maravilloso. Si podemos servirte mejor, nos encantaría escuchar tus comentarios.",
  chatOfflineDefault: "Ask Miftah está fuera de línea actualmente.",
  chatMaintenanceDefault:
    "Ask Miftah está temporalmente fuera de línea por mantenimiento. Por favor, inténtalo pronto.",
  tagline: "Asistente comunitario del Centro Islámico de Fort Collins",
  today: "Hoy",
  todaysFridayLunch: "Almuerzo del viernes de hoy",
  announcementLabel: "Anuncio",
  disclaimer:
    "Miftah no es un Imam ni un erudito. Para orientación religiosa detallada, consulta a un erudito cualificado o al Imam del ICFC.",
  hijriEra: "H",
  comingSoon: "Próximamente",
  languagesButton: "Idiomas",
  sqFirstVisit: "Es mi primera visita.",
  sqJumuahToday: "¿A qué hora es la Yumu'ah hoy?",
  sqJumuahThisFriday: "¿A qué hora es la Yumu'ah este viernes?",
  sqThisWeek: "¿Qué eventos hay esta semana?",
  sqVolunteer: "¿Cómo puedo ser voluntario?",
  sqAboutIslam: "Cuéntame sobre el Islam.",
};

const FR: Record<BaseKey, string> = {
  selectLanguage: "Choisir la langue",
  language: "Langue",
  newChat: "Nouveau chat",
  close: "Fermer",
  showMore: "Afficher plus",
  showLess: "Afficher moins",
  more: "Plus",
  less: "Moins",
  suggestedQuestions: "Questions suggérées",
  ask: "Posez votre question...",
  send: "Envoyer",
  speak: "Parler",
  type: "Écrire",
  errorGeneric: "Une erreur s'est produite. Veuillez réessayer.",
  emptyChat: "Comment puis-je vous aider aujourd'hui ?",
  confirmNewTitle: "Démarrer une nouvelle conversation ?",
  confirmNewDesc: "Cela effacera les questions et réponses actuelles de ce chat.",
  cancel: "Annuler",
  startNewChat: "Démarrer un nouveau chat",
  welcomeGreeting: "Assalamu Alaikum !",
  welcomeBody: "Bienvenue sur Ask Miftah. Comment puis-je vous aider aujourd'hui ?",
  location: "Fort Collins, Colorado",
  kids: "Enfants",
  kidsModeOn: "Mode enfants activé",
  kidsModeOff: "Mode enfants désactivé",
  accessibility: "Accessibilité",
  conversationSettings: "Paramètres de la conversation",
  closeSettings: "Fermer les paramètres",
  done: "Terminé",
  largerText: "Texte plus grand",
  highContrast: "Contraste élevé",
  readAloud: "Lire à voix haute",
  clearConversation: "Effacer la conversation",
  startNewConversation: "Démarrer une nouvelle conversation",
  newChatStarted: "Une nouvelle conversation Ask Miftah a démarré.",
  inactivityClosed:
    "JazakAllahu Khair d'avoir visité Ask Miftah. Qu'Allah vous bénisse et vous accorde une excellente journée. Si nous pouvons mieux vous servir, nous serions ravis de recevoir vos commentaires.",
  chatOfflineDefault: "Ask Miftah est actuellement hors ligne.",
  chatMaintenanceDefault:
    "Ask Miftah est brièvement hors ligne pour maintenance. Veuillez réessayer bientôt.",
  tagline: "Assistant communautaire du Centre islamique de Fort Collins",
  today: "Aujourd'hui",
  todaysFridayLunch: "Déjeuner du vendredi d'aujourd'hui",
  announcementLabel: "Annonce",
  disclaimer:
    "Miftah n'est ni imam ni savant. Pour des conseils religieux détaillés, veuillez consulter un savant qualifié ou l'imam de l'ICFC.",
  hijriEra: "H",
  comingSoon: "Bientôt disponible",
  languagesButton: "Langues",
  sqFirstVisit: "Je viens pour la première fois.",
  sqJumuahToday: "À quelle heure est la Jumu'ah aujourd'hui ?",
  sqJumuahThisFriday: "À quelle heure est la Jumu'ah ce vendredi ?",
  sqThisWeek: "Quels sont les événements de cette semaine ?",
  sqVolunteer: "Comment puis-je être bénévole ?",
  sqAboutIslam: "Parlez-moi de l'Islam.",
};

const TR: Record<BaseKey, string> = {
  selectLanguage: "Dil seçin",
  language: "Dil",
  newChat: "Yeni sohbet",
  close: "Kapat",
  showMore: "Daha fazla göster",
  showLess: "Daha az göster",
  more: "Daha fazla",
  less: "Daha az",
  suggestedQuestions: "Önerilen sorular",
  ask: "Sorunuzu yazın...",
  send: "Gönder",
  speak: "Konuş",
  type: "Yaz",
  errorGeneric: "Bir şeyler ters gitti. Lütfen tekrar deneyin.",
  emptyChat: "Bugün size nasıl yardımcı olabilirim?",
  confirmNewTitle: "Yeni bir sohbet başlatılsın mı?",
  confirmNewDesc: "Bu, bu sohbetteki mevcut soruları ve cevapları temizleyecektir.",
  cancel: "İptal",
  startNewChat: "Yeni sohbet başlat",
  welcomeGreeting: "Esselamü aleyküm!",
  welcomeBody: "Ask Miftah'a hoş geldiniz. Bugün size nasıl yardımcı olabilirim?",
  location: "Fort Collins, Colorado",
  kids: "Çocuklar",
  kidsModeOn: "Çocuk Modu Açık",
  kidsModeOff: "Çocuk Modu Kapalı",
  accessibility: "Erişilebilirlik",
  conversationSettings: "Sohbet ayarları",
  closeSettings: "Ayarları kapat",
  done: "Tamam",
  largerText: "Daha büyük metin",
  highContrast: "Yüksek kontrast",
  readAloud: "Sesli oku",
  clearConversation: "Sohbeti temizle",
  startNewConversation: "Yeni bir sohbet başlat",
  newChatStarted: "Yeni bir Ask Miftah sohbeti başladı.",
  inactivityClosed:
    "Ask Miftah'ı ziyaret ettiğiniz için JazakAllahu Khair. Allah sizi mübarek kılsın ve size güzel bir gün nasip etsin. Size daha iyi hizmet edebilirsek, geri bildiriminizi duymaktan memnuniyet duyarız.",
  chatOfflineDefault: "Ask Miftah şu anda çevrimdışı.",
  chatMaintenanceDefault:
    "Ask Miftah bakım için kısa bir süreliğine çevrimdışı. Lütfen kısa süre sonra tekrar deneyin.",
  tagline: "Fort Collins İslam Merkezi toplum asistanı",
  today: "Bugün",
  todaysFridayLunch: "Bugünün Cuma Yemeği",
  announcementLabel: "Duyuru",
  disclaimer:
    "Miftah bir imam veya alim değildir. Ayrıntılı dini rehberlik için lütfen yetkin bir alime veya ICFC imamına danışın.",
  hijriEra: "H",
  comingSoon: "Yakında",
  languagesButton: "Diller",
  sqFirstVisit: "İlk kez ziyaret ediyorum.",
  sqJumuahToday: "Bugün Cuma namazı ne zaman?",
  sqJumuahThisFriday: "Bu Cuma, Cuma namazı ne zaman?",
  sqThisWeek: "Bu hafta neler oluyor?",
  sqVolunteer: "Nasıl gönüllü olabilirim?",
  sqAboutIslam: "Bana İslam'dan bahsedin.",
};

const FA: Record<BaseKey, string> = {
  selectLanguage: "انتخاب زبان",
  language: "زبان",
  newChat: "گفتگوی جدید",
  close: "بستن",
  showMore: "نمایش بیشتر",
  showLess: "نمایش کمتر",
  more: "بیشتر",
  less: "کمتر",
  suggestedQuestions: "پرسش‌های پیشنهادی",
  ask: "پرسش خود را بنویسید...",
  send: "ارسال",
  speak: "گفتار",
  type: "نوشتن",
  errorGeneric: "مشکلی پیش آمد. لطفاً دوباره تلاش کنید.",
  emptyChat: "امروز چگونه می‌توانم کمکتان کنم؟",
  confirmNewTitle: "گفتگوی جدید شروع شود؟",
  confirmNewDesc: "این کار پرسش‌ها و پاسخ‌های فعلی این گفتگو را پاک می‌کند.",
  cancel: "لغو",
  startNewChat: "شروع گفتگوی جدید",
  welcomeGreeting: "السلام علیکم!",
  welcomeBody: "به «اسک مِفتاح» خوش آمدید. امروز چگونه می‌توانم کمکتان کنم؟",
  location: "فورت کالینز، کلرادو",
  kids: "کودکان",
  kidsModeOn: "حالت کودکان فعال",
  kidsModeOff: "حالت کودکان غیرفعال",
  accessibility: "دسترس‌پذیری",
  conversationSettings: "تنظیمات گفتگو",
  closeSettings: "بستن تنظیمات",
  done: "انجام شد",
  largerText: "متن بزرگ‌تر",
  highContrast: "کنتراست بالا",
  readAloud: "خواندن با صدای بلند",
  clearConversation: "پاک کردن گفتگو",
  startNewConversation: "شروع گفتگوی جدید",
  newChatStarted: "یک گفتگوی جدید «اسک مِفتاح» آغاز شد.",
  inactivityClosed:
    "جزاک الله خیر برای بازدید از «اسک مِفتاح». خداوند به شما برکت دهد و روزی نیکو نصیبتان کند. اگر می‌توانیم بهتر به شما خدمت کنیم، خوشحال می‌شویم نظر شما را بشنویم.",
  chatOfflineDefault: "«اسک مِفتاح» در حال حاضر آفلاین است.",
  chatMaintenanceDefault:
    "«اسک مِفتاح» برای نگهداری کوتاه‌مدت آفلاین است. لطفاً به‌زودی دوباره تلاش کنید.",
  tagline: "دستیار جامعه مرکز اسلامی فورت کالینز",
  today: "امروز",
  todaysFridayLunch: "ناهار جمعه امروز",
  announcementLabel: "اطلاعیه",
  disclaimer:
    "مِفتاح امام یا عالم نیست. برای راهنمایی دینی مفصل لطفاً با یک عالم واجد شرایط یا امام ICFC مشورت کنید.",
  hijriEra: "ه.ق",
  comingSoon: "به‌زودی",
  languagesButton: "زبان‌ها",
  sqFirstVisit: "برای اولین بار به مرکز می‌آیم.",
  sqJumuahToday: "نماز جمعه امروز چه ساعتی است؟",
  sqJumuahThisFriday: "نماز جمعه این جمعه چه ساعتی است؟",
  sqThisWeek: "این هفته چه برنامه‌هایی برگزار می‌شود؟",
  sqVolunteer: "چگونه می‌توانم داوطلب شوم؟",
  sqAboutIslam: "درباره اسلام برایم بگویید.",
};

const PS: Record<BaseKey, string> = {
  selectLanguage: "ژبه وټاکئ",
  language: "ژبه",
  newChat: "نوې خبرې اترې",
  close: "بندول",
  showMore: "نور وګورئ",
  showLess: "لږ وګورئ",
  more: "نور",
  less: "لږ",
  suggestedQuestions: "وړاندیز شوې پوښتنې",
  ask: "خپله پوښتنه ولیکئ...",
  send: "لېږل",
  speak: "خبرې",
  type: "لیکل",
  errorGeneric: "یوه ستونزه رامنځته شوه. مهرباني وکړئ بیا هڅه وکړئ.",
  emptyChat: "نن څنګه کولی شم مرسته وکړم؟",
  confirmNewTitle: "نوې خبرې اترې پیل شي؟",
  confirmNewDesc: "دا به د دې خبرو اترو اوسنۍ پوښتنې او ځوابونه پاک کړي.",
  cancel: "لغوه",
  startNewChat: "نوې خبرې اترې پیل کړئ",
  welcomeGreeting: "السلام علیکم!",
  welcomeBody: "«اسک مفتاح» ته ښه راغلاست. نن څنګه کولی شم مرسته وکړم؟",
  location: "فورت کالینز، کولوراډو",
  kids: "ماشومان",
  kidsModeOn: "د ماشومانو حالت فعال",
  kidsModeOff: "د ماشومانو حالت غیرفعال",
  accessibility: "لاسرسی",
  conversationSettings: "د خبرو اترو تنظیمات",
  closeSettings: "تنظیمات بند کړئ",
  done: "بشپړ شو",
  largerText: "لوی متن",
  highContrast: "لوړ توپیر",
  readAloud: "په لوړ غږ لوستل",
  clearConversation: "خبرې اترې پاکې کړئ",
  startNewConversation: "نوې خبرې اترې پیل کړئ",
  newChatStarted: "د «اسک مفتاح» نوې خبرې اترې پیل شوې.",
  inactivityClosed:
    "د «اسک مفتاح» لیدنې لپاره جزاک الله خیر. الله دې تاسو ته برکت درکړي. که وکولی شو ښه خدمت وکړو، ستاسو نظر ته سترګې په لار یو.",
  chatOfflineDefault: "«اسک مفتاح» اوس مهال آفلاین دی.",
  chatMaintenanceDefault:
    "«اسک مفتاح» د لنډې ساتنې لپاره آفلاین دی. مهرباني وکړئ ډېر ژر بیا هڅه وکړئ.",
  tagline: "د فورت کالینز اسلامي مرکز ټولنیز مرستندوی",
  today: "نن",
  todaysFridayLunch: "د نن د جمعې غرمنۍ ډوډۍ",
  announcementLabel: "اعلان",
  disclaimer:
    "مفتاح امام یا عالم نه دی. د تفصيلي دیني لارښوونې لپاره مهرباني وکړئ له وړ عالم یا د ICFC له امام سره مشوره وکړئ.",
  hijriEra: "هـ",
  comingSoon: "ډېر ژر",
  languagesButton: "ژبې",
  sqFirstVisit: "زه لومړی ځل راځم.",
  sqJumuahToday: "نن د جمعې لمونځ څه وخت دی؟",
  sqJumuahThisFriday: "دا جمعه د جمعې لمونځ څه وخت دی؟",
  sqThisWeek: "دا اونۍ څه پېښېږي؟",
  sqVolunteer: "څنګه رضاکار کېدی شم؟",
  sqAboutIslam: "ما ته د اسلام په اړه ووایاست.",
};

const BM: Record<BaseKey, string> = {
  selectLanguage: "Kan sugandi",
  language: "Kan",
  newChat: "Baro kura",
  close: "A datugu",
  showMore: "Ka caman jira",
  showLess: "Ka dɔɔni jira",
  more: "Caman",
  less: "Dɔɔni",
  suggestedQuestions: "Ɲininkali laadilanw",
  ask: "I ka ɲininkali sɛbɛn...",
  send: "A ci",
  speak: "Kuma",
  type: "Sɛbɛnni",
  errorGeneric: "Fili dɔ kɛra. I ka segin ka a lajɛ.",
  emptyChat: "N bɛ se ka i dɛmɛ cogo di bi?",
  confirmNewTitle: "Baro kura ka daminɛ wa?",
  confirmNewDesc: "Nin bɛna nin baro ɲininkaliw ni jaabiw bɛɛ jɔsi.",
  cancel: "A dabila",
  startNewChat: "Baro kura daminɛ",
  welcomeGreeting: "Assalamo-Alaikom!",
  welcomeBody: "Aw bisimila Ask Miftah la. N bɛ se ka i dɛmɛ cogo di bi?",
  location: "Fort Collins, Colorado",
  kids: "Denmisɛnw",
  kidsModeOn: "Denmisɛnw cogoya bɛ baara la",
  kidsModeOff: "Denmisɛnw cogoya tɛ baara la",
  accessibility: "Sɔrɔli nɔgɔya",
  conversationSettings: "Baro labɛnw",
  closeSettings: "Labɛnw datugu",
  done: "A banna",
  largerText: "Sɛbɛnni belebele",
  highContrast: "Ɲɛnajɛ gɛlɛn",
  readAloud: "A kalan kan na",
  clearConversation: "Baro jɔsi",
  startNewConversation: "Baro kura daminɛ",
  newChatStarted: "Ask Miftah baro kura daminɛna.",
  inactivityClosed:
    "Jazak Allah Khairan i ka Ask Miftah bɔli la. Allah ka barika don i ye. N'an bɛ se ka baara ɲuman kɛ, an bɛ i hakilina makɔnɔ.",
  chatOfflineDefault: "Ask Miftah tɛ baara la sisan.",
  chatMaintenanceDefault: "Ask Miftah tɛ baara la ka labɛnni kɛ. I ka segin sɔɔni.",
  tagline: "Fort Collins Silamɛ Cɛntiri ka sigida dɛmɛbaga",
  today: "Bi",
  todaysFridayLunch: "Bi juma tilelafana",
  announcementLabel: "Lakalikan",
  disclaimer:
    "Miftah tɛ imamu wala karamɔgɔ ye. Diinɛ ladili kɛrɛnkɛrɛnnen kama, i ka baro kɛ karamɔgɔ ɲuman fɛ walima ICFC imamu fɛ.",
  hijriEra: "H",
  comingSoon: "Sɔɔni",
  languagesButton: "Kanw",
  sqFirstVisit: "Ne bɛ na yan siɲɛ fɔlɔ.",
  sqJumuahToday: "Bi juma seli bɛ waati jumɛn?",
  sqJumuahThisFriday: "Nin juma seli bɛ waati jumɛn?",
  sqThisWeek: "Mun bɛ kɛ nin dɔgɔkun in na?",
  sqVolunteer: "N bɛ se ka dɛmɛ di cogo di?",
  sqAboutIslam: "A fɔ n ye Silamɛya kan.",
};

// Typed dictionary: TypeScript will fail the build if any FullLangCode is
// missing or any StringKey is missing in a language's record.
const UI_STRINGS: Record<FullLangCode, Record<BaseKey, string>> = {
  en: EN,
  ar: AR,
  bn: BN,
  ur: UR,
  es: ES,
  fr: FR,
  tr: TR,
  fa: FA,
  ps: PS,
  bm: BM,
};

// ---------------------------------------------------------------------------
// Version 1.2 strings (A6, A12, A13, A15, A16).
//
// This table also OVERRIDES a few base strings so the new copy is applied in
// one place. Note "Assalamo-Alaikom" is deliberately identical in every
// language: it is the universal Muslim greeting (A4/A5/A10). Only the
// "Welcome ..." sentence is translated.
// ---------------------------------------------------------------------------
const GREETING = "Assalamo-Alaikom!";

type V12Table = Partial<Record<BaseKey, string>> & Record<V12Key, string>;

const V12_STRINGS: Record<FullLangCode, V12Table> = {
  en: {
    welcomeGreeting: GREETING,
    welcomeBody:
      "Welcome to Ask Miftah! Beyond thrilled you're here — what can I help you with today?",
    chooseLanguageTitle: "Choose your language",
    chooseLanguageBody: "Ask Miftah will use this language for the whole conversation.",
    continueLabel: "Continue",
    startConversation: "Start conversation",
    languageLocked: "Conversation language",
    idleCheckIn: "Are you still there?",
    translationFailed: "Couldn't switch the conversation language. Your conversation is safe.",
    retry: "Retry",
    idlePrompt: "Are you there? How can I help you today?",
    idleClosing: "May Allah bless your day — Jazak Allah Khair.",
    mayAllahBless: "May Allah bless your day!",
    offlineBadge: "Offline",
    onlineBadge: "Online",
    offlineMessage: "Ask Miftah is currently offline. Please try again later.",
    sessionEnded: "This Ask Miftah session has ended.",
  },
  ar: {
    welcomeGreeting: GREETING,
    welcomeBody: "مرحبًا بك في «اسأل مِفتاح»! سعداء جدًا بوجودك هنا — كيف يمكنني مساعدتك اليوم؟",
    chooseLanguageTitle: "اختر لغتك",
    chooseLanguageBody: "سيستخدم «اسأل مِفتاح» هذه اللغة طوال المحادثة.",
    continueLabel: "متابعة",
    startConversation: "ابدأ المحادثة",
    languageLocked: "لغة المحادثة",
    idleCheckIn: "هل ما زلت معنا؟",
    translationFailed: "تعذّر تغيير لغة المحادثة. محادثتك محفوظة.",
    retry: "إعادة المحاولة",
    idlePrompt: "هل أنت معنا؟ كيف يمكنني مساعدتك اليوم؟",
    idleClosing: "بارك الله في يومك — جزاك الله خيرًا.",
    mayAllahBless: "بارك الله في يومك!",
    offlineBadge: "غير متصل",
    onlineBadge: "متصل",
    offlineMessage: "«اسأل مِفتاح» غير متاح حاليًا. يرجى المحاولة لاحقًا.",
    sessionEnded: "انتهت جلسة «اسأل مِفتاح» هذه.",
  },
  bn: {
    welcomeGreeting: GREETING,
    welcomeBody:
      "আসক মিফতাহ-এ স্বাগতম! আপনি এসেছেন বলে আমরা ভীষণ আনন্দিত — আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
    chooseLanguageTitle: "আপনার ভাষা বেছে নিন",
    chooseLanguageBody: "পুরো কথোপকথনে আসক মিফতাহ এই ভাষাটিই ব্যবহার করবে।",
    continueLabel: "এগিয়ে যান",
    startConversation: "কথোপকথন শুরু করুন",
    languageLocked: "কথোপকথনের ভাষা",
    idleCheckIn: "আপনি কি এখনও আছেন?",
    translationFailed: "কথোপকথনের ভাষা পরিবর্তন করা যায়নি। আপনার কথোপকথন সুরক্ষিত আছে।",
    retry: "আবার চেষ্টা করুন",
    idlePrompt: "আপনি কি আছেন? আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
    idleClosing: "আল্লাহ আপনার দিনটি বরকতময় করুন — জাযাকাল্লাহু খাইরান।",
    mayAllahBless: "আল্লাহ আপনার দিনটি বরকতময় করুন!",
    offlineBadge: "অফলাইন",
    onlineBadge: "অনলাইন",
    offlineMessage: "আসক মিফতাহ এই মুহূর্তে অফলাইন রয়েছে। অনুগ্রহ করে পরে আবার চেষ্টা করুন।",
    sessionEnded: "এই আসক মিফতাহ সেশনটি শেষ হয়েছে।",
  },
  ur: {
    welcomeGreeting: GREETING,
    welcomeBody:
      "آسک مفتاح میں خوش آمدید! آپ کی آمد پر ہمیں بے حد خوشی ہے — آج میں آپ کی کیا مدد کر سکتا ہوں؟",
    chooseLanguageTitle: "اپنی زبان منتخب کریں",
    chooseLanguageBody: "آسک مفتاح پوری گفتگو میں یہی زبان استعمال کرے گا۔",
    continueLabel: "جاری رکھیں",
    startConversation: "گفتگو شروع کریں",
    languageLocked: "گفتگو کی زبان",
    idleCheckIn: "کیا آپ ابھی موجود ہیں؟",
    translationFailed: "گفتگو کی زبان تبدیل نہیں ہو سکی۔ آپ کی گفتگو محفوظ ہے۔",
    retry: "دوبارہ کوشش کریں",
    idlePrompt: "کیا آپ موجود ہیں؟ آج میں آپ کی کیا مدد کر سکتا ہوں؟",
    idleClosing: "اللہ آپ کا دن بابرکت کرے — جزاک اللہ خیراً۔",
    mayAllahBless: "اللہ آپ کا دن بابرکت کرے!",
    offlineBadge: "آف لائن",
    onlineBadge: "آن لائن",
    offlineMessage: "آسک مفتاح اس وقت آف لائن ہے۔ براہِ کرم بعد میں دوبارہ کوشش کریں۔",
    sessionEnded: "یہ آسک مفتاح سیشن ختم ہو گیا ہے۔",
  },
  es: {
    welcomeGreeting: GREETING,
    welcomeBody:
      "¡Bienvenido a Ask Miftah! Nos alegra muchísimo que estés aquí — ¿en qué puedo ayudarte hoy?",
    chooseLanguageTitle: "Elige tu idioma",
    chooseLanguageBody: "Ask Miftah usará este idioma durante toda la conversación.",
    continueLabel: "Continuar",
    startConversation: "Iniciar conversación",
    languageLocked: "Idioma de la conversación",
    idleCheckIn: "¿Sigues ahí?",
    translationFailed: "No se pudo cambiar el idioma de la conversación. Tu conversación está a salvo.",
    retry: "Reintentar",
    idlePrompt: "¿Estás ahí? ¿En qué puedo ayudarte hoy?",
    idleClosing: "Que Allah bendiga tu día — Jazak Allah Khair.",
    mayAllahBless: "¡Que Allah bendiga tu día!",
    offlineBadge: "Sin conexión",
    onlineBadge: "En línea",
    offlineMessage: "Ask Miftah no está disponible en este momento. Inténtalo de nuevo más tarde.",
    sessionEnded: "Esta sesión de Ask Miftah ha finalizado.",
  },
  fr: {
    welcomeGreeting: GREETING,
    welcomeBody:
      "Bienvenue sur Ask Miftah ! Nous sommes ravis de vous accueillir — comment puis-je vous aider aujourd'hui ?",
    chooseLanguageTitle: "Choisissez votre langue",
    chooseLanguageBody: "Ask Miftah utilisera cette langue pendant toute la conversation.",
    continueLabel: "Continuer",
    startConversation: "Démarrer la conversation",
    languageLocked: "Langue de la conversation",
    idleCheckIn: "Êtes-vous toujours là ?",
    translationFailed: "Impossible de changer la langue de la conversation. Votre conversation est préservée.",
    retry: "Réessayer",
    idlePrompt: "Êtes-vous là ? Comment puis-je vous aider aujourd'hui ?",
    idleClosing: "Qu'Allah bénisse votre journée — Jazak Allah Khair.",
    mayAllahBless: "Qu'Allah bénisse votre journée !",
    offlineBadge: "Hors ligne",
    onlineBadge: "En ligne",
    offlineMessage: "Ask Miftah est actuellement hors ligne. Veuillez réessayer plus tard.",
    sessionEnded: "Cette session Ask Miftah est terminée.",
  },
  tr: {
    welcomeGreeting: GREETING,
    welcomeBody:
      "Ask Miftah'a hoş geldiniz! Burada olmanıza çok sevindik — bugün size nasıl yardımcı olabilirim?",
    chooseLanguageTitle: "Dilinizi seçin",
    chooseLanguageBody: "Ask Miftah tüm sohbet boyunca bu dili kullanacaktır.",
    continueLabel: "Devam et",
    startConversation: "Sohbeti başlat",
    languageLocked: "Sohbet dili",
    idleCheckIn: "Hâlâ orada mısınız?",
    translationFailed: "Sohbet dili değiştirilemedi. Sohbetiniz korunuyor.",
    retry: "Tekrar dene",
    idlePrompt: "Orada mısınız? Bugün size nasıl yardımcı olabilirim?",
    idleClosing: "Allah gününüzü bereketli kılsın — Jazak Allah Khair.",
    mayAllahBless: "Allah gününüzü bereketli kılsın!",
    offlineBadge: "Çevrimdışı",
    onlineBadge: "Çevrimiçi",
    offlineMessage: "Ask Miftah şu anda çevrimdışı. Lütfen daha sonra tekrar deneyin.",
    sessionEnded: "Bu Ask Miftah oturumu sona erdi.",
  },
  fa: {
    welcomeGreeting: GREETING,
    welcomeBody:
      "به «اسک مفتاح» خوش آمدید! از حضور شما بسیار خوشحالیم — امروز چطور می‌توانم کمکتان کنم؟",
    chooseLanguageTitle: "زبان خود را انتخاب کنید",
    chooseLanguageBody: "«اسک مفتاح» در تمام گفت‌وگو از همین زبان استفاده خواهد کرد.",
    continueLabel: "ادامه",
    startConversation: "شروع گفت‌وگو",
    languageLocked: "زبان گفت‌وگو",
    idleCheckIn: "هنوز آنجا هستید؟",
    translationFailed: "زبان گفتگو تغییر نکرد. گفتگوی شما محفوظ است.",
    retry: "تلاش دوباره",
    idlePrompt: "آنجا هستید؟ امروز چطور می‌توانم کمکتان کنم؟",
    idleClosing: "خداوند روزتان را برکت دهد — جزاک الله خیراً.",
    mayAllahBless: "خداوند روزتان را برکت دهد!",
    offlineBadge: "آفلاین",
    onlineBadge: "آنلاین",
    offlineMessage: "«اسک مفتاح» در حال حاضر آفلاین است. لطفاً بعداً دوباره تلاش کنید.",
    sessionEnded: "این نشست «اسک مفتاح» به پایان رسید.",
  },
  ps: {
    welcomeGreeting: GREETING,
    welcomeBody: "«اسک مفتاح» ته ښه راغلاست! ستاسو په راتګ ډېر خوښ یو — نن څنګه مرسته وکړم؟",
    chooseLanguageTitle: "خپله ژبه وټاکئ",
    chooseLanguageBody: "«اسک مفتاح» به د ټولې خبرې اترې لپاره همدا ژبه وکاروي.",
    continueLabel: "دوام",
    startConversation: "خبرې اترې پیل کړئ",
    languageLocked: "د خبرو اترو ژبه",
    idleCheckIn: "ایا لا هم دلته یاست؟",
    translationFailed: "د خبرو اترو ژبه بدله نه شوه. ستاسو خبرې اترې خوندي دي.",
    retry: "بیا هڅه",
    idlePrompt: "ایا دلته یاست؟ نن څنګه کولی شم مرسته وکړم؟",
    idleClosing: "الله دې ستاسو ورځ برکتي کړي — جزاک الله خیر.",
    mayAllahBless: "الله دې ستاسو ورځ برکتي کړي!",
    offlineBadge: "آفلاین",
    onlineBadge: "آنلاین",
    offlineMessage: "«اسک مفتاح» اوس مهال آفلاین دی. مهرباني وکړئ وروسته بیا هڅه وکړئ.",
    sessionEnded: "د «اسک مفتاح» دا ناسته پای ته ورسېده.",
  },
  bm: {
    welcomeGreeting: GREETING,
    welcomeBody: "Aw bisimila Ask Miftah la! An nisɔndiyalen don i ka nali la — n bɛ se ka i dɛmɛ cogo di bi?",
    chooseLanguageTitle: "I ka kan sugandi",
    chooseLanguageBody: "Ask Miftah bɛna nin kan in kɛ baro bɛɛ la.",
    continueLabel: "Taa ɲɛ",
    startConversation: "Baro daminɛ",
    languageLocked: "Baro kan",
    idleCheckIn: "I bɛ yen halibi wa?",
    translationFailed: "Baro kan ma se ka yɛlɛma. I ka baro bɛ lakana.",
    retry: "Segin ka a lajɛ",
    idlePrompt: "I bɛ yen wa? N bɛ se ka i dɛmɛ cogo di bi?",
    idleClosing: "Allah ka i ka don duman kɛ — Jazak Allah Khair.",
    mayAllahBless: "Allah ka barika don i ka don na!",
    offlineBadge: "A tɛ baara la",
    onlineBadge: "A bɛ baara la",
    offlineMessage: "Ask Miftah tɛ baara la sisan. I ka segin kɔfɛ.",
    sessionEnded: "Nin Ask Miftah baro banna.",
  },
};

// Runtime completeness check — matches the compile-time type but also guards
// against manual edits that widen the type. Throws at module load in dev.
export const FULL_UI_LANGS = [
  "en",
  "ar",
  "bn",
  "ur",
  "es",
  "fr",
  "tr",
  "fa",
  "ps",
  "bm",
] as const satisfies readonly FullLangCode[];

const REQUIRED_KEYS: readonly BaseKey[] = Object.keys(EN) as BaseKey[];
for (const code of FULL_UI_LANGS) {
  const dict = UI_STRINGS[code];
  for (const key of REQUIRED_KEYS) {
    if (typeof dict[key] !== "string" || dict[key].length === 0) {
      throw new Error(`[miftah-i18n] Missing translation "${key}" for language "${code}"`);
    }
  }
}

export function hasFullUI(code: LangCode): code is FullLangCode {
  return (FULL_UI_LANGS as readonly string[]).includes(code);
}

// Resolve the language actually used for interface chrome. Unknown or coming
// soon codes collapse to English (they cannot be selected in the UI).
export function effectiveUiLang(code: LangCode): FullLangCode {
  return hasFullUI(code) ? code : "en";
}

export function t(code: LangCode, key: StringKey): string {
  const ui = effectiveUiLang(code);
  if (key === "welcomeGreeting") return GREETINGS[ui];
  if (key === "tagline") return TAGLINES[ui];
  const v12 = V12_STRINGS[ui] as Record<string, string | undefined>;
  return v12[key] ?? (UI_STRINGS[ui] as Record<string, string>)[key];
}

// A4/A10 — the Islamic greeting rendered in each language's own script.
const GREETINGS: Record<FullLangCode, string> = {
  en: "Assalamo-Alaikom!",
  ar: "السلام عليكم!",
  bn: "আসসালামু আলাইকুম!",
  ur: "السلام علیکم!",
  es: "Assalamo-Alaikom!",
  fr: "Assalamo-Alaikom!",
  tr: "Selamün Aleyküm!",
  fa: "السلام علیکم!",
  ps: "السلام علیکم!",
  bm: "Assalamo-Alaikom!",
};

// The Ask Miftah tagline — always a translation of "Connecting Communities".
const TAGLINES: Record<FullLangCode, string> = {
  en: "Connecting Communities",
  ar: "نَربط المجتمعات",
  bn: "সম্প্রদায়কে সংযুক্ত করা",
  ur: "کمیونٹیز کو جوڑنا",
  es: "Conectando comunidades",
  fr: "Relier les communautés",
  tr: "Toplulukları Birleştiriyoruz",
  fa: "پیوند دادن جوامع",
  ps: "ټولنې سره نښلول",
  bm: "Sigidaw jɛɲɔgɔnya",
};

// BCP-47 locale used for Intl date/number formatting per UI language.
const UI_LOCALE: Record<FullLangCode, string> = {
  en: "en-US",
  ar: "ar",
  bn: "bn-BD",
  ur: "ur-PK",
  es: "es-ES",
  fr: "fr-FR",
  tr: "tr-TR",
  fa: "fa-IR",
  ps: "ps-AF",
  bm: "bm",
};
export function uiLocale(code: LangCode): string {
  return UI_LOCALE[effectiveUiLang(code)];
}

// Returns "Fri" when today is Friday in Fort Collins (America/Denver), otherwise
// the local weekday abbreviation. Used to choose the Jumu'ah suggestion wording.
function isFridayInFortCollins(): boolean {
  try {
    const weekday = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Denver",
      weekday: "short",
    }).format(new Date());
    return weekday === "Fri";
  } catch {
    return new Date().getDay() === 5;
  }
}

const MORE_SUGGESTED_QUESTIONS: Record<FullLangCode, string[]> = {
  en: [
    "Volunteer",
    "Nikah services",
    "Janazah services",
    "Parking",
    "New Muslim resources",
    "Family programs",
    "Youth programs",
    "Sisters' programs",
    "Community services",
  ],
  ar: [
    "التطوع",
    "خدمات النكاح",
    "خدمات الجنازة",
    "مواقف السيارات",
    "موارد للمسلمين الجدد",
    "برامج الأسرة",
    "برامج الشباب",
    "برامج الأخوات",
    "خدمات المجتمع",
  ],
  bn: [
    "স্বেচ্ছাসেবা",
    "নিকাহ সেবা",
    "জানাজা সেবা",
    "পার্কিং",
    "নতুন মুসলিমদের সহায়তা",
    "পরিবারের কর্মসূচি",
    "যুব কর্মসূচি",
    "বোনদের কর্মসূচি",
    "কমিউনিটি সেবা",
  ],
  ur: [
    "رضاکارانہ خدمات",
    "نکاح خدمات",
    "جنازہ خدمات",
    "پارکنگ",
    "نئے مسلمانوں کے وسائل",
    "خاندانی پروگرام",
    "نوجوانوں کے پروگرام",
    "بہنوں کے پروگرام",
    "کمیونٹی خدمات",
  ],
  es: [
    "Voluntariado",
    "Servicios de Nikah",
    "Servicios de Janazah",
    "Estacionamiento",
    "Recursos para nuevos musulmanes",
    "Programas familiares",
    "Programas juveniles",
    "Programas para hermanas",
    "Servicios comunitarios",
  ],
  fr: [
    "Bénévolat",
    "Services de Nikah",
    "Services de Janazah",
    "Stationnement",
    "Ressources pour nouveaux musulmans",
    "Programmes familiaux",
    "Programmes jeunesse",
    "Programmes des sœurs",
    "Services communautaires",
  ],
  tr: [
    "Gönüllülük",
    "Nikah hizmetleri",
    "Cenaze hizmetleri",
    "Otopark",
    "Yeni Müslüman kaynakları",
    "Aile programları",
    "Gençlik programları",
    "Kız kardeşler programları",
    "Topluluk hizmetleri",
  ],
  fa: [
    "داوطلبی",
    "خدمات نکاح",
    "خدمات جنازه",
    "پارکینگ",
    "منابع برای مسلمانان تازه",
    "برنامه‌های خانوادگی",
    "برنامه‌های جوانان",
    "برنامه‌های خواهران",
    "خدمات جامعه",
  ],
  ps: [
    "رضاکارتوب",
    "د نکاح خدمتونه",
    "د جنازې خدمتونه",
    "پارکینګ",
    "د نویو مسلمانانو سرچینې",
    "کورنۍ پروګرامونه",
    "د ځوانانو پروګرامونه",
    "د خویندو پروګرامونه",
    "ټولنیز خدمتونه",
  ],
  bm: [
    "Dɛmɛbaga",
    "Nikah baaraw",
    "Janazah baaraw",
    "Mobili jɔyɔrɔ",
    "Silamɛ kuraw dɛmɛ",
    "Denbaya poroguramuw",
    "Kamalenw poroguramuw",
    "Musow poroguramuw",
    "Sigida baaraw",
  ],
};

export function getSuggestedQuestions(code: LangCode): string[] {
  const ui = effectiveUiLang(code);
  const jumuahKey: StringKey = isFridayInFortCollins() ? "sqJumuahToday" : "sqJumuahThisFriday";
  return [
    t(ui, "sqFirstVisit"),
    t(ui, jumuahKey),
    t(ui, "sqThisWeek"),
    t(ui, "sqVolunteer"),
    t(ui, "sqAboutIslam"),
  ];
}

export function getMoreSuggestedQuestions(code: LangCode): string[] {
  return MORE_SUGGESTED_QUESTIONS[effectiveUiLang(code)];
}

export const LANG_STORAGE_KEY = "miftah:lang";
export const LANG_CUSTOM_STORAGE_KEY = "miftah:lang:other";
export const LANG_SELECTED_STORAGE_KEY = "miftah:lang-selected";
export const LANG_CHANGE_EVENT = "miftah:lang-change";

// Only fully-translated codes may hydrate from storage. Stale codes (including
// the deprecated "other" custom entry or a coming-soon language previously
// stored) collapse to English so the interface never renders mixed languages.
export function loadStoredLang(): { code: LangCode; customLabel: string; explicit: boolean } {
  if (typeof window === "undefined") return { code: "en", customLabel: "", explicit: false };
  try {
    const v = window.localStorage.getItem(LANG_STORAGE_KEY);
    const flag = window.localStorage.getItem(LANG_SELECTED_STORAGE_KEY) === "true";
    if (v && hasFullUI(v) && flag) return { code: v, customLabel: "", explicit: true };
    // Invalid or non-explicit — clear stale keys so we surface "Languages".
    if (v && !hasFullUI(v)) window.localStorage.removeItem(LANG_STORAGE_KEY);
    if (!v || !flag) window.localStorage.removeItem(LANG_SELECTED_STORAGE_KEY);
  } catch {
    /* noop */
  }
  return { code: "en", customLabel: "", explicit: false };
}

export function hasExplicitLanguageSelection(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return (
      window.localStorage.getItem(LANG_SELECTED_STORAGE_KEY) === "true" &&
      hasFullUI(window.localStorage.getItem(LANG_STORAGE_KEY) ?? "")
    );
  } catch {
    return false;
  }
}

export function storeLang(code: LangCode, customLabel?: string) {
  if (typeof window === "undefined") return;
  try {
    const safe: FullLangCode = hasFullUI(code) ? code : "en";
    window.localStorage.setItem(LANG_STORAGE_KEY, safe);
    window.localStorage.setItem(LANG_SELECTED_STORAGE_KEY, "true");
    if (safe !== code) window.localStorage.removeItem(LANG_CUSTOM_STORAGE_KEY);
    window.dispatchEvent(
      new CustomEvent(LANG_CHANGE_EVENT, { detail: { code: safe, customLabel, explicit: true } }),
    );
  } catch {
    /* noop */
  }
}
