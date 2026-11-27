/* =========================================================
   Sri Tech Associates: site script
   ========================================================= */

/* ---------------------------------------------------------
   1. EDIT YOUR CONTACT DETAILS HERE
   --------------------------------------------------------- */
const CONTACT = {
  phoneDisplay: "+91 72990 11551",   // shown on the page
  whatsapp: "917299011551",          // country code + number, digits only (also used for calls)
  phone2Display: "+91 98843 06051",  // alternate number
  phone2: "919884306051",
  email: "connectsritech@gmail.com",
  address: "No. 179, Bajanai Koil Street, Madipakkam, Chennai 600 091",
};

/* ---------------------------------------------------------
   2. CONTENT DATA
   --------------------------------------------------------- */
/* TRADES, ALL, PROJECT_CATEGORIES and PROJECTS live in js/projects-data.js.
   Project photos are shown on projects.html / project.html (see pages.js). */

// Client list (about.html) (from WORK DESCRIPTION.docx), kept in js/projects-data.js
// slug is set only for projects that have a page (i.e. have photos)
const CLIENTS = PROJECTS.map((p) => [p.name, p.scope, projectHasPhotos(p) ? p.slug : ""]);

/* ---------------------------------------------------------
   3. HELPERS
   --------------------------------------------------------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const tradeLabel = (k) => (TRADES.find(([key]) => key === k) || [k, k])[1];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
const hasSwiper = typeof window.Swiper !== "undefined";

/* ---------------------------------------------------------
   4. RENDER DYNAMIC CONTENT
   --------------------------------------------------------- */
function fillContact() {
  const wa = `https://wa.me/${CONTACT.whatsapp}`;
  $$('[data-contact="phone"]').forEach((el) => (el.textContent = CONTACT.phoneDisplay));
  $$('[data-contact="email"]').forEach((el) => (el.textContent = CONTACT.email));
  $$('[data-contact="address"]').forEach((el) => (el.textContent = CONTACT.address));
  $$('[data-contact="phone-link"]').forEach((el) => (el.href = `tel:+${CONTACT.whatsapp}`));
  $$('[data-contact="phone2"]').forEach((el) => (el.textContent = CONTACT.phone2Display));
  $$('[data-contact="phone2-link"]').forEach((el) => (el.href = `tel:+${CONTACT.phone2}`));
  $$('[data-contact="email-link"]').forEach((el) => (el.href = `mailto:${CONTACT.email}`));
  $$('[data-contact="wa-link"]').forEach((el) => (el.href = wa));
  $("#year").textContent = new Date().getFullYear();
}

// Projects dropdown (desktop) and sub-list (mobile menu), built from PROJECT_CATEGORIES
function renderProjectMenus() {
  const cats = PROJECT_CATEGORIES
    .map((c) => ({ ...c, n: SHOWN_PROJECTS.filter((p) => p.cat === c.key).length }))
    .filter((c) => c.n);
  const here = new URLSearchParams(location.search).get("cat");
  const onCategoryPage = document.body.dataset.page === "category";
  const cur = (key) => (onCategoryPage && here === key ? ' aria-current="page"' : "");

  $$("[data-project-menu]").forEach((el) => {
    el.innerHTML = `<div class="nav__menu-inner">
      <p class="nav__menu-label">Project categories</p>
      ${cats.map((c) => `<a href="projects.html?cat=${c.key}"${cur(c.key)}><span>${esc(c.label)}</span><b>${c.n}</b></a>`).join("")}
      <a class="nav__menu-all" href="projects.html"${onCategoryPage && !here ? ' aria-current="page"' : ""}><span>All projects</span><b>${SHOWN_PROJECTS.length}</b></a>
    </div>`;
  });
  $$("[data-project-menu-mobile]").forEach((el) => {
    el.innerHTML = cats.map((c) => `<a href="projects.html?cat=${c.key}"${cur(c.key)}>${esc(c.label)} <b>${c.n}</b></a>`).join("");
  });
}

