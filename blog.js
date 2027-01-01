// ============================================================
// BLOG.JS – shared blog helpers + the blog.html page itself
// ============================================================
const BlogKit = (() => {
  const pick = (v, lang) => (v && typeof v === "object" ? v[lang] || v.cs : v || "");
  const sorted = () => [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const url = (p) => `blog.html?clanek=${p.slug}`;

  const meta = (p, lang) => {
    const date = new Date(`${p.date}T12:00:00`).toLocaleDateString(lang === "cs" ? "cs-CZ" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
    const words = pick(p.text, lang).replace(/^\[.*$|^(images|videos)\/.*$/gm, "").trim();
    const minutes = Math.max(1, Math.round(words.split(/\s+/).length / 200));
    return `${pick(p.category, lang)} · <time datetime="${p.date}">${date}</time> · ${minutes} ${DATA.labels[lang].blog.minutes}`;
  };

  const card = (p, lang) => `
    <a class="post-card" href="${url(p)}">
      ${p.cover ? `<img class="post-card__cover" src="${pick(p.cover, lang)}" alt="" loading="lazy">` : ""}
      <span class="post-card__meta">${meta(p, lang)}</span>
      <h3 class="post-card__title">${pick(p.title, lang)}</h3>
      <p class="post-card__excerpt">${pick(p.excerpt, lang)}</p>
      <span class="post-card__more">${DATA.labels[lang].blog.read}</span>
    </a>`;

  const cells = (line) => line.split("|").map((c) => c.trim());

  const figure = (src, caption) => `
    <figure class="post-figure">
      <a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${caption}" loading="lazy"></a>
      <figcaption>${caption}</figcaption>
    </figure>`;

  // One block of text → HTML (the syntax is described at the top of blog-posts.js)
  const block = (b) => {
    const [first, ...rest] = b.split("\n");
    if (first.startsWith("## ")) return `<h2>${first.slice(3)}</h2>`;
    if (first.startsWith("> ")) return `<p class="post-quote">${b.slice(2)}</p>`;
    if (first.startsWith("- ")) return `<ul>${b.split("\n").map((l) => `<li>${l.trim().replace(/^- /, "")}</li>`).join("")}</ul>`;
    if (first === "[stats]") return `<dl class="post-stats">${rest.map(cells).map(([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join("")}</dl>`;
    if (first === "[images]") return `<div class="post-images" data-count="${rest.length}">${rest.map((l) => figure(...cells(l))).join("")}</div>`;
    if (first.startsWith("[video]")) {
      const [src, poster, caption] = cells(first.slice(7));
      return `<figure class="post-figure post-video"><video src="${src}" poster="${poster}" controls playsinline preload="none" aria-label="${caption}"></video><figcaption>${caption}</figcaption></figure>`;
    }
    return `<p>${b}</p>`;
  };

  const html = (text) => {
    let out = "";
    let inPhase = false;
    const close = () => {
      if (inPhase) out += "</div></li></ol>";
      inPhase = false;
    };
    text.trim().split(/\n\s*\n/).map((b) => b.trim()).forEach((b) => {
      if (b === "[end]") return close();
      if (!b.startsWith("[phase]")) return void (out += block(b));
      const [head, ...body] = b.split("\n");
      const [when, title] = cells(head.slice(7));
      out += inPhase ? "</div></li>" : '<ol class="post-phases">';
      inPhase = true;
      out += `<li class="post-phase"><p class="post-phase__when">${when}</p><h2 class="post-phase__title">${title}</h2><div class="post-phase__body">${body.length ? block(body.join("\n")) : ""}`;
    });
    close();
    return out;
  };

  return { pick, sorted, meta, card, html };
})();

(function () {
  "use strict";
  const page = document.querySelector("#blogPage");
  if (!page) return; // homepage uses only the helpers above

  const $ = (sel) => document.querySelector(sel);
  const root = document.documentElement;
  const posts = BlogKit.sorted();
  const current = posts.find((p) => p.slug === new URLSearchParams(location.search).get("clanek"));
  let lang = localStorage.getItem("lang") || "cs";
  let category = "all"; // Czech category name works as the key in both languages

  const label = (path) => path.split(".").reduce((o, k) => o && o[k], DATA.labels[lang]);

  function renderList() {
    const t = DATA.labels[lang].blog;
    const key = (p) => BlogKit.pick(p.category, "cs");
    const categories = [...new Set(posts.map(key))];
    const chip = (k, text, count) =>
      `<button type="button" class="filter-chip${k === category ? " is-active" : ""}" data-category="${k}" aria-pressed="${k === category}">${text} <span class="filter-chip__count">${count}</span></button>`;

    page.innerHTML = `
      <div class="section-title"><h1 class="blog-page__title">${t.sectionTitle} <span>${t.sectionTitleSpan}</span></h1></div>
      <p class="blog__intro">${t.intro}</p>
      ${categories.length > 1 ? `<div class="portfolio__filters" role="group" aria-label="${t.filterLabel}">${chip("all", t.all, posts.length)}${categories
        .map((c) => {
          const inCategory = posts.filter((p) => key(p) === c);
          return chip(c, BlogKit.pick(inCategory[0].category, lang), inCategory.length);
        })
        .join("")}</div>` : ""}
      <div class="blog__grid">${posts.filter((p) => category === "all" || key(p) === category).map((p) => BlogKit.card(p, lang)).join("")}</div>`;

    page.querySelectorAll("[data-category]").forEach((b) =>
      b.addEventListener("click", () => {
        category = b.dataset.category;
        renderList();
        page.querySelector(`[data-category="${category}"]`).focus();
      })
    );
    document.title = "Blog · Filip Dusil";
  }

  function renderPost(p) {
    const labels = DATA.labels[lang];
    const others = posts.filter((x) => x !== p).slice(0, 3);
    page.innerHTML = `
      <article class="post">
        <a class="post__back" href="blog.html">← ${labels.blog.back}</a>
        <p class="post__meta">${BlogKit.meta(p, lang)}</p>
        <h1>${BlogKit.pick(p.title, lang)}</h1>
        ${BlogKit.html(BlogKit.pick(p.text, lang))}
        <div class="post__cta">
          <p>${labels.ctaBand.text}</p>
          <a class="btn btn--primary btn--lg" href="index.html#contact">${labels.cta.book}</a>
        </div>
      </article>
      ${others.length ? `<h2 class="blog__more-title">${labels.blog.more}</h2><div class="blog__grid">${others.map((x) => BlogKit.card(x, lang)).join("")}</div>` : ""}`;
    document.title = `${BlogKit.pick(p.title, lang)} · Filip Dusil`;
    $('meta[name="description"]').content = BlogKit.pick(p.excerpt, lang);
  }

  function render() {
    root.lang = lang;
    $("#langToggle").textContent = lang === "cs" ? "EN" : "CZ";
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = label(el.dataset.i18n)));
    current ? renderPost(current) : renderList();
  }

  $("#langToggle").addEventListener("click", () => {
    lang = lang === "cs" ? "en" : "cs";
    localStorage.setItem("lang", lang);
    render();
  });

  $("#themeToggle").addEventListener("click", () => {
    const now = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    root.dataset.theme = now === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  $("#hamburger").addEventListener("click", () => {
    const open = $("#navLinks").classList.toggle("open");
    $("#hamburger").classList.toggle("open", open);
    $("#hamburger").setAttribute("aria-expanded", open);
  });

  render();
})();
