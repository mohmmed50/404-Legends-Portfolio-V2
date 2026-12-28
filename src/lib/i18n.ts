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
  nav: {
    about: "About",
    services: "Services",
    projects: "Projects",
    technology: "Technology",
    contact: "Contact",
    start: "Tell us your problem",
    home: "404 Legend — home",
    primary: "Primary",
    footer: "Footer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    title: "What's slowing your business down?",
    intro:
      "Pick the line you've said this week. We'll show you what it costs you and what we'd build to fix it.",
    costLabel: "What it costs you",
    fixLabel: "What we build for you",
    ask: "This is my problem",
    proof: "We've built this:",
    other: "Yours isn't here?",
    otherLink: "Tell us about it",
    items: {
      payroll: {
        quote: "Payroll takes days every month, and it still comes out wrong.",
        cost: "Attendance sits on one device, leave is on paper, and salaries are in Excel. Every month someone matches them by hand, and every mistake becomes an argument with an employee.",
        fix: "One system that takes the fingerprint record, applies shifts, overtime, and leave, and prepares payroll for you to review and approve.",
      },
      scattered: {
        quote:
          "Everything lives in Excel and WhatsApp, and nobody knows which file is the latest.",
        cost: "A client payment gets forgotten, a file goes missing, and you have to ask three people to get one number.",
        fix: "One place for your clients, projects, payments, and expenses, with permissions for each person and reports that are ready when you need them.",
      },
      queues: {
        quote: "People stand in line with no idea when their turn is.",
        cost: 'Crowding, complaints, and staff who spend the day answering "whose turn is it?" instead of serving people.',
        fix: "Printed tickets, a screen that shows the current number, and a page where staff call the next person, all in sync.",
      },
      parents: {
        quote:
          "Student attendance and fees are in a notebook, and parents keep calling.",
        cost: "Subscriptions slip by unpaid, and your evenings go to answering the same question from every parent.",
        fix: "An app that records attendance by QR, tracks payments and grades, and lets parents follow their child themselves.",
      },
      disconnected: {
        quote: "We type the same data into more than one system.",
        cost: "Double the work, numbers that never match, and decisions made on old information.",
        fix: "We connect the systems you already have, so data is entered once and shows up everywhere it's needed.",
      },
    },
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
      karma: "Karma Electronics",
    },
  },
  about: {
    eyebrow: "ABOUT 404 LEGEND",
    title: "A software engineering studio, not a website shop.",
    body: "404 Legend builds custom software, web and mobile applications, enterprise systems, and AI-powered products for organizations that need technology they can rely on. We take a problem from first conversation to a system running in production — and stay accountable for how it holds up.",
    builtTitle: "WHAT WE'VE BUILT",
    built: [
      "Education platforms",
      "Queue & operations systems",
      "Internal tools & dashboards",
      "Automation & AI workflows",
    ],
  },
  services: {
    eyebrow: "WHAT WE DO",
    title: "What changes in your business",
    intro:
      "You bring the problem. One team handles the rest, from the first conversation until your people are using the system.",
    items: {
      software: {
        title: "A system built around how you work",
        description:
          "You don't change your work to fit a ready-made program. We build the program to fit your work.",
      },
      web: {
        title: "Open it from anywhere",
        description:
          "Your work opens in the browser on any device, with nothing to install.",
      },
      mobile: {
        title: "An app in your customers' hands",
        description: "Android and iPhone apps for your customers or your team.",
      },
      architecture: {
        title: "Ready when you grow",
        description:
          "We plan the system so more branches, users, and data don't mean starting over.",
      },
      automation: {
        title: "Less repeated work",
        description:
          "Reports, reminders, and data entry that eat up the day run on their own.",
      },
      ai: {
        title: "AI where it saves you time",
        description:
          "Assistants that answer questions about your data, and tools that read images for you.",
      },
      integration: {
        title: "Your systems work together",
        description:
          "We connect what you already use, so nobody enters the same data twice.",
      },
    },
  },
  projects: {
    eyebrow: "OUR PROJECTS",
    title: "Real work, shipped and running.",
    intro:
      "Each of these started with someone's problem. Open the live ones and try them yourself.",
    live: "Live",
    demo: "Live demo",
    screenshot: "screenshot",
    more: "More on GitHub",
    match: "Closest to your problem",
    hrTags: ["Attendance", "Payroll", "AI Assistant"],
    karmaPanel: {
      title: "The admin panel",
      phone: "The admin panel on a phone",
      points: [
        "Change prices right in the table, and add products with photos from a phone",
        "See at a glance what is missing a price, a photo, or a description",
        "Accounts for the owner and the team, with a log of who changed what and when",
      ],
    },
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
      karma: {
        name: "Karma Electronics",
        description:
          "Online store for an electronics shop in 10th of Ramadan City: 387 products, Arabic and English search, and orders sent straight to the shop on WhatsApp. It comes with an admin panel where the shop manages prices and products from a phone.",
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
    title: "The technology we work with",
    intro:
      "We pick what fits your problem, not what's in fashion. You get a system built on well-known tools that any team can carry on with.",
    groups: {
      interface: {
        title: "Interfaces",
        note: "The screens you and your customers use.",
      },
      apps: {
        title: "Mobile and desktop",
        note: "Apps for the phone and the office.",
      },
      backend: {
        title: "Behind the scenes",
        note: "The rules and calculations that run the work.",
      },
      data: {
        title: "Data",
        note: "Where your records are stored.",
      },
      ai: {
        title: "AI and analysis",
        note: "Reading images and analysing numbers.",
      },
      delivery: {
        title: "Running and delivery",
        note: "Getting the system live and keeping it updated.",
      },
    },
  },
  contact: {
    eyebrow: "START HERE",
    title: "Tell us your problem. We'll tell you how we'd fix it.",
    intro:
      "Describe it the way you'd tell a friend, no technical terms needed. We'll come back with how we'd solve it, what it takes, and the risks worth knowing about.",
    subject: "Project inquiry — 404 Legend",
    whatsapp: "WhatsApp",
    form: {
      name: "Your name",
      nameHint: "Enter your name",
      message: "What's the problem?",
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
  nav: {
    about: "من نحن",
    services: "خدماتنا",
    projects: "مشاريعنا",
    technology: "التقنيات",
    contact: "تواصل معنا",
    start: "احكِ لنا مشكلتك",
    home: `${NAME_AR} — الرئيسية`,
    primary: "القائمة الرئيسية",
    footer: "روابط أسفل الصفحة",
    openMenu: "افتح القائمة",
    closeMenu: "أغلق القائمة",
  },
  hero: {
    title: "إيه اللي بيعطّل شغلك؟",
    intro:
      "اختر الجملة التي قلتها هذا الأسبوع، ونريك ماذا تكلّفك وماذا نبني لحلها.",
    costLabel: "ماذا تكلّفك",
    fixLabel: "ماذا نبني لك",
    ask: "دي مشكلتي",
    proof: "نفّذنا هذا في:",
    other: "مشكلتك ليست هنا؟",
    otherLink: "احكِ لنا عنها",
    items: {
      payroll: {
        quote: "المرتبات بتاخد أيام كل شهر، وبرضه بيطلع فيها غلط.",
        cost: "الحضور على جهاز، والإجازات على ورق، والمرتبات في Excel. كل شهر يراجعها شخص يدويًا، وكل خطأ يتحول إلى خلاف مع موظف.",
        fix: "نظام واحد يأخذ سجل البصمة، ويحسب الورديات والوقت الإضافي والإجازات، ويجهّز لك المرتبات لتراجعها وتعتمدها.",
      },
      scattered: {
        quote: "شغلنا كله على Excel وواتساب، ومحدش عارف آخر نسخة فين.",
        cost: "دفعة عميل تُنسى، وملف يضيع، وتسأل ثلاثة أشخاص لتعرف رقمًا واحدًا.",
        fix: "مكان واحد لعملائك ومشاريعك ومدفوعاتك ومصروفاتك، بصلاحيات لكل شخص وتقارير جاهزة وقت ما تحتاجها.",
      },
      queues: {
        quote: "الناس واقفة طوابير، ومحدش عارف دوره إمتى.",
        cost: "زحام وشكاوى، وموظفون يقضون يومهم في الرد على سؤال «الدور على مين؟» بدل خدمة الناس.",
        fix: "تذاكر مطبوعة، وشاشة تعرض الرقم الحالي، وصفحة ينادي منها الموظف الدور التالي، وكلها متزامنة.",
      },
      parents: {
        quote:
          "حضور الطلبة ومصاريفهم في كشكول، وأولياء الأمور مابيبطلوش اتصال.",
        cost: "اشتراكات لا تُدفع دون أن تنتبه، ووقتك يضيع في الرد على السؤال نفسه من كل ولي أمر.",
        fix: "تطبيق يسجل الحضور بـ QR، ويتابع المدفوعات والدرجات، ويتيح لولي الأمر أن يتابع ابنه بنفسه.",
      },
      disconnected: {
        quote: "بنكتب نفس البيانات في أكتر من سيستم.",
        cost: "مجهود مضاعف، وأرقام لا تتطابق، وقرارات مبنية على معلومات قديمة.",
        fix: "نربط الأنظمة التي لديك بالفعل، فتُكتب البيانات مرة واحدة وتظهر في كل مكان تحتاجها فيه.",
      },
    },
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
      karma: "كارما للإلكترونيات",
    },
  },
  about: {
    eyebrow: `عن ${NAME_AR}`,
    title: "استوديو هندسة برمجيات، لا مجرد شركة تصميم مواقع.",
    body: `نبني في ${NAME_AR} برمجيات مخصصة، وتطبيقات ويب وموبايل، وأنظمة مؤسسات، ومنتجات بالذكاء الاصطناعي للجهات التي تحتاج إلى تقنية تعتمد عليها. نرافق المشكلة من أول محادثة حتى يعمل النظام فعليًا، ونبقى مسؤولين عن أدائه بعد ذلك.`,
    builtTitle: "ما بنيناه",
    built: [
      "منصات تعليمية",
      "أنظمة طوابير وتشغيل",
      "أدوات داخلية ولوحات تحكم",
      "أتمتة وذكاء اصطناعي",
    ],
  },
  services: {
    eyebrow: "ماذا نقدم",
    title: "ماذا سيتغير في عملك",
    intro:
      "عليك المشكلة، وعلى فريق واحد كل الباقي، من أول محادثة حتى يستخدم فريقك النظام.",
    items: {
      software: {
        title: "نظام على مقاس عملك",
        description:
          "لن تغيّر طريقة عملك لتناسب برنامجًا جاهزًا، بل نبني البرنامج ليناسبك.",
      },
      web: {
        title: "افتحه من أي مكان",
        description: "عملك يفتح من المتصفح على أي جهاز، دون تثبيت أي شيء.",
      },
      mobile: {
        title: "تطبيق في يد عملائك",
        description: "تطبيقات أندرويد وآيفون لعملائك أو لفريقك.",
      },
      architecture: {
        title: "جاهز عندما تكبر",
        description:
          "نخطط النظام بحيث لا تبدأ من الصفر كلما زادت الفروع والمستخدمون والبيانات.",
      },
      automation: {
        title: "عمل مكرر أقل",
        description:
          "التقارير والتذكيرات وإدخال البيانات التي تأكل يومك تعمل وحدها.",
      },
      ai: {
        title: "ذكاء اصطناعي يوفر وقتك",
        description:
          "مساعد يجيب عن أسئلتك من بياناتك، وأدوات تقرأ الصور بدلًا منك.",
      },
      integration: {
        title: "أنظمتك تعمل معًا",
        description:
          "نربط ما تستخدمه بالفعل، فلا يكتب أحد البيانات نفسها مرتين.",
      },
    },
  },
  projects: {
    eyebrow: "مشاريعنا",
    title: "أعمال حقيقية، مُسلَّمة وتعمل.",
    intro:
      "كل نظام هنا بدأ بمشكلة عند شخص ما. افتح الأنظمة التي تعمل الآن وجرّبها بنفسك.",
    live: "يعمل الآن",
    demo: "جرّبه الآن",
    screenshot: "صورة من النظام",
    more: "المزيد على GitHub",
    match: "الأقرب لمشكلتك",
    hrTags: ["الحضور", "المرتبات", "مساعد ذكي"],
    karmaPanel: {
      title: "لوحة التحكم",
      phone: "لوحة التحكم على الموبايل",
      points: [
        "تعديل السعر من الجدول مباشرة، وإضافة المنتجات بصورها من الموبايل",
        "عدادات توضّح المنتجات التي ينقصها سعر أو صورة أو وصف",
        "حسابات لصاحب المحل وفريقه، وسجل بمن عدّل وماذا ومتى",
      ],
    },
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
      karma: {
        name: "كارما للإلكترونيات",
        description:
          "متجر لقطع الإلكترونيات في العاشر من رمضان: 387 منتجًا، وبحث بالعربية والإنجليزية، ويصل الطلب إلى المحل جاهزًا على واتساب. ومعه لوحة تحكم يدير منها المحل الأسعار والمنتجات من الموبايل.",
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
      "نختار ما يناسب مشكلتك لا ما يناسب الموضة، فتستلم نظامًا مبنيًا بأدوات معروفة يستطيع أي فريق أن يكمل عليها.",
    groups: {
      interface: {
        title: "الواجهات",
        note: "الشاشات التي تستخدمها أنت وعملاؤك.",
      },
      apps: {
        title: "الموبايل والكمبيوتر",
        note: "تطبيقات للهاتف ولأجهزة المكتب.",
      },
      backend: {
        title: "خلف الكواليس",
        note: "القواعد والحسابات التي تدير العمل.",
      },
      data: {
        title: "البيانات",
        note: "المكان الذي تُحفظ فيه سجلاتك.",
      },
      ai: {
        title: "الذكاء الاصطناعي والتحليل",
        note: "قراءة الصور وتحليل الأرقام.",
      },
      delivery: {
        title: "التشغيل والنشر",
        note: "تشغيل النظام وتحديثه باستمرار.",
      },
    },
  },
  contact: {
    eyebrow: "ابدأ من هنا",
    title: "احكِ لنا مشكلتك، ونقول لك كيف نحلها.",
    intro:
      "اكتبها كما تحكيها لصديق، دون مصطلحات تقنية. وسنرد عليك بطريقة الحل، وما يحتاجه، والمخاطر التي يجب أن تعرفها.",
    subject: "استفسار عن مشروع — 404 Legend",
    whatsapp: "واتساب",
    form: {
      name: "الاسم",
      nameHint: "اكتب اسمك",
      message: "ما المشكلة؟",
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