function renderClients() {
  if (!$("#client-grid")) return;
  const names = CLIENTS.map(([n]) => n);
  const half = Math.ceil(names.length / 2);
  const row = (list) => {
    const html = list.map((n) => `<span>${esc(n)}</span>`).join("");
    return html + html; // duplicated for a seamless loop
  };
  $("#clients-row-1").innerHTML = row(names.slice(0, half));
  $("#clients-row-2").innerHTML = row(names.slice(half));

  $("#client-grid").innerHTML = CLIENTS.map(([name, scope, slug]) => {
    const full = scope.length === TRADES.length;
    return `<li class="client" data-scope="${scope.join(" ")}" title="${esc(scope.map(tradeLabel).join(", "))}">${slug ? `<a href="project.html?p=${encodeURIComponent(slug)}">${esc(name)}</a>` : esc(name)}${
      full ? '<span class="client__full" aria-hidden="true"></span><span class="visually-hidden"> (full turnkey)</span>' : ""
    }</li>`;
  }).join("");
}

/* ---------------------------------------------------------
   5. SMOOTH SCROLL (Lenis) + ANCHORS
   --------------------------------------------------------- */
let lenis = null;
function initSmoothScroll() {
  if (reduceMotion || typeof window.Lenis === "undefined") return;
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  if (hasGSAP) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}

function scrollToTarget(target) {
  const offset = target.id === "top" ? 0 : -60;
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.4 });
  else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: reduceMotion ? "auto" : "smooth" });
}

// "/", "/index.html" and "/about.html" -> comparable page names
const pageName = (path) => path.split("/").pop() || "index.html";

function initAnchors() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (!a) return;
    // Smooth-scroll only for links to a section on this same page
    // ("#process" or "about.html#process" while on about.html)
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || pageName(url.pathname) !== pageName(location.pathname) || !url.hash) return;
    let target = null;
    try { target = url.hash === "#top" ? document.getElementById("top") : document.querySelector(url.hash); } catch (err) { return; }
    if (!target) return;
    e.preventDefault();
    closeMenu();
    scrollToTarget(target);
  });
}

/* ---------------------------------------------------------
   6. HEADER, MENU, PROGRESS
   --------------------------------------------------------- */
function initHeader() {
  const header = $(".header");
  const fab = $(".fab");
  const pageHero = $(".page-hero");
  // Header turns solid once it leaves the dark hero
  const solidAt = () => (pageHero ? pageHero.offsetHeight - header.offsetHeight : window.innerHeight * 0.75);
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > solidAt());
    fab.classList.toggle("is-visible", y > window.innerHeight * 0.6);
    const goingDown = y > lastY && y > 400;
    if (!document.body.classList.contains("menu-open")) header.classList.toggle("is-hidden", goingDown);
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // current section in nav
  if (hasGSAP) {
    $$('.nav > a[href^="#"]').forEach((link) => {
      const sec = $(link.getAttribute("href"));
      if (!sec) return;
      ScrollTrigger.create({
        trigger: sec, start: "top 50%", end: "bottom 50%",
        onToggle: (self) => link.classList.toggle("is-current", self.isActive),
      });
    });
    gsap.to(".scroll-progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  }
}

const burger = $(".burger");
function closeMenu() {
  document.body.classList.remove("menu-open");
  burger.setAttribute("aria-expanded", "false");
  $("#mobile-menu").setAttribute("aria-hidden", "true");
  lenis && lenis.start();
}
function initMenu() {
  burger.addEventListener("click", () => {
    const open = !document.body.classList.contains("menu-open");
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    $("#mobile-menu").setAttribute("aria-hidden", String(!open));
    $(".header").classList.remove("is-hidden");
    open ? lenis && lenis.stop() : lenis && lenis.start();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeMenu();
    // close the Projects dropdown if focus is inside it
    const drop = document.activeElement && document.activeElement.closest(".nav__item");
    if (drop) document.activeElement.blur();
  });
}

/* ---------------------------------------------------------
   7. SPLIT TEXT (keeps <em> and <br>)
   --------------------------------------------------------- */
function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const parts = child.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const outer = document.createElement("span");
          outer.className = "split-word";
          const inner = document.createElement("span");
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== "BR") {
        walk(child);
      }
    });
  };
  walk(el);
  el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
  return $$(".split-word > span", el);
}

/* ---------------------------------------------------------
   8. SCROLL ANIMATIONS
   --------------------------------------------------------- */
