/* =====================================================
   هذا هو الملف الوحيد الذي تعدّله لإضافة مشاريعك وحساباتك.
   ===================================================== */
const SITE = {
  defaultLang: "ar",                 // ar أو en
  whatsapp: "967770599017",
  email: "aboramyzaher13@gmail.com",                         // اكتب إيميلك لإظهاره في قسم التواصل
  gaId: "",                          // معرّف Google Analytics مثل G-XXXXXXXXXX
  social: {                          // الصق رابط كل حساب كاملاً. الفاضي لا يظهر.
    github: "https://github.com/Ragheb-Mohammed-Zaher",
    instagram: "https://www.instagram.com/ra__77_zh/",
    facebook: "https://www.facebook.com/share/1YuJgbhznn/",
    linkedin: "https://www.linkedin.com/in/ragheb-zaher-bb136a452",
    telegram: "https://t.me/+967770599017",
    youtube: "https://youtube.com/@user-wc7md7st9n?si=ZsO2m7jo5bIofTsJ"
  }
};

/* ---------------------------------------------------------------
   لإضافة مشروع جديد: انسخ بلوكاً كاملاً { ... }, والصقه في أول القائمة، ثم عدّل.
   category: web | mobile | system | network
   status:   اختياري: live | progress | done | sample (اتركه فاضياً ليختفي)
   fit:      اختياري: contain لعرض الصورة كاملة بدون قص (مناسب للصور العريضة)
   image:    ضع الصورة داخل assets/projects/ بمقاس تقريبي 1280×800
             وإذا تركتها فاضية أو لم توجد يظهر غلاف أنيق تلقائياً.
   desc:     شرح المشروع بسطرين أو ثلاثة. بلغتين: en للإنجليزية وar للعربية.
   tech:     التقنيات التي استخدمتها في المشروع.
   demo/code: روابط اختيارية، والفاضي لا يظهر.
   --------------------------------------------------------------- */
const PROJECTS = [
  {
    title: { en: "Educational Reference App", ar: "تطبيق المرجع التعليمي" },
    category: "mobile",
    desc: {
      en: "A mobile app that gives students one portal for books, summaries and exam models.",
      ar: "تطبيق جوال يوفر للطلاب بوابة واحدة شاملة للكتب والملخصات والنماذج."
    },
    tech: ["Flutter", "Dart", "Supabase"],
    image: "assets/projects/project-1.jpg", demo: "", code: ""
  },
  {
    title: { en: "Multi-Network Design (Cisco Packet Tracer)", ar: "تصميم شبكات مترابطة (Cisco Packet Tracer)" },
    category: "network", fit: "contain",
    desc: {
      en: "A simulated network linking three routers over serial WAN links, with six LAN subnets, switches, end devices, and DNS and DHCP servers.",
      ar: "شبكة محاكاة تربط ثلاثة راوترات عبر روابط WAN تسلسلية، مع ست شبكات محلية وسويتشات وأجهزة نهائية وخوادم DNS وDHCP."
    },
    tech: ["Cisco Packet Tracer", "Routing", "IP Addressing", "DNS", "DHCP", "Switching"],
    image: "assets/projects/project-2.jpg", demo: "", code: ""
  },
  {
    title: { en: "Student Management System", ar: "نظام إدارة الطلاب" },
    category: "system", fit: "contain",
    desc: {
      en: "A web dashboard to register and manage students, departments and majors, grades, academic results and reports.",
      ar: "لوحة تحكم ويب لتسجيل الطلاب وإدارتهم، وإدارة الأقسام والتخصصات والدرجات والنتائج الأكاديمية والتقارير."
    },
    tech: ["PHP", "MySQL", "phpMyAdmin"],
    image: "assets/projects/project-3.jpg", demo: "", code: ""
  },
  {
    title: { en: "Flight Booking Website", ar: "موقع حجز الطيران" },
    category: "web", fit: "contain",
    desc: {
      en: "A flight booking website where visitors browse destinations such as Dubai, Turkey, Switzerland and Japan and book tickets from home.",
      ar: "موقع لحجز تذاكر الطيران، يتصفح فيه الزائر وجهات مثل دبي وتركيا وسويسرا واليابان ويحجز من منزله."
    },
    tech: ["HTML", "CSS", "JavaScript"],
    image: "assets/projects/project-4.jpg", demo: "", code: ""
  }
];
