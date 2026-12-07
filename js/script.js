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
  haircut: { key: "svc.haircut.one", en: "Haircut" },
  colour: { key: "svc.colour.one", en: "Hair Colour" },
  styling: { key: "svc.styling.one", en: "Hair Styling" },
  treatment: { key: "svc.treatment.one", en: "Hair Treatment" },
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
  setupNavigation();
  setupHero();
  setupReveal();
  setupMobileCta();
  setupContact();
  setupBookingForm();
  setupPackageLinks();
  setupEasyAccess();
  setupBookingCtas();
  setupFeedbackForm();
  setupMusic();
  setupPageTransitions();
  setupScissorsCursor();
});

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    if (meta) meta.setAttribute("content", dark ? "#1C1615" : "#F6EDE5");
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
   4. Navigation: sticky style, hamburger, active link
---------------------------------------------------------- */
function setupNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav__toggle");
  const links = document.getElementById("nav-links");
  if (!header || !toggle || !links) return;

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
    links.classList.toggle("is-open", open);
  };
  setMenu(false);
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && links.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 900) setMenu(false); });
  document.addEventListener("glimpse:lang", () => setMenu(links.classList.contains("is-open")));

  // Highlight the link of the section on screen (home page only)
  const navLinks = [...links.querySelectorAll('a[href^="#"]:not(.btn)')];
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

/* ----------------------------------------------------------
   5. Three-image hero
   Desktop (mouse): the hero is split into three invisible
   vertical zones (left, middle, right); moving the pointer
   into a zone crossfades to that photo.
   Touch / mobile: photos change gently every 6 seconds,
   and the small indicators can be tapped.
---------------------------------------------------------- */
function setupHero() {
  const hero = document.getElementById("hero");
  if (!hero) return;
  const slides = [...hero.querySelectorAll(".hero__slide")];
  const dots = [...hero.querySelectorAll(".hero__dot")];
  const zones = [...hero.querySelectorAll(".hero__zones span")];
  let current = 0;
  let timer = null;

  const show = (i) => {
    if (i === current) return;
    current = i;
    slides.forEach((s, n) => {
      s.classList.toggle("is-active", n === i);
      s.setAttribute("aria-hidden", String(n !== i));
    });
    dots.forEach((d, n) => {
      d.classList.toggle("is-active", n === i);
      d.setAttribute("aria-pressed", String(n === i));
    });
    zones.forEach((z, n) => z.classList.toggle("is-active", n === i));
  };

  const hoverCapable = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (hoverCapable) {
    hero.classList.add("hero--zones");
    hero.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      const zone = Math.min(2, Math.max(0, Math.floor(((e.clientX - rect.left) / rect.width) * 3)));
      show(zone);
    });
  }

  // Auto-advance on touch devices only, and never with reduced motion
  const startAuto = () => {
    if (hoverCapable || prefersReducedMotion()) return;
    stopAuto();
    timer = setInterval(() => show((current + 1) % slides.length), 6000);
  };
  const stopAuto = () => { if (timer) clearInterval(timer); timer = null; };

  dots.forEach((d) => d.addEventListener("click", () => {
    show(Number(d.dataset.go));
    startAuto();                      // restart the timer after a tap
  }));
  // Phones: swipe left/right on the photo to change it
  let x0 = null, y0 = null;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;   // ignore taps and vertical scrolls
    show((current + (dx < 0 ? 1 : slides.length - 1)) % slides.length);
    startAuto();
  }, { passive: true });
  document.addEventListener("visibilitychange", () => (document.hidden ? stopAuto() : startAuto()));
  startAuto();
  zones.forEach((z, n) => z.classList.toggle("is-active", n === 0));
}