function initAnimations() {
  if (!hasGSAP || reduceMotion) return;
  gsap.registerPlugin(ScrollTrigger);

  // Section titles: words rise out of masks
  $$("[data-split]").forEach((el) => {
    if (el.classList.contains("hero__title")) return;
    const words = splitWords(el);
    gsap.from(words, {
      yPercent: 115, rotate: 4, duration: 1.1, ease: "power4.out", stagger: 0.06,
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  // Fade-up blocks
  if ($$("[data-reveal='up']").length) {
    gsap.set("[data-reveal='up']", { autoAlpha: 0 });
    ScrollTrigger.batch("[data-reveal='up']", {
      start: "top 88%",
      onEnter: (els) => gsap.fromTo(els, { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", stagger: 0.1, overwrite: true }),
    });
  }

  // Cards
  if ($$("[data-reveal='card']").length) {
    gsap.set("[data-reveal='card']", { autoAlpha: 0, y: 80 });
    ScrollTrigger.batch("[data-reveal='card']", {
      start: "top 90%",
      onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out", stagger: 0.12 }),
    });
  }

  // About statement: words light up as you scroll
  $$("[data-scrub-text]").forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
    gsap.to($$(".w", el), {
      opacity: 1, stagger: 0.1, ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
    });
  });

  // Counters
  $$("[data-count]").forEach((el) => {
    const end = +el.dataset.count;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end, duration: 2, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
      onUpdate: () => (el.textContent = Math.round(obj.v)),
    });
  });

  // Process steps: fade up one by one, timeline turns amber
  if ($$(".step").length) {
    gsap.set(".step", { autoAlpha: 0, y: 40 });
    ScrollTrigger.batch(".step", {
      start: "top 88%",
      onEnter: (els) => gsap.to(els, {
        autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12,
        onStart() { els.forEach((el, i) => setTimeout(() => el.classList.add("is-in"), 120 + i * 120)); },
      }),
    });
  }

  // Footer giant word
  gsap.from(".footer__big", {
    yPercent: 40, autoAlpha: 0, duration: 1.4, ease: "power4.out",
    scrollTrigger: { trigger: ".footer", start: "top 90%" },
  });

  // Recalculate when late layout changes happen
  $$(".acc").forEach((d) => d.addEventListener("toggle", debounceRefresh));
}

let refreshTimer;
function debounceRefresh() {
  if (!hasGSAP) return;
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
}

/* ---------------------------------------------------------
   9. HERO: one service photo per slide, text bottom-left.
      The headline stays put; the service label and line change.
      A slide counter and a thin progress line sit bottom-right.
   --------------------------------------------------------- */
let heroSwiper, heroTextTl;
const pad2 = (n) => String(n).padStart(2, "0");
function initHero() {
  if (!hasSwiper || !$(".hero__swiper")) return;
  const current = $(".hero__current");
  const total = $(".hero__total");
  const progress = $(".hero__progress i");

  heroSwiper = new Swiper(".hero__swiper", {
    effect: "fade",
    fadeEffect: { crossFade: true },
    speed: 1600,
    rewind: true,
    autoplay: reduceMotion ? false : { delay: 6500, disableOnInteraction: false },
    navigation: { prevEl: ".hero__prev", nextEl: ".hero__next" },
    keyboard: { enabled: true, onlyInViewport: true },
    on: {
      init(s) { if (total) total.textContent = pad2(s.slides.length); },
      slideChange(s) {
        if (current) current.textContent = pad2(s.activeIndex + 1);
        if (progress) progress.style.transform = "scaleX(0)";
        updateHeroText(s.slides[s.activeIndex]);
      },
      autoplayTimeLeft(s, time, p) {
        if (progress) progress.style.transform = `scaleX(${1 - p})`;
      },
    },
  });
  if (heroSwiper.autoplay) heroSwiper.autoplay.stop();
}

// Swap the service label and line under the fixed headline
function updateHeroText(slide) {
  if (!slide) return;
  const label = $(".hero__label");
  const line = $(".hero__line");
  const apply = () => {
    label.textContent = slide.dataset.label;
    line.textContent = slide.dataset.line;
  };
  if (!hasGSAP || reduceMotion) { apply(); return; }

  heroTextTl && heroTextTl.kill();
  heroTextTl = gsap.timeline()
    .to([label, line], { autoAlpha: 0, y: -10, duration: 0.3, stagger: 0.04, ease: "power2.in" })
    .add(apply)
    .fromTo([label, line], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" });
}

function heroIntro() {
  heroSwiper && heroSwiper.autoplay && !reduceMotion && heroSwiper.autoplay.start();
  if (!hasGSAP || reduceMotion || !$(".hero__title")) return;
  const words = splitWords($(".hero__title"));
  gsap.timeline({ defaults: { ease: "power4.out" } })
    .from(".hero__swiper", { scale: 1.15, duration: 2.2, ease: "power3.out" }, 0)
    .from(".header__inner > *", { y: -30, autoAlpha: 0, duration: 0.9, stagger: 0.06 }, 0.3)
    .from(".hero__eyebrow", { y: 20, autoAlpha: 0, duration: 0.8 }, 0.3)
    .from(words, { yPercent: 110, duration: 1.4, stagger: 0.06 }, 0.4)
    .from(".hero__line", { y: 20, autoAlpha: 0, duration: 1 }, 0.8)
    .from(".hero__actions .btn", { y: 20, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.9)
    .from(".hero__controls", { autoAlpha: 0, duration: 1 }, 1.2);

  // Hero text drifts up and fades as you scroll away
  gsap.to(".hero__content", {
    yPercent: -14, autoAlpha: 0.2, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
}

/* ---------------------------------------------------------
   11. BEFORE / AFTER
   --------------------------------------------------------- */
function initBeforeAfter() {
  const ba = $(".ba");
  if (!ba) return;
  const range = $(".ba__range", ba);
  const afterImg = $(".ba__after", ba);
  const beforeImg = $(".ba__before img", ba);
  const lb = $(".ba__label--before", ba);
  const la = $(".ba__label--after", ba);
  let touched = false;

  const setPos = (v) => { ba.style.setProperty("--pos", v + "%"); range.value = v; };
  range.addEventListener("input", () => { touched = true; setPos(range.value); });

  $$(".ba-tabs button").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("is-active")) return;
      $$(".ba-tabs button").forEach((b) => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", String(b === btn)); });
      ba.classList.add("is-swapping");
      const pre = new Image();
      pre.src = btn.dataset.after;
      setTimeout(() => {
        afterImg.src = btn.dataset.after;
        beforeImg.src = btn.dataset.before;
        afterImg.alt = `${btn.textContent.trim()}: completed`;
        beforeImg.alt = `${btn.textContent.trim()}: design drawing`;
        lb.textContent = btn.dataset.beforeLabel || "Before";
        la.textContent = btn.dataset.afterLabel || "After";
        const show = () => ba.classList.remove("is-swapping");
        afterImg.complete ? show() : afterImg.addEventListener("load", show, { once: true });
        setPos(50);
      }, 350);
    });
  });

  // A one-time "hint" sweep when the slider first comes into view
  if (hasGSAP && !reduceMotion) {
    const state = { v: 50 };
    ScrollTrigger.create({
      trigger: ba, start: "top 70%", once: true,
      onEnter: () => {
        if (touched) return;
        gsap.timeline({ onUpdate: () => !touched && setPos(state.v) })
          .to(state, { v: 18, duration: 0.9, ease: "power2.inOut" })
          .to(state, { v: 82, duration: 1.2, ease: "power2.inOut" })
          .to(state, { v: 50, duration: 0.9, ease: "power2.inOut" });
      },
    });
  }
}

/* ---------------------------------------------------------
   12. SHARED HELPERS FOR PROJECT PAGES
   --------------------------------------------------------- */
const photoCount = (n) => `${n} photo${n === 1 ? "" : "s"}`;

/* ---------------------------------------------------------
   13. CLIENT SCOPE EXPLORER
   --------------------------------------------------------- */
function initScope() {
  const out = $(".scope-count");
  if (!out) return;
  const apply = (key) => {
    let n = 0;
    $$(".client").forEach((c) => {
      const has = key === "all" || c.dataset.scope.split(" ").includes(key);
      if (has) n++;
      c.classList.toggle("is-dim", !has);
      c.classList.toggle("is-match", has && key !== "all");
    });
    out.innerHTML = key === "all"
      ? `<b>${CLIENTS.length}</b> projects · <span class="client__full" aria-hidden="true"></span>marks the <b>${CLIENTS.filter(([, s]) => s.length === TRADES.length).length}</b> complete turnkey projects`
      : `<b>${n}</b> of ${CLIENTS.length} projects included <b>${tradeLabel(key)}</b>`;
  };
  $$(".scope-filter .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$(".scope-filter .chip").forEach((c) => c.classList.toggle("is-active", c === chip));
      apply(chip.dataset.scope);
    });
  });
  apply("all");

  if (hasGSAP && !reduceMotion) {
    gsap.set(".client", { autoAlpha: 0, y: 24 });
    ScrollTrigger.batch(".client", {
      start: "top 92%",
      onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.015, clearProps: "transform,opacity,visibility" }),
    });
  }
}

