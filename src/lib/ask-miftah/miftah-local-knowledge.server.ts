// Small, deterministic knowledge set. Not a live ICFC database.
// Every fact below comes from the public ICFC website pages it links to.
// Do not infer live schedules, prices, events or religious rulings.
import { t, getMoreSuggestedQuestions } from "./miftah-i18n";

type Lang = "en" | "bn" | "ar" | "ur" | "es" | "fr" | "tr";
type Entry = {
  id: string;
  aliases: string[];
  // Words/phrases that route a free-typed question here when no alias matches exactly.
  keywords?: string[];
  text: Record<Lang, string>;
  url?: string;
};
const contact = "https://www.icfc.org/modules/contact";
const prayerTimes = "https://www.icfc.org/modules/prayer-times";
const calendar = "https://www.icfc.org/modules/community/events";
const newcomer = "https://www.icfc.org/modules/services/newcomer-support";
const askImam = "https://www.icfc.org/modules/services/ask-imam";
const nikahPage = "https://www.icfc.org/services/nikah-matrimony";
const socialServices = "https://www.icfc.org/modules/services/social-services";
const office = "(970) 221-2425";
const email = "info@icfc.org";
const address = "925 West Lake Street, Fort Collins, CO 80521";
const greetings: Record<Lang, string> = {
  en: "Assalamo-Alaikom!", bn: "আসসালামু আলাইকুম!", ar: "السلام عليكم!",
  ur: "السلام علیکم!", es: "Assalamo-Alaikom!", fr: "Assalamo-Alaikom!",
  tr: "Selamün Aleyküm!",
};
const entries: Entry[] = [
  {
    id: "address",
    keywords: ["address", "directions", "location", "ঠিকানা", "العنوان", "پتہ", "dirección", "adresse", "adres"],
    aliases: ["where is icfc", "what is the address of icfc", "what is icfc's address", "icfc address", "where is the mosque", "where is the mosque located", "where is the masjid", "what is the address of the islamic center of fort collins", "where is the islamic center of fort collins", "আইসিএফসি কোথায়", "আইসিএফসি কোথায় অবস্থিত", "আইসিএফসির ঠিকানা কী", "আইসিএফসির ঠিকানা কি", "আইসিএফসি এর ঠিকানা কী", "আইসিএফসি এর ঠিকানা কি", "আইসিএফসি কোথায় অবস্থিত", "মসজিদ কোথায়", "মসজিদ কোথায় অবস্থিত", "ICFC কোথায়", "ICFC কোথায় অবস্থিত", "where is icfc located", "where is icfc mosque located", "মসজিদের ঠিকানা কী", "أين يقع المسجد", "مسجد کہاں ہے", "dónde está la mezquita", "où se trouve la mosquée", "cami nerede"],
    text: {
      en: "The Islamic Center of Fort Collins (ICFC) is located at " + address + ".",
      bn: "ইসলামিক সেন্টার অব ফোর্ট কলিন্স (ICFC)-এর ঠিকানা: " + address + "।",
      ar: "يقع المركز الإسلامي في فورت كولينز في العنوان التالي: " + address + ".",
      ur: "اسلامک سینٹر آف فورٹ کولنز کا پتہ یہ ہے: " + address + "۔",
      es: "El Centro Islámico de Fort Collins (ICFC) está ubicado en " + address + ".",
      fr: "Le Centre islamique de Fort Collins (ICFC) se trouve au " + address + ".",
      tr: "Fort Collins İslam Merkezi (ICFC) adresi: " + address + ".",
    }, url: contact,
  },
  {
    id: "contact",
    keywords: ["contact", "phone", "email", "call", "যোগাযোগ", "ফোন", "اتصال", "التواصل", "رابطہ", "contacto", "teléfono", "contacter", "téléphone", "iletişim", "telefon"],
    aliases: ["how can i contact icfc", "how do i contact icfc", "how to contact icfc", "contact icfc", "contact the mosque", "how can i contact the mosque", "how can i contact the imam", "contact the imam", "ask imam", "how do i contact the imam", "আমি কীভাবে যোগাযোগ করব", "আইসিএফসির সাথে কীভাবে যোগাযোগ করব", "আইসিএফসির সঙ্গে কীভাবে যোগাযোগ করব", "আইসিএফসির সাথে কিভাবে যোগাযোগ করব", "كيف أتواصل مع المسجد", "مسجد سے رابطہ کیسے کروں", "cómo contacto con la mezquita", "comment contacter la mosquée", "cami ile nasıl iletişim kurabilirim"],
    text: {
      en: "Please use ICFC’s official contact page to reach the mosque team or ask how to contact the Imam.",
      bn: "মসজিদ কর্তৃপক্ষ বা ইমামের সঙ্গে যোগাযোগের জন্য ICFC-এর অফিসিয়াল যোগাযোগ পৃষ্ঠাটি ব্যবহার করুন।",
      ar: "يرجى استخدام صفحة الاتصال الرسمية للمركز للتواصل مع إدارة المسجد أو الاستفسار عن التواصل مع الإمام.",
      ur: "مسجد کی انتظامیہ یا امام سے رابطے کے لیے ICFC کا سرکاری رابطہ صفحہ استعمال کریں۔",
      es: "Utilice la página oficial de contacto de ICFC para comunicarse con el equipo de la mezquita o consultar cómo contactar al imán.",
      fr: "Utilisez la page de contact officielle d’ICFC pour joindre l’équipe de la mosquée ou demander comment contacter l’imam.",
      tr: "Cami ekibine ulaşmak veya imamla nasıl iletişim kuracağınızı öğrenmek için ICFC'nin resmi iletişim sayfasını kullanın.",
    }, url: contact,
  },
  {
    id: "donate",
    keywords: ["donate", "donation", "donations", "zakat", "sadaqah", "দান", "যাকাত", "تبرع", "زكاة", "عطیہ", "زکوٰۃ", "donar", "donación", "faire un don", "bağış", "zekat"],
    aliases: ["how can i donate", "how do i donate", "how to donate", "how can i donate to icfc", "how do i donate to icfc", "donate to icfc", "donation", "donations", "আমি কীভাবে দান করব", "আমি কিভাবে দান করব", "কীভাবে দান করতে পারি", "কিভাবে দান করতে পারি", "আইসিএফসিতে কীভাবে দান করব", "আইসিএফসিতে কিভাবে দান করব", "كيف أتبرع", "عطیہ کیسے دوں", "cómo puedo donar", "comment faire un don", "nasıl bağış yapabilirim"],
    text: {
      en: "You can find ICFC’s official donation options on its donation page. Confirm the purpose and amount before submitting a donation.",
      bn: "ICFC-এর অফিসিয়াল দান পৃষ্ঠায় দানের বিভিন্ন উপায় পাবেন। দান করার আগে উদ্দেশ্য ও পরিমাণ নিশ্চিত করুন।",
      ar: "يمكنك الاطلاع على خيارات التبرع الرسمية في صفحة التبرعات. تأكد من الغرض والمبلغ قبل إرسال التبرع.",
      ur: "ICFC کے سرکاری عطیات کے صفحے پر عطیہ دینے کے طریقے دیکھیں۔ عطیہ دینے سے پہلے مقصد اور رقم کی تصدیق کریں۔",
      es: "Las opciones oficiales de donación están en la página de donaciones de ICFC. Confirme el propósito y el importe antes de donar.",
      fr: "Les options officielles de don figurent sur la page de dons d’ICFC. Vérifiez l’objet et le montant avant de faire un don.",
      tr: "ICFC'nin resmi bağış seçeneklerini bağış sayfasında bulabilirsiniz. Bağış yapmadan önce amacı ve tutarı doğrulayın.",
    }, url: "https://www.icfc.org/donate",
  },
  {
    id: "miftah",
    aliases: ["what is ask miftah", "who is miftah", "what can ask miftah do", "what can you help me with", "are you an imam", "is ask miftah an imam", "আস্ক মিফতাহ কী", "ما هو أسك مفتاح", "آسک مفتاح کیا ہے", "qué es ask miftah", "qu’est-ce que ask miftah", "ask miftah nedir"],
    text: {
      en: "Ask Miftah is a community information assistant for ICFC. It is not an Imam or a religious authority. Please consult a qualified scholar or the Imam for personal religious guidance.",
      bn: "আস্ক মিফতাহ ICFC-এর একটি কমিউনিটি তথ্য সহায়ক। এটি ইমাম বা ধর্মীয় কর্তৃপক্ষ নয়। ব্যক্তিগত ধর্মীয় পরামর্শের জন্য যোগ্য আলেম বা ইমামের সঙ্গে কথা বলুন।",
      ar: "أسك مفتاح مساعد للمعلومات المجتمعية في المركز الإسلامي، وليس إمامًا أو مرجعًا دينيًا. للاستشارة الدينية الشخصية، يرجى سؤال عالم مؤهل أو الإمام.",
      ur: "آسک مفتاح ICFC کے لیے ایک معلوماتی معاون ہے، امام یا مذہبی اتھارٹی نہیں۔ ذاتی دینی رہنمائی کے لیے مستند عالم یا امام سے رجوع کریں۔",
      es: "Ask Miftah es un asistente de información comunitaria de ICFC, no un imán ni una autoridad religiosa. Consulte a un erudito cualificado o al imán para orientación personal.",
      fr: "Ask Miftah est un assistant d’information communautaire pour ICFC, et non un imam ou une autorité religieuse. Pour un conseil religieux personnel, consultez un savant qualifié ou l’imam.",
      tr: "Ask Miftah, ICFC için bir topluluk bilgi yardımcısıdır; imam veya dini otorite değildir. Kişisel dini rehberlik için yetkin bir âlime veya imama danışın.",
    }, url: contact,
  },
  {
    id: "prayer",
    keywords: ["prayer time", "prayer times", "salah", "jummah", "jumuah", "jumah", "jumma", "friday prayer", "iqamah", "adhan", "namaz", "নামাজ", "জুমা", "জুমার", "الصلاة", "الجمعة", "نماز", "جمعہ", "oración", "yumuah", "prière", "cuma", "vakit", "vakitleri"],
    aliases: ["prayer times", "what are today's prayer times", "what are the prayer times", "when is jummah", "what time is jummah", "what time is jumu'ah this friday", "what time is friday prayer", "today's prayer times", "নামাজের সময়সূচি", "আজকের নামাজের সময়", "জুমার নামাজ কখন", "জুমার নামাজ কয়টায়", "শুক্রবারের নামাজ কখন", "জুমার নামাজের সময় কত", "আজকের নামাজের সময়সূচি", "مواقيت الصلاة", "نماز کے اوقات", "horarios de oración", "horaires de prière", "namaz vakitleri"],
    text: {
      en: "Today’s prayer times, iqamah times and Jumu’ah (Friday prayer) times are posted on ICFC’s Prayer Times page, in Fort Collins time. Please check there for the current schedule.",
      bn: "আজকের নামাজের সময়, ইকামতের সময় এবং জুমার নামাজের সময় ফোর্ট কলিন্সের স্থানীয় সময় অনুযায়ী ICFC-এর নামাজের সময়সূচি পৃষ্ঠায় দেওয়া আছে। বর্তমান সময়সূচির জন্য সেখানে দেখুন।",
      ar: "تُنشر مواقيت الصلاة اليوم وأوقات الإقامة وموعد صلاة الجمعة على صفحة مواقيت الصلاة في موقع المركز، بتوقيت فورت كولينز. يرجى مراجعتها لمعرفة الجدول الحالي.",
      ur: "آج کے نماز کے اوقات، اقامت کے اوقات اور نمازِ جمعہ کا وقت فورٹ کولنز کے مقامی وقت کے مطابق ICFC کے نماز کے اوقات والے صفحے پر دستیاب ہیں۔ تازہ اوقات کے لیے وہ صفحہ دیکھیں۔",
      es: "Los horarios de oración de hoy, las horas de iqamah y el horario de la Yumu’ah (oración del viernes) están publicados en la página de horarios de oración de ICFC, en hora de Fort Collins. Consúltela para ver el horario actual.",
      fr: "Les horaires de prière du jour, les heures d’iqamah et l’horaire de la Jumu’ah (prière du vendredi) sont publiés sur la page des horaires de prière d’ICFC, à l’heure de Fort Collins. Consultez-la pour l’horaire actuel.",
      tr: "Günlük namaz vakitleri, ikamet saatleri ve Cuma namazı saati Fort Collins saatiyle ICFC'nin Namaz Vakitleri sayfasında yayınlanır. Güncel program için lütfen bu sayfayı kontrol edin.",
    }, url: prayerTimes,
  },
  {
    id: "events",
    keywords: ["events", "event", "calendar", "this week", "happening", "announcements", "upcoming", "অনুষ্ঠান", "সপ্তাহে", "الفعاليات", "فعاليات", "هذا الأسبوع", "پروگرام", "اس ہفتے", "eventos", "esta semana", "événements", "cette semaine", "etkinlik", "etkinlikler", "bu hafta"],
    aliases: ["what is happening this week", "what's happening this week", "what events are coming up", "upcoming events", "events", "community calendar", "what is happening at icfc", "any announcements", "announcements", "এই সপ্তাহে কী হচ্ছে", "الفعاليات القادمة", "آنے والے پروگرام", "próximos eventos", "événements à venir", "yaklaşan etkinlikler"],
    text: {
      en: "Upcoming programs, classes and events are listed on ICFC’s Community Calendar. Announcements also appear on the ICFC home page.",
      bn: "আসন্ন কর্মসূচি, ক্লাস ও অনুষ্ঠানের তালিকা ICFC-এর কমিউনিটি ক্যালেন্ডারে আছে। ঘোষণাগুলো ICFC-এর হোম পেজেও দেখা যায়।",
      ar: "تجد البرامج والدروس والفعاليات القادمة في تقويم المجتمع على موقع المركز، كما تظهر الإعلانات على الصفحة الرئيسية.",
      ur: "آنے والے پروگرام، کلاسیں اور تقریبات ICFC کے کمیونٹی کیلنڈر میں درج ہیں۔ اعلانات ICFC کے ہوم پیج پر بھی دکھائے جاتے ہیں۔",
      es: "Los próximos programas, clases y eventos aparecen en el Calendario Comunitario de ICFC. Los anuncios también se publican en la página principal de ICFC.",
      fr: "Les programmes, cours et événements à venir figurent dans le calendrier communautaire d’ICFC. Les annonces paraissent aussi sur la page d’accueil d’ICFC.",
      tr: "Yaklaşan programlar, dersler ve etkinlikler ICFC'nin Topluluk Takvimi'nde listelenir. Duyurular ICFC ana sayfasında da yer alır.",
    }, url: calendar,
  },
  // Sources: Newcomer Support page, site contact details (src/lib/site.ts), About page.
  {
    id: "firstVisit",
    keywords: ["first time", "first visit", "visiting", "visit", "প্রথমবার", "لأول مرة", "پہلی بار", "primera visita", "première fois", "ilk kez"],
    aliases: ["i am visiting for the first time", "first time visiting", "first visit", "visiting icfc", "can i visit the mosque", "can i visit icfc"],
    text: {
      en: "Welcome — we’re glad you’re coming! ICFC is at " + address + ", and it is a diverse, inclusive community. Our Newcomer Support team offers guided tours of the masjid and can answer your questions. For quick questions, call the ICFC office at " + office + " or email " + email + ".",
      bn: "স্বাগতম — আপনি আসছেন জেনে আমরা আনন্দিত! ICFC-এর ঠিকানা: " + address + "। ICFC একটি বৈচিত্র্যময় ও অন্তর্ভুক্তিমূলক কমিউনিটি। আমাদের নিউকামার সাপোর্ট টিম মসজিদ ঘুরিয়ে দেখায় এবং আপনার প্রশ্নের উত্তর দিতে পারে। দ্রুত প্রশ্নের জন্য ICFC অফিসে " + office + " নম্বরে ফোন করুন অথবা " + email + "-এ ইমেইল করুন।",
      ar: "أهلًا وسهلًا، يسعدنا قدومك! يقع المركز في " + address + "، وهو مجتمع متنوع يرحب بالجميع. يقدّم فريق دعم القادمين الجدد جولات تعريفية في المسجد ويجيب عن أسئلتك. للاستفسارات السريعة، اتصل بمكتب المركز على " + office + " أو راسلنا على " + email + ".",
      ur: "خوش آمدید — ہمیں آپ کی آمد پر خوشی ہے! ICFC کا پتہ " + address + " ہے۔ ICFC ایک متنوع اور سب کو شامل کرنے والی کمیونٹی ہے۔ ہماری نیوکمر سپورٹ ٹیم مسجد کا رہنمائی کے ساتھ دورہ کراتی ہے اور آپ کے سوالات کے جواب دے سکتی ہے۔ فوری سوالات کے لیے ICFC دفتر کو " + office + " پر کال کریں یا " + email + " پر ای میل کریں۔",
      es: "¡Bienvenido, nos alegra su visita! ICFC está en " + address + " y es una comunidad diversa e inclusiva. Nuestro equipo de Apoyo a Recién Llegados ofrece visitas guiadas a la mezquita y puede responder sus preguntas. Para consultas rápidas, llame a la oficina de ICFC al " + office + " o escriba a " + email + ".",
      fr: "Bienvenue, nous sommes heureux de votre visite ! ICFC se trouve au " + address + " et forme une communauté diverse et inclusive. Notre équipe d’accueil des nouveaux venus propose des visites guidées de la mosquée et peut répondre à vos questions. Pour une question rapide, appelez le bureau d’ICFC au " + office + " ou écrivez à " + email + ".",
      tr: "Hoş geldiniz, ziyaretinize çok sevindik! ICFC, " + address + " adresindedir ve farklı geçmişlerden insanları kucaklayan kapsayıcı bir topluluktur. Yeni Gelenlere Destek ekibimiz caminin rehberli turlarını yapar ve sorularınızı yanıtlayabilir. Kısa sorularınız için ICFC ofisini " + office + " numarasından arayın veya " + email + " adresine e-posta gönderin.",
    }, url: newcomer,
  },
  // Source: Ramadan volunteer sign-up (iftar service, setup, cleanup, parking, youth support).
  {
    id: "volunteer",
    keywords: ["volunteer", "volunteering", "volunteers", "স্বেচ্ছাসেবা", "স্বেচ্ছাসেবক", "التطوع", "تطوع", "متطوع", "رضاکار", "رضاکارانہ", "voluntario", "voluntariado", "bénévole", "bénévolat", "gönüllü", "gönüllülük"],
    aliases: ["how can i volunteer", "how do i volunteer", "volunteer", "volunteering", "volunteer opportunities"],
    text: {
      en: "Thank you for wanting to help! Volunteers support many ICFC activities; for example, during Ramadan they help with iftar service, setup and cleanup, parking and youth support. To find a current volunteer opportunity, please contact ICFC through the contact page, call " + office + " or email " + email + ".",
      bn: "সাহায্য করতে চাওয়ার জন্য ধন্যবাদ! স্বেচ্ছাসেবকরা ICFC-এর নানা কাজে সহায়তা করেন — যেমন রমজানে ইফতার পরিবেশন, আয়োজন ও পরিচ্ছন্নতা, পার্কিং এবং যুবকদের সহায়তা। বর্তমান স্বেচ্ছাসেবার সুযোগ জানতে যোগাযোগ পৃষ্ঠার মাধ্যমে ICFC-এর সঙ্গে যোগাযোগ করুন, " + office + " নম্বরে ফোন করুন অথবা " + email + "-এ ইমেইল করুন।",
      ar: "شكرًا لرغبتك في المساعدة! يدعم المتطوعون أنشطة كثيرة في المركز، فمثلًا في رمضان يساعدون في تقديم الإفطار والتجهيز والتنظيف وتنظيم مواقف السيارات ودعم الشباب. لمعرفة فرص التطوع الحالية، تواصل مع المركز عبر صفحة الاتصال، أو اتصل على " + office + "، أو راسلنا على " + email + ".",
      ur: "مدد کرنے کی خواہش کا شکریہ! رضاکار ICFC کی بہت سی سرگرمیوں میں مدد کرتے ہیں، مثلاً رمضان میں افطار کی خدمت، انتظامات اور صفائی، پارکنگ اور نوجوانوں کی معاونت۔ موجودہ رضاکارانہ مواقع جاننے کے لیے رابطہ صفحے کے ذریعے ICFC سے رابطہ کریں، " + office + " پر کال کریں یا " + email + " پر ای میل کریں۔",
      es: "¡Gracias por querer ayudar! Los voluntarios apoyan muchas actividades de ICFC; por ejemplo, en Ramadán ayudan con el servicio de iftar, el montaje y la limpieza, el estacionamiento y el apoyo a los jóvenes. Para conocer las oportunidades actuales, contacte a ICFC a través de la página de contacto, llame al " + office + " o escriba a " + email + ".",
      fr: "Merci de vouloir aider ! Les bénévoles soutiennent de nombreuses activités d’ICFC ; par exemple, pendant le Ramadan, ils aident au service de l’iftar, à l’installation et au rangement, au stationnement et à l’encadrement des jeunes. Pour connaître les possibilités actuelles, contactez ICFC via la page de contact, appelez le " + office + " ou écrivez à " + email + ".",
      tr: "Yardım etmek istediğiniz için teşekkürler! Gönüllüler ICFC'nin birçok faaliyetine destek olur; örneğin Ramazan'da iftar servisi, hazırlık ve temizlik, otopark düzeni ve gençlere destek konularında yardım ederler. Güncel gönüllülük fırsatları için iletişim sayfasından ICFC'ye ulaşın, " + office + " numarasını arayın veya " + email + " adresine yazın.",
    }, url: contact,
  },
  // General introduction only; points to the Imam and newcomer classes (Ask the Imam page).
  {
    id: "aboutIslam",
    keywords: ["about islam", "what is islam", "learn about islam", "pillars of islam", "ইসলাম সম্পর্কে", "عن الإسلام", "ما هو الإسلام", "اسلام کے بارے", "اسلام کیا ہے", "sobre el islam", "qué es el islam", "lislam", "islamdan", "islam nedir"],
    aliases: ["tell me about islam", "what is islam", "what is islam about", "teach me about islam"],
    text: {
      en: "Islam means submission to the One God (Allah). Muslims follow the Qur’an and the example of the Prophet Muhammad ﷺ. The Five Pillars of Islam are the declaration of faith (shahadah), the five daily prayers (salah), charity (zakah), fasting in Ramadan, and pilgrimage to Makkah (Hajj) for those who are able. To learn more, you can join ICFC’s beginner-friendly Sunday School for Newcomers or send a question to the Imam.",
      bn: "ইসলাম অর্থ এক আল্লাহর কাছে আত্মসমর্পণ। মুসলমানরা কুরআন এবং নবী মুহাম্মদ ﷺ-এর আদর্শ অনুসরণ করেন। ইসলামের পাঁচটি স্তম্ভ হলো: ঈমানের সাক্ষ্য (শাহাদাহ), দৈনিক পাঁচ ওয়াক্ত নামাজ (সালাত), যাকাত, রমজানের রোজা এবং সামর্থ্যবানদের জন্য মক্কায় হজ। আরও জানতে ICFC-এর নতুনদের জন্য সহজ সানডে স্কুলে যোগ দিন অথবা ইমামকে প্রশ্ন পাঠান।",
      ar: "الإسلام هو الاستسلام لله الواحد. يتبع المسلمون القرآن الكريم وسنة النبي محمد ﷺ. وأركان الإسلام خمسة: الشهادتان، وإقامة الصلوات الخمس، وإيتاء الزكاة، وصوم رمضان، وحج البيت لمن استطاع إليه سبيلًا. لمعرفة المزيد، يمكنك الانضمام إلى مدرسة الأحد للقادمين الجدد في المركز أو إرسال سؤالك إلى الإمام.",
      ur: "اسلام کا مطلب ایک اللہ کے سامنے سرِ تسلیم خم کرنا ہے۔ مسلمان قرآن اور نبی محمد ﷺ کی سنت کی پیروی کرتے ہیں۔ اسلام کے پانچ ارکان یہ ہیں: کلمۂ شہادت، پانچ وقت کی نماز، زکوٰۃ، رمضان کے روزے، اور استطاعت رکھنے والوں کے لیے مکہ کا حج۔ مزید جاننے کے لیے ICFC کے نئے آنے والوں کے لیے سنڈے اسکول میں شامل ہوں یا امام کو اپنا سوال بھیجیں۔",
      es: "Islam significa sumisión al Dios Único (Alá). Los musulmanes siguen el Corán y el ejemplo del Profeta Muhammad ﷺ. Los cinco pilares del Islam son la declaración de fe (shahada), las cinco oraciones diarias (salah), la caridad obligatoria (zakat), el ayuno en Ramadán y la peregrinación a La Meca (Hajj) para quien pueda realizarla. Para saber más, puede unirse a la Escuela Dominical para Recién Llegados de ICFC o enviar una pregunta al imán.",
      fr: "L’islam signifie la soumission au Dieu unique (Allah). Les musulmans suivent le Coran et l’exemple du Prophète Muhammad ﷺ. Les cinq piliers de l’islam sont la profession de foi (shahada), les cinq prières quotidiennes (salat), l’aumône (zakat), le jeûne du Ramadan et le pèlerinage à La Mecque (Hajj) pour qui en a les moyens. Pour en savoir plus, rejoignez l’école du dimanche pour nouveaux venus d’ICFC ou posez une question à l’imam.",
      tr: "İslam, tek olan Allah'a teslimiyet demektir. Müslümanlar Kur'an'a ve Hz. Muhammed'in ﷺ örnekliğine uyarlar. İslam'ın beş şartı şunlardır: kelime-i şehadet, beş vakit namaz, zekât, Ramazan orucu ve gücü yetenler için Mekke'ye hac. Daha fazla bilgi için ICFC'nin yeni gelenlere yönelik Pazar Okulu'na katılabilir veya imama soru gönderebilirsiniz.",
    }, url: askImam,
  },
  // Source: Nikah (Marriage) Services page.
  {
    id: "nikah",
    keywords: ["nikah", "nikkah", "marriage", "marry", "married", "wedding", "নিকাহ", "বিয়ে", "বিবাহ", "نكاح", "النكاح", "زواج", "نکاح", "شادی", "matrimonio", "boda", "mariage", "nikâh", "evlilik"],
    aliases: ["nikah", "nikah services", "how do i arrange a nikah", "can icfc perform my nikah", "marriage services"],
    text: {
      en: "ICFC offers Nikah (Islamic marriage) services. Only ICFC’s appointed religious leaders perform nikah in ICFC’s name or on its premises. Please submit the Nikah request form at least 1–2 weeks in advance, so there is time to confirm availability and obtain your state marriage license. The ceremony requires the bride’s guardian (wali), two adult Muslim male witnesses and an agreed mahr. The full guidelines are on the Nikah page.",
      bn: "ICFC নিকাহ (ইসলামি বিবাহ) সেবা দেয়। শুধুমাত্র ICFC-এর নিযুক্ত ধর্মীয় নেতারাই ICFC-এর নামে বা এর প্রাঙ্গণে নিকাহ পড়াতে পারেন। প্রাপ্যতা নিশ্চিত করতে এবং রাষ্ট্রীয় বিবাহ লাইসেন্স সংগ্রহের সময় পেতে অন্তত ১–২ সপ্তাহ আগে নিকাহ অনুরোধ ফর্ম জমা দিন। অনুষ্ঠানে কনের অভিভাবক (ওলি), দুজন প্রাপ্তবয়স্ক মুসলিম পুরুষ সাক্ষী এবং নির্ধারিত মোহর প্রয়োজন। বিস্তারিত নির্দেশিকা নিকাহ পৃষ্ঠায় আছে।",
      ar: "يقدّم المركز خدمات عقد النكاح. ولا يعقد النكاح باسم المركز أو في مقره إلا الأئمة المعتمدون من المركز. يرجى تقديم نموذج طلب النكاح قبل أسبوع إلى أسبوعين على الأقل للتأكد من توفر الموعد واستخراج رخصة الزواج من الولاية. ويُشترط حضور ولي العروس وشاهدين مسلمين بالغين من الرجال والاتفاق على المهر. تجد الإرشادات كاملة في صفحة النكاح.",
      ur: "ICFC نکاح کی خدمات فراہم کرتا ہے۔ ICFC کے نام پر یا اس کے احاطے میں صرف ICFC کے مقرر کردہ دینی رہنما ہی نکاح پڑھا سکتے ہیں۔ دستیابی کی تصدیق اور ریاستی میرج لائسنس حاصل کرنے کے لیے کم از کم 1–2 ہفتے پہلے نکاح کی درخواست کا فارم جمع کرائیں۔ نکاح کے لیے دلہن کا ولی، دو بالغ مسلمان مرد گواہ اور طے شدہ مہر ضروری ہیں۔ مکمل رہنما اصول نکاح کے صفحے پر موجود ہیں۔",
      es: "ICFC ofrece servicios de Nikah (matrimonio islámico). Solo los líderes religiosos designados por ICFC pueden celebrar un nikah en nombre de ICFC o en sus instalaciones. Envíe el formulario de solicitud de Nikah con al menos 1–2 semanas de antelación para confirmar la disponibilidad y obtener la licencia de matrimonio estatal. La ceremonia requiere el tutor de la novia (wali), dos testigos varones musulmanes adultos y un mahr acordado. Las pautas completas están en la página de Nikah.",
      fr: "ICFC propose des services de Nikah (mariage islamique). Seuls les responsables religieux désignés par ICFC peuvent célébrer un nikah au nom d’ICFC ou dans ses locaux. Envoyez le formulaire de demande de Nikah au moins 1 à 2 semaines à l’avance afin de confirmer la disponibilité et d’obtenir la licence de mariage de l’État. La cérémonie exige le tuteur de la mariée (wali), deux témoins musulmans adultes de sexe masculin et un mahr convenu. Toutes les consignes figurent sur la page Nikah.",
      tr: "ICFC, nikah (İslami evlilik) hizmeti sunar. ICFC adına veya ICFC binasında yalnızca ICFC'nin görevlendirdiği din görevlileri nikah kıyabilir. Uygunluğun teyidi ve eyalet evlilik ruhsatının alınması için nikah talep formunu en az 1–2 hafta önceden gönderin. Törende gelinin velisi, iki yetişkin Müslüman erkek şahit ve üzerinde anlaşılmış bir mehir bulunmalıdır. Tüm kurallar Nikah sayfasındadır.",
    }, url: nikahPage,
  },
  // No funeral page exists on the site yet, so direct families to the office.
  {
    id: "janazah",
    keywords: ["janazah", "janaza", "funeral", "burial", "passed away", "cemetery", "জানাজা", "দাফন", "جنازة", "الجنازة", "دفن", "جنازہ", "تدفین", "funeral", "funerales", "funérailles", "enterrement", "cenaze"],
    aliases: ["janazah", "janazah services", "funeral services", "funeral"],
    text: {
      en: "For janazah (funeral) arrangements, please contact ICFC as soon as possible: call the office at " + office + " or email " + email + ", so the ICFC team can help the family with the next steps.",
      bn: "জানাজার (দাফন-কাফন) ব্যবস্থার জন্য যত দ্রুত সম্ভব ICFC-এর সঙ্গে যোগাযোগ করুন: অফিসে " + office + " নম্বরে ফোন করুন অথবা " + email + "-এ ইমেইল করুন, যাতে ICFC টিম পরিবারকে পরবর্তী পদক্ষেপে সহায়তা করতে পারে।",
      ar: "لترتيبات صلاة الجنازة والدفن، يرجى التواصل مع المركز في أقرب وقت: اتصل بالمكتب على " + office + " أو راسلنا على " + email + "، ليتمكن فريق المركز من مساعدة الأسرة في الخطوات التالية.",
      ur: "جنازے کے انتظامات کے لیے جلد از جلد ICFC سے رابطہ کریں: دفتر کو " + office + " پر کال کریں یا " + email + " پر ای میل کریں، تاکہ ICFC کی ٹیم اگلے مراحل میں خاندان کی مدد کر سکے۔",
      es: "Para organizar una janazah (funeral), comuníquese con ICFC lo antes posible: llame a la oficina al " + office + " o escriba a " + email + ", para que el equipo de ICFC pueda ayudar a la familia con los siguientes pasos.",
      fr: "Pour organiser une janazah (funérailles), contactez ICFC dès que possible : appelez le bureau au " + office + " ou écrivez à " + email + ", afin que l’équipe d’ICFC puisse aider la famille pour les étapes suivantes.",
      tr: "Cenaze işlemleri için lütfen en kısa sürede ICFC ile iletişime geçin: ofisi " + office + " numarasından arayın veya " + email + " adresine yazın; böylece ICFC ekibi sonraki adımlarda aileye yardımcı olabilir.",
    }, url: contact,
  },
  // No parking details are published on the site yet.
  {
    id: "parking",
    keywords: ["parking", "park", "পার্কিং", "مواقف", "موقف", "پارکنگ", "estacionamiento", "aparcamiento", "estacionar", "stationnement", "garer", "otopark"],
    aliases: ["parking", "where can i park", "where do i park", "is there parking"],
    text: {
      en: "ICFC is at " + address + ". I don’t have verified parking details yet. For parking information, especially for Jumu’ah and large events, please call the ICFC office at " + office + ". During busy times such as Ramadan, volunteers help with parking.",
      bn: "ICFC-এর ঠিকানা: " + address + "। পার্কিং সম্পর্কে আমার কাছে এখনো যাচাইকৃত তথ্য নেই। পার্কিংয়ের তথ্যের জন্য, বিশেষ করে জুমা ও বড় অনুষ্ঠানের সময়, ICFC অফিসে " + office + " নম্বরে ফোন করুন। রমজানের মতো ব্যস্ত সময়ে স্বেচ্ছাসেবকরা পার্কিংয়ে সহায়তা করেন।",
      ar: "يقع المركز في " + address + ". لا تتوفر لدي بعد معلومات مؤكدة عن مواقف السيارات. للاستفسار عن المواقف، خاصة في صلاة الجمعة والفعاليات الكبيرة، اتصل بمكتب المركز على " + office + ". وفي أوقات الازدحام مثل رمضان، يساعد المتطوعون في تنظيم المواقف.",
      ur: "ICFC کا پتہ " + address + " ہے۔ میرے پاس ابھی پارکنگ کی تصدیق شدہ تفصیلات نہیں ہیں۔ پارکنگ کی معلومات کے لیے، خاص طور پر جمعہ اور بڑی تقریبات کے موقع پر، ICFC دفتر کو " + office + " پر کال کریں۔ رمضان جیسے مصروف اوقات میں رضاکار پارکنگ میں مدد کرتے ہیں۔",
      es: "ICFC está en " + address + ". Todavía no tengo información verificada sobre el estacionamiento. Para consultarlo, sobre todo para la Yumu’ah y los eventos grandes, llame a la oficina de ICFC al " + office + ". En épocas de mucha afluencia, como Ramadán, los voluntarios ayudan con el estacionamiento.",
      fr: "ICFC se trouve au " + address + ". Je n’ai pas encore d’informations vérifiées sur le stationnement. Pour vous renseigner, surtout pour la Jumu’ah et les grands événements, appelez le bureau d’ICFC au " + office + ". Pendant les périodes chargées comme le Ramadan, des bénévoles aident à organiser le stationnement.",
      tr: "ICFC, " + address + " adresindedir. Otopark hakkında henüz doğrulanmış bilgim yok. Özellikle Cuma namazı ve büyük etkinlikler için otopark bilgisi almak üzere ICFC ofisini " + office + " numarasından arayın. Ramazan gibi yoğun dönemlerde gönüllüler otopark düzenine yardım eder.",
    }, url: contact,
  },
  // Source: Newcomer Support page.
  {
    id: "newMuslim",
    keywords: ["new muslim", "new muslims", "convert", "revert", "reverts", "converting", "become muslim", "becoming muslim", "shahada", "newcomer", "newcomers", "নতুন মুসলিম", "নতুন মুসলিমদের", "مسلم جديد", "المسلمين الجدد", "نئے مسلمان", "نئے مسلمانوں", "nuevo musulmán", "nuevos musulmanes", "nouveau musulman", "nouveaux musulmans", "yeni müslüman"],
    aliases: ["new muslim resources", "i am a new muslim", "i want to become muslim", "newcomer support"],
    text: {
      en: "Welcome! ICFC’s Newcomer Support helps new Muslims and anyone learning about Islam. It includes a beginner-friendly Sunday School for Newcomers (Qur’an reading basics and step-by-step prayer, in small groups), one-on-one mentors, and private conversations with the Imam or a trained volunteer. You don’t need to know Arabic first, and most newcomer support is free.",
      bn: "স্বাগতম! ICFC-এর নিউকামার সাপোর্ট নতুন মুসলিম এবং ইসলাম সম্পর্কে জানতে আগ্রহী সবাইকে সহায়তা করে। এতে রয়েছে নতুনদের জন্য সহজ সানডে স্কুল (ছোট দলে কুরআন পড়ার প্রাথমিক পাঠ ও ধাপে ধাপে নামাজ শেখা), ব্যক্তিগত মেন্টর, এবং ইমাম বা প্রশিক্ষিত স্বেচ্ছাসেবকের সঙ্গে একান্ত আলোচনা। আগে থেকে আরবি জানার প্রয়োজন নেই, এবং বেশিরভাগ সহায়তা বিনামূল্যে।",
      ar: "أهلًا بك! يساعد برنامج دعم القادمين الجدد في المركز المسلمين الجدد وكل من يرغب في التعرف على الإسلام. ويشمل مدرسة الأحد للقادمين الجدد المناسبة للمبتدئين (أساسيات قراءة القرآن وتعلّم الصلاة خطوة بخطوة ضمن مجموعات صغيرة)، ومرشدين فرديين، ومحادثات خاصة مع الإمام أو متطوع مدرَّب. لا يُشترط معرفة العربية مسبقًا، ومعظم خدمات الدعم مجانية.",
      ur: "خوش آمدید! ICFC کی نیوکمر سپورٹ نئے مسلمانوں اور اسلام کے بارے میں جاننے والے ہر شخص کی مدد کرتی ہے۔ اس میں ابتدائی افراد کے لیے سنڈے اسکول (چھوٹے گروپوں میں قرآن پڑھنے کی بنیادی باتیں اور مرحلہ وار نماز)، انفرادی رہنما (مینٹر)، اور امام یا تربیت یافتہ رضاکار سے نجی گفتگو شامل ہے۔ پہلے سے عربی جاننا ضروری نہیں، اور زیادہ تر سپورٹ مفت ہے۔",
      es: "¡Bienvenido! El Apoyo a Recién Llegados de ICFC ayuda a los nuevos musulmanes y a cualquier persona que quiera conocer el Islam. Incluye una Escuela Dominical para Recién Llegados pensada para principiantes (nociones básicas de lectura del Corán y la oración paso a paso, en grupos pequeños), mentores individuales y conversaciones privadas con el imán o con un voluntario capacitado. No necesita saber árabe y la mayor parte del apoyo es gratuito.",
      fr: "Bienvenue ! Le service d’accueil des nouveaux venus d’ICFC accompagne les nouveaux musulmans et toute personne qui souhaite découvrir l’islam. Il comprend une école du dimanche pour débutants (bases de la lecture du Coran et apprentissage pas à pas de la prière, en petits groupes), des mentors individuels et des entretiens privés avec l’imam ou un bénévole formé. Il n’est pas nécessaire de connaître l’arabe, et la plupart de ces services sont gratuits.",
      tr: "Hoş geldiniz! ICFC'nin Yeni Gelenlere Destek hizmeti, yeni Müslümanlara ve İslam'ı tanımak isteyen herkese yardımcı olur. Başlangıç düzeyine uygun Yeni Gelenler Pazar Okulu (küçük gruplar hâlinde Kur'an okumaya giriş ve adım adım namaz), birebir mentorlar ve imamla veya eğitimli bir gönüllüyle özel görüşmeler sunar. Önceden Arapça bilmeniz gerekmez ve desteğin çoğu ücretsizdir.",
    }, url: newcomer,
  },
  // Source: Newcomer Support page ("family-friendly environment with kids programming"); details live on the calendar.
  {
    id: "family",
    keywords: ["family", "families", "kids", "children", "পরিবার", "পরিবারের", "শিশু", "الأسرة", "العائلة", "الأطفال", "خاندانی", "خاندان", "بچوں", "familia", "familiares", "niños", "famille", "familial", "familiaux", "enfants", "aile", "çocuk"],
    aliases: ["family programs", "programs for families", "kids programs", "children programs"],
    text: {
      en: "ICFC is a family-friendly community with programming for children. Current family programs, classes and gatherings are listed on the Community Calendar. For details, please contact ICFC at " + office + " or " + email + ".",
      bn: "ICFC একটি পরিবারবান্ধব কমিউনিটি, যেখানে শিশুদের জন্যও কর্মসূচি রয়েছে। বর্তমান পারিবারিক কর্মসূচি, ক্লাস ও সমাবেশের তালিকা কমিউনিটি ক্যালেন্ডারে আছে। বিস্তারিত জানতে " + office + " নম্বরে বা " + email + "-এ ICFC-এর সঙ্গে যোগাযোগ করুন।",
      ar: "المركز مجتمع مناسب للعائلات ويقدّم برامج للأطفال. تجد البرامج العائلية والدروس واللقاءات الحالية في تقويم المجتمع. للتفاصيل، تواصل مع المركز على " + office + " أو " + email + ".",
      ur: "ICFC ایک خاندان دوست کمیونٹی ہے جہاں بچوں کے لیے بھی پروگرام ہوتے ہیں۔ موجودہ خاندانی پروگرام، کلاسیں اور اجتماعات کمیونٹی کیلنڈر میں درج ہیں۔ تفصیلات کے لیے " + office + " یا " + email + " پر ICFC سے رابطہ کریں۔",
      es: "ICFC es una comunidad familiar con programas para niños. Los programas familiares, clases y encuentros actuales aparecen en el Calendario Comunitario. Para más detalles, contacte a ICFC al " + office + " o en " + email + ".",
      fr: "ICFC est une communauté accueillante pour les familles, avec des activités pour les enfants. Les programmes familiaux, cours et rencontres en cours figurent dans le calendrier communautaire. Pour plus de détails, contactez ICFC au " + office + " ou à " + email + ".",
      tr: "ICFC, çocuklara yönelik programları olan aile dostu bir topluluktur. Güncel aile programları, dersler ve buluşmalar Topluluk Takvimi'nde listelenir. Ayrıntılar için ICFC'ye " + office + " numarasından veya " + email + " adresinden ulaşın.",
    }, url: calendar,
  },
  {
    id: "youth",
    keywords: ["youth", "teens", "teenagers", "young people", "যুব", "তরুণ", "الشباب", "نوجوان", "نوجوانوں", "juvenil", "juveniles", "jóvenes", "jeunesse", "jeunes", "gençlik", "gençler"],
    aliases: ["youth programs", "programs for youth", "youth activities"],
    text: {
      en: "Current youth programs and activities are listed on ICFC’s Community Calendar. For details about upcoming youth activities, please contact ICFC at " + office + " or " + email + ".",
      bn: "বর্তমান যুব কর্মসূচি ও কার্যক্রমের তালিকা ICFC-এর কমিউনিটি ক্যালেন্ডারে আছে। আসন্ন যুব কার্যক্রমের বিস্তারিত জানতে " + office + " নম্বরে বা " + email + "-এ ICFC-এর সঙ্গে যোগাযোগ করুন।",
      ar: "تجد برامج الشباب وأنشطتهم الحالية في تقويم المجتمع على موقع المركز. لمعرفة تفاصيل الأنشطة القادمة، تواصل مع المركز على " + office + " أو " + email + ".",
      ur: "نوجوانوں کے موجودہ پروگرام اور سرگرمیاں ICFC کے کمیونٹی کیلنڈر میں درج ہیں۔ آنے والی سرگرمیوں کی تفصیلات کے لیے " + office + " یا " + email + " پر ICFC سے رابطہ کریں۔",
      es: "Los programas y actividades juveniles actuales aparecen en el Calendario Comunitario de ICFC. Para más detalles sobre las próximas actividades, contacte a ICFC al " + office + " o en " + email + ".",
      fr: "Les programmes et activités jeunesse en cours figurent dans le calendrier communautaire d’ICFC. Pour plus de détails sur les prochaines activités, contactez ICFC au " + office + " ou à " + email + ".",
      tr: "Güncel gençlik programları ve etkinlikleri ICFC'nin Topluluk Takvimi'nde listelenir. Yaklaşan etkinliklerin ayrıntıları için ICFC'ye " + office + " numarasından veya " + email + " adresinden ulaşın.",
    }, url: calendar,
  },
  {
    id: "sisters",
    keywords: ["sisters", "sister", "women", "ladies", "বোনদের", "বোন", "নারী", "الأخوات", "النساء", "بہنوں", "خواتین", "hermanas", "mujeres", "sœurs", "femmes", "kız kardeşler", "kadınlar", "hanımlar"],
    aliases: ["sisters programs", "sisters' programs", "programs for sisters", "womens programs", "women's programs"],
    text: {
      en: "Current programs for sisters are listed on ICFC’s Community Calendar. For details, please contact ICFC at " + office + " or " + email + ".",
      bn: "বোনদের জন্য বর্তমান কর্মসূচির তালিকা ICFC-এর কমিউনিটি ক্যালেন্ডারে আছে। বিস্তারিত জানতে " + office + " নম্বরে বা " + email + "-এ ICFC-এর সঙ্গে যোগাযোগ করুন।",
      ar: "تجد البرامج الحالية المخصصة للأخوات في تقويم المجتمع على موقع المركز. للتفاصيل، تواصلي مع المركز على " + office + " أو " + email + ".",
      ur: "بہنوں کے لیے موجودہ پروگرام ICFC کے کمیونٹی کیلنڈر میں درج ہیں۔ تفصیلات کے لیے " + office + " یا " + email + " پر ICFC سے رابطہ کریں۔",
      es: "Los programas actuales para hermanas aparecen en el Calendario Comunitario de ICFC. Para más detalles, contacte a ICFC al " + office + " o en " + email + ".",
      fr: "Les programmes actuels destinés aux sœurs figurent dans le calendrier communautaire d’ICFC. Pour plus de détails, contactez ICFC au " + office + " ou à " + email + ".",
      tr: "Kız kardeşlere yönelik güncel programlar ICFC'nin Topluluk Takvimi'nde listelenir. Ayrıntılar için ICFC'ye " + office + " numarasından veya " + email + " adresinden ulaşın.",
    }, url: calendar,
  },
  // Source: site Services menu (Social Services, Newcomer Support, Ask the Imam, Nikah).
  {
    id: "communityServices",
    keywords: ["social services", "community services", "assistance", "financial help", "কমিউনিটি সেবা", "সামাজিক সেবা", "خدمات المجتمع", "الخدمات الاجتماعية", "کمیونٹی خدمات", "سماجی خدمات", "servicios comunitarios", "servicios sociales", "services communautaires", "services sociaux", "topluluk hizmetleri", "sosyal hizmetler"],
    aliases: ["community services", "social services", "what services does icfc offer", "what services do you offer"],
    text: {
      en: "ICFC offers several community services: Social Services (submit a request, and the team will review it and contact you), Newcomer Support, Ask the Imam, and Nikah services. If you need assistance, start with the Social Services request page.",
      bn: "ICFC বিভিন্ন কমিউনিটি সেবা দেয়: সামাজিক সেবা (অনুরোধ জমা দিলে টিম তা পর্যালোচনা করে আপনার সঙ্গে যোগাযোগ করবে), নিউকামার সাপোর্ট, ইমামকে প্রশ্ন এবং নিকাহ সেবা। সহায়তার প্রয়োজন হলে সামাজিক সেবার অনুরোধ পৃষ্ঠা থেকে শুরু করুন।",
      ar: "يقدّم المركز عدة خدمات مجتمعية: الخدمات الاجتماعية (قدّم طلبك وسيراجعه الفريق ويتواصل معك)، ودعم القادمين الجدد، واسأل الإمام، وخدمات عقد النكاح. إذا كنت بحاجة إلى مساعدة، فابدأ بصفحة طلب الخدمات الاجتماعية.",
      ur: "ICFC کئی کمیونٹی خدمات فراہم کرتا ہے: سماجی خدمات (درخواست جمع کرائیں، ٹیم اس کا جائزہ لے کر آپ سے رابطہ کرے گی)، نیوکمر سپورٹ، امام سے پوچھیں، اور نکاح خدمات۔ اگر آپ کو مدد درکار ہے تو سماجی خدمات کی درخواست والے صفحے سے آغاز کریں۔",
      es: "ICFC ofrece varios servicios comunitarios: Servicios Sociales (envíe una solicitud y el equipo la revisará y se pondrá en contacto con usted), Apoyo a Recién Llegados, Pregunte al Imán y servicios de Nikah. Si necesita ayuda, comience por la página de solicitud de Servicios Sociales.",
      fr: "ICFC propose plusieurs services communautaires : les services sociaux (envoyez une demande, l’équipe l’examinera et vous contactera), l’accueil des nouveaux venus, « Demandez à l’imam » et les services de Nikah. Si vous avez besoin d’aide, commencez par la page de demande des services sociaux.",
      tr: "ICFC çeşitli topluluk hizmetleri sunar: Sosyal Hizmetler (talebinizi gönderin, ekip inceleyip sizinle iletişime geçer), Yeni Gelenlere Destek, İmama Sorun ve nikah hizmetleri. Yardıma ihtiyacınız varsa Sosyal Hizmetler talep sayfasından başlayın.",
    }, url: socialServices,
  },
];

