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
          <span class="hero-stat__value" data-target="${stat.value}">${statsAnimated ? stat.value : 0}</span><span class="hero-stat__suffix">${stat.suffix}</span>
        </div>
        <div class="hero-stat__label">${stat.label[currentLang]}</div>
      </div>
    `
      )
      .join("");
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
        const target = parseInt(el.dataset.target, 10);
        el.textContent = Math.round(eased * target);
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

  function renderFocusCards() {
    const cards = DATA.focusAreas[currentLang];
    focusCardsContainer.innerHTML = cards
      .map(
        (card, i) => `
      <div class="focus-card" data-card-index="${i}">
        <div class="focus-card__header">
          <div class="focus-card__icon">${card.icon}</div>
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
      if (!!a.featured !== !!b.featured) return a.featured ? -1 : 1;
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

  function renderPortfolio() {
    const labels = DATA.labels[currentLang].portfolio;
    visibleProjects = sortProjects();

    portfolioGrid.innerHTML = visibleProjects
      .map((project, idx) => {
        const statusClass = project.isActive ? "active" : "inactive";
        const statusLabel = project.isActive
          ? labels.activeClient
          : labels.inactiveClient;
        const statusText = project.year
          ? `${statusLabel} (${project.year})`
          : statusLabel;
        const initials =
          project.initials || project.name.split(" ").map((w) => w[0]).join("");
        const tags = (project.tags[currentLang] || [])
          .map((t) => `<span class="project-card__tag">${t}</span>`)
          .join("");
        const webBtn = project.hasWeb
          ? `<a href="${project.webUrl}" target="_blank" rel="noopener" class="btn btn--link">${labels.visitWeb} →</a>`
          : "";
        // Image source: explicit ogImage wins, otherwise images/<slug>.jpg.
        // The image lies on top of the initials; if the file is missing it
        // removes itself and the initials show through.
        const imgSrc = project.ogImage || `images/${projectSlug(project.name)}.jpg`;
        const preview = `
            <span class="project-card__preview-placeholder">${initials}</span>
            <img src="${imgSrc}" alt="${project.name}" loading="lazy" onerror="this.remove()">`;

        return `
        <div class="project-card" data-card-idx="${idx}">
          <div class="project-card__preview">
            ${preview}
            <span class="project-card__status project-card__status--${statusClass}">${statusText}</span>
          </div>
          <div class="project-card__body">
            <div class="project-card__name">${project.name}</div>
            <div class="project-card__tags">${tags}</div>
            <div class="project-card__actions">
              <button class="btn btn--primary" data-project="${idx}">${labels.showDetails}</button>
              ${webBtn}
            </div>
          </div>
        </div>
      `;
      })
      .join("");

    // Bind detail buttons
    portfolioGrid.querySelectorAll("[data-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(parseInt(btn.dataset.project, 10));
      });
    });

    observeElements();
  }

  // ============================================================
  // PROJECT MODAL
  // ============================================================
  function openProjectModal(index) {
    // index refers to the sorted grid, not the raw data order
    const project = visibleProjects[index];
    const labels = DATA.labels[currentLang].portfolio;

    modalTitle.textContent = project.name;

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

    const statusLabel = project.isActive ? labels.activeClient : labels.inactiveClient;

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

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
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

    // Re-render dynamic content
    renderHeroStats();
    renderFocusCards();
    renderTimeline();
    renderPortfolio();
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
  const sections = ["hero", "about", "experience", "portfolio", "contact"];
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

    // Portfolio cards – reveal row by row (3 per row)
    const cards = $$(".project-card:not(.revealed)");
    const COLS = 3;
    const revealedRows = new Set();

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = parseInt(entry.target.dataset.cardIdx, 10);
          const row = Math.floor(idx / COLS);

          if (revealedRows.has(row)) return;
          revealedRows.add(row);

          // Reveal all cards in this row with stagger
          const start = row * COLS;
          const end = Math.min(start + COLS, cards.length);
          for (let i = start; i < end; i++) {
            cards[i].style.transitionDelay = `${(i - start) * 120}ms`;
            cards[i].classList.add("revealed");
            cardObserver.unobserve(cards[i]);
          }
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