/* ---------------------------------------------------------
   14. LIGHTBOX (Swiper)
   --------------------------------------------------------- */
let lbSwiper, lbReturnFocus;
const lbEl = $(".lightbox");
function initLightbox() {
  if (!hasSwiper || !lbEl) return;
  lbSwiper = new Swiper(".lightbox__swiper", {
    speed: 600,
    spaceBetween: 24,
    keyboard: { enabled: true },
    navigation: { prevEl: ".lightbox__prev", nextEl: ".lightbox__next" },
    pagination: { el: ".lightbox__count", type: "fraction" },
    on: { slideChange: (s) => updateCaption(s) },
  });
  $(".lightbox__close").addEventListener("click", closeLightbox);
  lbEl.addEventListener("click", (e) => { if (e.target.classList.contains("swiper-slide")) closeLightbox(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lbEl.classList.contains("is-open")) closeLightbox(); });
}
function updateCaption(s) {
  const slide = s.slides[s.activeIndex];
  $(".lightbox__caption").textContent = slide ? slide.dataset.caption : "";
}
function openLightbox(items, index = 0, trigger) {
  if (!lbSwiper) { window.open(items[index].src, "_blank"); return; }
  lbReturnFocus = trigger;
  lbSwiper.removeAllSlides();
  lbSwiper.appendSlide(items.map((it) => `<div class="swiper-slide" data-caption="${esc(it.caption)}"><img src="${it.src}" alt="${esc(it.caption)}"></div>`));
  lbSwiper.update();
  lbSwiper.slideTo(Math.max(0, index), 0);
  updateCaption(lbSwiper);
  lbEl.classList.add("is-open");
  lbEl.setAttribute("aria-hidden", "false");
  lenis && lenis.stop();
  document.documentElement.style.overflow = "hidden";
  $(".lightbox__close").focus();
}
function closeLightbox() {
  lbEl.classList.remove("is-open");
  lbEl.setAttribute("aria-hidden", "true");
  lenis && lenis.start();
  document.documentElement.style.overflow = "";
  lbReturnFocus && lbReturnFocus.focus({ preventScroll: true });
}

