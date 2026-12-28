const header = document.getElementById("header");
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

function setMenu(open) {
  navMenu.classList.toggle("active", open);
  menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", () =>
  setMenu(!navMenu.classList.contains("active")),
);
navMenu
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("click", (event) => {
  if (!navMenu.contains(event.target) && !menuBtn.contains(event.target)) {
    setMenu(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

const translations = {
  ar: {
    navServices: "الخدمات",
    navProcess: "آلية العمل",
    navAbout: "من نحن",
    navQuote: "ابدأ مشروعك",
    artScan: "امسح المنيو",
    artInv: "الفواتير",
    artShop: "متجرك",
    artHello: "أهلًا بك",
    studioBadge: "استوديو رقمي لتطوير المنتجات البرمجية",
    navSolutions: "الحلول",
    navHome: "الرئيسية",
    service6P3: "استشارات تقنية",
    service6P2: "ربط الأنظمة",
    service6P1: "أتمتة المهام",
    service6Btn: "اطلب استشارة",
    service6Tag: "لتحسين وربط أنظمتك",
    service3P3: "للعمليات اليومية",
    service3P2: "للمخازن والمكاتب",
    service3P1: "يعمل على Windows",
    service3Btn: "اطلب برنامجك",
    service3Tag: "للمكاتب والمحلات",
    service5P3: "تقارير واضحة",
    service5P2: "الفواتير",
    service5P1: "المبيعات والمخزون",
    service5Btn: "اطلب نظامك",
    service5Tag: "لإدارة شغلك اليومي",
    service4P3: "ربط واتساب والدفع",
    service4P2: "إدارة الطلبات",
    service4P1: "عرض المنتجات",
    service4Btn: "اطلب متجرك",
    service4Tag: "للمتاجر والتجارة",
    service2P3: "بهوية مشروعك",
    service2P2: "للعملاء والموظفين",
    service2P1: "واجهات سهلة",
    service2Btn: "اطلب تطبيقك",
    service2Tag: "Android و iOS",
    service1P3: "عربي وإنجليزي",
    service1P2: "متوافق مع الجوال",
    service1P1: "سريع التصفح",
    service1Btn: "اطلب موقعك",
    service1Tag: "للشركات والمشاريع",
    navWork: "أعمالنا",
    cap7: "منيو رقمي",
    menuTag: "للكوفيهات والمطاعم",
    menuTitle: "المنيو الرقمي",
    menuDesc: "زبونك يمسح الباركود من الطاولة، وينفتح له منيو بهوية محلك: صور واضحة، أقسام مرتبة، وأسعار محدّثة بدون إعادة طباعة.",
    menuP1: "تصميم بهوية محلك",
    menuP2: "عربي وإنجليزي",
    menuP3: "يفتح من الجوال بدون تطبيق",
    menuBtn: "اطلب منيو لمحلك",
    artMenu: "المنيو",
    artHot: "ساخن",
    artCold: "بارد",
    artSweet: "حلى",
    art1: "لاتيه",
    art2: "كورتادو",
    art3: "موكا",
    workTitle: "أعمال تقدر",
    workTitleHl: "تجرّبها بنفسك",
    workSubtitle: "مشاريع حقيقية شغّالة الآن. افتحها وجرّبها قبل ما تقرر.",
    arkanVideo: "جولة في موقع أركان الطاقة",
    arkanType: "موقع شركة",
    arkanName: "أركان الطاقة للبطاريات",
    arkanDesc: "موقع متكامل لشركة بطاريات لها 8 فروع في المنطقة الشرقية، فيه أداة تعطي العميل مقاس بطارية سيارته في 3 خطوات.",
    arkanP1: "أداة مقاس البطارية",
    arkanP2: "وضع ليلي ونهاري",
    arkanP3: "عربي وإنجليزي",
    arkanP4: "الفروع بخرائطها",
    tawariVideo: "جولة في موقع طوارئ الشرقية للسيارات",
    tawariType: "موقع خدمات",
    tawariName: "طوارئ الشرقية للسيارات",
    tawariDesc: "موقع خدمة طوارئ متنقلة في الدمام والخبر والقطيف. العميل يبدأ من مشكلة سيارته، ويوصل للخدمة المناسبة ويتصل مباشرة.",
    tawariP1: "صفحة لكل خدمة",
    tawariP2: "صفحة لكل مدينة",
    tawariP3: "اتصال وواتساب بضغطة",
    tawariP4: "متوافق مع الجوال",
    makkahVideo: "جولة في موقع معلم دهانات وديكورات مكة وجدة",
    makkahType: "موقع مقاولات وديكور",
    makkahName: "معلم دهانات وديكورات مكة وجدة",
    makkahDesc: "موقع لخدمات الدهانات والجبس والترميم في مكة وجدة. يعرض الأعمال مرتبة حسب نوعها، والعميل يرسل صور المكان ويطلب المعاينة على واتساب.",
    makkahP1: "معرض أعمال بفلتر",
    makkahP2: "صفحات لكل خدمة ومدينة",
    makkahP3: "أدلة ونصائح للعميل",
    makkahP4: "طلب معاينة عبر واتساب",
    visitSite: "زيارة الموقع",
    nextTitle: "مشروعك الجاي مكانه هنا",
    nextDesc: "احكِ لنا فكرتك، والاستشارة مجانية.",
    industry9: "السيارات وخدماتها",
    faq5Q: "كم تكلفة المشروع؟",
    faq5A: "تعتمد على نوع المشروع والخصائص المطلوبة. نفهم فكرتك أولًا في استشارة مجانية، ثم نعطيك السعر بعد وضوح النطاق.",
    quoteTitleHl: "دعنا نفهمها أولًا",
    optMenu: "منيو رقمي",
    heroTitle: "نبني حلولًا رقمية احترافية للشركات",
    heroTitleHl: "في السعودية",
    heroDesc:
      "APTIX تساعد الشركات ورواد الأعمال على تحويل الأفكار إلى مواقع ويب، تطبيقات جوال، تطبيقات سطح مكتب، متاجر إلكترونية وأنظمة إدارة قابلة للتوسع.",
    heroBtn1: "ابدأ مناقشة مشروعك",
    heroBtn2: "استكشف الخدمات",
    trust1: "تصميم متجاوب",
    trust2: "تجربة استخدام واضحة",
    trust3: "دعم عربي وإنجليزي",
    cap1: "مواقع إلكترونية",
    cap2: "تطبيقات جوال",
    cap3: "تطبيقات سطح مكتب",
    cap4: "متاجر إلكترونية",
    cap5: "أنظمة إدارة",
    cap6: "حلول تقنية",
    servicesTitle: "خدمات برمجية متكاملة",
    servicesTitleHl: "من الفكرة حتى الإطلاق",
    servicesSubtitle:
      "حلول عملية تناسب السوق السعودي، بواجهات حديثة وسهولة استخدام عالية.",
    service1Title: "تطوير مواقع الويب",
    service1Desc:
      "مواقع تعريفية، صفحات هبوط، منصات أعمال ومواقع شركات بتصميم سريع ومتوافق مع الجوال.",
    service2Title: "تطبيقات الجوال",
    service2Desc:
      "تطبيقات Android و iOS بواجهات سهلة وتجربة استخدام مناسبة للعملاء والموظفين.",
    service3Title: "تطبيقات سطح المكتب",
    service3Desc:
      "حلول Windows وأنظمة تشغيل داخلية للمكاتب، المحلات، المخازن والعمليات اليومية.",
    service4Title: "المتاجر الإلكترونية",
    service4Desc:
      "متاجر لعرض المنتجات وإدارة الطلبات وربط الواتساب أو وسائل الدفع عند الحاجة.",
    service5Title: "أنظمة الإدارة",
    service5Desc:
      "أنظمة مخصصة لإدارة العملاء، الموظفين، المبيعات، المخزون، الفواتير والتقارير.",
    service6Title: "الحلول التقنية",
    service6Desc:
      "تحليل الاحتياج، تحسين العمليات، الأتمتة، الربط بين الأنظمة والاستشارات التقنية.",
    solutionsTitle: "نخدم قطاعات متعددة",
    solutionsTitleHl: "بحلول قابلة للتخصيص",
    solutionsDesc:
      "لا نعتمد على قالب واحد لكل عميل. ندرس طبيعة النشاط، الجمهور المستهدف، طريقة العمل، ثم نبني الحل المناسب.",
    industry1: "التعليم والتدريب",
    industry2: "الصحة والعيادات",
    industry3: "التجارة والمتاجر",
    industry4: "المطاعم والكافيهات",
    industry5: "الشركات الناشئة",
    industry6: "الخدمات والمؤسسات",
    industry7: "المخازن والمبيعات",
    industry8: "العقارات والمكاتب",
    aboutTitle: "شركة برمجية تبدأ من شغلك،",
    aboutTitleHl: "لا من القالب",
    aboutDesc:
      "أبتكس شركة حلول برمجية تخدم الشركات ورواد الأعمال في السعودية. نبني مواقع وتطبيقات وأنظمة حديثة، ونركز على الوضوح والجودة وسهولة الاستخدام.",
    why1: "حلول مخصصة وليست قوالب جاهزة",
    why2: "تصميم متجاوب مع الجوال والكمبيوتر",
    why3: "تطوير منظم وقابل للتوسع",
    why4: "واجهة عربية وإنجليزية عند الحاجة",
    processTitle: "طريقة تنفيذ واضحة تقلل الأخطاء",
    processTitleHl: "وتزيد جودة النتيجة",
    process1Title: "تحليل المتطلبات",
    process1Desc:
      "نفهم الهدف، الجمهور، الخصائص المطلوبة، ونحدد نطاق المشروع بوضوح.",
    process2Title: "التصميم والتجربة",
    process2Desc:
      "نجهز واجهات مناسبة للهوية وتجربة استخدام سهلة قبل بدء البرمجة.",
    process3Title: "التطوير والاختبار",
    process3Desc:
      "نبني المشروع ونختبره على الجوال والكمبيوتر للتأكد من الأداء والاستقرار.",
    process4Title: "التسليم والدعم",
    process4Desc:
      "نسلم النسخة النهائية مع توضيح طريقة الاستخدام وخيارات التطوير مستقبلًا.",
    techTitle: "تقنيات مناسبة حسب نوع المشروع",
    faqTitle: "أسئلة يطرحها العملاء",
    faqTitleHl: "قبل بدء المشروع",
    faq1Q: "هل تخدمون كل مناطق السعودية؟",
    faq1A:
      "نعم، نخدم المشاريع في كل مناطق المملكة، ويمكن إدارة المشروع والتواصل بالكامل عن بُعد.",
    faq2Q: "هل يمكن تنفيذ مشروع مخصص بالكامل؟",
    faq2A:
      "نعم، يمكن بناء نظام أو تطبيق حسب احتياج النشاط بدل الاعتماد على قالب جاهز.",
    faq3Q: "هل الموقع يدعم العربية والإنجليزية؟",
    faq3A:
      "نعم، يمكن تصميم الموقع أو النظام بلغة واحدة أو بلغتين حسب طبيعة الجمهور المستهدف.",
    quoteTitle: "لديك فكرة أو مشروع؟",
    quoteDesc:
      "شاركنا فكرة المشروع والمتطلبات الأولية، وسنبدأ بمناقشة التفاصيل معك بهدوء قبل الحديث عن التكلفة. السعر يأتي في المرحلة الأخيرة بعد وضوح النطاق والخصائص المطلوبة.",
    formName: "الاسم",
    formCompany: "اسم الشركة / النشاط",
    formPhone: "رقم الواتساب",
    formEmail: "البريد الإلكتروني",
    formProject: "نوع المشروع",
    optWebsite: "موقع إلكتروني",
    optMobile: "تطبيق جوال",
    optDesktop: "تطبيق سطح مكتب",
    optStore: "متجر إلكتروني",
    optSystem: "نظام إدارة",
    optOther: "حل تقني آخر",
    formDetails: "اكتب وصفًا مختصرًا للمشروع",
    formBtn: "إرسال تفاصيل المشروع",
    footerTagline:
      "حلول رقمية احترافية للشركات ورواد الأعمال في السعودية.",
    footerLinksTitle: "روابط سريعة",
    footerContactTitle: "تواصل معنا",
    footerMarkets: "نخدم كل مناطق السعودية",
  },
  en: {
    navServices: "Services",
    navProcess: "Process",
    navAbout: "About",
    navQuote: "Start a Project",
    artScan: "Scan menu",
    artInv: "Invoices",
    artShop: "Your store",
    artHello: "Welcome",
    studioBadge: "Digital Product Studio",
    navSolutions: "Solutions",
    navHome: "Home",
    service6P3: "Technical consulting",
    service6P2: "System integration",
    service6P1: "Task automation",
    service6Btn: "Request a Consultation",
    service6Tag: "To improve and connect systems",
    service3P3: "For daily operations",
    service3P2: "For stores and offices",
    service3P1: "Runs on Windows",
    service3Btn: "Request Desktop Software",
    service3Tag: "For offices and shops",
    service5P3: "Clear reports",
    service5P2: "Invoices",
    service5P1: "Sales and stock",
    service5Btn: "Request a System",
    service5Tag: "For running your business",
    service4P3: "WhatsApp and payment",
    service4P2: "Order management",
    service4P1: "Product display",
    service4Btn: "Request a Store",
    service4Tag: "For shops and retail",
    service2P3: "In your brand",
    service2P2: "For customers and staff",
    service2P1: "Simple screens",
    service2Btn: "Request an App",
    service2Tag: "Android and iOS",
    service1P3: "Arabic and English",
    service1P2: "Works on mobile",
    service1P1: "Fast to browse",
    service1Btn: "Request a Website",
    service1Tag: "For companies and businesses",
    navWork: "Work",
    cap7: "Digital Menus",
    menuTag: "For cafes and restaurants",
    menuTitle: "Digital Menu",
    menuDesc: "Your customer scans the code on the table and opens a menu in your own brand: clear photos, organized sections and up-to-date prices with no reprinting.",
    menuP1: "Designed in your brand",
    menuP2: "Arabic and English",
    menuP3: "Opens on any phone, no app",
    menuBtn: "Get Your Menu",
    artMenu: "Menu",
    artHot: "Hot",
    artCold: "Iced",
    artSweet: "Sweets",
    art1: "Latte",
    art2: "Cortado",
    art3: "Mocha",
    workTitle: "Work you can",
    workTitleHl: "try yourself",
    workSubtitle: "Real projects, live right now. Open them and try them before you decide.",
    arkanVideo: "A tour of the Arkan Energy website",
    arkanType: "Company website",
    arkanName: "Arkan Energy Batteries",
    arkanDesc: "A complete website for a battery company with 8 branches in the Eastern Province, with a tool that gives customers their car battery size in 3 steps.",
    arkanP1: "Battery size finder",
    arkanP2: "Dark and light mode",
    arkanP3: "Arabic and English",
    arkanP4: "Branches with maps",
    tawariVideo: "A tour of the Tawari Al Sharqiya website",
    tawariType: "Service website",
    tawariName: "Tawari Al Sharqiya Roadside Assistance",
    tawariDesc: "A website for a mobile emergency car service in Dammam, Khobar and Qatif. Customers start from the problem, reach the right service and call directly.",
    tawariP1: "A page for each service",
    tawariP2: "A page for each city",
    tawariP3: "One-tap call and WhatsApp",
    tawariP4: "Works on mobile",
    makkahVideo: "A tour of the Makkah and Jeddah painting and decor website",
    makkahType: "Contractor website",
    makkahName: "Makkah & Jeddah Painting and Decor",
    makkahDesc: "A website for painting, gypsum and renovation services in Makkah and Jeddah. Work is sorted by type, and customers send photos of the space and book a visit on WhatsApp.",
    makkahP1: "Filterable work gallery",
    makkahP2: "Pages for each service and city",
    makkahP3: "Guides for homeowners",
    makkahP4: "Book a visit on WhatsApp",
    visitSite: "Visit website",
    nextTitle: "Your project goes here next",
    nextDesc: "Tell us your idea. The consultation is free.",
    industry9: "Automotive & Services",
    faq5Q: "How much does a project cost?",
    faq5A: "It depends on the type of project and the features you need. We understand your idea in a free consultation first, then give you a price once the scope is clear.",
    quoteTitleHl: "Let us understand it first",
    optMenu: "Digital Menu",
    heroTitle: "We build professional digital solutions for companies",
    heroTitleHl: "in Saudi Arabia",
    heroDesc:
      "APTIX helps businesses and entrepreneurs turn ideas into websites, mobile apps, desktop applications, e-commerce stores, and scalable management systems.",
    heroBtn1: "Discuss Your Project",
    heroBtn2: "Explore Services",
    trust1: "Responsive design",
    trust2: "Clear user experience",
    trust3: "Arabic and English support",
    cap1: "Websites",
    cap2: "Mobile Apps",
    cap3: "Desktop Apps",
    cap4: "E-commerce",
    cap5: "Management Systems",
    cap6: "Tech Solutions",
    servicesTitle: "Complete software services",
    servicesTitleHl: "from idea to launch",
    servicesSubtitle:
      "Practical solutions for the Saudi market, with modern interfaces and clear usability.",
    service1Title: "Website Development",
    service1Desc:
      "Corporate websites, landing pages, business platforms, and responsive company websites.",
    service2Title: "Mobile Applications",
    service2Desc:
      "Android and iOS applications with simple interfaces and useful experiences for customers and teams.",
    service3Title: "Desktop Applications",
    service3Desc:
      "Windows solutions and internal systems for offices, stores, inventory, and daily operations.",
    service4Title: "E-commerce Stores",
    service4Desc:
      "Stores for product display, order management, WhatsApp integration, and payment options when needed.",
    service5Title: "Management Systems",
    service5Desc:
      "Custom systems for customers, employees, sales, inventory, invoices, and reports.",
    service6Title: "Technical Solutions",
    service6Desc:
      "Requirements analysis, process improvement, automation, system integration, and technical consulting.",
    solutionsTitle: "We serve multiple industries",
    solutionsTitleHl: "with customizable solutions",
    solutionsDesc:
      "We do not use one template for every client. We study the business, audience, workflow, and build the right solution.",
    industry1: "Education & Training",
    industry2: "Healthcare & Clinics",
    industry3: "Retail & Commerce",
    industry4: "Restaurants & Cafes",
    industry5: "Startups",
    industry6: "Services & Organizations",
    industry7: "Inventory & Sales",
    industry8: "Real Estate & Offices",
    aboutTitle: "A software company that starts from your business,",
    aboutTitleHl: "not a template",
    aboutDesc:
      "APTIX is a software solutions company serving businesses and entrepreneurs in Saudi Arabia. We build modern websites, apps and systems with a focus on clarity, quality and usability.",
    why1: "Custom solutions, not ready-made templates",
    why2: "Responsive design for mobile and desktop",
    why3: "Organized and scalable development",
    why4: "Arabic and English interfaces when needed",
    processTitle: "A clear workflow that reduces errors",
    processTitleHl: "and improves quality",
    process1Title: "Requirements Analysis",
    process1Desc:
      "We understand the goal, audience, required features, and define the project scope clearly.",
    process2Title: "UI/UX Design",
    process2Desc:
      "We prepare interfaces that match the brand and create a simple user experience before development.",
    process3Title: "Development & Testing",
    process3Desc:
      "We build and test the product on mobile and desktop to ensure performance and stability.",
    process4Title: "Delivery & Support",
    process4Desc:
      "We deliver the final version with usage guidance and future development options.",
    techTitle: "Suitable technologies based on project type",
    faqTitle: "Common questions before",
    faqTitleHl: "starting a project",
    faq1Q: "Do you serve all regions of Saudi Arabia?",
    faq1A:
      "Yes. We work with businesses across the Kingdom, and projects can be managed fully remotely.",
    faq2Q: "Can you build a fully custom project?",
    faq2A:
      "Yes. A system or application can be built based on the business need instead of using a ready template.",
    faq3Q: "Can the website support Arabic and English?",
    faq3A:
      "Yes. The website or system can be built in one or two languages depending on the target audience.",
    quoteTitle: "Have an idea or project?",
    quoteDesc:
      "Share the idea and initial requirements, and we will discuss the details with you before talking about cost. Pricing comes later after the scope and required features are clear.",
    formName: "Name",
    formCompany: "Company / Business",
    formPhone: "WhatsApp Number",
    formEmail: "Email Address",
    formProject: "Project Type",
    optWebsite: "Website",
    optMobile: "Mobile App",
    optDesktop: "Desktop App",
    optStore: "E-commerce Store",
    optSystem: "Management System",
    optOther: "Other Tech Solution",
    formDetails: "Write a short description of the project",
    formBtn: "Send Project Details",
    footerTagline:
      "Professional digital solutions for businesses and entrepreneurs in Saudi Arabia.",
    footerLinksTitle: "Quick Links",
    footerContactTitle: "Contact",
    footerMarkets: "Serving all regions of Saudi Arabia",
  },
};
function savedLang() {
  try {
    return localStorage.getItem("aptix-lang") === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
}
let currentLang = savedLang();
const langToggle = document.getElementById("langToggle");

function setLanguage(lang) {
  currentLang = lang;
  try {
    localStorage.setItem("aptix-lang", lang);
  } catch {
    /* التخزين غير متاح */
  }
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", lang === "ar");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (t[el.dataset.i18n]) el.textContent = t[el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    if (t[el.dataset.i18nPlaceholder]) el.placeholder = t[el.dataset.i18nPlaceholder];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    if (t[el.dataset.i18nAria]) el.setAttribute("aria-label", t[el.dataset.i18nAria]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    if (t[el.dataset.i18nAlt]) el.alt = t[el.dataset.i18nAlt];
  });
  langToggle.textContent = lang === "ar" ? "EN" : "ع";
}
langToggle.addEventListener("click", () =>
  setLanguage(currentLang === "ar" ? "en" : "ar"),
);
setLanguage(currentLang);

/* ظهور العناصر عند التمرير */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* الفيديو يتحمّل ويشتغل فقط لما يظهر على الشاشة */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const videoObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting && !reduceMotion.matches) {
        if (!target.src) target.src = target.dataset.src;
        target.play().catch(() => {});
      } else {
        target.pause();
      }
    });
  },
  { threshold: 0.25 },
);
document.querySelectorAll("video.loop").forEach((v) => videoObserver.observe(v));