/* ----------------------------------------------------------
   6. Fade-in reveal on scroll
---------------------------------------------------------- */
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => io.observe(el));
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
---------------------------------------------------------- */
function setupEasyAccess() {
  const toggle = document.getElementById("ea-toggle");
  const panel = document.getElementById("ea-panel");
  if (!toggle || !panel) return;
  const close = document.getElementById("ea-close");
  const reset = document.getElementById("ea-reset");
  const boxes = [...panel.querySelectorAll("input[data-ea]")];
  const root = document.documentElement;
  const KEY = "glimpse-easy-access";

  let saved = [];
  try { saved = JSON.parse(store(KEY)) || []; } catch (e) { saved = []; }
  boxes.forEach((box) => {
    box.checked = saved.includes(box.dataset.ea);
    root.classList.toggle(`ea-${box.dataset.ea}`, box.checked);
  });
  const save = () => store(KEY, JSON.stringify(boxes.filter((b) => b.checked).map((b) => b.dataset.ea)));
  boxes.forEach((box) => box.addEventListener("change", () => { root.classList.toggle(`ea-${box.dataset.ea}`, box.checked); save(); }));

  const label = () => toggle.setAttribute("aria-label", t("ea.toggle"));
  label();
  document.addEventListener("glimpse:lang", label);

  const setOpen = (open) => {
    panel.hidden = !open;
    panel.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (open) boxes[0].focus();
  };
  // stopPropagation keeps these clicks away from the "click outside" handler below,
  // so the × button and the toggle always do exactly one thing
  toggle.addEventListener("click", (e) => { e.stopPropagation(); setOpen(panel.hidden); });
  close.addEventListener("click", (e) => { e.stopPropagation(); setOpen(false); toggle.focus(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { setOpen(false); toggle.focus(); } });
  document.addEventListener("click", (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
  });
  reset.addEventListener("click", () => {
    boxes.forEach((b) => { b.checked = false; root.classList.remove(`ea-${b.dataset.ea}`); });
    save();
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
   13. Rose-gold scissors cursor
   Desktop mouse only. Off on touch and with reduced motion.
   pointer-events: none, so it never blocks clicks or text
   selection. Form fields keep the normal text cursor.
---------------------------------------------------------- */
function setupScissorsCursor() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const el = document.getElementById("scissors");
  if (!fine || prefersReducedMotion() || !el) return;

  const root = document.documentElement;
  root.classList.add("has-scissors");
  // Text fields keep the normal I-beam (and the scissors hide there).
  // Everything else, including checkboxes, switches and selects, shows only the scissors.
  const FIELDS = "input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=reset]), textarea, [contenteditable='true']";
  const CLICKABLE = "a, button, label, select, summary, input[type=checkbox], input[type=radio], [role='button'], .choice, .card-flip, .star, .ea-switch";

  let tx = -100, ty = -100, x = -100, y = -100, tilt = 0, idle;

  document.addEventListener("mousemove", (e) => {
    tx = e.clientX; ty = e.clientY;
    const inField = e.target.closest(FIELDS);
    el.classList.toggle("is-on", !inField);
    el.classList.toggle("is-hover", !inField && !!e.target.closest(CLICKABLE));
    el.classList.add("is-moving");
    clearTimeout(idle);
    idle = setTimeout(() => el.classList.remove("is-moving"), 160);
  });
  document.addEventListener("mouseleave", () => el.classList.remove("is-on"));
  document.addEventListener("mousedown", (e) => {
    if (e.target.closest(FIELDS)) return;
    el.classList.add("is-snip");
    sparkle(e.clientX, e.clientY);
  });
  document.addEventListener("mouseup", () => el.classList.remove("is-snip"));

  const tick = () => {
    const dx = tx - x;
    x += dx * 0.3;
    y += (ty - y) * 0.3;
    tilt += (Math.max(-12, Math.min(12, dx * 0.6)) - tilt) * 0.15;   // gentle lean while moving
    el.style.transform = `translate3d(${x - 4}px, ${y - 6}px, 0) rotate(${-40 + tilt}deg)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  // Tiny sparkle on click: 6 dots that drift out and fade
  function sparkle(cx, cy) {
    const burst = document.createElement("span");
    burst.className = "sparkle";
    burst.style.left = `${cx}px`;
    burst.style.top = `${cy}px`;
    for (let i = 0; i < 6; i++) {
      const p = document.createElement("i");
      const a = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
      const d = 14 + Math.random() * 10;
      p.style.setProperty("--dx", `${Math.cos(a) * d}px`);
      p.style.setProperty("--dy", `${Math.sin(a) * d}px`);
      burst.append(p);
    }
    document.body.append(burst);
    setTimeout(() => burst.remove(), 650);
  }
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
   15. Background music (off by default)
   - Starts only when the visitor presses Play Music.
   - Volume fades in and out smoothly (Web Audio gain when
     served over http/https; volume ramp when opened as a file).
   - Between pages: the position is remembered for this tab.
     If the browser allows it, music continues on the next
     page; if it blocks playback without a click, the button
     simply shows "Play Music" again and resumes from there.
---------------------------------------------------------- */
function setupMusic() {
  const btn = document.getElementById("music-toggle");
  if (!btn) return;
  const KEY = "glimpse-music";
  const TARGET = 0.32;            // gentle listening level
  const FADE_IN = 1800, FADE_OUT = 900;
  const audio = new Audio();
  audio.src = btn.dataset.src;
  audio.loop = true;
  audio.preload = "none";

  const AC = window.AudioContext || window.webkitAudioContext;
  let useGraph = !!AC && location.protocol.startsWith("http");
  let ctx = null, gain = null, playing = false, ramp = null, stopTimer = null;

  const level = () => (gain ? gain.gain.value : audio.volume);
  window.GlimpseMusic = { level, playing: () => playing, element: audio };   // handy for testing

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

  function paint(hint) {
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.querySelector(".music-toggle__text").textContent = t(playing ? "music.pause" : "music.play");
    btn.setAttribute("aria-label", t(playing ? "music.pauseLabel" : "music.playLabel"));
    btn.title = hint ? t(hint) : "";
    btn.dataset.state = playing ? "playing" : "paused";
  }

  async function play(fromSaved) {
    graph();
    if (ctx && ctx.state === "suspended") { try { await ctx.resume(); } catch (e) { /* ignore */ } }
    if (!gain) audio.volume = 0;
    else gain.gain.value = 0;
    await audio.play();             // may reject if the browser blocks it
    playing = true;
    paint();
    fadeTo(TARGET, fromSaved ? 1200 : FADE_IN);
  }
  function pause() {
    playing = false;
    paint();
    fadeTo(0, FADE_OUT, () => { if (!playing) audio.pause(); });
  }

  btn.addEventListener("click", () => {
    if (playing) { pause(); return; }
    play(false).catch(() => { playing = false; paint("music.error"); });
  });
  audio.addEventListener("error", () => { playing = false; paint("music.error"); btn.classList.add("is-error"); });

  // Remember position for the next page in this tab
  const save = () => {
    try { sessionStorage.setItem(KEY, JSON.stringify({ on: playing, t: audio.currentTime || 0 })); } catch (e) { /* ignore */ }
  };
  window.addEventListener("pagehide", save);
  document.addEventListener("glimpse:navigate", save);
  document.addEventListener("glimpse:lang", () => paint());

  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { saved = null; }
  paint();
  if (saved && saved.t) {
    audio.preload = "auto";
    audio.addEventListener("loadedmetadata", () => {
      try { audio.currentTime = saved.t % (audio.duration || Infinity); } catch (e) { /* ignore */ }
    }, { once: true });
    audio.load();
  }
  if (saved && saved.on) {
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