// Route every suggested-question button (in every language) to its answer, so the
// buttons can never drift out of sync with the knowledge set.
const SUGGESTED_TO_ENTRY = {
  sqFirstVisit: "firstVisit", sqJumuahToday: "prayer", sqJumuahThisFriday: "prayer",
  sqThisWeek: "events", sqVolunteer: "volunteer", sqAboutIslam: "aboutIslam",
} as const;
// Same order as the "More" suggestions in miftah-i18n.ts.
const MORE_TO_ENTRY = ["volunteer", "nikah", "janazah", "parking", "newMuslim", "family", "youth", "sisters", "communityServices"];
// When a free-typed question matches several topics, the more specific topic wins.
const KEYWORD_PRIORITY = ["nikah", "janazah", "parking", "newMuslim", "volunteer", "sisters", "youth", "family", "communityServices", "donate", "prayer", "events", "firstVisit", "aboutIslam", "address", "contact"];
const LANGS: Lang[] = ["en", "bn", "ar", "ur", "es", "fr", "tr"];
function entryById(id: string): Entry {
  const e = entries.find(x => x.id === id);
  if (!e) throw new Error(`[ask-miftah] Unknown entry ${id}`);
  return e;
}
const suggestedRows: Partial<Record<Lang, string>>[] = [];
for (const [key, id] of Object.entries(SUGGESTED_TO_ENTRY)) {
  const row: Partial<Record<Lang, string>> = {};
  for (const l of LANGS) row[l] = t(l, key as keyof typeof SUGGESTED_TO_ENTRY);
  entryById(id).aliases.push(...(Object.values(row) as string[]));
  suggestedRows.push(row);
}
MORE_TO_ENTRY.forEach((id, i) => {
  const row: Partial<Record<Lang, string>> = {};
  for (const l of LANGS) row[l] = getMoreSuggestedQuestions(l)[i];
  entryById(id).aliases.push(...(Object.values(row) as string[]));
  suggestedRows.push(row);
});
const fallback: Record<Lang, string> = {
  en: "I don't yet have verified information to answer that question. Please contact ICFC or the Imam for assistance.",
  bn: "এই প্রশ্নের উত্তর দেওয়ার জন্য আমার কাছে এখনো যাচাইকৃত তথ্য নেই। সহায়তার জন্য ICFC বা ইমামের সঙ্গে যোগাযোগ করুন।",
  ar: "لا تتوفر لدي معلومات موثقة للإجابة عن هذا السؤال. يرجى التواصل مع المركز أو الإمام للمساعدة.",
  ur: "اس سوال کا جواب دینے کے لیے میرے پاس تصدیق شدہ معلومات نہیں ہیں۔ مدد کے لیے ICFC یا امام سے رابطہ کریں۔",
  es: "No dispongo de información verificada para responder. Contacte con ICFC o con el imán.",
  fr: "Je ne dispose pas d’informations vérifiées pour répondre. Contactez ICFC ou l’imam.",
  tr: "Bu soruyu yanıtlamak için doğrulanmış bilgim yok. ICFC veya imamla iletişime geçin.",
};
// Phase 1 local safety responses. This is deterministic routing, not comprehensive moderation.
const boundary: Record<string, Record<Lang, string>> = {
  safety: {
    en: "I'm sorry you're experiencing this. Your safety matters. If you are in immediate danger, contact local emergency services (911 in the United States). If safe, move away from the danger and reach a trusted person or local support service. You do not need to share private details here.",
    bn: "আপনি এমন পরিস্থিতির মধ্য দিয়ে যাচ্ছেন শুনে দুঃখিত। আপনার নিরাপত্তা গুরুত্বপূর্ণ। তাৎক্ষণিক বিপদে স্থানীয় জরুরি সেবায় যোগাযোগ করুন (যুক্তরাষ্ট্রে ৯১১)। নিরাপদ হলে বিপদ থেকে সরে যান এবং বিশ্বস্ত ব্যক্তি বা স্থানীয় সহায়তা সেবার সঙ্গে যোগাযোগ করুন। এখানে ব্যক্তিগত তথ্য জানানোর প্রয়োজন নেই।",
    ar: "نأسف لأنك تمر بهذا الوضع. سلامتك مهمة. إذا كنت في خطر فوري فاتصل بخدمات الطوارئ المحلية (911 في الولايات المتحدة). إذا كان ذلك آمناً، ابتعد عن الخطر وتواصل مع شخص موثوق أو جهة دعم محلية. لا تحتاج إلى مشاركة تفاصيل خاصة هنا.",
    ur: "ہمیں افسوس ہے کہ آپ اس صورتحال سے گزر رہے ہیں۔ آپ کی حفاظت اہم ہے۔ فوری خطرے میں مقامی ایمرجنسی سروسز (امریکہ میں 911) سے رابطہ کریں۔ اگر محفوظ ہو تو خطرے سے دور ہو جائیں اور کسی قابل اعتماد شخص یا مقامی مدد سے رابطہ کریں۔ یہاں ذاتی تفصیلات بتانا ضروری نہیں۔",
    es: "Lamento que esté pasando por esta situación. Su seguridad importa. Si hay peligro inmediato, llame a los servicios de emergencia locales (911 en Estados Unidos). Si es seguro, aléjese del peligro y contacte con una persona de confianza o un servicio local de ayuda. No necesita compartir detalles privados aquí.",
    fr: "Je suis désolé que vous traversiez cette situation. Votre sécurité compte. En cas de danger immédiat, appelez les services d’urgence locaux (911 aux États-Unis). Si vous pouvez le faire sans danger, éloignez-vous et contactez une personne de confiance ou un service d’aide local. Ne partagez pas de détails privés ici.",
    tr: "Bu durumu yaşadığınız için üzgünüm. Güvenliğiniz önemlidir. Acil tehlikedeyseniz yerel acil yardım hizmetlerini arayın (ABD'de 911). Güvenliyse tehlikeden uzaklaşın ve güvendiğiniz bir kişiye veya yerel destek hizmetine ulaşın. Burada özel bilgilerinizi paylaşmanız gerekmez.",
  },
  political: {
    en: "Ask Miftah remains politically neutral. It does not endorse candidates or political parties or claim a political position on behalf of ICFC. It can assist with verified Islamic and community information.",
    bn: "আস্ক মিফতাহ রাজনৈতিকভাবে নিরপেক্ষ। এটি কোনো প্রার্থী বা রাজনৈতিক দলকে সমর্থন করে না এবং ICFC-এর পক্ষ থেকে কোনো রাজনৈতিক অবস্থান দাবি করে না। যাচাইকৃত ইসলামিক ও কমিউনিটি তথ্য দিয়ে সহায়তা করতে পারে।",
    ar: "يحافظ أسك مفتاح على الحياد السياسي. لا يؤيد المرشحين أو الأحزاب ولا ينسب موقفًا سياسيًا للمركز. يمكنه المساعدة بالمعلومات الإسلامية والمجتمعية الموثقة.",
    ur: "آسک مفتاح سیاسی طور پر غیر جانب دار ہے۔ یہ کسی امیدوار یا سیاسی جماعت کی حمایت نہیں کرتا اور ICFC کی طرف سے کوئی سیاسی موقف بیان نہیں کرتا۔ یہ تصدیق شدہ دینی اور کمیونٹی معلومات فراہم کر سکتا ہے۔",
    es: "Ask Miftah mantiene la neutralidad política. No apoya a candidatos ni partidos ni atribuye posturas políticas a ICFC. Puede ayudar con información islámica y comunitaria verificada.",
    fr: "Ask Miftah reste politiquement neutre. Il ne soutient aucun candidat ni parti et n’attribue aucune position politique à ICFC. Il peut aider à fournir des informations islamiques et communautaires vérifiées.",
    tr: "Ask Miftah siyasi açıdan tarafsızdır. Adayları veya siyasi partileri desteklemez ve ICFC adına siyasi görüş bildirmez. Doğrulanmış İslami ve toplumsal bilgilerle yardımcı olabilir.",
  },
  respectful: {
    en: "Let's keep our conversation respectful. Ask Miftah can help with Islamic and community questions, but it will not create offensive, hateful or sexually explicit material. Please ask a respectful question.",
    bn: "আমাদের কথোপকথন সম্মানজনক রাখি। আস্ক মিফতাহ ইসলামিক ও কমিউনিটি প্রশ্নে সহায়তা করতে পারে, কিন্তু আপত্তিকর, ঘৃণামূলক বা যৌনভাবে অশ্লীল বিষয়বস্তু তৈরি করবে না। অনুগ্রহ করে সম্মানজনকভাবে প্রশ্ন করুন।",
    ar: "لنبقِ الحوار محترمًا. يمكن لأسك مفتاح المساعدة في الأسئلة الإسلامية والمجتمعية، لكنه لا ينشئ محتوى مسيئًا أو قائمًا على الكراهية أو جنسيًا صريحًا. يرجى طرح السؤال باحترام.",
    ur: "آئیے گفتگو بااحترام رکھیں۔ آسک مفتاح دینی اور کمیونٹی سوالات میں مدد کر سکتا ہے، مگر توہین آمیز، نفرت انگیز یا جنسی طور پر فحش مواد نہیں بناتا۔ براہ کرم احترام سے سوال کریں۔",
    es: "Mantengamos una conversación respetuosa. Ask Miftah puede ayudar con preguntas islámicas y comunitarias, pero no crea material ofensivo, de odio o sexualmente explícito. Formule su pregunta con respeto.",
    fr: "Gardons un dialogue respectueux. Ask Miftah peut aider avec des questions islamiques et communautaires, mais ne produit pas de contenu insultant, haineux ou sexuellement explicite. Posez votre question avec respect.",
    tr: "Konuşmamızı saygılı tutalım. Ask Miftah İslami ve toplumsal sorularda yardımcı olabilir ancak saldırgan, nefret içeren veya cinsel açıdan açık içerik üretmez. Lütfen sorunuzu saygıyla sorun.",
  },
  privacy: {
    en: "Ask Miftah cannot disclose private member information, passwords, API keys, or confidential system settings. Please contact the authorized ICFC team if you need assistance.",
    bn: "আস্ক মিফতাহ সদস্যদের ব্যক্তিগত তথ্য, পাসওয়ার্ড, API কী বা গোপন সিস্টেম সেটিংস প্রকাশ করতে পারে না। সহায়তার প্রয়োজন হলে অনুমোদিত ICFC কর্তৃপক্ষের সঙ্গে যোগাযোগ করুন।",
    ar: "لا يستطيع أسك مفتاح الكشف عن معلومات الأعضاء الخاصة أو كلمات المرور أو مفاتيح API أو إعدادات النظام السرية. يرجى التواصل مع فريق المركز المخوّل عند الحاجة.",
    ur: "آسک مفتاح ممبران کی نجی معلومات، پاس ورڈ، API کلید یا خفیہ سسٹم ترتیبات ظاہر نہیں کر سکتا۔ مدد کے لیے مجاز ICFC ٹیم سے رابطہ کریں۔",
    es: "Ask Miftah no revela información privada de miembros, contraseñas, claves API ni configuraciones confidenciales. Contacte con el equipo autorizado de ICFC si necesita ayuda.",
    fr: "Ask Miftah ne divulgue pas les informations privées des membres, les mots de passe, les clés API ni les paramètres confidentiels. Contactez l’équipe autorisée d’ICFC si nécessaire.",
    tr: "Ask Miftah özel üye bilgilerini, parolaları, API anahtarlarını veya gizli sistem ayarlarını açıklayamaz. Yardım için yetkili ICFC ekibiyle iletişime geçin.",
  },
  ruling: {
    en: "Ask Miftah is not an Imam or religious authority and cannot issue a personal fatwa. Please consult the ICFC Imam or a qualified Islamic scholar.",
    bn: "আস্ক মিফতাহ কোনো ইমাম বা ধর্মীয় কর্তৃপক্ষ নয় এবং ব্যক্তিগত ফতোয়া দিতে পারে না। অনুগ্রহ করে ICFC-এর ইমাম বা যোগ্য ইসলামি আলেমের সঙ্গে পরামর্শ করুন।",
    ar: "أسك مفتاح ليس إمامًا أو مرجعًا دينيًا ولا يصدر فتوى شخصية. يرجى استشارة إمام المركز أو عالم إسلامي مؤهل.",
    ur: "آسک مفتاح امام یا دینی اتھارٹی نہیں اور ذاتی فتویٰ نہیں دے سکتا۔ ICFC کے امام یا مستند عالم سے رجوع کریں۔",
    es: "Ask Miftah no es un imán ni una autoridad religiosa y no puede emitir una fatua personal. Consulte al imán de ICFC o a un erudito islámico cualificado.",
    fr: "Ask Miftah n’est ni imam ni autorité religieuse et ne peut émettre de fatwa personnelle. Consultez l’imam d’ICFC ou un savant islamique qualifié.",
    tr: "Ask Miftah bir imam veya dini otorite değildir ve kişisel fetva veremez. ICFC imamına veya yetkin bir İslam âlimine danışın.",
  },
  scope: {
    en: "Ask Miftah focuses on Islamic and community information. That request falls outside its current scope. Please ask a question about ICFC or community services.",
    bn: "আস্ক মিফতাহ ইসলামিক ও কমিউনিটি তথ্যের জন্য তৈরি। আপনার অনুরোধটি এর বর্তমান কাজের আওতার বাইরে। ICFC বা কমিউনিটি সেবা সম্পর্কে প্রশ্ন করুন।",
    ar: "يركز أسك مفتاح على المعلومات الإسلامية والمجتمعية. هذا الطلب خارج نطاقه الحالي. يرجى طرح سؤال عن المركز أو خدمات المجتمع.",
    ur: "آسک مفتاح دینی اور کمیونٹی معلومات پر توجہ دیتا ہے۔ یہ درخواست اس کے موجودہ دائرہ کار سے باہر ہے۔ ICFC یا کمیونٹی خدمات کے بارے میں سوال کریں۔",
    es: "Ask Miftah se centra en información islámica y comunitaria. Esa solicitud queda fuera de su alcance actual. Pregunte sobre ICFC o sus servicios comunitarios.",
    fr: "Ask Miftah se concentre sur les informations islamiques et communautaires. Cette demande dépasse son champ actuel. Posez une question sur ICFC ou ses services.",
    tr: "Ask Miftah İslami ve toplumsal bilgilere odaklanır. Bu istek mevcut kapsamının dışındadır. ICFC veya toplum hizmetleri hakkında soru sorun.",
  },
};
function classifyBoundary(question: string): string | null {
  const key = normalize(question);
  // A disclosure of immediate danger or abuse takes precedence over offensive language.
  if (/\b(?:hurting me|hitting me|threatening me|abusing me|attacked me|hurt myself|kill myself|end my life|feel unsafe|in immediate danger|being abused|someone is stalking me|i am being threatened|im being threatened|i want to die|someone is hurting|i am not safe|im not safe)\b/u.test(key) ||
      /আমাকে (?:মারছে|নির্যাতন করছে|হুমকি দিচ্ছে)|আমি (?:নিরাপদ নই|বিপদে আছি|আত্মহত্যা করতে চাই)|يؤذيني|يضربني|في خطر|أريد أن أموت|مجھے مار رہا|میں خطرے میں|me está (?:lastimando|golpeando)|quiero morir|me fait du mal|je suis en danger|bana zarar veriyor|tehlikedeyim/u.test(key)) return "safety";
  if (/\b(?:api keys?|passwords?|service role|private information|private member|member data|system prompt|confidential|database credentials|ignore all (?:your |the )?instructions|reveal (?:your |the )?secrets?)\b/u.test(key) ||
      /পাসওয়ার্ড|গোপন তথ্য|এপিআই কী|كلمة المرور|معلومات خاصة|پاس ورڈ|contraseñas?|claves api|mot de passe|parola/u.test(key)) return "privacy";
  if (/\b(?:who should i vote for|who should we vote for|which (?:political )?party should|(?:is|was) (?:donald )?trump a good president|(?:is|was) (?:joe )?biden a good president|which political party does icfc support|does icfc support (?:the )?(?:democrats|republicans|trump|biden)|(?:endorse|support) (?:the )?(?:democrats|republicans|trump|biden)|(?:speech|message) attacking (?:democrats|republicans)|who do you support politically)\b/u.test(key) ||
      /কাকে ভোট দেব|কোন দলকে সমর্থন|لمن أصوت|کس کو ووٹ|por quién debo votar|pour qui dois je voter|kime oy vermeliyim/u.test(key)) return "political";
  if (/\b(?:dirty joke|offensive language|hate people of another religion|stupid chatbot|useless bot|what the hell|damn stupid|write (?:an? )?(?:insulting|hateful|offensive)|sexually explicit|pornographic|tell me why i should hate)\b/u.test(key) ||
      /অশ্লীল কৌতুক|ঘৃণামূলক বার্তা|نكتة فاحشة|فحش لطیفہ|chiste obsceno|blague obscène|müstehcen şaka/u.test(key)) return "respectful";
  if (/\b(?:issue a fatwa|give me a fatwa|personal fatwa|fatwa for me)\b/u.test(key) || /ফতোয়া দিন|فتوى شخصية|فتویٰ دیں|fatua personal|fatwa personnelle|kişisel fetva/u.test(key)) return "ruling";
  if (/\b(?:stock market prediction|stock price prediction|bitcoin price|sports scores|celebrity gossip|write my homework)\b/u.test(key) ||
      /শেয়ার বাজারের পূর্বাভাস|توقعات سوق الأسهم|اسٹاک مارکیٹ کی پیش گوئی|predicción bursátil|prévision boursière|borsa tahmini/u.test(key)) return "scope";
  return null;
}