/* القسم الحالي في القائمة */
const navLinks = [...navMenu.querySelectorAll("a:not(.nav-only-mobile)")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = navLinks.find((a) => a.hash === "#" + entry.target.id);
      if (link) link.classList.toggle("current", entry.isIntersecting);
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
navLinks.forEach((a) => {
  const section = document.querySelector(a.hash);
  if (section) sectionObserver.observe(section);
});

/* خط الهيدر عند التمرير */
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const form = document.getElementById("quoteForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitBtn = form.querySelector("button[type='submit']");
  const originalText = submitBtn.textContent;

  note.textContent = "";
  submitBtn.disabled = true;
  submitBtn.textContent = currentLang === "ar" ? "جاري الإرسال..." : "Sending...";

  const formData = new FormData(form);

  const data = {
    name: formData.get("name") || "",
    company: formData.get("company") || "",
    whatsapp: formData.get("whatsapp") || "",
    email: formData.get("email") || "",
    projectType: formData.get("projectType") || "",
    message: formData.get("message") || "",
  };

  try {
    const response = await fetch("/.netlify/functions/submit-project", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Request failed");
    }

    form.reset();

    note.textContent =
      currentLang === "ar"
        ? "تم إرسال تفاصيل مشروعك بنجاح. سنراجع التفاصيل ونتواصل معك قريبًا."
        : "Your project details were sent successfully. We will contact you soon.";

    note.style.color = "#4ade80";
    note.style.fontWeight = "700";
    note.style.display = "block";
  } catch (error) {
    note.textContent =
      currentLang === "ar"
        ? "تعذّر إرسال الطلب. حاول مرة أخرى، أو راسلنا واتساب على 0579428744."
        : "We could not send your request. Try again, or message us on WhatsApp at 0579428744.";

    note.style.color = "#ff8f8f";
    note.style.fontWeight = "700";
    note.style.display = "block";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
});