/* ---------------------------------------------------------
   15. ENQUIRY FORM -> WhatsApp
   --------------------------------------------------------- */
function initForm() {
  const form = $("#enquiry");
  if (!form) return;
  const note = $(".form__note", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const nameEl = form.elements.namedItem("name");
    const phoneEl = form.elements.namedItem("phone");
    const name = (fd.get("name") || "").trim();
    const phone = (fd.get("phone") || "").trim();
    nameEl.classList.toggle("is-invalid", !name);
    phoneEl.classList.toggle("is-invalid", phone.replace(/\D/g, "").length < 8);
    if (!name || phone.replace(/\D/g, "").length < 8) {
      note.textContent = "Please add your name and a valid phone number.";
      (!name ? nameEl : phoneEl).focus();
      return;
    }
    const scope = fd.getAll("scope").join(", ") || "Not sure yet";
    const msg = [
      "Hello Sri Tech Associates, I'd like to discuss a project.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Project type: ${fd.get("type")}`,
      fd.get("location") ? `Location: ${fd.get("location")}` : "",
      `Scope: ${scope}`,
      fd.get("message") ? `Details: ${fd.get("message")}` : "",
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    note.textContent = "Opening WhatsApp with your details…";
    form.reset();
  });
}

/* ---------------------------------------------------------
   16. WELCOME GATE: loads, then the logo is pressed to enter
   --------------------------------------------------------- */
