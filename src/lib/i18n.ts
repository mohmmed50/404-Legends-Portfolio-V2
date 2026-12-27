import { SITE } from "@/lib/site";

export type Lang = "en" | "ar";

export const LANG_PATH: Record<Lang, string> = { en: "/", ar: "/ar" };

// Isolates the name so its digits don't jump to the wrong side in RTL text.
const NAME_AR = `\u2066${SITE.name}\u2069`;

const en = {
  dir: "ltr",
  meta: {
    locale: "en_US",
    tagline: SITE.tagline as string,
    description: SITE.description as string,
    keywords: [
      "software engineering studio",
      "custom software development",
      "web application development",
      "mobile app development",
      "system architecture",
      "AI solutions",
      "automation",
      "404 Legend",
    ],
  },
  skip: "Skip to content",
  splash: { enter: "ENTER", label: "404 Legend — enter the site" },
  nav: {
    about: "About",
    services: "Services",
    process: "Process",
    projects: "Projects",
    technology: "Technology",
    contact: "Contact",
    start: "Start a Project",
    home: "404 Legend — home",
    primary: "Primary",
    footer: "Footer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    badge: "SOFTWARE ENGINEERING STUDIO",
    title: ["Where", "404", "Becomes", "Legend."],
    intro:
      "We engineer custom software, digital products, and AI systems — turning complex problems into technology teams can rely on.",
    explore: "Explore Our Work",
    points: [
      "Systems in production",
      "Full-stack + AI",
      "Architecture-first delivery",
    ],
  },
  track: {
    label: "Track record",
    students: "Students served",
    projects: "Projects delivered",
    companies: "Factories and companies",
    logosTitle: "Organizations and products we've built for",
    logos: {
      afroEgypt: "Afro Egypt",
      znu: "Zagazig National University",
      union: "ZNU Students' Union",
      rsa: "RSA Academy",
      tabaany: "Tabaany",
    },
  },
  about: {
    eyebrow: "ABOUT 404 LEGEND",
    title: "A software engineering studio, not a website shop.",
    body: "404 Legend builds custom software, web and mobile applications, enterprise systems, and AI-powered products for organizations that need technology they can rely on. We take a problem from first conversation to a system running in production — and stay accountable for how it holds up.",
    problemIntro:
      "Every hard problem starts as a 404 — something missing, broken, or unsolved.",
    problems: [
      "A missing piece",
      "A broken system",
      "A workflow no one has automated",
      "A problem no one has solved yet",
    ],
    legendIntro:
      "What we bring to it — engineering discipline and the standard we hold every build to.",
    legend: [
      "Production systems, not prototypes",
      "Architecture that survives scale",
      "Code we can hand over and support",
      "Judgment on what to build — and what not to",
    ],
    builtTitle: "WHAT WE'VE BUILT",
    built: [
      "Education platforms",
      "Queue & operations systems",
      "Internal tools & dashboards",
      "Automation & AI workflows",
    ],
  },
  services: {
    eyebrow: "CAPABILITIES",
    title: "What we build",
    intro:
      "One team across the full stack — from the architecture decisions down to the last deployment.",
    items: {
      software: {
        title: "Software Engineering",
        description:
          "Custom systems built around real business requirements — not templates.",
      },
      web: {
        title: "Web Applications",
        description: "Scalable, responsive, production-ready web platforms.",
      },
      mobile: {
        title: "Mobile Applications",
        description: "Cross-platform and native apps that ship to real users.",
      },
      architecture: {
        title: "System Architecture",
        description:
          "APIs, databases, integrations, and infrastructure designed to scale.",
      },
      automation: {
        title: "Automation",
        description:
          "Repetitive workflows turned into reliable automated systems.",
      },
      ai: {
        title: "AI & Intelligent Systems",
        description:
          "AI-powered applications, computer vision, and intelligent workflows.",
      },
      integration: {
        title: "System Integration",
        description:
          "Connect existing systems, APIs, databases, and third-party services.",
      },
    },
  },
  process: {
    eyebrow: "HOW WE WORK",
    title: "Engineering process",
    intro:
      "Six stages, run in the open — you always know what we're on and what's next.",
    steps: [
      {
        title: "Discover",
        description:
          "Map the real problem, constraints, and what success looks like.",
      },
      {
        title: "Architect",
        description:
          "Design the system, data model, and integration boundaries.",
      },
      {
        title: "Build",
        description:
          "Engineer it in reviewable increments with tests alongside.",
      },
      {
        title: "Test",
        description: "Validate against real scenarios, edge cases, and load.",
      },
      {
        title: "Deploy",
        description: "Ship to production with monitoring and a rollback path.",
      },
      {
        title: "Evolve",
        description:
          "Maintain, optimize, and scale as the system earns its keep.",
      },
    ],
  },
  projects: {
    eyebrow: "OUR PROJECTS",
    title: "Real work, shipped and running.",
    intro:
      "A selection of systems we've engineered end to end. Try the live demos, or read the technical README on GitHub.",
    live: "Live",
    demo: "Live demo",
    screenshot: "screenshot",
    more: "More on GitHub",
    hrTags: ["Attendance", "Payroll", "AI Assistant"],
    items: {
      hr: {
        name: "HR System",
        description:
          "HR platform for factories and companies: fingerprint attendance, shifts, overtime, leave, approvals, and payroll. The link opens a product tour with sample data.",
      },
      tabaany: {
        name: "Tabaany",
        description:
          "App for private tutors in Egypt: QR attendance, subscriptions, payments, and grades, with parents following along. The demo runs on sample data.",
      },
      rsa: {
        name: "RSA Academy",
        description:
          "Education platform for tutoring centres — four role-based portals, real-time grading, and scheduled payment and attendance reminders.",
      },
      queue: {
        name: "ZNU Queue & Ticket System",
        description:
          "Queue and ticket-printing system in three synced parts: a desktop printer app, a public display, and a staff call page, live over Supabase.",
      },
      internal: {
        name: "Internal Management System",
        description:
          "404 Legend's own internal tool for running the studio — clients, projects, payments, expenses, and project files, built and used in-house.",
      },
      wedding: {
        name: "Wedding Invitation",
        description:
          "A digital wedding invitation on one page — splash screen, live countdown, calendar and maps links, fully customisable from a single config file.",
      },
      airport: {
        name: "Airport Semantic Segmentation",
        description:
          "Local training and inference pipeline for airport-surface semantic segmentation — U-Net with a ResNet34 encoder, built end to end in PyTorch.",
      },
      reminder: {
        name: "Hydration & Prayer Reminder Bot",
        description:
          "Windows background bot that schedules activity-based hydration breaks around local prayer times, with an offline cache when the API is unreachable.",
      },
      campus: {
        name: "Campus Core",
        description:
          "Graduation project: a campus learning-management system with a Flutter app, a Laravel backend, and a machine-learning module, built by an 8-person team.",
      },
      records: {
        name: "Student Records System",
        description:
          "ASP.NET Core system for equivalent-certificate students: automatic grade calculation per certificate, three-role review dashboards, and a full audit log.",
      },
      attendance: {
        name: "QR Attendance System",
        description:
          "Desktop app that checks students in via camera QR scans, writing straight into per-course Excel sheets with automatic Google Drive sync.",
      },
    },
  },
  technology: {
    eyebrow: "TECHNOLOGY",
    title: "The stack behind the work",
    intro:
      "We choose technology based on the problem, not the trend — and go deep on a focused set rather than chasing every new tool.",
    languages: "LANGUAGES",
    frameworks: "FRAMEWORKS & RUNTIME",
    data: "DATA",
    platforms: "PLATFORMS & AI",
    cloud: "Cloud Platforms",
  },
  contact: {
    eyebrow: "START HERE",
    title: "Have a problem worth engineering a solution for?",
    intro:
      "Tell us what you're building and where it's stuck. We'll come back with how we'd approach it — scope, stack, and the risks worth knowing about.",
    subject: "Project inquiry — 404 Legend",
    whatsapp: "WhatsApp",
    form: {
      name: "Your name",
      nameHint: "Enter your name",
      message: "What are you building?",
      whatsapp: "Continue on WhatsApp",
      email: "Continue by email",
      note: "Your message opens ready to send. Nothing is sent until you press send there.",
      namePrefix: "Name",
      subjectFrom: "Project inquiry from",
    },
  },
  footer: {
    blurb: "We turn complex problems into reliable software systems.",
    email: "Email 404 Legend",
    whatsapp: "Message 404 Legend on WhatsApp",
    github: "404 Legend on GitHub",
    facebook: "404 Legend on Facebook",
    linkedin: "404 Legend on LinkedIn",
    rights: "All rights reserved.",
    motto: "PREMIUM SOFTWARE SOLUTIONS",
  },
};

