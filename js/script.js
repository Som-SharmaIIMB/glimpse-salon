/* ==========================================================
   GLIMPSE SALON — site scripts (all pages)
   Plain JavaScript, no libraries. Each feature is a small
   function so it is easy to read, test or switch off.
   Needs js/i18n.js to be loaded first.
   ========================================================== */

/* ----------------------------------------------------------
   SITE CONFIG: the ONE place to change contact details.
   contactVerified: true shows the number as a tap-to-call
   link and switches on the WhatsApp booking hand-off.
---------------------------------------------------------- */
const SITE_CONFIG = {
  phoneDisplay: "+91 76518 81422",
  phoneInternational: "917651881422",          // digits only, with country code
  contactVerified: true,
  mapsQuery: "Glimpse Salon by Shailja, Elite Crossing, Jhokan Bagh, Jhansi",
};

const PACKAGES = {
  signature: { key: "pkg.signature.title", en: "The Signature Experience", price: "₹999" },
  revival:   { key: "pkg.revival.title",   en: "The Hair Revival",         price: "₹1,999" },
  wedding:   { key: "pkg.wedding.title",   en: "The Wedding Experience",   price: "₹4,999" },
};
const SERVICES = {
  cut:       { key: "svc.cut.title",       en: "Haircut & Styling" },
  keratin:   { key: "svc.keratin.title",   en: "Hair Keratin" },
  spa:       { key: "svc.spa.title",       en: "Hair Spa" },
  bridal:    { key: "svc.bridal.title",    en: "HD Bridal Makeup" },
  celebrity: { key: "svc.celebrity.title", en: "Celebrity Makeup" },
  reception: { key: "svc.reception.title", en: "Reception Makeup" },
  facial:    { key: "svc.facial.title",    en: "Facials & Skin Care" },
  cleanup:   { key: "svc.cleanup.title",   en: "Clean Up" },
  threading: { key: "svc.threading.title", en: "Threading" },
  waxing:    { key: "svc.waxing.title",    en: "Waxing" },
  manicure:  { key: "svc.manicure.title",  en: "Manicure" },
  pedicure:  { key: "svc.pedicure.title",  en: "Pedicure" },
};

const I18N = window.GlimpseI18n;
const t = (key, vars) => I18N.t(key, vars);
/* Translated label for a key that lives in the HTML dictionary */
const label = (key, en) => {
  const el = document.querySelector(`[data-i18n="${key}"]`);
  return el ? el.textContent.trim() : en;
};

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  I18N.apply();
  setupLanguage();
  setupTheme();
  loadImages();
  setupEasyAccess();          // early: "pause animations" affects everything below
  setupNavigation();
  setupProgress();
  setupSplitText();
  setupHero();
  setupReveal();
  setupParallax();
  setupMagnetic();
  setupServiceFilter();
  setupLightbox();
  setupMobileCta();
  setupContact();
  setupBookingForm();
  setupPackageLinks();
  setupServiceLinks();
  setupBookingCtas();
  setupFeedbackForm();
  setupMusic();
  setupPageTransitions();
  setupScissorsCursor();
});

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
/* Animations run only if the system allows motion AND Easy Access hasn't paused them */
function motionOK() {
  return !prefersReducedMotion() && !document.documentElement.classList.contains("ea-pause");
}
function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch (e) { return null; }
  return null;
}

/* ----------------------------------------------------------
   1. Images: local file first, Unsplash copy as fallback.
   Run download-images.bat once to save photos locally.
---------------------------------------------------------- */
function loadImages(root) {
  (root || document).querySelectorAll("img[data-remote]").forEach((img) => {
    if (img.dataset.bound) return;
    img.dataset.bound = "1";
    const markLoaded = () => img.classList.add("is-loaded");
    const useRemote = () => {
      if (img.dataset.triedRemote) { img.classList.add("is-broken"); return; }
      img.dataset.triedRemote = "1";
      const picture = img.closest("picture");
      if (picture) picture.querySelectorAll("source[data-remote]").forEach((s) => { s.srcset = s.dataset.remote; });
      img.src = img.dataset.remote;
    };
    if (img.complete && img.naturalWidth > 0) { markLoaded(); return; }
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) useRemote();
    img.addEventListener("load", markLoaded);
    img.addEventListener("error", useRemote);
  });
}
window.GlimpseLoadImages = loadImages;   // used by the game page

/* ----------------------------------------------------------
   2. Language switch (EN | हिंदी)
---------------------------------------------------------- */
function setupLanguage() {
  document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
    btn.addEventListener("click", () => I18N.set(btn.dataset.lang));
  });
}

/* ----------------------------------------------------------
   3. Light / dark theme
   The <head> script already applied the saved or system
   theme before the page was drawn. Here we wire the button.
---------------------------------------------------------- */
function setupTheme() {
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="theme-color"]');
  const system = window.matchMedia("(prefers-color-scheme: dark)");

  const paint = () => {
    const dark = root.getAttribute("data-theme") === "dark";
    if (btn) btn.setAttribute("aria-label", t(dark ? "theme.toLight" : "theme.toDark"));
    if (btn) btn.setAttribute("aria-pressed", String(dark));
    if (meta) meta.setAttribute("content", dark ? "#0C1D1A" : "#FFFDF9");
  };
  const apply = (theme, save) => {
    root.classList.add("theme-anim");            // smooth colour change
    root.setAttribute("data-theme", theme);
    if (save) store("glimpse-theme", theme);
    paint();
    setTimeout(() => root.classList.remove("theme-anim"), 450);
  };

  if (btn) btn.addEventListener("click", () => apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true));
  // Follow the system setting only while the visitor hasn't chosen
  const onSystem = (e) => { if (!store("glimpse-theme")) apply(e.matches ? "dark" : "light", false); };
  if (system.addEventListener) system.addEventListener("change", onSystem);
  document.addEventListener("glimpse:lang", paint);
  paint();
}