const GATE_KEY = "st-gate-seen";
function runGate(done) {
  const gate = $(".gate");
  let seen = false;
  try { seen = sessionStorage.getItem(GATE_KEY) === "1"; } catch (e) { /* storage blocked: show the gate */ }
  if (!gate || seen) {
    // Already entered during this visit: go straight to the site
    if (gate) gate.remove();
    heroIntro();
    done();
    // Respect deep links such as index.html#contact (e.g. from a project page)
    let target = null;
    try { target = location.hash && document.querySelector(location.hash); } catch (e) { /* bad hash */ }
    if (target) setTimeout(() => scrollToTarget(target), 60);
    return;
  }

  const btn = $(".gate__logo", gate);
  const hint = $(".gate__hint", gate);
  const num = $(".gate__hint b", gate);
  const bar = $(".gate__bar i", gate);
  const anim = hasGSAP && !reduceMotion;

  // Lock the page behind the gate
  const behind = $$("header, main, footer, .fab, .mobile-menu, .scroll-progress");
  behind.forEach((el) => (el.inert = true));
  document.body.classList.add("is-loading");
  lenis && lenis.stop();

  const loaded = new Promise((res) => {
    if (document.readyState === "complete") res();
    else window.addEventListener("load", res, { once: true });
    setTimeout(res, 4000); // never wait longer than this
  });

  const ready = () => {
    gate.classList.add("is-ready");
    btn.disabled = false;
    hint.innerHTML = 'Press the logo to enter <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
    if (anim) gsap.from(hint, { y: 10, autoAlpha: 0, duration: 0.6, ease: "power3.out" });
    btn.focus({ preventScroll: true });
  };

  if (anim) {
    const words = splitWords($(".gate__title", gate));
    const counter = { v: 0 };
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".gate__eyebrow", { y: 20, autoAlpha: 0, duration: 0.8 }, 0.2)
      .from(btn, { scale: 0.5, autoAlpha: 0, duration: 1.3, ease: "back.out(1.5)" }, 0.3)
      .from(words, { yPercent: 115, rotate: 4, duration: 1.1, stagger: 0.05 }, 0.6)
      .from(".gate__lead, .gate__status, .gate__foot", { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 1)
      .to(counter, {
        v: 100, duration: 1.8, ease: "power2.inOut",
        onUpdate: () => {
          num.textContent = Math.round(counter.v);
          bar.style.width = counter.v + "%";
        },
      }, 0.4);
    Promise.all([loaded, tl.then()]).then(ready);
  } else {
    loaded.then(() => { num.textContent = "100"; bar.style.width = "100%"; ready(); });
  }

  let entered = false;
  const finish = () => {
    behind.forEach((el) => (el.inert = false));
    document.body.classList.remove("is-loading");
    gate.remove();
    lenis && lenis.start();
    done();
    // Respect deep links such as index.html#contact
    const target = location.hash && document.querySelector(location.hash);
    if (target) scrollToTarget(target);
  };

  btn.addEventListener("click", () => {
    if (entered || btn.disabled) return;
    entered = true;
    try { sessionStorage.setItem(GATE_KEY, "1"); } catch (e) { /* ignore */ }
    if (!anim) { heroIntro(); finish(); return; }
    gsap.timeline({ onComplete: finish })
      .to(btn, { scale: 1.1, duration: 0.35, ease: "power2.out" })
      .to(".gate__eyebrow, .gate__title, .gate__lead, .gate__status, .gate__foot", {
        y: -30, autoAlpha: 0, duration: 0.5, stagger: 0.05, ease: "power3.in",
      }, 0)
      .to(btn, { scale: 0.4, autoAlpha: 0, duration: 0.55, ease: "power3.in" }, 0.3)
      .to(gate, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "power4.inOut" }, 0.55)
      .add(() => heroIntro(), 0.85);
  });
}

/* ---------------------------------------------------------
   17. BOOT
   --------------------------------------------------------- */
(function boot() {
  // "home" (index.html), "about", "services", "category" (projects.html) or "project" (project.html)
  const page = document.body.dataset.page || "home";
  const home = page === "home";

  fillContact();
  renderProjectMenus();
  renderClients();
  if (typeof renderProjectPages === "function") renderProjectPages(page);

  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);
  initSmoothScroll();
  initAnchors();
  initMenu();
  // Each of these returns early on pages without its section
  initHero();
  initBeforeAfter();
  initScope();
  initForm();
  initLightbox();
  initHeader();
  initAnimations();

  // Without animations, show the process timeline in its finished state
  // and the counters at their final numbers
  if (!hasGSAP || reduceMotion) {
    $$(".step").forEach((el) => el.classList.add("is-in"));
    $$("[data-count]").forEach((el) => (el.textContent = el.dataset.count));
  }

  if (home) {
    runGate(() => {
      if (hasGSAP) ScrollTrigger.refresh();
    });
  } else {
    // Visitors already inside the site skip the welcome page when going home
    try { sessionStorage.setItem(GATE_KEY, "1"); } catch (e) { /* ignore */ }
    if (typeof pageIntro === "function") pageIntro();
    window.addEventListener("load", () => {
      if (hasGSAP) ScrollTrigger.refresh();
      // Deep links such as about.html#process: land below the fixed header
      let target = null;
      try { target = location.hash && document.querySelector(location.hash); } catch (e) { /* bad hash */ }
      if (target) setTimeout(() => scrollToTarget(target), 60);
    }, { once: true });
  }
})();