export type Dictionary = typeof en;

const ar: Dictionary = {
  dir: "rtl",
  meta: {
    locale: "ar_EG",
    tagline: "حيث يتحوّل 404 إلى أسطورة.",
    description: `${NAME_AR} استوديو هندسة برمجيات. نحوّل المشكلات المعقدة إلى أنظمة يُعتمد عليها: برمجيات مخصصة، وتطبيقات ويب وموبايل، وأنظمة مؤسسات، وأتمتة، وحلول ذكاء اصطناعي.`,
    keywords: [
      "شركة برمجة",
      "شركة برمجيات في مصر",
      "تصميم وبرمجة تطبيقات الموبايل",
      "تطوير تطبيقات الويب",
      "برمجة أنظمة مخصصة",
      "نظام موارد بشرية",
      "حلول ذكاء اصطناعي",
      "404 Legend",
    ],
  },
  skip: "انتقل إلى المحتوى",
  splash: { enter: "دخول", label: `${NAME_AR} — ادخل إلى الموقع` },
  nav: {
    about: "من نحن",
    services: "خدماتنا",
    process: "طريقة عملنا",
    projects: "مشاريعنا",
    technology: "التقنيات",
    contact: "تواصل معنا",
    start: "ابدأ مشروعك",
    home: `${NAME_AR} — الرئيسية`,
    primary: "القائمة الرئيسية",
    footer: "روابط أسفل الصفحة",
    openMenu: "افتح القائمة",
    closeMenu: "أغلق القائمة",
  },
  hero: {
    badge: "استوديو هندسة برمجيات",
    title: ["حيث يتحوّل", "404", "إلى", "أسطورة."],
    intro:
      "نبني برمجيات مخصصة ومنتجات رقمية وأنظمة ذكاء اصطناعي، ونحوّل المشكلات المعقدة إلى تقنية يعتمد عليها فريقك.",
    explore: "شاهد أعمالنا",
    points: [
      "أنظمة تعمل على أرض الواقع",
      "تطوير متكامل وذكاء اصطناعي",
      "نبدأ بتصميم البنية",
    ],
  },
  track: {
    label: "أرقامنا وعملاؤنا",
    students: "طالب استخدموا أنظمتنا",
    projects: "مشروع تم تسليمه",
    companies: "مصنع وشركة",
    logosTitle: "جهات ومنتجات عملنا عليها",
    logos: {
      afroEgypt: "أفرو إيجيبت",
      znu: "جامعة الزقازيق الأهلية",
      union: "اتحاد طلاب جامعة الزقازيق الأهلية",
      rsa: "أكاديمية RSA",
      tabaany: "تابعني",
    },
  },
  about: {
    eyebrow: `عن ${NAME_AR}`,
    title: "استوديو هندسة برمجيات، لا مجرد شركة تصميم مواقع.",
    body: `نبني في ${NAME_AR} برمجيات مخصصة، وتطبيقات ويب وموبايل، وأنظمة مؤسسات، ومنتجات بالذكاء الاصطناعي للجهات التي تحتاج إلى تقنية تعتمد عليها. نرافق المشكلة من أول محادثة حتى يعمل النظام فعليًا، ونبقى مسؤولين عن أدائه بعد ذلك.`,
    problemIntro: "كل مشكلة صعبة تبدأ كـ 404: شيء ناقص، أو معطّل، أو بلا حل.",
    problems: [
      "جزء ناقص",
      "نظام معطّل",
      "عمل يدوي لم يؤتمته أحد",
      "مشكلة لم يحلها أحد بعد",
    ],
    legendIntro: "ما نضيفه نحن: انضباط هندسي، ومعيار نلتزم به في كل ما نبنيه.",
    legend: [
      "أنظمة تعمل فعليًا، لا نماذج أولية",
      "بنية تتحمّل النمو",
      "كود يمكن تسليمه ودعمه",
      "رأي واضح فيما يستحق البناء وما لا يستحق",
    ],
    builtTitle: "ما بنيناه",
    built: [
      "منصات تعليمية",
      "أنظمة طوابير وتشغيل",
      "أدوات داخلية ولوحات تحكم",
      "أتمتة وذكاء اصطناعي",
    ],
  },
  services: {
    eyebrow: "خدماتنا",
    title: "ماذا نبني",
    intro: "فريق واحد يتولى العمل كله، من قرارات البنية حتى آخر خطوة في النشر.",
    items: {
      software: {
        title: "هندسة البرمجيات",
        description: "أنظمة مخصصة مبنية على احتياج عملك الحقيقي، لا على قوالب جاهزة.",
      },
      web: {
        title: "تطبيقات الويب",
        description: "منصات ويب جاهزة للتشغيل، تناسب كل الشاشات وتتوسع معك.",
      },
      mobile: {
        title: "تطبيقات الموبايل",
        description: "تطبيقات أندرويد وآيفون تصل إلى مستخدمين حقيقيين.",
      },
      architecture: {
        title: "تصميم بنية الأنظمة",
        description: "واجهات برمجية وقواعد بيانات وتكاملات وبنية تحتية مصممة للتوسع.",
      },
      automation: {
        title: "الأتمتة",
        description: "نحوّل الأعمال المتكررة إلى أنظمة تلقائية يُعتمد عليها.",
      },
      ai: {
        title: "الذكاء الاصطناعي والأنظمة الذكية",
        description: "تطبيقات بالذكاء الاصطناعي، ورؤية حاسوبية، وسير عمل ذكي.",
      },
      integration: {
        title: "ربط الأنظمة",
        description: "نربط أنظمتك الحالية بالواجهات البرمجية وقواعد البيانات والخدمات الخارجية.",
      },
    },
  },
  process: {
    eyebrow: "كيف نعمل",
    title: "خطوات العمل",
    intro: "ست مراحل واضحة، تعرف فيها دائمًا أين وصلنا وما الخطوة التالية.",
    steps: [
      {
        title: "الفهم",
        description: "نحدد المشكلة الحقيقية والقيود وشكل النجاح.",
      },
      {
        title: "التصميم",
        description: "نصمم النظام ونموذج البيانات ونقاط الربط.",
      },
      {
        title: "البناء",
        description: "ننفذ على أجزاء يمكن مراجعتها، ومعها اختباراتها.",
      },
      {
        title: "الاختبار",
        description: "نتحقق من الحالات الواقعية والاستثنائية وضغط الاستخدام.",
      },
      {
        title: "النشر",
        description: "نطلق النظام مع مراقبة مستمرة وخطة للرجوع عند الحاجة.",
      },
      {
        title: "التطوير",
        description: "نصون النظام ونحسّنه ونوسّعه كلما كبر عملك.",
      },
    ],
  },
  projects: {
    eyebrow: "مشاريعنا",
    title: "أعمال حقيقية، مُسلَّمة وتعمل.",
    intro:
      "مجموعة من الأنظمة التي بنيناها من البداية إلى النهاية. جرّب النسخ الحية، أو اقرأ التفاصيل التقنية على GitHub.",
    live: "يعمل الآن",
    demo: "جرّبه الآن",
    screenshot: "صورة من النظام",
    more: "المزيد على GitHub",
    hrTags: ["الحضور", "المرتبات", "مساعد ذكي"],
    items: {
      hr: {
        name: "نظام الموارد البشرية",
        description:
          "منصة موارد بشرية للمصانع والشركات: حضور بالبصمة، وورديات، ووقت إضافي، وإجازات، وموافقات، ومرتبات. الرابط يفتح جولة في النظام ببيانات تجريبية.",
      },
      tabaany: {
        name: "تابعني",
        description:
          "تطبيق للمدرسين في مصر: حضور بـ QR، واشتراكات، ومدفوعات، ودرجات، مع متابعة ولي الأمر. النسخة التجريبية تعمل ببيانات وهمية.",
      },
      rsa: {
        name: "أكاديمية RSA",
        description:
          "منصة تعليمية لمراكز الدروس: أربع بوابات حسب دور المستخدم، وتصحيح لحظي، وتذكيرات مجدولة بالمدفوعات والحضور.",
      },
      queue: {
        name: "نظام الطوابير والتذاكر لجامعة الزقازيق الأهلية",
        description:
          "نظام طوابير وطباعة تذاكر من ثلاثة أجزاء متزامنة: برنامج طباعة، وشاشة عرض للجمهور، وصفحة نداء للموظفين، تتحدث لحظيًا عبر Supabase.",
      },
      internal: {
        name: "نظام الإدارة الداخلي",
        description: `النظام الذي ندير به ${NAME_AR}: العملاء والمشاريع والمدفوعات والمصروفات وملفات المشاريع. بنيناه ونستخدمه بأنفسنا.`,
      },
      wedding: {
        name: "دعوة زفاف رقمية",
        description:
          "دعوة زفاف في صفحة واحدة: شاشة افتتاحية، وعدّ تنازلي، وروابط للتقويم والخريطة، وكل شيء قابل للتعديل من ملف واحد.",
      },
      airport: {
        name: "تحليل صور أرض المطارات",
        description:
          "نظام محلي لتدريب وتشغيل نموذج يميّز أجزاء أرض المطار في الصور، باستخدام U-Net مع ResNet34، ومبني بالكامل بـ PyTorch.",
      },
      reminder: {
        name: "بوت التذكير بالماء والصلاة",
        description:
          "برنامج يعمل في خلفية ويندوز، ينظم فترات شرب الماء حسب نشاطك ومواقيت الصلاة، ويعمل دون إنترنت بآخر مواقيت محفوظة.",
      },
      campus: {
        name: "Campus Core",
        description:
          "مشروع تخرج: نظام لإدارة التعلم في الجامعة، بتطبيق Flutter وخادم Laravel ووحدة تعلم آلي، نفذه فريق من 8 أفراد.",
      },
      records: {
        name: "نظام سجلات الطلاب",
        description:
          "نظام بـ ASP.NET Core لطلاب الشهادات المعادلة: حساب تلقائي للدرجات حسب الشهادة، ولوحات مراجعة لثلاثة أدوار، وسجل كامل للعمليات.",
      },
      attendance: {
        name: "نظام الحضور بـ QR",
        description:
          "برنامج يسجل حضور الطلاب بمسح QR بالكاميرا، ويكتب مباشرة في ملف Excel لكل مادة، مع مزامنة تلقائية مع Google Drive.",
      },
    },
  },
  technology: {
    eyebrow: "التقنيات",
    title: "التقنيات التي نعمل بها",
    intro:
      "نختار التقنية حسب المشكلة لا حسب الموضة، ونتعمق في مجموعة محددة بدلًا من ملاحقة كل أداة جديدة.",
    languages: "لغات البرمجة",
    frameworks: "أطر العمل والتشغيل",
    data: "البيانات",
    platforms: "المنصات والذكاء الاصطناعي",
    cloud: "منصات سحابية",
  },
  contact: {
    eyebrow: "ابدأ من هنا",
    title: "لديك مشكلة تستحق حلًا هندسيًا؟",
    intro:
      "احكِ لنا ماذا تبني وأين توقفت، وسنرد عليك بتصورنا للحل: نطاق العمل، والتقنيات، والمخاطر التي يجب أن تعرفها.",
    subject: "استفسار عن مشروع — 404 Legend",
    whatsapp: "واتساب",
    form: {
      name: "الاسم",
      nameHint: "اكتب اسمك",
      message: "ما الذي تريد بناءه؟",
      whatsapp: "أكمل على واتساب",
      email: "أكمل بالبريد الإلكتروني",
      note: "ستُفتح رسالتك جاهزة للإرسال، ولن يُرسل شيء حتى تضغط إرسال هناك.",
      namePrefix: "الاسم",
      subjectFrom: "استفسار عن مشروع من",
    },
  },
  footer: {
    blurb: "نحوّل المشكلات المعقدة إلى أنظمة يُعتمد عليها.",
    email: `راسل ${NAME_AR} بالبريد الإلكتروني`,
    whatsapp: `راسل ${NAME_AR} على واتساب`,
    github: `${NAME_AR} على GitHub`,
    facebook: `${NAME_AR} على فيسبوك`,
    linkedin: `${NAME_AR} على لينكدإن`,
    rights: "جميع الحقوق محفوظة.",
    motto: "حلول برمجية احترافية",
  },
};

export const DICTIONARY: Record<Lang, Dictionary> = { en, ar };
