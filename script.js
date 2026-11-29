(function () {
  "use strict";
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const safe = u => /^(https?:|mailto:|tel:|assets\/|\.\/)/.test(u || "") ? u : "";
  const track = n => { if (window.gtag) gtag("event", n); };

  /* الترجمة العربية. الإنجليزية تؤخذ من الصفحة نفسها. */
  const AR = {
    navHome: "الرئيسية", navProjects: "المشاريع", navAbout: "نبذة", navProcess: "طريقة العمل", navFaq: "الأسئلة", navContact: "لنتحدث <span>↗</span>",
    availability: "متاح للتعاون", heroOverline: "طالب IT · مطوّر · بنّاء", heroHello: "مرحباً، أنا",
    heroRole: "أحوّل الأفكار إلى تجارب رقمية مفيدة.",
    heroDescription: "أنا طالب تقنية معلومات أهتم بتطوير الويب وتطبيقات الجوال والأنظمة البرمجية. أتعلم عبر بناء مشاريع عملية تحل مشكلات حقيقية.",
    viewWork: "استعرض أعمالي <span>↗</span>", getInTouch: "تواصل معي", contactLink: "التواصل",
    alwaysLearning: "نتعلم دائماً، ونبني دائماً", scroll: "مرر للاستكشاف",
    showreelTitle: "لمحة عن <em>كيف أبني.</em>", showreelText: "مقدمة مرئية عن أعمالي وأفكاري ورحلتي في التطوير.", showreelPlaceholder: "فيديو التعريف قريباً",
    projectsTitle: "مشاريع <em>بهدف.</em>", projectsIntro: "مجموعة من الأفكار والأنظمة التي عملت عليها أو أطوّرها حالياً.",
    aboutTitle: "عقل فضولي.<br><em>وبنّاء عملي.</em>",
    aboutLead: "التقنية أكثر من كتابة الأكواد. إنها فهم الناس وحل المشكلات وجعل الأشياء المفيدة ممكنة.",
    aboutText: "أنا راغب، طالب تقنية معلومات أبني مهاراتي بالعمل العملي في المواقع والتطبيقات والأنظمة. أقدّر التفكير الواضح والتصميم المدروس والتحسّن المستمر.",
    areas: "مجالات أستكشفها",
    processTitle: "من الفكرة الأولى <em>إلى العمل المكتمل.</em>", processText: "عملية بسيطة ومدروسة تبقي كل مشروع في الاتجاه الصحيح.",
    step1Title: "الفهم", step1Text: "فهم الفكرة ومن تخدمهم والمشكلة المراد حلها.",
    step2Title: "التخطيط والتصميم", step2Text: "تنظيم المتطلبات ورسم اتجاه واضح وعملي.",
    step3Title: "البناء", step3Text: "تحويل الخطة إلى تجربة تعمل بعناية وتركيز.",
    step4Title: "الاختبار والتحسين", step4Text: "مراجعة التفاصيل والتعلم من الملاحظات والتحسين المستمر.",
    testimonialTitle: "العمل الجيد تتحدث عنه <em>التجارب الحقيقية.</em>",
    testimonialText: "ستظهر آراء العملاء هنا مع اكتمال المشاريع والتعاونات الموثّقة.", honestNote: "لا آراء وهمية · فقط الآراء الحقيقية",
    faqTitle: "أمور <em>تهمّك.</em>", faqIntro: "إجابات سريعة عن اهتماماتي وطريقة التواصل معي.",
    faq1q: "ما المشاريع التي تهمّني؟", faq1a: "المواقع وتطبيقات الجوال والأنظمة البرمجية التي تحل مشكلات عملية.",
    faq2q: "ما التقنيات التي أتعلمها؟", faq2a: "اهتماماتي الحالية: HTML وCSS وJavaScript وFlutter وPHP وقواعد البيانات وبيئة Node.js.",
    faq3q: "هل يمكن مناقشة فكرة مشروع؟", faq3a: "نعم. أرسل رسالة بوصف مختصر للفكرة وما تريد تحقيقه.",
    faq4q: "أين أرى أكوادي؟", faq4a: "زر حسابي على GitHub لاستعراض المستودعات المتاحة وأكواد المشاريع.",
    contactTitle: "لديك فكرة؟<br><em>لنجعلها مفيدة.</em>", contactText: "أخبرني بما تفكر فيه. يسعدني سماع الأفكار والتعاونات المثيرة.",
    whatsappButton: "راسلني على واتساب", githubButton: "حسابي على GitHub", rights: "جميع الحقوق محفوظة.", backTop: "العودة للأعلى ↑"
  };
  const UI = {
    en: { all: "All", built: "BUILT WITH", demo: "Live demo", code: "Source code", none: "No projects in this category yet.",
      live: "Live", progress: "In progress", done: "Completed", sample: "Sample", web: "Web", mobile: "Mobile", system: "Systems", network: "Networks" },
    ar: { all: "الكل", built: "التقنيات المستخدمة", demo: "التجربة", code: "الكود", none: "لا توجد مشاريع في هذا التصنيف بعد.",
      live: "منشور", progress: "قيد التنفيذ", done: "مكتمل", sample: "مثال", web: "ويب", mobile: "جوال", system: "أنظمة", network: "شبكات" }
  };
  let L; try { L = localStorage.getItem("lang"); } catch (e) {}
  L = L || SITE.defaultLang || "ar"; let cat = "all";
  const u = k => UI[L][k] || k;
  const tv = v => v && typeof v === "object" ? (v[L] || v.en || v.ar || "") : (v ?? "");

  /* الحسابات */
  const NAMES = [["github", "GitHub"], ["instagram", "Instagram"], ["facebook", "Facebook"], ["linkedin", "LinkedIn"], ["telegram", "Telegram"], ["youtube", "YouTube"]];
  const socials = NAMES.map(([k, n]) => [n, safe(SITE.social[k])]).filter(x => x[1]);
  const div = '<span class="social-divider"></span>';
  $("#heroSocial").innerHTML = socials.map(([n, h]) => `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${n} ↗</a>`).join(div) +
    (socials.length ? div : "") + '<a href="#contact" data-i18n="contactLink">Contact</a>';
  const pills = socials.filter(s => s[0] !== "GitHub"); if (SITE.email) pills.push(["Email", "mailto:" + SITE.email]);
  $("#contactSocial").innerHTML = pills.map(([n, h]) => `<a class="button button-outline button-small" href="${esc(h)}" target="_blank" rel="noopener noreferrer">${n} ↗</a>`).join("");
  $("#whatsappLink").href = "https://wa.me/" + encodeURIComponent(SITE.whatsapp);
  $$("[data-i18n]").forEach(e => { e._en = e.innerHTML; });

  /* الكشف عند التمرير */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }), { threshold: .12 }) : null;
  const watch = () => $$(".reveal:not(.visible)").forEach(e => io ? io.observe(e) : e.classList.add("visible"));

  /* معرض المشاريع */
  function renderFilters() {
    const used = [...new Set(PROJECTS.map(p => p.category))];
    $("#filters").innerHTML = used.length < 2 ? "" : ["all", ...used].map(k => `<button class="filter-btn" type="button" data-c="${k}" aria-pressed="${k === cat}">${u(k)}</button>`).join("");
  }
  function renderProjects() {
    const list = PROJECTS.filter(p => cat === "all" || p.category === cat);
    $("#projectsGrid").innerHTML = list.length ? list.map(p => {
      const i = PROJECTS.indexOf(p), t = tv(p.title), img = safe(p.image), d = safe(p.demo), c = safe(p.code);
      return `<article class="project-card reveal">
        <div class="project-media"><span class="mono-mark">${esc(t.trim().charAt(0).toUpperCase())}</span>${img ? `<img src="${esc(img)}" alt="${esc(t)}" loading="lazy" style="object-fit:${p.fit === "contain" ? "contain" : "cover"}" onerror="this.remove()">` : ""}<span class="project-cat">${u(p.category)}</span></div>
        <div class="project-body">
          <div class="project-topline"><span>${String(i + 1).padStart(2, "0")}</span><span class="project-status">${p.status ? u(p.status) : ""}</span></div>
          <h3>${esc(t)}</h3><p>${esc(tv(p.desc))}</p>
          <p class="mini-label">${u("built")}</p><div class="project-tags">${(p.tech || []).map(x => `<span>${esc(x)}</span>`).join("")}</div>
          ${d || c ? `<div class="project-links">${d ? `<a class="button button-gold button-small" href="${esc(d)}" target="_blank" rel="noopener noreferrer" data-t="demo">${u("demo")} ↗</a>` : ""}${c ? `<a class="button button-outline button-small" href="${esc(c)}" target="_blank" rel="noopener noreferrer" data-t="code">${u("code")} ↗</a>` : ""}</div>` : ""}
        </div></article>`;
    }).join("") : `<p>${u("none")}</p>`;
    watch();
  }
  $("#filters").addEventListener("click", e => { const b = e.target.closest(".filter-btn"); if (!b) return; cat = b.dataset.c; renderFilters(); renderProjects(); track("filter_" + cat); });
  $("#projectsGrid").addEventListener("click", e => { const a = e.target.closest("[data-t]"); if (a) track("project_" + a.dataset.t); });

  /* اللغة */
  function applyLang(l) {
    L = l; try { localStorage.setItem("lang", l); } catch (e) {}
    const rtl = l === "ar"; document.documentElement.lang = l; document.documentElement.dir = document.body.dir = rtl ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(e => { e.innerHTML = rtl && AR[e.dataset.i18n] !== undefined ? AR[e.dataset.i18n] : e._en; });
    $("#languageToggle").textContent = rtl ? "EN" : "AR";
    document.title = rtl ? "راغب ظاهر | مطوّر" : "Ragheb Zaher | Developer";
    renderFilters(); renderProjects();
  }
  $("#languageToggle").addEventListener("click", () => applyLang(L === "ar" ? "en" : "ar"));

  /* القائمة في الجوال */
  const mt = $("#menuToggle"), nl = $("#navLinks");
  mt.addEventListener("click", () => { const o = nl.classList.toggle("open"); mt.setAttribute("aria-expanded", o); });
  nl.addEventListener("click", e => { if (e.target.closest("a")) { nl.classList.remove("open"); mt.setAttribute("aria-expanded", "false"); } });

  /* تتبّع وإحصائيات (اختياري) */
  if (SITE.gaId) {
    const s = document.createElement("script"); s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(SITE.gaId); document.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", SITE.gaId);
  }
  $("#whatsappLink").addEventListener("click", () => track("whatsapp_click"));
  $("#contactSocial").addEventListener("click", e => { if (e.target.closest("a")) track("social_click"); });
  $("#year").textContent = new Date().getFullYear();

  applyLang(L); watch();
})();
