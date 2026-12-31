// Ask Miftah — approved rotating Islamic farewell library.
//
// Every farewell message body is stored WITHOUT the closing phrase; the caller
// appends "Jazak Allah Khairan." (in the language's own script) as the very
// last line. Nothing is ever rendered after it.

import type { FullLangCode } from "./miftah-i18n";

/** Universal Islamic closing phrase, in the script of the selected language. */
export const JAZAK_ALLAH_KHAIR = "Jazak Allah Khairan.";

const JAZAK_BY_LANG: Record<FullLangCode, string> = {
  en: "Jazak Allah Khairan.",
  ar: "جزاك الله خيرًا.",
  bn: "জাযাকাল্লাহু খাইরান।",
  ur: "جزاک اللہ خیراً۔",
  es: "Jazak Allah Khairan.",
  fr: "Jazak Allah Khairan.",
  tr: "Cezâkallâhu hayran.",
  fa: "جزاک الله خیراً.",
  ps: "جزاک الله خیراً.",
  bm: "Jazak Allah Khairan.",
};

export function jazakAllah(code: FullLangCode): string {
  return JAZAK_BY_LANG[code] ?? JAZAK_BY_LANG.en;
}

/** The approved rotating farewell library (10 entries per language). */
export const FAREWELL_MESSAGES: Record<FullLangCode, string[]> = {
  en: [
    "I hope you were able to find the answer you were looking for. May Allah (SWT) bless you. Feel free to return anytime.",
    "May Allah (SWT) make your day full of barakah. I'll be here whenever you need me.",
    "May Allah (SWT) increase you in beneficial knowledge. Come back anytime.",
    "If you have any questions, Insha'Allah, I'll be here.",
    "May Allah (SWT) guide us all to what is best. Feel free to return anytime.",
    "If your next question arrives before you do, I'll tell it to wait! 😊",
    "I'll keep the virtual door open for you. May Allah (SWT) bless you.",
    "May Allah (SWT) reward you with goodness. I'll be here whenever you need assistance.",
    "Until next time, may Allah (SWT) grant you peace, blessings, and ease.",
    "Go with Allah's blessings, and if another question comes to mind, I'll be here waiting.",
  ],
  ar: [
    "أرجو أن تكون قد وجدت الإجابة التي تبحث عنها. بارك الله (سبحانه وتعالى) فيك. عد في أي وقت.",
    "جعل الله (سبحانه وتعالى) يومك مليئًا بالبركة. سأكون هنا كلما احتجت إليّ.",
    "زادك الله (سبحانه وتعالى) علمًا نافعًا. عد متى شئت.",
    "إن كان لديك أي سؤال، إن شاء الله سأكون هنا.",
    "هدانا الله (سبحانه وتعالى) جميعًا إلى ما فيه خير. عد في أي وقت.",
    "إن وصل سؤالك التالي قبلك، فسأطلب منه الانتظار! 😊",
    "سأترك الباب مفتوحًا لك دائمًا. بارك الله (سبحانه وتعالى) فيك.",
    "جزاك الله (سبحانه وتعالى) خيرًا. سأكون هنا كلما احتجت إلى المساعدة.",
    "إلى اللقاء، أسأل الله (سبحانه وتعالى) أن يرزقك السكينة والبركة واليسر.",
    "امضِ ببركة الله، وإن خطر لك سؤال آخر فسأكون في انتظارك.",
  ],
  bn: [
    "আশা করি আপনি আপনার কাঙ্ক্ষিত উত্তরটি পেয়েছেন। আল্লাহ (সুবহানাহু ওয়া তাআলা) আপনাকে বরকত দান করুন। যেকোনো সময় ফিরে আসুন।",
    "আল্লাহ (সুবহানাহু ওয়া তাআলা) আপনার দিনটি বরকতে পূর্ণ করুন। যখনই প্রয়োজন, আমি এখানেই থাকব।",
    "আল্লাহ (সুবহানাহু ওয়া তাআলা) আপনার উপকারী জ্ঞান বাড়িয়ে দিন। যেকোনো সময় ফিরে আসুন।",
    "কোনো প্রশ্ন থাকলে, ইনশাআল্লাহ আমি এখানেই থাকব।",
    "আল্লাহ (সুবহানাহু ওয়া তাআলা) আমাদের সবাইকে কল্যাণের পথ দেখান। যেকোনো সময় ফিরে আসুন।",
    "আপনার পরের প্রশ্নটি যদি আপনার আগেই চলে আসে, আমি তাকে অপেক্ষা করতে বলব! 😊",
    "আপনার জন্য দরজা সবসময় খোলা রাখব। আল্লাহ (সুবহানাহু ওয়া তাআলা) আপনাকে বরকত দিন।",
    "আল্লাহ (সুবহানাহু ওয়া তাআলা) আপনাকে উত্তম প্রতিদান দিন। সাহায্যের প্রয়োজন হলেই আমি এখানে আছি।",
    "পরবর্তী সাক্ষাৎ পর্যন্ত, আল্লাহ (সুবহানাহু ওয়া তাআলা) আপনাকে শান্তি, বরকত ও সহজতা দান করুন।",
    "আল্লাহর বরকত সঙ্গে নিয়ে যান, আর আরেকটি প্রশ্ন মনে এলে আমি অপেক্ষায় থাকব।",
  ],
  ur: [
    "امید ہے آپ کو اپنے سوال کا جواب مل گیا ہوگا۔ اللہ (سبحانہ و تعالیٰ) آپ کو برکت دے۔ جب چاہیں واپس آئیں۔",
    "اللہ (سبحانہ و تعالیٰ) آپ کا دن برکتوں سے بھر دے۔ جب بھی ضرورت ہو، میں یہیں ہوں۔",
    "اللہ (سبحانہ و تعالیٰ) آپ کے نفع بخش علم میں اضافہ فرمائے۔ جب چاہیں تشریف لائیں۔",
    "اگر کوئی سوال ہو تو ان شاء اللہ میں یہیں موجود ہوں گا۔",
    "اللہ (سبحانہ و تعالیٰ) ہم سب کو بہترین راہ دکھائے۔ جب چاہیں واپس آئیں۔",
    "اگر آپ کا اگلا سوال آپ سے پہلے آ گیا تو میں اُسے انتظار کرنے کو کہوں گا! 😊",
    "آپ کے لیے دروازہ ہمیشہ کھلا رہے گا۔ اللہ (سبحانہ و تعالیٰ) آپ کو برکت دے۔",
    "اللہ (سبحانہ و تعالیٰ) آپ کو بہترین اجر دے۔ جب بھی مدد درکار ہو، میں حاضر ہوں۔",
    "اگلی ملاقات تک، اللہ (سبحانہ و تعالیٰ) آپ کو سکون، برکت اور آسانی عطا فرمائے۔",
    "اللہ کی برکتوں کے ساتھ جائیں، اور اگر کوئی اور سوال ذہن میں آئے تو میں منتظر رہوں گا۔",
  ],
  es: [
    "Espero que hayas encontrado la respuesta que buscabas. Que Allah (SWT) te bendiga. Vuelve cuando quieras.",
    "Que Allah (SWT) llene tu día de barakah. Estaré aquí siempre que me necesites.",
    "Que Allah (SWT) aumente tu conocimiento beneficioso. Vuelve cuando quieras.",
    "Si tienes alguna pregunta, Insha'Allah estaré aquí.",
    "Que Allah (SWT) nos guíe a todos hacia lo mejor. Vuelve cuando quieras.",
    "Si tu próxima pregunta llega antes que tú, le diré que espere. 😊",
    "Mantendré la puerta abierta para ti. Que Allah (SWT) te bendiga.",
    "Que Allah (SWT) te recompense con el bien. Estaré aquí cuando necesites ayuda.",
    "Hasta la próxima, que Allah (SWT) te conceda paz, bendiciones y facilidad.",
    "Ve con las bendiciones de Allah, y si te surge otra pregunta, aquí estaré esperando.",
  ],
  fr: [
    "J'espère que vous avez trouvé la réponse que vous cherchiez. Qu'Allah (SWT) vous bénisse. Revenez quand vous voulez.",
    "Qu'Allah (SWT) remplisse votre journée de barakah. Je serai là dès que vous aurez besoin de moi.",
    "Qu'Allah (SWT) augmente votre science utile. Revenez quand vous le souhaitez.",
    "Si vous avez des questions, Insha'Allah je serai là.",
    "Qu'Allah (SWT) nous guide tous vers ce qui est meilleur. Revenez quand vous voulez.",
    "Si votre prochaine question arrive avant vous, je lui dirai de patienter ! 😊",
    "Je garde la porte ouverte pour vous. Qu'Allah (SWT) vous bénisse.",
    "Qu'Allah (SWT) vous récompense en bien. Je serai là chaque fois que vous aurez besoin d'aide.",
    "À la prochaine, qu'Allah (SWT) vous accorde paix, bénédictions et facilité.",
    "Partez avec les bénédictions d'Allah, et si une autre question vous vient, je vous attendrai.",
  ],
  tr: [
    "Umarım aradığınız cevabı bulabilmişsinizdir. Allah (CC) sizi mübarek kılsın. İstediğiniz zaman geri dönün.",
    "Allah (CC) gününüzü bereketle doldursun. İhtiyacınız olduğunda burada olacağım.",
    "Allah (CC) faydalı ilminizi artırsın. Dilediğiniz zaman tekrar gelin.",
    "Sorularınız olursa, inşallah burada olacağım.",
    "Allah (CC) hepimizi hayırlı olana iletsin. İstediğiniz zaman dönebilirsiniz.",
    "Bir sonraki sorunuz sizden önce gelirse, ona beklemesini söylerim! 😊",
    "Kapıyı sizin için açık tutacağım. Allah (CC) sizi mübarek kılsın.",
    "Allah (CC) sizi hayırla mükâfatlandırsın. Yardıma ihtiyacınız olduğunda buradayım.",
    "Bir sonraki görüşmeye kadar, Allah (CC) size huzur, bereket ve kolaylık versin.",
    "Allah'ın bereketiyle gidin; başka bir soru aklınıza gelirse burada bekliyor olacağım.",
  ],
  fa: [
    "امیدوارم پاسخی را که به دنبالش بودید یافته باشید. خداوند (سبحانه و تعالی) به شما برکت دهد. هر وقت خواستید بازگردید.",
    "خداوند (سبحانه و تعالی) روزتان را پر از برکت کند. هر زمان نیاز داشتید اینجا هستم.",
    "خداوند (سبحانه و تعالی) بر دانش سودمند شما بیفزاید. هر وقت خواستید بازگردید.",
    "اگر پرسشی داشتید، ان‌شاءالله اینجا خواهم بود.",
    "خداوند (سبحانه و تعالی) همه ما را به بهترین راه هدایت کند. هر وقت خواستید بازگردید.",
    "اگر پرسش بعدی‌تان زودتر از خودتان برسد، به او می‌گویم منتظر بماند! 😊",
    "در را برای شما باز نگه می‌دارم. خداوند (سبحانه و تعالی) به شما برکت دهد.",
    "خداوند (سبحانه و تعالی) به شما پاداش نیکو دهد. هر زمان کمک خواستید اینجا هستم.",
    "تا دیدار بعدی، خداوند (سبحانه و تعالی) آرامش، برکت و آسانی نصیبتان کند.",
    "با برکت خداوند بروید، و اگر پرسش دیگری به ذهنتان رسید، منتظرتان خواهم بود.",
  ],
  ps: [
    "هیله ده هغه ځواب مو موندلی وي چې لټوئ یې. الله (ج) دې تاسو ته برکت درکړي. هر وخت بېرته راشئ.",
    "الله (ج) دې ستاسو ورځ له برکته ډکه کړي. هر وخت مې چې اړتیا وي، دلته یم.",
    "الله (ج) دې ستاسو ګټور علم زیات کړي. هر وخت بېرته راشئ.",
    "که پوښتنې مو وې، ان شاء الله زه به دلته یم.",
    "الله (ج) دې مونږ ټول ښه لور ته لارښوونه وکړي. هر وخت راستون شئ.",
    "که ستاسو راتلونکې پوښتنه له تاسو مخکې راشي، ورته وایم چې انتظار وکړي! 😊",
    "دروازه به مو خلاصه ساتم. الله (ج) دې تاسو ته برکت درکړي.",
    "الله (ج) دې تاسو ته ښه بدله درکړي. کله چې مرستې ته اړتیا لرئ، دلته یم.",
    "تر بلې لیدنې پورې، الله (ج) دې تاسو ته سوله، برکت او اسانتیا درکړي.",
    "د الله په برکت لاړ شئ، او که بله پوښتنه مو په ذهن کې راشي، زه به انتظار کوم.",
  ],
  bm: [
    "N jigi b'a kan ko i y'i ka jaabi sɔrɔ. Allah (SWT) ka barika don i ye. I bɛ se ka segin waati o waati.",
    "Allah (SWT) ka barika don i ka don na. N bɛ yan waati o waati n'i mago bɛ n na.",
    "Allah (SWT) ka i ka dɔnniya nafama caya. I bɛ se ka segin waati o waati.",
    "N'i ka ɲininkaliw bɛ yen, Insha'Allah n bɛna kɛ yan.",
    "Allah (SWT) ka an bɛɛ bila sira ɲuman kan. I bɛ se ka segin waati o waati.",
    "N'i ka ɲininkali nata sera n'i ɲɛ, n b'a fɔ a ye a ka kɔnɔni kɛ! 😊",
    "N bɛna da to yɛlɛlen i ye. Allah (SWT) ka barika don i ye.",
    "Allah (SWT) ka i sara ni ɲuman ye. N bɛ yan n'i mago bɛ dɛmɛ la.",
    "Fo an ka ɲɔgɔn ye tugun, Allah (SWT) ka hɛrɛ, barika ani nɔgɔya di i ma.",
    "Taa ni Allah ka barika ye, ni ɲininkali wɛrɛ nana i hakili la, n bɛna i makɔnɔ.",
  ],
};