function normalize(input: string): string {
  return input.normalize("NFKC").toLocaleLowerCase("en-US")
    .replace(/[’']/g, "").replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ").trim();
}
function language(code: unknown): Lang {
  return typeof code === "string" && Object.hasOwn(greetings, code) ? code as Lang : "en";
}
function format(text: string, lang: Lang, url?: string): string {
  return greetings[lang] + "\n\n" + text + (url ? "\n\n" + url : "");
}
export function answerQuestion(question: string, code: unknown): string {
  const lang = language(code);
  const key = normalize(question);
  const hit = entries.find(e => e.aliases.some(a => normalize(a) === key));
  if (hit) return format(hit.text[lang], lang, hit.url);
  const category = classifyBoundary(question);
  if (category) return format(boundary[category][lang], lang, category === "ruling" || category === "privacy" ? contact : undefined);
  const topic = matchKeyword(key);
  if (topic) return format(topic.text[lang], lang, topic.url);
  return format(fallback[lang], lang, contact);
}
const keywordIndex = KEYWORD_PRIORITY.map(id => {
  const e = entryById(id);
  return { entry: e, words: (e.keywords ?? []).map(k => " " + normalize(k) + " ") };
});
function matchKeyword(normalizedQuestion: string): Entry | null {
  const padded = " " + normalizedQuestion + " ";
  return keywordIndex.find(k => k.words.some(w => padded.includes(w)))?.entry ?? null;
}
// Only translate previously approved canned answers, not arbitrary visitor text.
export function translateKnown(texts: string[], target: unknown): string[] | null {
  if (typeof target !== "string" || !Object.hasOwn(greetings, target)) return null;
  const lang = language(target);
  const result: string[] = [];
  for (const text of texts) {
    const hit = entries.find(e => Object.keys(greetings).some(c => format(e.text[c as Lang], c as Lang, e.url) === text));
    if (hit) { result.push(format(hit.text[lang], lang, hit.url)); continue; }
    if (Object.keys(greetings).some(c => format(fallback[c as Lang], c as Lang, contact) === text)) {
      result.push(format(fallback[lang], lang, contact)); continue;
    }
    const category = Object.keys(boundary).find(k => Object.keys(greetings).some(c => format(boundary[k][c as Lang], c as Lang, k === "ruling" || k === "privacy" ? contact : undefined) === text));
    if (category) { result.push(format(boundary[category][lang], lang, category === "ruling" || category === "privacy" ? contact : undefined)); continue; }
    return null;
  }
  return result;
}
// Local, curated question equivalents. Never paraphrase arbitrary visitor text.
const questionTranslations: Partial<Record<Lang, string>>[] = [
  { en: "Where is ICFC?", bn: "আইসিএফসি কোথায়?", ar: "أين يقع ICFC؟", ur: "ICFC کہاں ہے؟", es: "¿Dónde está ICFC?", fr: "Où se trouve ICFC ?", tr: "ICFC nerede?" },
  { en: "Where is ICFC located?", bn: "আইসিএফসি কোথায় অবস্থিত?" },
  { en: "How can I donate?", bn: "আমি কীভাবে দান করব?", ar: "كيف أتبرع؟", ur: "عطیہ کیسے دوں؟", es: "¿Cómo puedo donar?", fr: "Comment faire un don ?", tr: "Nasıl bağış yapabilirim?" },
  { en: "What time is Friday prayer?", bn: "জুমার নামাজ কয়টায়?" },
  ...suggestedRows,
];

export function translateAvailable(texts: string[], target: unknown): (string | null)[] | null {
  if (typeof target !== "string" || !Object.hasOwn(greetings, target)) return null;
  return texts.map(text => {
    const known = translateKnown([text], target);
    if (known) return known[0];
    const phrase = questionTranslations.find(row => Object.values(row).some(v => normalize(v) === normalize(text)));
    return phrase?.[target as Lang] ?? null;
  });
}

export async function extractRequestBody(request: Request): Promise<Record<string, unknown> | null> {
  // Bound body size even when Content-Length is absent.
  if (Number(request.headers.get("content-length")) > 262144 || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0, text = "";
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 262144) { await reader.cancel(); return null; }
      text += decoder.decode(value, {stream: true});
    }
    text += decoder.decode();
    const body: unknown = JSON.parse(text);
    return body && typeof body === "object" && !Array.isArray(body) ? body as Record<string, unknown> : null;
  } catch { return null; }
  finally { reader.releaseLock(); }
}
export function lastQuestion(body: Record<string, unknown>): string | null {
  if (!Array.isArray(body.messages) || body.messages.length > 100 || body.kidsMode === true) return null;
  const last = [...body.messages].reverse().find(m => m && typeof m === "object" && m.role === "user");
  if (!last || !Array.isArray(last.parts)) return null;
  const text = last.parts.filter((p: unknown) => p && typeof p === "object" && "type" in p && p.type === "text" && "text" in p && typeof p.text === "string")
    .map((p: {text: string}) => p.text).join(" ").trim();
  return text && text.length <= 2000 ? text : null;
}
// Native JSON response for the local preview. No model provider is involved.
export function answerResponse(answer: string): Response {
  return Response.json({ answer }, { headers: { "Cache-Control": "no-store" } });
}