/* ----------------------------------------------------------
   4. Navigation: sticky style, slide-in drawer, active link
---------------------------------------------------------- */
function setupNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav__toggle");
  const drawer = document.getElementById("nav-links");
  const scrim = document.getElementById("nav-scrim");
  if (!header || !toggle || !drawer) return;

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const isDrawer = () => getComputedStyle(toggle).display !== "none";
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
    drawer.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("menu-open", open);
    if (scrim) scrim.hidden = !open;
    // Closed drawer links are hidden from keyboard and screen readers (CSS also hides them)
    if (isDrawer()) drawer.toggleAttribute("inert", !open);
    else drawer.removeAttribute("inert");
    if (open) setTimeout(() => { const first = drawer.querySelector("a"); if (first) first.focus(); }, 60);
  };
  setMenu(false);
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  if (scrim) scrim.addEventListener("click", () => setMenu(false));
  // Drawer links: close first, then scroll (a page locked by the open menu can't scroll)
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", (e) => {
    if (!isDrawer()) return;
    const hash = a.getAttribute("href");
    const target = hash.startsWith("#") && hash.length > 1 ? document.querySelector(hash) : null;
    if (target) e.preventDefault();
    setMenu(false);
    if (target) requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: motionOK() ? "smooth" : "auto" });
      history.pushState(null, "", hash);
    });
  }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
    // keep Tab inside the open drawer
    if (e.key === "Tab" && drawer.classList.contains("is-open")) {
      const items = [toggle, ...drawer.querySelectorAll("a, button")].filter((el) => el.offsetParent !== null);
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let wasDrawer = isDrawer();
  window.addEventListener("resize", () => {
    const now = isDrawer();
    if (now !== wasDrawer) { wasDrawer = now; setMenu(false); }
  });
  document.addEventListener("glimpse:lang", () => toggle.setAttribute("aria-label", t(drawer.classList.contains("is-open") ? "nav.close" : "nav.open")));

  // Highlight the link of the section on screen (home page only)
  const navLinks = [...drawer.querySelectorAll('.nav__links a[href^="#"]')];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!sections.length || !("IntersectionObserver" in window)) return;
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));
}

/* Scroll progress bar at the very top */
function setupProgress() {
  const bar = document.getElementById("progress-bar");
  if (!bar) return;
  let ticking = false;
  const paint = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
  window.addEventListener("resize", paint);
  paint();
}

/* ----------------------------------------------------------
   5. Word-by-word headline reveal for [data-split] headings.
   Each word is wrapped in a mask so it slides up into view.
   Re-runs after a language switch (the text changes).
---------------------------------------------------------- */
function setupSplitText() {
  const els = [...document.querySelectorAll("[data-split]")];
  if (!els.length) return;
  const split = (el) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const parts = child.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.append(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w";
            const inner = document.createElement("span"); inner.textContent = p; inner.style.setProperty("--wi", i++);
            w.append(inner); frag.append(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== "BR" && !child.classList.contains("w")) {
          walk(child);
        }
      });
    };
    walk(el);
    el.classList.add("split");
  };
  const show = (el) => el.classList.add("is-split-in");

  if (!motionOK() || !("IntersectionObserver" in window)) {
    document.documentElement.classList.add("no-split");
    return;
  }
  els.forEach(split);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.3 });
  els.forEach((el) => (el.closest(".hero") ? null : io.observe(el)));
  // hero title animates as part of the hero entrance (see setupHero)

  // Language switch replaced the text: split again and show at once
  document.addEventListener("glimpse:lang", () => {
    if (!motionOK()) return;
    els.forEach((el) => { split(el); el.classList.add("is-split-in"); });
  });
}

/* ----------------------------------------------------------
   6. Hero: entrance, three photos in the arch frame.
   Photos change every 5 s (paused on hover, focus, hidden
   tab, reduced motion or Easy Access "pause animations").
   The small dots and a swipe also change the photo.
---------------------------------------------------------- */
function setupHero() {
  const hero = document.getElementById("hero");
  if (!hero) return;
  const title = hero.querySelector("[data-split]");
  requestAnimationFrame(() => setTimeout(() => {
    hero.classList.add("is-in");
    if (title) title.classList.add("is-split-in");
  }, 60));

  const slides = [...hero.querySelectorAll(".hero__slide")];
  const dots = [...hero.querySelectorAll(".hero__dot")];
  if (slides.length < 2) return;
  let current = 0, timer = null, paused = false;

  const show = (i) => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, n) => { s.classList.toggle("is-active", n === current); s.setAttribute("aria-hidden", String(n !== current)); });
    dots.forEach((d, n) => { d.classList.toggle("is-active", n === current); d.setAttribute("aria-pressed", String(n === current)); });
  };
  const stop = () => { clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (!motionOK() || paused || document.hidden) return;
    timer = setInterval(() => show(current + 1), 5000);
  };
  dots.forEach((d) => d.addEventListener("click", () => { show(Number(d.dataset.go)); start(); }));
  const visual = hero.querySelector(".hero__visual");
  visual.addEventListener("mouseenter", () => { paused = true; stop(); });
  visual.addEventListener("mouseleave", () => { paused = false; start(); });
  visual.addEventListener("focusin", () => { paused = true; stop(); });
  visual.addEventListener("focusout", () => { paused = false; start(); });
  let x0 = null, y0 = null;
  visual.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  visual.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    show(current + (dx < 0 ? 1 : -1));
    start();
  }, { passive: true });
  document.addEventListener("visibilitychange", start);
  document.addEventListener("glimpse:motion", start);
  start();
}

/* ----------------------------------------------------------
   Scroll reveal: cards, images and text fade / slide in.
   [data-count] numbers count up when they appear.
---------------------------------------------------------- */
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!motionOK() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => io.observe(el));
  // If animations get paused later, show everything still waiting
  document.addEventListener("glimpse:motion", () => { if (!motionOK()) items.forEach((el) => el.classList.add("is-visible")); });
}

/* Gentle parallax for [data-parallax="speed"] (desktop and tablet) */
function setupParallax() {
  const els = [...document.querySelectorAll("[data-parallax]")];
  if (!els.length) return;
  let ticking = false;
  const paint = () => {
    ticking = false;
    const on = motionOK() && window.innerWidth > 600;
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (!on) { el.style.transform = ""; return; }
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const offset = (r.top + r.height / 2 - vh / 2) * Number(el.dataset.parallax);
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  };
  const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
  window.addEventListener("scroll", ask, { passive: true });
  window.addEventListener("resize", ask);
  document.addEventListener("glimpse:motion", ask);
  paint();
}

/* Magnetic buttons: they lean towards the mouse, then spring back */
function setupMagnetic() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    const target = () => el.closest(".book-wrap") || el;
    el.addEventListener("mousemove", (e) => {
      if (!motionOK()) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.28;
      const y = (e.clientY - r.top - r.height / 2) * 0.38;
      target().style.transition = "transform .15s ease-out";
      target().style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    el.addEventListener("mouseleave", () => {
      target().style.transition = "transform .6s cubic-bezier(.34, 1.56, .64, 1)";
      target().style.transform = "";
    });
  });
}

