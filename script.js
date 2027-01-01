// ============================================================
// SCRIPT.JS – Filip Dusil Personal Website
// ============================================================

(function () {
  "use strict";

  // --- State ---
  let currentLang = localStorage.getItem("lang") || "cs";
  let currentTheme = localStorage.getItem("theme") || null; // null = system default

  // --- DOM refs ---
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const nav = $("#nav");
  const navLinks = $("#navLinks");
  const hamburger = $("#hamburger");
  const langToggle = $("#langToggle");
  const themeToggle = $("#themeToggle");
  const heroStats = $("#heroStats");
  const focusCardsContainer = $("#focusCards");
  const timeline = $("#timeline");
  const portfolioGrid = $("#portfolioGrid");
  const aboutText = $("#aboutText");
  const footerCopy = $("#footerCopy");
  const backToTop = $("#backToTop");
  const modalBackdrop = $("#modalBackdrop");
  const modal = $("#modal");
  const modalClose = $("#modalClose");
  const modalTitle = $("#modalTitle");
  const modalMeta = $("#modalMeta");
  const modalDetail = $("#modalDetail");
  const modalTags = $("#modalTags");
  const modalMedia = $("#modalMedia");
  const modalEyebrow = $("#modalEyebrow");
  const modalHighlight = $("#modalHighlight");
  const modalLinks = $("#modalLinks");
  const portfolioFilters = $("#portfolioFilters");
  const pillarsIntro = $("#pillarsIntro");
  const pillarsGrid = $("#pillarsGrid");
  const portfolioMore = $("#portfolioMore");
  const contactSocials = null; // removed from HTML
  const footerSocials = $("#footerSocials");

  // ============================================================
  // HERO STATS – Count-up from zero on load
  // ============================================================
  let statsAnimated = false;

  function renderHeroStats() {
    heroStats.innerHTML = DATA.heroStats
      .map(
        (stat) => `
      <div class="hero-stat">
        <div class="hero-stat__number">
          <span class="hero-stat__value" data-target="${stat.value}">${formatStat(statsAnimated ? stat.value : 0, stat.value)}</span><span class="hero-stat__suffix">${stat.suffix}</span>
        </div>
        <div class="hero-stat__label">${stat.label[currentLang]}</div>
      </div>
    `
      )
      .join("");
  }

  // Formats a stat with as many decimals as its target has: 3.5 → "3,5" (cs) / "3.5" (en)
  function formatStat(value, target) {
    const decimals = (String(target).split(".")[1] || "").length;
    return Number(value).toLocaleString(currentLang === "cs" ? "cs-CZ" : "en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: false,
    });
  }

  // Ease-out exponential for satisfying count-up
  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function animateHeroStats() {
    if (statsAnimated) return;
    statsAnimated = true;

    const duration = 2000;
    // Start timing on the first frame so the animation plays fully
    // even when the page loads in a background tab (rAF is paused there)
    let startTime = null;
    const valueEls = heroStats.querySelectorAll(".hero-stat__value");

    function tick(now) {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = easeOutExpo(progress);

      valueEls.forEach((el) => {
        const target = parseFloat(el.dataset.target);
        el.textContent = formatStat(eased * target, target);
      });

      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // Delay count-up to sync with hero reveal animations
  setTimeout(animateHeroStats, 1000);

  // ============================================================
  // FOCUS AREA CARDS
  // ============================================================
  const aboutScrollWrapper = $("#aboutScrollWrapper");
  const aboutProgress = $("#aboutProgress");
  const aboutProgressBar = $("#aboutProgressBar");

  // Line icons for the focus cards (data.js names them: icon: "target")
  const FOCUS_ICONS = {
    building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/><path d="m14.5 4-5 16"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    handshake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  };

  function renderFocusCards() {
    const cards = DATA.focusAreas[currentLang];
    focusCardsContainer.innerHTML = cards
      .map(
        (card, i) => `
      <div class="focus-card" data-card-index="${i}">
        <div class="focus-card__header">
          <div class="focus-card__icon">${FOCUS_ICONS[card.icon] || card.icon}</div>
          <div class="focus-card__title">${card.title}</div>
        </div>
        <div class="focus-card__body">
          <div class="focus-card__body-inner">
            <div class="focus-card__desc">${card.description}</div>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    setupAboutScrollSteps();
    observeElements();
  }

  // ============================================================
  // ABOUT SECTION – Scroll-pinned step engine
  // ============================================================
  //
  // One step per card – the card appears already expanded, the previous one
  // collapses, and the whole stack slides up inside its clipping window so the
  // active card always stays on screen.
  //
  //   Step 0     : only the paragraph is visible
  //   Step i     : card i-1 is expanded, cards above it collapsed
  //   Step N + 1 : tail step, keeps the last card readable before unpinning
  //
  // Total steps = N + 1 (including step 0)

  let aboutStepCleanup = null;

  function setupAboutScrollSteps() {
    // Clean up previous listener if re-rendering (language change)
    if (aboutStepCleanup) {
      aboutStepCleanup();
      aboutStepCleanup = null;
    }

    const cards = focusCardsContainer.querySelectorAll(".focus-card");
    const numCards = cards.length;
    if (numCards === 0) return;

    const isMobile = window.matchMedia("(max-width: 48rem)").matches;

    // On mobile: skip scroll-step engine, show all cards normally
    if (isMobile) {
      aboutScrollWrapper.style.height = "auto";
      aboutProgress.classList.remove("visible");
      focusCardsContainer.style.transform = "";
      cards.forEach((card) => {
        card.classList.add("fc--visible", "fc--expanded");
      });
      return;
    }

    // Desktop: scroll-pinned step engine
    const totalSteps = numCards + 1;
    const pxPerStep = 220;
    let wrapperHeight = window.innerHeight + totalSteps * pxPerStep;

    aboutScrollWrapper.style.height = `${wrapperHeight}px`;

    let prevStep = -1;

    // How far the stack must slide so the active card sits at the top of the
    // clipping window. Cards above the active one are always collapsed, so
    // their header height is a stable measure even mid-animation.
    function trackOffset(activeIndex) {
      if (activeIndex <= 0) return 0;
      const gap = parseFloat(getComputedStyle(focusCardsContainer).rowGap) || 0;
      let offset = 0;
      for (let i = 0; i < activeIndex; i++) {
        offset += cards[i].querySelector(".focus-card__header").offsetHeight + 2 + gap;
      }
      return offset;
    }

    function applyStep(step) {
      if (step === prevStep) return;
      prevStep = step;

      const activeIndex = Math.min(step - 1, numCards - 1);

      cards.forEach((card, i) => {
        card.classList.toggle("fc--visible", step >= 1 && i <= activeIndex);
        card.classList.toggle("fc--expanded", step >= 1 && i === activeIndex);
      });

      focusCardsContainer.style.transform = `translateY(-${trackOffset(Math.max(0, activeIndex))}px)`;
    }

    function onScroll() {
      const rect = aboutScrollWrapper.getBoundingClientRect();
      const scrolled = -rect.top;

      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        aboutProgress.classList.remove("visible");
        return;
      }

      const maxScroll = wrapperHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrolled / maxScroll));

      aboutProgress.classList.add("visible");
      aboutProgressBar.style.height = `${progress * 100}%`;

      const rawStep = scrolled / pxPerStep;
      const step = Math.max(0, Math.min(totalSteps, Math.floor(rawStep)));

      applyStep(step);
    }

    // The pinned height depends on the viewport – keep it in sync on resize
    function onResize() {
      wrapperHeight = window.innerHeight + totalSteps * pxPerStep;
      aboutScrollWrapper.style.height = `${wrapperHeight}px`;
      prevStep = -1;
      onScroll();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    onScroll();

    aboutStepCleanup = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }

  // Crossing the mobile breakpoint switches between the flat and the pinned
  // layout, so the step engine has to be rebuilt in both directions
  window
    .matchMedia("(max-width: 48rem)")
    .addEventListener("change", () => setupAboutScrollSteps());

  // ============================================================
  // TIMELINE
  // ============================================================
  //
  // Work periods are stored as start/end ("YYYY-MM", end: null = present).
  // The label and the duration are both derived from them, so they can never
  // contradict each other.

  function monthLabel(ym) {
    const [y, m] = ym.split("-").map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString(
      currentLang === "cs" ? "cs-CZ" : "en-US",
      { month: "long", year: "numeric" }
    );
  }

  // Inclusive month count, the same way LinkedIn counts it
  function monthSpan(start, end) {
    const [sy, sm] = start.split("-").map(Number);
    let ey, em;
    if (end) {
      [ey, em] = end.split("-").map(Number);
    } else {
      const now = new Date();
      ey = now.getFullYear();
      em = now.getMonth() + 1;
    }
    return (ey - sy) * 12 + (em - sm) + 1;
  }

  function czPlural(n, one, few, many) {
    if (n === 1) return `${n} ${one}`;
    if (n >= 2 && n <= 4) return `${n} ${few}`;
    return `${n} ${many}`;
  }

  function durationLabel(start, end) {
    const total = monthSpan(start, end);
    if (total <= 0) return "";
    const years = Math.floor(total / 12);
    const months = total % 12;
    const parts = [];

    if (currentLang === "cs") {
      if (years) parts.push(czPlural(years, "rok", "roky", "let"));
      if (months) parts.push(czPlural(months, "měsíc", "měsíce", "měsíců"));
    } else {
      if (years) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
      if (months) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
    }
    return parts.join(" ");
  }

  function periodLabel(item) {
    const present = currentLang === "cs" ? "současnost" : "Present";
    const range = `${monthLabel(item.start)} – ${item.end ? monthLabel(item.end) : present}`;
    const dur = durationLabel(item.start, item.end);
    return dur ? `${range} · ${dur}` : range;
  }

  function renderTimeline() {
    const labels = DATA.labels[currentLang].experience;
    const moreLabel = currentLang === "cs" ? "Zobrazit více" : "Show more";
    const lessLabel = currentLang === "cs" ? "Skrýt" : "Show less";

    // Education column (left) – chronological (oldest first),
    // each school gets a start + end milestone
    const eduItems = DATA.education
      .flatMap((item) => {
        const currentBadge = item.isCurrent
          ? `<span class="timeline__badge timeline__badge--current">${currentLang === "cs" ? "Probíhá" : "In Progress"}</span>`
          : "";

        const startItem = `
        <div class="timeline__item">
          <div class="timeline__dot"></div>
          <div class="timeline__period">${item.startYear}</div>
          <div class="timeline__title">${item.title[currentLang]} ${currentBadge}</div>
          <div class="timeline__company">${item.startLabel[currentLang]}</div>
          <div class="timeline__desc">${item.description[currentLang]}</div>
          <button class="timeline__toggle" data-more="${moreLabel}" data-less="${lessLabel}">${moreLabel}</button>
        </div>`;

        // Milestones during studies (e.g. Erasmus+ projects) – between start and end
        const milestoneItems = (item.milestones || []).map(
          (m) => `
        <div class="timeline__item">
          <div class="timeline__dot"></div>
          <div class="timeline__period">${m.period[currentLang]}</div>
          <div class="timeline__title">${m.title[currentLang]}</div>
          <div class="timeline__company">${m.subtitle[currentLang]}</div>
          <div class="timeline__desc">${m.description[currentLang]}</div>
          <button class="timeline__toggle" data-more="${moreLabel}" data-less="${lessLabel}">${moreLabel}</button>
        </div>`
        );

        const endItem = `
        <div class="timeline__item">
          <div class="timeline__dot"></div>
          <div class="timeline__period">${item.endYear}${item.isCurrent ? " (exp.)" : ""}</div>
          <div class="timeline__title">${item.endLabel[currentLang]}</div>
          <div class="timeline__company">${item.degree[currentLang]}</div>
        </div>`;

        return [startItem, ...milestoneItems, endItem];
      })
      .join("");

    // Work column (right) – chronological (oldest first, data is pre-sorted)
    const workItems = DATA.work
      .map(
        (item) => {
          const company = item.companyUrl
            ? `<a href="${item.companyUrl}" target="_blank" rel="noopener" class="timeline__company-link">${item.company}<span class="timeline__company-ext" aria-hidden="true">↗</span></a>`
            : item.company;

          return `
        <div class="timeline__item">
          <div class="timeline__dot"></div>
          <div class="timeline__period">${periodLabel(item)}</div>
          <div class="timeline__title">${item.title[currentLang]}</div>
          <div class="timeline__company">${company} · ${item.type[currentLang]}</div>
          <div class="timeline__meta">${item.location[currentLang]}</div>
          ${item.photo ? `<figure class="timeline__photo"><img src="${item.photo}" alt="${tr(item.photoCaption) || item.company}" loading="lazy"><figcaption>${tr(item.photoCaption) || ""}</figcaption></figure>` : ""}
          <div class="timeline__desc">${item.description[currentLang]}</div>
          <button class="timeline__toggle" data-more="${moreLabel}" data-less="${lessLabel}">${moreLabel}</button>
        </div>`;
        }
      )
      .join("");

    timeline.innerHTML = `
      <div class="timeline__line" id="timelineLine" aria-hidden="true"></div>
      <div class="timeline__col timeline__col--education">
        <span class="timeline__col-header">${labels.education}</span>
        ${eduItems}
      </div>
      <div class="timeline__col timeline__col--work">
        <span class="timeline__col-header">${labels.work}</span>
        ${workItems}
      </div>
    `;

    // Bind toggle buttons
    timeline.querySelectorAll(".timeline__toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const desc = btn.previousElementSibling;
        const isExpanded = desc.classList.toggle("timeline__desc--expanded");
        btn.textContent = isExpanded ? btn.dataset.less : btn.dataset.more;
      });
    });

    setupTimelineProgress();
    observeElements();
  }

  // ============================================================
  // TIMELINE – progressive line drawing on scroll
  // ============================================================
  let timelineProgressCleanup = null;

  function setupTimelineProgress() {
    if (timelineProgressCleanup) {
      timelineProgressCleanup();
      timelineProgressCleanup = null;
    }

    const line = timeline.querySelector(".timeline__line");
    if (!line) return;

    function onScroll() {
      const rect = timeline.getBoundingClientRect();
      // The line grows as the timeline passes the lower 3/4 of the viewport
      const trigger = window.innerHeight * 0.75;
      const progress = Math.max(0, Math.min(1, (trigger - rect.top) / rect.height));
      line.style.height = `${progress * 100}%`;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    timelineProgressCleanup = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }

  // ============================================================
  // PORTFOLIO GRID
  // ============================================================
  //
  // Cards are shown newest-first: anything marked `featured` leads, then active
  // clients, then everything sorted by year descending. Projects without a year
  // go last. The data file keeps its own order, so new projects sort themselves
  // in automatically.
  let visibleProjects = [];

  // "2026-08" sorts newest first; a project with only a year lands after the
  // dated ones from the same year
  function projectSortKey(p) {
    if (p.date) return p.date;
    return p.year ? `${p.year}-00` : "0000-00";
  }

  function sortProjects() {
    return [...DATA.projects].sort((a, b) => {
      // featured: 1, 2, 3 … pins projects to the front in that order
      const fa = a.featured ? Number(a.featured) : Infinity;
      const fb = b.featured ? Number(b.featured) : Infinity;
      if (fa !== fb) return fa < fb ? -1 : 1;
      if (a.isActive !== b.isActive) return a.isActive ? -1 : 1;
      return projectSortKey(b).localeCompare(projectSortKey(a));
    });
  }

  // "2026-08" → "srpen 2026" / "August 2026"
  function formatProjectDate(project) {
    if (!project.date) return null;
    const [y, m] = project.date.split("-").map(Number);
    if (!y || !m) return null;
    return new Date(y, m - 1, 1).toLocaleDateString(
      currentLang === "cs" ? "cs-CZ" : "en-US",
      { month: "long", year: "numeric" }
    );
  }

  // "Clean & Play" → "clean-and-play", so an image dropped into images/ as
  // clean-and-play.jpg is picked up without touching data.js
  function projectSlug(name) {
    return name
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/&/g, "and")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  // Picks the current language from a { cs, en } object; plain values pass through
  function tr(value) {
    return value && typeof value === "object" && !Array.isArray(value)
      ? value[currentLang]
      : value;
  }

  // Image source: explicit ogImage wins, otherwise images/<slug>.jpg
  function projectImage(project) {
    return project.ogImage || `images/${projectSlug(project.name)}.jpg`;
  }

  // Link to the project's case study on cosmoframe.com in the current language
  function cosmoframeUrl(project) {
    if (!project.cosmoframe) return null;
    return currentLang === "cs"
      ? `https://cosmoframe.com/cz/work/${project.cosmoframe}`
      : `https://cosmoframe.com/work/${project.cosmoframe}`;
  }

  // Filter + "show all" state. Only the first rows are shown at first so the
  // section stays short; the button reveals the rest.
  const PORTFOLIO_INITIAL = 9;
  let activeFilter = "all";
  let showAllProjects = false;

  const ARROW_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
  const EXTERNAL_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;

  function renderPortfolioFilters() {
    const labels = DATA.labels[currentLang].portfolio;
    const all = DATA.projects;
    portfolioFilters.setAttribute("aria-label", labels.filterLabel);
    portfolioFilters.innerHTML = Object.entries(labels.filters)
      .map(([key, label]) => {
        const count =
          key === "all"
            ? all.length
            : all.filter((p) => (p.category || []).includes(key)).length;
        if (!count) return "";
        const pressed = key === activeFilter;
        return `<button type="button" class="filter-chip${pressed ? " is-active" : ""}" data-filter="${key}" aria-pressed="${pressed}">${label}<span class="filter-chip__count">${count}</span></button>`;
      })
      .join("");

    portfolioFilters.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.filter === activeFilter) return;
        activeFilter = btn.dataset.filter;
        showAllProjects = false;
        renderPortfolio();
      });
    });
  }

  // ============================================================
  // PILLARS – three building blocks; each links to matching projects
  // ============================================================
  const PILLAR_ICONS = [
    // conversion: cursor clicking
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 9 5 12 1.8-5.2L21 14Z"/><path d="M7.2 2.2 8 5.1M5.1 8 2.2 7.2M14 4.1 12 6.2M6.2 12l-2.1 2"/></svg>`,
    // traffic: trending arrow
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></svg>`,
    // brand: star / badge
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>`,
  ];

  function renderPillars() {
    const data = DATA.pillars && DATA.pillars[currentLang];
    if (!data || !pillarsGrid) return;
    const labels = DATA.labels[currentLang].pillars;
    pillarsIntro.textContent = data.intro;
    pillarsGrid.innerHTML = data.items
      .map(
        (p, i) => `
        <article class="pillar-card reveal">
          <div class="pillar-card__top">
            <span class="pillar-card__icon">${PILLAR_ICONS[i] || ""}</span>
            <span class="pillar-card__num">0${i + 1}</span>
          </div>
          <h3 class="pillar-card__title">${p.title}</h3>
          <p class="pillar-card__body">${p.body}</p>
          <ul class="pillar-card__points">${p.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
          ${p.filter ? `<a href="#portfolio" class="pillar-card__link" data-pillar-filter="${p.filter}">${labels.examples}${ARROW_ICON}</a>` : ""}
        </article>`
      )
      .join("");

    pillarsGrid.querySelectorAll("[data-pillar-filter]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        activeFilter = a.dataset.pillarFilter;
        showAllProjects = false;
        renderPortfolio();
        $("#portfolio").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderPortfolio() {
    const labels = DATA.labels[currentLang].portfolio;
    renderPortfolioFilters();

    const filtered = sortProjects().filter(
      (p) => activeFilter === "all" || (p.category || []).includes(activeFilter)
    );
    visibleProjects = filtered;
    const shown = showAllProjects ? filtered : filtered.slice(0, PORTFOLIO_INITIAL);

    portfolioGrid.innerHTML = shown
      .map((project, idx) => {
        const statusClass = project.isActive ? "active" : "inactive";
        const statusLabel = tr(project.status) ||
          (project.isActive ? labels.activeClient : labels.inactiveClient);
        const initials =
          project.initials || project.name.split(" ").map((w) => w[0]).join("");
        const tags = (project.tags[currentLang] || [])
          .map((t) => `<span class="project-card__tag">${t}</span>`)
          .join("");
        const client = tr(project.client);
        const highlight = tr(project.highlight);
        const role = tr(project.role);

        // The image lies on top of the initials; if the file is missing it
        // removes itself and the initials show through.
        return `
        <article class="project-card${project.featured ? " project-card--featured" : ""}" data-card-idx="${idx}" data-project="${idx}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="${project.name} – ${labels.showDetails}">
          <div class="project-card__preview">
            <span class="project-card__preview-placeholder">${initials}</span>
            <img src="${projectImage(project)}" alt="" loading="lazy" onerror="this.remove()">
            <span class="project-card__status project-card__status--${statusClass}"><span class="project-card__status-dot"></span>${statusLabel}</span>
            ${highlight ? `<span class="project-card__highlight">${highlight}</span>` : ""}
            ${project.video ? `<span class="project-card__video-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>${labels.videoBadge}</span>` : ""}
          </div>
          <div class="project-card__body">
            <div class="project-card__meta">
              ${client ? `<span class="project-card__client">${client}</span>` : "<span></span>"}
              ${project.year ? `<span class="project-card__year">${project.year}</span>` : ""}
            </div>
            <h3 class="project-card__name">${project.name}</h3>
            ${role ? `<p class="project-card__role"><span>${labels.myRole}</span>${role}</p>` : ""}
            <div class="project-card__tags">${tags}</div>
            <span class="project-card__cta">${labels.showDetails}${ARROW_ICON}</span>
          </div>
        </article>
      `;
      })
      .join("");

    // Whole card opens the detail – by click, Enter or Space
    portfolioGrid.querySelectorAll("[data-project]").forEach((card) => {
      const open = () => openProjectModal(parseInt(card.dataset.project, 10), card);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    // "Show all projects" / "Show fewer"
    if (filtered.length > PORTFOLIO_INITIAL) {
      portfolioMore.innerHTML = `<button type="button" class="btn btn--outline portfolio__more-btn" aria-expanded="${showAllProjects}">${
        showAllProjects
          ? labels.showLess
          : `${labels.showMore} (${filtered.length})`
      }</button>`;
      portfolioMore.querySelector("button").addEventListener("click", () => {
        const collapsing = showAllProjects;
        showAllProjects = !showAllProjects;
        renderPortfolio();
        if (collapsing) {
          $("#portfolio").scrollIntoView({ behavior: "smooth" });
        }
      });
    } else {
      portfolioMore.innerHTML = "";
    }

    observeElements();
  }

  // ============================================================
  // PROJECT MODAL
  // ============================================================
  let modalReturnFocus = null;

  function openProjectModal(index, returnFocusEl) {
    // index refers to the sorted grid, not the raw data order
    const project = visibleProjects[index];
    const labels = DATA.labels[currentLang].portfolio;
    modalReturnFocus = returnFocusEl || null;

    modalMedia.innerHTML = `<img src="${projectImage(project)}" alt="" onerror="this.parentElement.classList.add('is-empty'); this.remove()">`;
    modalMedia.classList.remove("is-empty");
    modalEyebrow.textContent = tr(project.client) || "";
    modalTitle.textContent = project.name;
    const highlight = tr(project.highlight);
    modalHighlight.innerHTML = highlight
      ? `<span class="modal__highlight-label">${labels.keyPoint}</span><span class="modal__highlight-value">${highlight}</span>`
      : "";
    modalHighlight.hidden = !highlight;

    // Structured case study (headings + bullets) or a single paragraph
    if (project.sections) {
      modalDetail.innerHTML = project.sections[currentLang]
        .map((s) => {
          const body = Array.isArray(s.body)
            ? `<ul class="modal__list">${s.body.map((b) => `<li>${b}</li>`).join("")}</ul>`
            : `<p>${s.body}</p>`;
          return `<div class="modal__section"><h4 class="modal__section-title">${s.heading}</h4>${body}</div>`;
        })
        .join("");
    } else {
      modalDetail.textContent = project.detail[currentLang];
    }

    // Client video testimonial, shown at the end of the case study
    if (project.video) {
      modalDetail.insertAdjacentHTML(
        "beforeend",
        `<div class="modal__section modal__video-wrap"><h4 class="modal__section-title">${labels.videoReference}</h4><video class="modal__video" src="${project.video}#t=0.4" controls playsinline preload="metadata"></video></div>`
      );
    }

    const statusLabel = tr(project.status) || (project.isActive ? labels.activeClient : labels.inactiveClient);

    let metaHtml = `<div class="modal__meta-item"><strong>${labels.status}:</strong> ${statusLabel}</div>`;
    const dateText = formatProjectDate(project);
    if (dateText) {
      metaHtml += `<div class="modal__meta-item"><strong>${labels.delivered}:</strong> ${dateText}</div>`;
    } else if (project.year) {
      metaHtml += `<div class="modal__meta-item"><strong>${labels.year}:</strong> ${project.year}</div>`;
    }
    modalMeta.innerHTML = metaHtml;

    modalTags.innerHTML = (project.tags[currentLang] || [])
      .map((t) => `<span class="project-card__tag">${t}</span>`)
      .join("");

    const links = [];
    if (project.hasWeb && project.webUrl) {
      links.push(`<a href="${project.webUrl}" target="_blank" rel="noopener" class="btn btn--primary">${labels.visitWeb}${EXTERNAL_ICON}</a>`);
    }
    const caseUrl = cosmoframeUrl(project);
    if (caseUrl) {
      links.push(`<a href="${caseUrl}" target="_blank" rel="noopener" class="btn btn--outline">${labels.caseStudy}${EXTERNAL_ICON}</a>`);
    }
    modalLinks.innerHTML = links.join("");
    modalLinks.hidden = !links.length;

    modal.scrollTop = 0;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (modalReturnFocus) {
      modalReturnFocus.focus({ preventScroll: true });
      modalReturnFocus = null;
    }
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
      closeModal();
    }
  });

  // ============================================================
  // SOCIAL LINKS
  // ============================================================
  const SOCIAL_ICONS = {
    linkedin: `<svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>`,
  };

  function renderSocials() {
    const html = DATA.contact.socials
      .map(
        (s) =>
          `<a href="${s.url}" target="_blank" rel="noopener" class="social-link" aria-label="${s.name}" title="${s.name}">${SOCIAL_ICONS[s.icon]}</a>`
      )
      .join("");

    contactSocials && (contactSocials.innerHTML = html);
    footerSocials.innerHTML = html;
  }

  // ============================================================
  // ABOUT PHOTO – falls back to the placeholder when DATA.photo is empty
  // ============================================================
  function renderAboutPhoto() {
    const wrapper = $("#aboutImage");
    if (!wrapper || !DATA.photo) return;

    const img = document.createElement("img");
    img.src = DATA.photo;
    img.alt = DATA.name;
    // Keep the placeholder if the file is missing
    img.onerror = () => img.remove();
    img.onload = () => {
      const ph = wrapper.querySelector(".about__image-placeholder");
      if (ph) ph.remove();
    };
    wrapper.appendChild(img);
  }

  // ============================================================
  // CONTACT DETAILS – kept in sync with data.js
  // ============================================================
  function renderContact() {
    const { phone, email, calendlyUrl } = DATA.contact;
    const phoneEl = $("#contactPhone");
    const emailEl = $("#contactEmail");
    const calendly = $("#calendlyFrame");

    if (calendly && calendlyUrl && calendly.src !== calendlyUrl) {
      calendly.src = calendlyUrl;
    }

    if (phoneEl) {
      phoneEl.textContent = phone;
      phoneEl.href = `tel:${phone.replace(/\s/g, "")}`;
    }
    if (emailEl) {
      emailEl.textContent = email;
      emailEl.href = `mailto:${email}`;
    }

    // Every call / email button on the page (hero, CTA band, mobile bar)
    $$('[data-contact="phone"]').forEach((a) => (a.href = `tel:${phone.replace(/\s/g, "")}`));
    $$('[data-contact="email"]').forEach((a) => (a.href = `mailto:${email}`));
    $$('[data-contact-text="phone"]').forEach((el) => (el.textContent = phone));
  }

  // ============================================================
  // BEHIND THE SCENES – text plus a photo grid (work trips on top)
  // ============================================================
  function renderLife() {
    const wrap = $("#lifeStory");
    if (!wrap || !Array.isArray(DATA.life)) return;
    wrap.innerHTML = DATA.life
      .map(
        (bl, i) => `
      <article class="story reveal${i % 2 ? " story--flip" : ""}">
        <div class="story__copy">
          <span class="story__num">0${i + 1}</span>
          <h3 class="story__title">${tr(bl.title)}</h3>
          <p class="story__text">${tr(bl.text)}</p>
          ${(bl.quotes || [])
            .map(
              (qt) => `<blockquote class="story__quote">
            <p>„${tr(qt.text)}“</p>
            <footer><strong>${tr(qt.author)}</strong> · ${tr(qt.role)}</footer>
          </blockquote>`
            )
            .join("")}
        </div>
        <div class="story__photos story__photos--${bl.photos.length}">
          ${bl.photos
            .map(
              (p) => `<figure class="story__photo"><img src="${p.src}" alt="${tr(p.caption)}" loading="lazy"><figcaption>${tr(p.caption)}</figcaption></figure>`
            )
            .join("")}
        </div>
      </article>`
      )
      .join("");
  }


  // ============================================================
  // TESTIMONIALS – the section stays hidden until data.js has quotes
  // ============================================================
  function renderTestimonials() {
    const section = $("#testimonials");
    const grid = $("#testimonialsGrid");
    const list = DATA.testimonials || [];
    if (!section || !grid) return;
    section.hidden = list.length === 0;
    if (!list.length) return;

    const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
    grid.innerHTML = list
      .map(
        (t) => `
      <figure class="testimonial reveal${t.video ? " testimonial--video" : ""}">
        ${t.video
          ? `<video class="testimonial__video" src="${t.video}#t=0.4" controls playsinline preload="metadata"></video>`
          : `<svg class="testimonial__mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M10 8C5.6 8 3 11.4 3 16v8h9v-9H7c0-3 1.3-4.7 4-5zm16 0c-4.4 0-7 3.4-7 8v8h9v-9h-5c0-3 1.3-4.7 4-5z" fill="currentColor"/></svg>`}
        ${t.quote ? `<blockquote class="testimonial__quote">${tr(t.quote)}</blockquote>` : ""}
        <figcaption class="testimonial__author">
          ${t.photo ? `<img class="testimonial__photo" src="${t.photo}" alt="" loading="lazy">` : `<span class="testimonial__photo testimonial__photo--initials">${initials(t.name)}</span>`}
          <span>
            <strong class="testimonial__name">${t.name}</strong>
            <span class="testimonial__role">${tr(t.role) || ""}${t.project ? ` · ${t.project}` : ""}</span>
          </span>
        </figcaption>
      </figure>`
      )
      .join("");
  }

  // ============================================================
  // CLIENTS STRIP – the list is rendered twice so the CSS loop is seamless
  // ============================================================
  function renderClients() {
    const track = $("#clientsTrack");
    if (!track || !DATA.clients) return;
    const items = DATA.clients.map((name) => `<li class="clients__item">${name}</li>`).join("");
    track.innerHTML = items + items.replace(/<li /g, "<li aria-hidden=\"true\" ");
  }

  // ============================================================
  // LANGUAGE TOGGLE
  // ============================================================
  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;

    // Update toggle button
    langToggle.textContent = lang === "cs" ? "EN" : "CZ";

    // Update data-i18n elements
    const labels = DATA.labels[lang];
    $$("[data-i18n]").forEach((el) => {
      const keys = el.dataset.i18n;

      // Handle compound keys like "about.sectionTitle+about.sectionTitleSpan"
      if (keys.includes("+")) {
        const [titleKey, spanKey] = keys.split("+");
        const titleVal = getNestedValue(labels, titleKey);
        const spanVal = getNestedValue(labels, spanKey);
        el.innerHTML = `${titleVal} <span>${spanVal}</span>`;
      } else {
        const val = getNestedValue(labels, keys);
        if (val !== undefined) el.textContent = val;
      }
    });

    // Update subtitle
    $(".hero__subtitle").textContent = DATA.subtitle[lang];

    // Update about text
    aboutText.textContent = DATA.about[lang];

    // Update footer
    footerCopy.textContent = labels.footer.copy;

    // Render social links and contact details
    renderSocials();
    renderContact();
    renderClients();
    renderTestimonials();
    renderLife();

    // Re-render dynamic content
    renderHeroStats();
    renderFocusCards();
    renderTimeline();
    renderPillars();
    renderPortfolio();
    renderBlogLatest();
  }

  // Three newest articles; the whole section disappears when there are none
  function renderBlogLatest() {
    const posts = BlogKit.sorted().slice(0, 3);
    $("#blog").hidden = $("#navBlog").hidden = !posts.length;
    $("#blogLatest").innerHTML = posts.map((p) => BlogKit.card(p, currentLang)).join("");
  }

  function getNestedValue(obj, path) {
    return path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
  }

  langToggle.addEventListener("click", () => {
    setLanguage(currentLang === "cs" ? "en" : "cs");
  });

  // ============================================================
  // DARK MODE TOGGLE
  // ============================================================
  function getEffectiveTheme() {
    if (currentTheme) return currentTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    if (theme) {
      document.documentElement.dataset.theme = theme;
      localStorage.setItem("theme", theme);
    } else {
      delete document.documentElement.dataset.theme;
      localStorage.removeItem("theme");
    }
    currentTheme = theme;
    updateThemeIcon();
  }

  function updateThemeIcon() {
    const effective = getEffectiveTheme();
    const moonIcon = $("#moonIcon");
    if (effective === "dark") {
      moonIcon.setAttribute(
        "d",
        "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
      );
    } else {
      moonIcon.setAttribute(
        "d",
        "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
      );
    }
  }

  themeToggle.addEventListener("click", () => {
    const effective = getEffectiveTheme();
    applyTheme(effective === "dark" ? "light" : "dark");
  });

  // Listen for system theme changes
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => {
      if (!currentTheme) updateThemeIcon();
    });

  renderAboutPhoto();

  // Initial theme
  if (currentTheme) {
    applyTheme(currentTheme);
  } else {
    updateThemeIcon();
  }

  // ============================================================
  // NAVIGATION – scroll effects
  // ============================================================
  // Scrolled state for nav shadow
  const scrollObserver = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle("scrolled", !entry.isIntersecting);
    },
    { threshold: 0.9 }
  );
  scrollObserver.observe($("#hero"));

  // Active nav link
  const sections = ["hero", "about", "experience", "pillars", "portfolio", "blog", "contact"];
  const sectionEls = sections.map((id) => document.getElementById(id));

  const activeLinkObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          $$(".nav__link").forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${id}`
            );
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sectionEls.forEach((el) => {
    if (el) activeLinkObserver.observe(el);
  });

  // Mobile hamburger menu
  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // ============================================================
  // BACK TO TOP
  // ============================================================
  const backToTopObserver = new IntersectionObserver(
    ([entry]) => {
      backToTop.classList.toggle("visible", !entry.isIntersecting);
    },
    { threshold: 0 }
  );
  backToTopObserver.observe($("#hero"));

  // Mobile contact bar: hidden while the contact section itself is on screen
  const mobileCta = $("#mobileCta");
  if (mobileCta) {
    new IntersectionObserver(
      ([entry]) => mobileCta.classList.toggle("is-hidden", entry.isIntersecting),
      { threshold: 0.15 }
    ).observe($("#contact"));
  }

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ============================================================
  // SCROLL REVEAL (IntersectionObserver)
  // ============================================================
  function observeElements() {
    const revealEls = $$(".reveal:not(.revealed), .timeline__item:not(.revealed)");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    // Portfolio cards – cards that enter the viewport together fade in with a
    // small stagger. The delay is cleared afterwards so hover stays instant.
    const cards = $$(".project-card:not(.revealed)");

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const card = entry.target;
            const delay = Math.min(i, 5) * 90;
            card.style.transitionDelay = `${delay}ms`;
            card.classList.add("revealed");
            cardObserver.unobserve(card);
            setTimeout(() => { card.style.transitionDelay = ""; }, delay + 700);
          });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    cards.forEach((el) => cardObserver.observe(el));
  }

  // ============================================================
  // INIT
  // ============================================================
  setLanguage(currentLang);
  observeElements();
})();
