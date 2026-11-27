/* =========================================================
   Sri Tech Associates: category page (projects.html) and
   project page (project.html). Data lives in projects-data.js;
   helpers ($, esc, openLightbox, ...) come from main.js.
   ========================================================= */

const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const projectHref = (p) => `project.html?p=${encodeURIComponent(p.slug)}`;
const categoryHref = (key) => (key ? `projects.html?cat=${encodeURIComponent(key)}` : "projects.html");
const categoryOf = (key) => PROJECT_CATEGORIES.find((c) => c.key === key);
const isTurnkey = (p) => p.scope.length === TRADES.length;
const hasPhotos = projectHasPhotos;
const initials = (name) => name
  .replace(/\(.*?\)/g, "").replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/)
  .filter((w) => w && !/^(the|of|and|pvt|ltd)$/i.test(w))
  .slice(0, 2).map((w) => w[0]).join("").toUpperCase();
// Projects with photos first, otherwise keep the work-description order
const photosFirst = (list) => [...list].sort((a, b) => hasPhotos(b) - hasPhotos(a));

function crumbs(items) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([label, href]) =>
    `<li>${href ? `<a href="${href}">${esc(label)}</a>` : `<span aria-current="page">${esc(label)}</span>`}</li>`).join("")}</ol></nav>`;
}

function setHeroImage(src) {
  const img = $(".page-hero__bg");
  if (!img) return;
  if (src) { img.src = src; img.hidden = false; }
  else img.remove();
}

function projectCard(p, showCategory) {
  const cover = projectCover(p);
  const n = hasPhotos(p) ? p.photos.length : 0;
  const cat = categoryOf(p.cat);
  const kicker = showCategory && cat ? `${cat.label} · ${p.type}` : p.type;
  return `
    <li class="pcard" data-reveal="card">
      <a href="${projectHref(p)}">
        <div class="pcard__media">
          ${cover
            ? `<img src="${cover}" alt="" loading="lazy">`
            : `<div class="pcard__ph" aria-hidden="true"><span>${esc(initials(p.name))}</span></div>`}
          ${isTurnkey(p) ? '<span class="pcard__badge">Full turnkey</span>' : ""}
          ${n ? `<span class="pcard__count">${photoCount(n)}</span>` : ""}
        </div>
        <div class="pcard__body">
          <p class="pcard__type">${esc(kicker)}</p>
          <h3>${esc(p.name)}</h3>
          <ul class="pcard__trades" aria-label="Work done">${projectWork(p).map((k) => `<li>${esc(tradeLabel(k))}</li>`).join("")}</ul>
          <span class="pcard__more">View project ${ARROW}</span>
        </div>
      </a>
    </li>`;
}

/* ---------------------------------------------------------
   CATEGORY PAGE
   --------------------------------------------------------- */
function renderCategoryPage() {
  const params = new URLSearchParams(location.search);
  const cat = categoryOf(params.get("cat"));
  const list = cat ? photosFirst(projectsIn(cat.key)) : SHOWN_PROJECTS.slice().sort((a, b) =>
    PROJECT_CATEGORIES.findIndex((c) => c.key === a.cat) - PROJECT_CATEGORIES.findIndex((c) => c.key === b.cat) || hasPhotos(b) - hasPhotos(a));

  const title = cat ? cat.label : "All projects";
  document.title = `${title} | Projects | Sri Tech Associates`;

  $(".page-hero__crumbs").innerHTML = crumbs(cat
    ? [["Home", "index.html"], ["Projects", "projects.html"], [cat.label]]
    : [["Home", "index.html"], ["Projects"]]);
  $(".page-hero__kicker").textContent = cat ? "Project category" : "Our work";
  $(".page-hero__title").textContent = title;
  $(".page-hero__lead").textContent = cat
    ? cat.lead
    : "From complete turnkey fit-outs to individual services. Select an industry or open a project to view the scope of work and site photographs.";

  const turnkey = list.filter(isTurnkey).length;
  $(".page-hero__facts").innerHTML = `
    <div><b>${list.length}</b><span>${list.length === 1 ? "Project" : "Projects"}</span></div>
    <div><b>${turnkey}</b><span>Full turnkey</span></div>
    <div><b>${list.reduce((s, p) => s + (hasPhotos(p) ? p.photos.length : 0), 0)}</b><span>Site photos</span></div>`;

  const withCover = list.find(hasPhotos);
  setHeroImage(withCover ? projectCover(withCover) : "");

  const cats = PROJECT_CATEGORIES.filter((c) => projectsIn(c.key).length);
  $(".cat-tabs").innerHTML =
    `<a class="chip${cat ? "" : " is-active"}" href="${categoryHref()}"${cat ? "" : ' aria-current="page"'}>All<b>${SHOWN_PROJECTS.length}</b></a>` +
    cats.map((c) => {
      const on = cat && cat.key === c.key;
      return `<a class="chip${on ? " is-active" : ""}" href="${categoryHref(c.key)}"${on ? ' aria-current="page"' : ""}>${esc(c.label)}<b>${projectsIn(c.key).length}</b></a>`;
    }).join("");

  $(".pcards").innerHTML = list.map((p) => projectCard(p, !cat)).join("");
}

/* ---------------------------------------------------------
   PROJECT PAGE
   --------------------------------------------------------- */
function renderProjectPage() {
  const slug = new URLSearchParams(location.search).get("p");
  const p = SHOWN_PROJECTS.find((x) => x.slug === slug);
  const main = $("#top");

  if (!p) {
    document.title = "Project not found | Sri Tech Associates";
    $(".page-hero__crumbs").innerHTML = crumbs([["Home", "index.html"], ["Projects", "projects.html"], ["Not found"]]);
    $(".page-hero__kicker").textContent = "Projects";
    $(".page-hero__title").textContent = "Project not found";
    $(".page-hero__lead").innerHTML = `We couldn't find that project. <a class="link-light" href="projects.html">See all projects</a>.`;
    setHeroImage("");
    $$("[data-project-only]", main).forEach((el) => el.remove());
    return;
  }

  const cat = categoryOf(p.cat);
  const work = projectWork(p);
  const n = hasPhotos(p) ? p.photos.length : 0;
  document.title = `${p.name} | ${cat ? cat.label : "Projects"} | Sri Tech Associates`;
  const metaDesc = $('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", p.desc);

  /* 1. Intro header */
  $(".page-hero__crumbs").innerHTML = crumbs([
    ["Home", "index.html"], ["Projects", "projects.html"],
    ...(cat ? [[cat.label, categoryHref(cat.key)]] : []), [p.name],
  ]);
  $(".page-hero__kicker").textContent = p.type;
  $(".page-hero__title").textContent = p.name;
  $(".page-hero__lead").textContent = isTurnkey(p)
    ? "Complete turnkey project: civil, MEP, interior fit-out and signage delivered by Sri Tech."
    : `Scope of work: ${work.map(tradeLabel).join(", ").replace(/, ([^,]*)$/, " and $1")}.`;
  $(".page-hero__facts").innerHTML = `
    ${cat ? `<div><span>Category</span><b><a href="${categoryHref(cat.key)}">${esc(cat.label)}</a></b></div>` : ""}
    <div><span>Scope</span><b>${isTurnkey(p) ? "Full turnkey" : `${work.length} of ${TRADES.length} services`}</b></div>
    ${n ? `<div><span>Photos</span><b>${n}</b></div>` : ""}`;
  setHeroImage(projectCover(p));
  $(".page-hero").classList.toggle("page-hero--photo", !!n);

  /* 2. Description + 3. Work done */
  $(".p-intro__desc").textContent = p.desc;
  $(".p-intro__tags").innerHTML = work.map((k) => `<span>${esc(tradeLabel(k))}</span>`).join("");
  $(".work").innerHTML = work.map((k, i) => {
    const t = TRADE_INFO[k];
    const detail = (p.work && p.work[k]) || t.detail;
    return `
      <li data-reveal="up">
        <span class="work__icon"><svg viewBox="0 0 48 48" aria-hidden="true">${t.icon}</svg></span>
        <span class="work__no">${String(i + 1).padStart(2, "0")}</span>
        <h3>${esc(t.title)}</h3>
        <p>${esc(detail)}</p>
      </li>`;
  }).join("");
  $(".work-count").textContent = `${work.length} ${work.length === 1 ? "service" : "services"}`;

  /* 4. Photos */
  const gallery = $(".p-gallery");
  if (n) {
    $(".p-gallery__count").textContent = photoCount(n);
    const items = p.photos.map((cap, i) => ({ src: projectPhoto(p, i), caption: `${p.name}: ${cap}` }));
    $(".p-photos").innerHTML = p.photos.map((cap, i) => `
      <button class="p-photo" type="button" data-i="${i}" data-reveal="up">
        <img src="${projectPhoto(p, i)}" alt="${esc(cap)}" loading="lazy">
        <span class="p-photo__cap">${esc(cap)}</span>
      </button>`).join("");
    $(".p-photos").addEventListener("click", (e) => {
      const b = e.target.closest(".p-photo");
      if (b) openLightbox(items, +b.dataset.i, b);
    });
  } else {
    gallery.remove();
  }

  /* 5. More from this category + previous / next */
  const siblings = photosFirst(projectsIn(p.cat));
  const more = siblings.filter((x) => x !== p).slice(0, 3);
  if (more.length) {
    $(".p-more__title").innerHTML = `More <em>${esc(cat ? cat.label.toLowerCase() : "projects")}</em>`;
    $(".p-more__all").href = categoryHref(p.cat);
    $(".p-more .pcards").innerHTML = more.map((x) => projectCard(x)).join("");
  } else {
    $(".p-more__cards").remove();
  }
  const idx = siblings.indexOf(p);
  if (siblings.length > 1) {
    const prev = siblings[(idx - 1 + siblings.length) % siblings.length];
    const next = siblings[(idx + 1) % siblings.length];
    $(".p-pager").innerHTML = `
      <a href="${projectHref(prev)}" class="p-pager__prev"><span>Previous project</span><b>${esc(prev.name)}</b></a>
      <a href="${projectHref(next)}" class="p-pager__next"><span>Next project</span><b>${esc(next.name)}</b></a>`;
  } else {
    $(".p-pager").remove();
  }
  if (!$(".p-more__cards") && !$(".p-pager")) $(".p-more").remove();
}

/* Called from main.js boot() */
function renderProjectPages(page) {
  if (page === "category") renderCategoryPage();
  if (page === "project") renderProjectPage();
}

/* Header text eases in on load */
function pageIntro() {
  if (!hasGSAP || reduceMotion) return;
  gsap.timeline({ defaults: { ease: "power4.out" } })
    .from($$(".page-hero__bg"), { scale: 1.12, duration: 2, ease: "power3.out" }, 0)
    .from($$(".header__inner > *"), { y: -30, autoAlpha: 0, duration: 0.9, stagger: 0.06, clearProps: "transform,opacity,visibility" }, 0.1)
    .from($$(".page-hero [data-intro]"), { y: 36, autoAlpha: 0, duration: 1.1, stagger: 0.09 }, 0.2);
}