/* Service filter tabs (All / Hair / Makeup / Skin / Nails / Threading & Waxing) */
function setupServiceFilter() {
  const buttons = [...document.querySelectorAll(".filter[data-filter]")];
  const cards = [...document.querySelectorAll(".svc[data-cat]")];
  const status = document.getElementById("filter-status");
  if (!buttons.length) return;
  let active = "all";
  const announce = () => {
    const n = cards.filter((c) => !c.classList.contains("is-filtered-out")).length;
    if (status) status.textContent = t("svc.showing", { n });
  };
  buttons.forEach((b) => b.addEventListener("click", () => {
    active = b.dataset.filter;
    buttons.forEach((x) => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-pressed", String(x === b)); });
    cards.forEach((c, i) => {
      const show = active === "all" || c.dataset.cat === active;
      c.classList.toggle("is-filtered-out", !show);
      c.classList.add("is-visible");
      if (show && motionOK()) { c.classList.remove("is-pop"); void c.offsetWidth; c.style.animationDelay = `${(i % 4) * 60}ms`; c.classList.add("is-pop"); }
    });
    announce();
  }));
  document.addEventListener("glimpse:lang", announce);
}

/* "Book" on a service card ticks that service in the booking form */
function setupServiceLinks() {
  const form = document.getElementById("booking-form");
  if (!form) return;
  document.querySelectorAll("[data-service]").forEach((a) => a.addEventListener("click", () => {
    if (form._selectService) form._selectService(a.dataset.service);
  }));
}

/* Gallery lightbox: arrows, Escape, focus kept inside, focus returned */
function setupLightbox() {
  const box = document.getElementById("lightbox");
  const items = [...document.querySelectorAll("[data-lightbox]")];
  if (!box || !items.length) return;
  const imgEl = document.getElementById("lb-img");
  const cap = document.getElementById("lb-cap");
  const count = document.getElementById("lb-count");
  const closeBtn = document.getElementById("lb-close");
  let index = 0, opener = null;

  const show = (i) => {
    index = (i + items.length) % items.length;
    const item = items[index];
    const thumb = item.querySelector("img");
    imgEl.style.animation = "none"; void imgEl.offsetWidth; imgEl.style.animation = "";
    imgEl.onerror = () => { imgEl.onerror = null; imgEl.src = item.dataset.remote; };
    imgEl.src = item.dataset.full;
    imgEl.alt = thumb ? thumb.alt : "";
    cap.textContent = thumb ? thumb.alt : "";
    count.textContent = `${index + 1} / ${items.length}`;
  };
  const open = (i) => {
    opener = document.activeElement;
    show(i);
    box.hidden = false;
    box.classList.add("is-open");
    document.documentElement.classList.add("menu-open");
    closeBtn.focus();
  };
  const close = () => {
    box.hidden = true;
    box.classList.remove("is-open");
    document.documentElement.classList.remove("menu-open");
    if (opener) opener.focus();
  };
  items.forEach((b, i) => b.addEventListener("click", () => open(i)));
  closeBtn.addEventListener("click", close);
  document.getElementById("lb-prev").addEventListener("click", () => show(index - 1));
  document.getElementById("lb-next").addEventListener("click", () => show(index + 1));
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") show(index + 1);
    else if (e.key === "ArrowLeft") show(index - 1);
    else if (e.key === "Tab") {
      const f = [...box.querySelectorAll("button")];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let x0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });
}

/* ----------------------------------------------------------
   7. Mobile booking bar: hidden while the form is on screen
---------------------------------------------------------- */
function setupMobileCta() {
  const bar = document.getElementById("mobile-cta");
  const booking = document.getElementById("book");
  if (!bar || !booking || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(([entry]) => bar.classList.toggle("is-hidden", entry.isIntersecting), { threshold: 0.05 }).observe(booking);
}

/* ----------------------------------------------------------
   8. Contact details from SITE_CONFIG
---------------------------------------------------------- */
function whatsappUrl(text) {
  const base = `https://wa.me/${SITE_CONFIG.phoneInternational}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
function setupContact() {
  const verified = SITE_CONFIG.contactVerified;
  document.querySelectorAll('[data-contact="phone"]').forEach((a) => {
    a.textContent = SITE_CONFIG.phoneDisplay;
    if (verified) a.href = `tel:+${SITE_CONFIG.phoneInternational}`;
    else a.removeAttribute("href");
  });
  document.querySelectorAll('[data-contact="whatsapp"]').forEach((a) => {
    if (verified) a.href = whatsappUrl();
    else a.hidden = true;
  });
  document.querySelectorAll('[data-contact="maps"]').forEach((a) => {
    a.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE_CONFIG.mapsQuery)}`;
  });
}