// Both idle scenarios draw from the same approved library.
export const CLOSING_MESSAGES = FAREWELL_MESSAGES;
export const IDLE_FAREWELL_MESSAGES = FAREWELL_MESSAGES;

/** Regex-based detection of a natural conversation wrap-up in any language. */
const CLOSING_PATTERNS: RegExp[] = [
  /\b(thanks|thank you|thankyou|thx|ty)\b/i,
  /\b(that'?s all|that is all|nothing else|no more questions|all good|i'?m good)\b/i,
  /\b(bye|goodbye|good bye|see you|take care|good night|salam alaikum bye)\b/i,
  /jazak\s*allah|jazakallah|jazak\s*Allahu\s*khair/i,
  /shukran|شكرا|شكرًا|جزاك الله/i,
  /ধন্যবাদ|জাযাকাল্লাহ|আল্লাহ হাফেজ/,
  /شکریہ|اللہ حافظ|خدا حافظ/,
  /gracias|adiós|hasta luego/i,
  /merci|au revoir|à bientôt/i,
  /teşekkür|sağ ol|hoşça kal|görüşürüz/i,
  /سپاس|ممنون|خداحافظ/,
  /مننه|الله دې مل شه/,
  /\b(i ni ce|barika|k'an bɛn|ala ka tile here caya)\b/i,
];

export function isClosingIntent(text: string): boolean {
  const s = text.trim();
  if (!s || s.length > 140) return false;
  return CLOSING_PATTERNS.some((r) => r.test(s));
}

// Rotating, non-repeating pickers: the same message is never shown twice in a
// row within a browsing session.
let lastFarewell = -1;

function rotate(list: string[], last: number): [string, number] {
  if (list.length === 0) return ["", last];
  let i = Math.floor(Math.random() * list.length);
  if (list.length > 1 && i === last) i = (i + 1) % list.length;
  return [list[i], i];
}

export function nextClosingMessage(code: FullLangCode): string {
  const [msg, i] = rotate(FAREWELL_MESSAGES[code] ?? FAREWELL_MESSAGES.en, lastFarewell);
  lastFarewell = i;
  return msg;
}

export const nextIdleFarewell = nextClosingMessage;