/* ----------------------------------------------------------
   9. Booking form: validation + personalised thank-you
   No backend: the thank-you screen hands the request to
   WhatsApp, and never claims the booking is already saved.
---------------------------------------------------------- */
function setupBookingForm() {
  const form = document.getElementById("booking-form");
  const thanks = document.getElementById("thanks");
  if (!form || !thanks) return;

  form.elements.date.min = todayISO();
  const serviceBoxes = [...form.querySelectorAll('input[name="services"]')];
  const packageRadios = [...form.querySelectorAll('input[name="package"]')];
  const servicesGroup = document.getElementById("services-group");
  const packageGroup = document.getElementById("package-group");
  const alertBox = document.getElementById("form-alert");
  const shownErrors = {};
  let lastData = null;

  // Step 1: services OR a package. Only the chosen group is shown,
  // and switching clears the other group so both can never be sent.
  const mode = () => form.querySelector('input[name="mode"]:checked').value;
  const syncMode = () => {
    const pkg = mode() === "package";
    servicesGroup.hidden = pkg;
    packageGroup.hidden = !pkg;
    if (pkg) serviceBoxes.forEach((b) => { b.checked = false; });
    else packageRadios.forEach((r) => { r.checked = false; });
    hideError("services"); hideError("package");
    updateAlert();
  };
  form.querySelectorAll('input[name="mode"]').forEach((r) => r.addEventListener("change", syncMode));
  serviceBoxes.forEach((b) => b.addEventListener("change", () => { hideError("services"); updateAlert(); }));
  packageRadios.forEach((r) => r.addEventListener("change", () => { hideError("package"); updateAlert(); }));
  form._selectPackage = (value) => {
    form.querySelector('input[name="mode"][value="package"]').checked = true;
    syncMode();
    const r = form.querySelector(`input[name="package"][value="${value}"]`);
    if (r) r.checked = true;
  };
  form._selectService = (value) => {
    if (mode() !== "services") {
      form.querySelector('input[name="mode"][value="services"]').checked = true;
      syncMode();
    }
    const box = form.querySelector(`input[name="services"][value="${value}"]`);
    if (box) {
      box.checked = true;
      hideError("services"); updateAlert();
      const wrap = box.closest(".choices");
      wrap.classList.remove("is-highlight"); void wrap.offsetWidth; wrap.classList.add("is-highlight");
    }
  };
  syncMode();

  ["name", "phone", "date", "time"].forEach((id) => form.elements[id].addEventListener("input", () => { hideError(id); updateAlert(); }));

  const LABEL_KEYS = { name: "form.name", phone: "form.phone", date: "form.date", time: "form.time", services: "form.servicesLegend", package: "form.packageLegend" };
  function showError(key, msgKey) {
    shownErrors[key] = msgKey;
    const el = document.getElementById(`${key}-error`);
    el.textContent = t(msgKey);
    el.closest(".field").classList.add("has-error");
    const input = document.getElementById(key);
    if (input) input.setAttribute("aria-invalid", "true");
  }
  function hideError(key) {
    delete shownErrors[key];
    const el = document.getElementById(`${key}-error`);
    if (!el) return;
    el.textContent = "";
    el.closest(".field").classList.remove("has-error");
    const input = document.getElementById(key);
    if (input) input.removeAttribute("aria-invalid");
  }
  // Summary above the button: names every field that still needs attention
  function updateAlert() {
    const keys = Object.keys(shownErrors);
    if (!keys.length) { alertBox.hidden = true; alertBox.textContent = ""; return; }
    const names = keys.map((k) => label(LABEL_KEYS[k], k));
    alertBox.textContent = t(keys.length === 1 ? "err.summary1" : "err.summaryN", { n: keys.length, list: names.join(", ") });
    alertBox.hidden = false;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = readForm(form);
    const errors = validate(data);
    const order = ["name", "phone", "date", "time", "services", "package"];
    order.forEach((k) => (errors[k] ? showError(k, errors[k]) : hideError(k)));
    updateAlert();
    const first = order.find((k) => errors[k]);
    if (first) {
      const target = first === "services" ? serviceBoxes[0] : first === "package" ? packageRadios[0] : form.elements[first];
      target.focus();
      return;
    }
    lastData = data;
    renderThanks(data);
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
    thanks.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  });

  document.getElementById("thanks-reset").addEventListener("click", () => {
    form.reset();
    lastData = null;
    syncMode();
    thanks.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });

  function renderThanks(d) {
    const firstName = d.name.split(/\s+/)[0];
    const when = { date: formatDate(d.date), time: formatTime(d.time) };
    document.getElementById("thanks-title").textContent = t("thanks.title", { name: firstName });
    document.getElementById("thanks-text").textContent = t("thanks.text", when);

    const summary = document.getElementById("thanks-summary");
    summary.textContent = "";
    const dl = document.createElement("dl");
    const choice = d.pkg !== "none"
      ? [t("sum.package"), `${label(PACKAGES[d.pkg].key, PACKAGES[d.pkg].en)} · ${PACKAGES[d.pkg].price} (${t("sum.demoPrice")})`]
      : [t("sum.services"), d.services.map((x) => label(SERVICES[x].key, SERVICES[x].en)).join(", ")];
    const rows = [[t("sum.name"), d.name], [t("sum.phone"), d.phoneRaw], [t("sum.when"), `${when.date}, ${when.time}`], choice];
    if (d.message) rows.push([t("sum.message"), d.message]);
    rows.forEach(([k, v]) => {
      const dt = document.createElement("dt"); dt.textContent = k;
      const dd = document.createElement("dd"); dd.textContent = v;   // textContent: typed text is never parsed as HTML
      dl.append(dt, dd);
    });
    summary.append(dl);

    const verified = SITE_CONFIG.contactVerified;
    document.getElementById("thanks-demo").innerHTML = verified
      ? t("thanks.demoVerified", { phone: SITE_CONFIG.phoneDisplay })
      : t("thanks.callUs");
    const wa = document.getElementById("thanks-whatsapp");
    if (verified) {
      const lines = [t("wa.hello"), `${t("sum.name")}: ${d.name}`, `${t("sum.phone")}: ${d.phoneRaw}`,
        `${t("sum.when")}: ${when.date}, ${when.time}`, `${choice[0]}: ${choice[1]}`];
      if (d.message) lines.push(`${t("sum.message")}: ${d.message}`);
      wa.href = whatsappUrl(lines.join("\n"));
      wa.hidden = false;
    } else {
      wa.hidden = true;
    }
  }

  document.addEventListener("glimpse:lang", () => {
    Object.keys(shownErrors).forEach((k) => showError(k, shownErrors[k]));
    updateAlert();
    if (lastData && !thanks.hidden) renderThanks(lastData);
  });
}

function readForm(form) {
  const phoneRaw = form.elements.phone.value.trim();
  const isPackage = form.querySelector('input[name="mode"]:checked').value === "package";
  const pkgRadio = form.querySelector('input[name="package"]:checked');
  return {
    name: form.elements.name.value.trim().replace(/\s+/g, " "),
    phoneRaw,
    phoneDigits: normalisePhone(phoneRaw),
    date: form.elements.date.value,
    time: form.elements.time.value,
    mode: isPackage ? "package" : "services",
    pkg: isPackage && pkgRadio ? pkgRadio.value : "none",
    services: isPackage ? [] : [...form.querySelectorAll('input[name="services"]:checked')].map((b) => b.value),
    message: form.elements.message.value.trim(),
  };
}

/* Returns { field: messageKey } for each problem */
function validate(d) {
  const e = {};
  if (!d.name) e.name = "err.nameEmpty";
  else if (d.name.length < 2) e.name = "err.nameShort";
  else if (!/^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u.test(d.name)) e.name = "err.nameChars";   // \p{M} allows Hindi names

  if (!d.phoneRaw) e.phone = "err.phoneEmpty";
  else if (!/^[6-9]\d{9}$/.test(d.phoneDigits)) e.phone = "err.phoneBad";

  if (!d.date) e.date = "err.dateEmpty";
  else if (d.date < todayISO()) e.date = "err.datePast";

  if (!d.time) e.time = "err.timeEmpty";
  else if (d.date === todayISO() && d.time <= nowHHMM()) e.time = "err.timePast";

  if (d.mode === "services" && d.services.length === 0) e.services = "err.services";
  if (d.mode === "package" && d.pkg === "none") e.package = "err.package";
  return e;
}

/* "98765 43210", "+91-98765-43210", "09876543210" → "9876543210" */
function normalisePhone(raw) {
  if (/[^\d\s()+-]/.test(raw)) return "";
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

function pad(n) { return String(n).padStart(2, "0"); }
function todayISO() { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function nowHHMM() { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; }
function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(I18N.lang === "hi" ? "hi-IN" : "en-IN",
    { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
function formatTime(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return new Date(2000, 0, 1, h, m).toLocaleTimeString(I18N.lang === "hi" ? "hi-IN" : "en-IN", { hour: "numeric", minute: "2-digit" });
}

/* ----------------------------------------------------------
   10. "Request this package" buttons pre-select the package
---------------------------------------------------------- */
function setupPackageLinks() {
  const form = document.getElementById("booking-form");
  if (!form) return;
  document.querySelectorAll("[data-package]").forEach((btn) => {
    btn.addEventListener("click", () => {
      form._selectPackage(btn.dataset.package);
    });
  });
}

/* ----------------------------------------------------------
   11. Easy Access panel (settings remembered per browser)
   Text size (5 steps), high contrast, readable font,
   highlight links, pause animations, reset.
   The <head> script applies saved settings before paint.
---------------------------------------------------------- */
function setupEasyAccess() {
  const toggle = document.getElementById("ea-toggle");
  const panel = document.getElementById("ea-panel");
  const root = document.documentElement;
  if (!toggle || !panel) return;
  const close = document.getElementById("ea-close");
  const reset = document.getElementById("ea-reset");
  const down = document.getElementById("ea-font-down");
  const up = document.getElementById("ea-font-up");
  const value = document.getElementById("ea-font-value");
  const boxes = [...panel.querySelectorAll("input[data-ea]")];
  const KEY = "glimpse-easy-access";
  const STEPS = { "-1": 92, 0: 100, 1: 110, 2: 120, 3: 130 };

  let state = { font: 0, flags: [] };
  try {
    const saved = JSON.parse(store(KEY));
    if (saved && !Array.isArray(saved)) state = { font: Number(saved.font) || 0, flags: saved.flags || [] };
  } catch (e) { /* ignore */ }

  const apply = () => {
    if (state.font) root.setAttribute("data-font", state.font); else root.removeAttribute("data-font");
    value.textContent = `${STEPS[state.font]}%`;
    down.disabled = state.font <= -1;
    up.disabled = state.font >= 3;
    boxes.forEach((b) => {
      b.checked = state.flags.includes(b.dataset.ea);
      root.classList.toggle(`ea-${b.dataset.ea}`, b.checked);
    });
    store(KEY, JSON.stringify(state));
    document.dispatchEvent(new CustomEvent("glimpse:motion"));
  };
  down.addEventListener("click", () => { state.font = Math.max(-1, state.font - 1); apply(); });
  up.addEventListener("click", () => { state.font = Math.min(3, state.font + 1); apply(); });
  boxes.forEach((b) => b.addEventListener("change", () => {
    state.flags = boxes.filter((x) => x.checked).map((x) => x.dataset.ea);
    apply();
  }));
  reset.addEventListener("click", () => { state = { font: 0, flags: [] }; apply(); });
  apply();

  const paintLabel = () => toggle.setAttribute("aria-label", t("ea.toggle"));
  paintLabel();
  document.addEventListener("glimpse:lang", paintLabel);

  const setOpen = (open) => {
    panel.hidden = !open;
    panel.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (open) up.disabled ? down.focus() : up.focus();
  };
  // stopPropagation keeps these clicks away from the "click outside" handler,
  // so the × button and the toggle always do exactly one thing
  toggle.addEventListener("click", (e) => { e.stopPropagation(); setOpen(panel.hidden); });
  close.addEventListener("click", (e) => { e.stopPropagation(); setOpen(false); toggle.focus(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { setOpen(false); toggle.focus(); } });
  document.addEventListener("click", (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
  });
}

/* ----------------------------------------------------------
   12. Booking buttons: arrow + sparkle and a short message.
   Mouse: on hover. Keyboard: on focus. Touch: on tap, the
   message shows briefly (the tap still works as normal).
---------------------------------------------------------- */
function setupBookingCtas() {
  document.querySelectorAll("[data-book]").forEach((btn, i) => {
    btn.classList.add("btn--book");
    btn.dataset.msgKey = i % 2 ? "cta.msg2" : "cta.msg1";

    // Wrap each button so the arrow, sparkle and message can sit
    // beside it without changing the button's own (translated) text
    const wrap = document.createElement("span");
    wrap.className = "book-wrap" + (btn.classList.contains("btn--block") ? " book-wrap--block" : "");
    if (btn.dataset.msgPos) wrap.dataset.msgPos = btn.dataset.msgPos;
    btn.parentNode.insertBefore(wrap, btn);
    const deco = document.createElement("span");
    deco.className = "btn__deco";
    deco.setAttribute("aria-hidden", "true");
    deco.innerHTML = '<span class="btn__spark">✦</span><span class="btn__arrow">→</span>';
    const msg = document.createElement("span");
    msg.className = "book-msg";
    msg.setAttribute("aria-hidden", "true");
    wrap.append(btn, deco, msg);

    // Touch screens: show the message briefly on tap
    btn.addEventListener("touchstart", () => {
      wrap.classList.add("show-msg");
      clearTimeout(wrap._timer);
      wrap._timer = setTimeout(() => wrap.classList.remove("show-msg"), 1800);
    }, { passive: true });
  });

  const paint = () => document.querySelectorAll(".book-wrap").forEach((w) => {
    w.querySelector(".book-msg").textContent = t(w.querySelector("[data-book]").dataset.msgKey);
  });
  paint();
  document.addEventListener("glimpse:lang", paint);
}

/* ----------------------------------------------------------
   13. Scissors cursor with a colourful trail
   Desktop mouse only. Off on touch, with reduced motion and
   with "pause animations". pointer-events: none, so it never
   blocks clicks or text selection; text fields keep the
   normal I-beam. States: hover (snipping), photo (ring),
   click (cut line + sparkles).
---------------------------------------------------------- */
function setupScissorsCursor() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const el = document.getElementById("scissors");
  const trailBox = document.getElementById("cursor-trail");
  if (!fine || !el) return;
  const root = document.documentElement;
  const FIELDS = "input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=reset]), textarea, select, [contenteditable='true']";
  const CLICKABLE = "a, button, label, summary, input[type=checkbox], input[type=radio], [role='button'], .choice, .card-flip, .star, .ea-switch";
  const MEDIA = ".gal__btn, .svc__media, .pkg__media, .hero__frame, .about__media, .strip";
  const COLORS = ["#08704F", "#087E83", "#F5D66D", "#FF8B75"];
  const DOTS = 10;
  const dots = [];
  for (let i = 0; i < DOTS; i++) {
    const d = document.createElement("i");
    d.style.setProperty("--c", COLORS[i % COLORS.length]);
    trailBox.append(d);
    dots.push({ el: d, x: -100, y: -100 });
  }

  let enabled = false, raf = 0;
  let tx = -100, ty = -100, x = -100, y = -100, tilt = 0, idle, lastX = 0, lastY = 0;
  const enable = (on) => {
    enabled = on;
    root.classList.toggle("has-scissors", on);
    if (on && !raf) raf = requestAnimationFrame(tick);
    if (!on) { cancelAnimationFrame(raf); raf = 0; }
  };

  document.addEventListener("mousemove", (e) => {
    tx = e.clientX; ty = e.clientY;
    if (!enabled) return;
    const inField = e.target.closest(FIELDS);
    el.classList.toggle("is-on", !inField);
    trailBox.style.opacity = inField ? "0" : "1";
    el.classList.toggle("is-media", !inField && !!e.target.closest(MEDIA));
    el.classList.toggle("is-hover", !inField && !e.target.closest(MEDIA) && !!e.target.closest(CLICKABLE));
    clearTimeout(idle);
    el.classList.add("is-moving");
    idle = setTimeout(() => el.classList.remove("is-moving"), 160);
  });
  document.addEventListener("mouseleave", () => { el.classList.remove("is-on"); trailBox.style.opacity = "0"; });
  document.addEventListener("mousedown", (e) => {
    if (!enabled || e.target.closest(FIELDS)) return;
    el.classList.add("is-snip");
    sparkle(e.clientX, e.clientY);
    snipLine(e.clientX, e.clientY);
  });
  document.addEventListener("mouseup", () => el.classList.remove("is-snip"));

  function tick() {
    const dx = tx - x;
    x += dx * 0.32;
    y += (ty - y) * 0.32;
    tilt += (Math.max(-18, Math.min(18, dx * 0.7)) - tilt) * 0.16;   // cut-like lean while moving
    el.style.transform = `translate3d(${x - 4}px, ${y - 6}px, 0) rotate(${-40 + tilt}deg)`;
    // trail: each dot follows the one before it
    let px = x, py = y;
    const speed = Math.min(1, Math.hypot(tx - lastX, ty - lastY) / 18);
    lastX = tx; lastY = ty;
    dots.forEach((d, i) => {
      d.x += (px - d.x) * 0.42;
      d.y += (py - d.y) * 0.42;
      const s = 1 - i / DOTS;
      d.el.style.transform = `translate3d(${d.x}px, ${d.y}px, 0) scale(${(s * 1.1).toFixed(2)})`;
      d.el.style.opacity = (s * 0.65 * speed + (el.classList.contains("is-moving") ? 0.12 * s : 0)).toFixed(2);
      px = d.x; py = d.y;
    });
    raf = requestAnimationFrame(tick);
  }

  function sparkle(cx, cy) {
    const burst = document.createElement("span");
    burst.className = "sparkle";
    burst.style.left = `${cx}px`;
    burst.style.top = `${cy}px`;
    for (let i = 0; i < 8; i++) {
      const p = document.createElement("i");
      const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.5;
      const dd = 16 + Math.random() * 14;
      p.style.setProperty("--dx", `${Math.cos(a) * dd}px`);
      p.style.setProperty("--dy", `${Math.sin(a) * dd}px`);
      p.style.setProperty("--c", COLORS[i % COLORS.length]);
      burst.append(p);
    }
    document.body.append(burst);
    setTimeout(() => burst.remove(), 650);
  }
  function snipLine(cx, cy) {
    const line = document.createElement("span");
    line.className = "snip-line";
    line.style.left = `${cx}px`; line.style.top = `${cy}px`;
    line.style.width = "60px";
    line.style.rotate = `${-20 + Math.random() * 40}deg`;
    document.body.append(line);
    setTimeout(() => line.remove(), 600);
  }

  const check = () => enable(motionOK());
  check();
  document.addEventListener("glimpse:motion", check);
}

/* ----------------------------------------------------------
   14. Feedback page: interactive stars + validation.
   There is no backend, so feedback is shown back to the
   visitor as a preview and is not stored or published.
---------------------------------------------------------- */
function setupFeedbackForm() {
  const form = document.getElementById("feedback-form");
  const thanks = document.getElementById("fb-thanks");
  if (!form || !thanks) return;

  const stars = [...form.querySelectorAll(".star")];
  const radios = stars.map((s) => s.querySelector("input"));
  const valueText = document.getElementById("fb-rating-value");
  const shown = {};
  let last = null;

  const current = () => { const r = radios.find((x) => x.checked); return r ? Number(r.value) : 0; };
  const paintStars = (hover) => {
    const on = hover || current();
    stars.forEach((s, i) => {
      s.classList.toggle("is-on", i < current());
      s.classList.toggle("is-hover", hover > 0 && i < hover);
    });
    valueText.textContent = on ? t("fb.ratingOf", { n: on }) : "";
  };
  stars.forEach((s, i) => {
    s.addEventListener("mouseenter", () => paintStars(i + 1));
    s.querySelector("input").addEventListener("change", () => {
      paintStars(0);
      hideError("rating");
      s.classList.remove("is-pop"); void s.offsetWidth; s.classList.add("is-pop");   // restart pop animation
    });
  });
  form.querySelector(".rating__stars").addEventListener("mouseleave", () => paintStars(0));

  const FIELDS = { name: "fb-name", rating: "fb-rating", service: "fb-service", text: "fb-text", email: "fb-email" };
  function showError(key, msgKey) {
    shown[key] = msgKey;
    const el = document.getElementById(`${FIELDS[key]}-error`);
    el.textContent = t(msgKey);
    el.closest(".field").classList.add("has-error");
    const input = document.getElementById(FIELDS[key]);
    if (input && key !== "rating") input.setAttribute("aria-invalid", "true");
  }
  function hideError(key) {
    delete shown[key];
    const el = document.getElementById(`${FIELDS[key]}-error`);
    el.textContent = "";
    el.closest(".field").classList.remove("has-error");
    const input = document.getElementById(FIELDS[key]);
    if (input) input.removeAttribute("aria-invalid");
  }
  ["name", "service", "text", "email"].forEach((k) => {
    const input = document.getElementById(FIELDS[k]);
    input.addEventListener(k === "service" ? "change" : "input", () => hideError(k));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = {
      name: form.elements.name.value.trim().replace(/\s+/g, " "),
      rating: current(),
      service: form.elements.service.value,
      text: form.elements.feedback.value.trim(),
      email: form.elements.email.value.trim(),
    };
    const errs = {};
    if (!d.name || d.name.length < 2) errs.name = "fb.errName";
    if (!d.rating) errs.rating = "fb.errRating";
    if (!d.service) errs.service = "fb.errService";
    if (d.text.length < 10) errs.text = "fb.errText";
    if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) errs.email = "fb.errEmail";
    const order = ["name", "rating", "service", "text", "email"];
    order.forEach((k) => (errs[k] ? showError(k, errs[k]) : hideError(k)));
    const first = order.find((k) => errs[k]);
    if (first) {
      (first === "rating" ? radios[0] : document.getElementById(FIELDS[first])).focus();
      return;
    }
    last = d;
    renderThanks(d);
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
    thanks.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
  });

  function renderThanks(d) {
    const service = form.querySelector(`#fb-service option[value="${d.service}"]`).textContent.trim();
    document.getElementById("fb-thanks-title").textContent = t("fb.thanksTitle", { name: d.name.split(" ")[0] });
    document.getElementById("fb-thanks-text").textContent =
      t(d.rating >= 4 ? "fb.thanksText" : "fb.thanksLow", { stars: d.rating, service });

    // Preview card built with textContent, so typed text is never treated as HTML
    const card = document.getElementById("fb-preview");
    card.textContent = "";
    const top = document.createElement("div"); top.className = "review__top";
    const mono = document.createElement("span"); mono.className = "review__mono"; mono.setAttribute("aria-hidden", "true");
    mono.textContent = d.name.charAt(0).toUpperCase();
    const who = document.createElement("div");
    const h = document.createElement("h4"); h.className = "review__name"; h.textContent = d.name;
    const svc = document.createElement("p"); svc.className = "review__svc"; svc.textContent = service;
    who.append(h, svc);
    const badge = document.createElement("span"); badge.className = "review__badge"; badge.textContent = t("fb.yourReview");
    top.append(mono, who, badge);
    const rating = document.createElement("span");
    rating.className = "stars-static"; rating.setAttribute("role", "img");
    rating.setAttribute("aria-label", t("fb.ratingOf", { n: d.rating }));
    for (let i = 0; i < 5; i++) {
      rating.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 24 24" aria-hidden="true" class="${i < d.rating ? "" : "is-off"}"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>`);
    }
    const quote = document.createElement("blockquote"); quote.className = "review__text";
    const para = document.createElement("p"); para.textContent = d.text;
    quote.append(para);
    card.append(top, rating, quote);
  }

  document.getElementById("fb-again").addEventListener("click", () => {
    form.reset();
    last = null;
    paintStars(0);
    thanks.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });

  document.addEventListener("glimpse:lang", () => {
    paintStars(0);
    Object.keys(shown).forEach((k) => showError(k, shown[k]));
    if (last && !thanks.hidden) renderThanks(last);
  });
}

/* ----------------------------------------------------------
   15. Background music player (off by default)
   - Three salon tracks; one <audio> element, so only one
     track can ever play at a time.
   - Never starts by itself: only after a visitor presses Play.
   - Play / pause fade in and out (Web Audio gain over
     http/https; volume ramp when opened as a file).
   - Switching track fades the current one out first.
   - Volume, chosen track and (for this tab only) position
     are remembered. If the visitor started music on one
     page, it carries on on the next; a browser that blocks
     that shows a gentle "tap to continue" hint instead.
   - If a track file is missing, it is marked unavailable and
     the original Glimpse ambience track is used instead.
   To add or change tracks: edit MUSIC_TRACKS (files live in
   assets/audio/) and assets/CREDITS.md.
---------------------------------------------------------- */
const MUSIC_TRACKS = [
  { file: "curling-my-hair.mp3",       title: "Curling My Hair",       artist: "BusinessStar" },
  { file: "salon.mp3",                 title: "Salon",                 artist: "The_Mountain" },
  { file: "our-beautiful-project.mp3", title: "Our Beautiful Project", artist: "Geoff Harvey" },
];
const MUSIC_FALLBACK = { file: "salon-ambience.mp3", title: "Glimpse Ambience", artist: "Original, CC0" };

function setupMusic() {
  const btn = document.getElementById("music-toggle");
  if (!btn) return;
  const base = btn.dataset.base || "assets/audio/";
  const panel = document.getElementById("music-panel");
  const more = document.getElementById("music-more");
  const playBtn = document.getElementById("music-play");
  const list = document.getElementById("music-list");
  const vol = document.getElementById("music-volume");
  const volOut = document.getElementById("music-volume-value");
  const nameEl = document.getElementById("music-track-name");
  const artistEl = document.getElementById("music-track-artist");
  const note = document.getElementById("music-note");

  const KEY = "glimpse-music";                 // this tab: { on, t, i }
  const PREFS = "glimpse-music-prefs";         // remembered: { i, v }
  const FADE_IN = 1600, FADE_OUT = 800, SWITCH_OUT = 650;
  const audio = new Audio();
  audio.loop = true;
  audio.preload = "none";

  let prefs = { i: 0, v: 0.32 };
  try { prefs = Object.assign(prefs, JSON.parse(store(PREFS)) || {}); } catch (e) { /* ignore */ }
  let index = Math.min(Math.max(0, Number(prefs.i) || 0), MUSIC_TRACKS.length - 1);
  let volume = Math.min(1, Math.max(0, Number(prefs.v)));
  if (Number.isNaN(volume)) volume = 0.32;
  const missing = new Set();
  let usingFallback = false;

  const AC = window.AudioContext || window.webkitAudioContext;
  let useGraph = !!AC && location.protocol.startsWith("http");
  let ctx = null, gain = null, playing = false, ramp = null, stopTimer = null, switching = 0;
  let wantPlay = false;                        // the visitor asked for music (Play pressed)

  const level = () => (gain ? gain.gain.value : audio.volume);
  const current = () => (usingFallback ? MUSIC_FALLBACK : MUSIC_TRACKS[index]);
  window.GlimpseMusic = { level, playing: () => playing, element: audio, track: () => current().title, index: () => index, volume: () => volume };

  function graph() {
    if (!useGraph || ctx) return;
    try {
      ctx = new AC();
      const src = ctx.createMediaElementSource(audio);
      gain = ctx.createGain();
      gain.gain.value = 0;
      src.connect(gain).connect(ctx.destination);
    } catch (e) { useGraph = false; ctx = null; gain = null; }
  }

  function fadeTo(to, ms, done) {
    cancelAnimationFrame(ramp);
    clearTimeout(stopTimer);
    if (gain) {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(to, now + ms / 1000);
      if (done) stopTimer = setTimeout(done, ms + 30);
      return;
    }
    const from = audio.volume, start = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - start) / ms);
      audio.volume = from + (to - from) * k;
      if (k < 1) ramp = requestAnimationFrame(step); else if (done) done();
    };
    ramp = requestAnimationFrame(step);
  }

  function savePrefs() { store(PREFS, JSON.stringify({ i: index, v: volume })); }
  function load() {
    const src = base + current().file;
    if (audio.getAttribute("src") !== src) { audio.src = src; }
  }

  /* ---------- drawing ---------- */
  // Track buttons are built once and then only updated, so a click never loses its target
  function renderList() {
    if (!list.children.length) {
      MUSIC_TRACKS.forEach((tr, i) => {
        const li = document.createElement("li");
        const b = document.createElement("button");
        b.type = "button";
        b.className = "music-track";
        b.dataset.track = i;
        const eq = document.createElement("span"); eq.className = "music-track__eq"; eq.setAttribute("aria-hidden", "true");
        eq.innerHTML = "<i></i><i></i><i></i>";
        const txt = document.createElement("span"); txt.className = "music-track__text";
        const t1 = document.createElement("strong"); t1.textContent = tr.title;
        txt.append(t1, document.createElement("small"));
        b.append(eq, txt);
        b.addEventListener("click", () => choose(i));
        li.append(b);
        list.append(li);
      });
    }
    [...list.querySelectorAll(".music-track")].forEach((b, i) => {
      const sel = i === index && !usingFallback;
      b.classList.toggle("is-current", sel);
      b.classList.toggle("is-missing", missing.has(i));
      b.setAttribute("aria-pressed", String(sel));
      b.querySelector("small").textContent = missing.has(i) ? t("music.notAdded") : MUSIC_TRACKS[i].artist;
    });
  }
  function paint(hint) {
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.querySelector(".music-toggle__text").textContent = t(playing ? "music.pause" : "music.play");
    btn.setAttribute("aria-label", t(playing ? "music.pauseLabelTrack" : "music.playLabelTrack", { track: current().title }));
    btn.title = hint ? t(hint) : "";
    btn.dataset.state = playing ? "playing" : "paused";
    if (panel) {
      panel.classList.toggle("is-playing", playing);
      playBtn.setAttribute("aria-pressed", String(playing));
      document.getElementById("music-play-label").textContent = t(playing ? "music.pauseShort" : "music.playShort");
      nameEl.textContent = current().title;
      artistEl.textContent = current().artist;
      vol.value = Math.round(volume * 100);
      volOut.textContent = `${Math.round(volume * 100)}%`;
      vol.style.setProperty("--fill", `${Math.round(volume * 100)}%`);
      vol.setAttribute("aria-valuetext", `${Math.round(volume * 100)}%`);
      renderList();
      note.hidden = !usingFallback && !hint;
      note.textContent = usingFallback ? t("music.fallbackNote") : (hint ? t(hint) : "");
    }
    if ("mediaSession" in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({ title: current().title, artist: current().artist, album: "Glimpse Salon by Shailja" });
        navigator.mediaSession.playbackState = playing ? "playing" : "paused";
      } catch (e) { /* ignore */ }
    }
  }

  /* ---------- playback ---------- */
  async function play(fromSaved) {
    graph();
    load();
    if (ctx && ctx.state === "suspended") { try { await ctx.resume(); } catch (e) { /* ignore */ } }
    if (!gain) audio.volume = 0; else gain.gain.value = 0;
    await audio.play();             // may reject if the browser blocks it
    playing = true;
    paint();
    fadeTo(volume, fromSaved ? 1200 : FADE_IN);
  }
  function pause() {
    wantPlay = false;
    playing = false;
    paint();
    fadeTo(0, FADE_OUT, () => { if (!playing) audio.pause(); });
  }
  // A missing file is handled by the "error" listener below; anything else (e.g. a browser block) shows a hint
  const failed = () => { playing = false; if (!audio.error) paint("music.error"); };
  const start = () => { wantPlay = true; return play(false).catch(failed); };
  const toggle = () => (playing ? pause() : start());

  // Switch track: fade the current one out, then start the new one
  function choose(i) {
    if (i === index && !usingFallback) { if (!playing) start(); return; }
    index = (i + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
    usingFallback = false;
    savePrefs();
    const token = ++switching;
    if (!playing) { audio.removeAttribute("src"); audio.load(); paint(); return; }
    fadeTo(0, SWITCH_OUT, () => {
      if (token !== switching) return;          // a newer choice won
      audio.pause();
      audio.currentTime = 0;
      load();
      play(false).catch(failed);
    });
    paint();
  }

  // A missing / broken file: mark it, then try the next track, or the original ambience
  audio.addEventListener("error", () => {
    if (!audio.getAttribute("src")) return;
    if (usingFallback) { playing = false; paint("music.error"); btn.classList.add("is-error"); return; }
    missing.add(index);
    const wasPlaying = playing || wantPlay;
    const next = MUSIC_TRACKS.findIndex((_, i) => !missing.has(i));
    if (next >= 0) index = next; else usingFallback = true;
    playing = false;
    load();
    paint(usingFallback ? null : "music.skipped");
    if (wasPlaying) start();
  });

  /* ---------- controls ---------- */
  btn.addEventListener("click", toggle);
  playBtn.addEventListener("click", toggle);
  document.getElementById("music-prev").addEventListener("click", () => choose(index - 1));
  document.getElementById("music-next").addEventListener("click", () => choose(index + 1));
  vol.addEventListener("input", () => {
    volume = Number(vol.value) / 100;
    if (playing) {
      if (gain) { gain.gain.cancelScheduledValues(ctx.currentTime); gain.gain.setTargetAtTime(volume, ctx.currentTime, 0.05); }
      else { cancelAnimationFrame(ramp); audio.volume = volume; }
    }
    volOut.textContent = `${vol.value}%`;
    vol.style.setProperty("--fill", `${vol.value}%`);
    vol.setAttribute("aria-valuetext", `${vol.value}%`);
    savePrefs();
  });

  // Panel open / close (works like Easy Access: ×, Escape, click outside)
  const eaPanel = document.getElementById("ea-panel");
  const setOpen = (open) => {
    panel.hidden = !open;
    panel.classList.toggle("is-open", open);
    more.setAttribute("aria-expanded", String(open));
    if (open) {
      if (eaPanel && !eaPanel.hidden) document.getElementById("ea-close").click();
      playBtn.focus();
    }
  };
  more.addEventListener("click", (e) => { e.stopPropagation(); setOpen(panel.hidden); });
  document.getElementById("music-close").addEventListener("click", (e) => { e.stopPropagation(); setOpen(false); more.focus(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { setOpen(false); more.focus(); } });
  document.addEventListener("click", (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !more.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });
  const eaToggle = document.getElementById("ea-toggle");
  if (eaToggle) eaToggle.addEventListener("click", () => { if (!panel.hidden) setOpen(false); });

  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.setActionHandler("play", start);
      navigator.mediaSession.setActionHandler("pause", pause);
      navigator.mediaSession.setActionHandler("previoustrack", () => choose(index - 1));
      navigator.mediaSession.setActionHandler("nexttrack", () => choose(index + 1));
    } catch (e) { /* ignore */ }
  }

  // Remember position for the next page in this tab
  const save = () => {
    try { sessionStorage.setItem(KEY, JSON.stringify({ on: playing, t: audio.currentTime || 0, i: index, f: usingFallback })); } catch (e) { /* ignore */ }
  };
  window.addEventListener("pagehide", save);
  document.addEventListener("glimpse:navigate", save);
  document.addEventListener("glimpse:lang", () => paint());

  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { saved = null; }
  if (saved && typeof saved.i === "number") { index = Math.min(saved.i, MUSIC_TRACKS.length - 1); usingFallback = !!saved.f; }
  paint();
  if (saved && saved.t) {
    load();
    audio.preload = "auto";
    audio.addEventListener("loadedmetadata", () => {
      try { audio.currentTime = saved.t % (audio.duration || Infinity); } catch (e) { /* ignore */ }
    }, { once: true });
    audio.load();
  }
  // Only continues music the visitor already started in this tab; never starts on a first visit
  if (saved && saved.on) {
    wantPlay = true;
    play(true).catch(() => { playing = false; paint("music.resumeHint"); btn.classList.add("is-hint"); });
  }
}

/* ----------------------------------------------------------
   16. Gentle page transitions between our own pages
---------------------------------------------------------- */
function setupPageTransitions() {
  const root = document.documentElement;
  window.addEventListener("pageshow", () => root.classList.remove("is-leaving"));
  if (prefersReducedMotion()) return;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
    if (url.pathname === location.pathname) return;          // same page: let anchors scroll
    e.preventDefault();
    document.dispatchEvent(new CustomEvent("glimpse:navigate"));
    root.classList.add("is-leaving");
    setTimeout(() => { location.href = url.href; }, 230);
  });
}
