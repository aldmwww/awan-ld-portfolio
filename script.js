(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  let currentLang = "en";
  let activeFilter = "all";

  const t = (key) => (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || key;
  const text = (value) => typeof value === "string" ? value : (value?.[currentLang] || value?.en || "");
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    $$("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (translations[currentLang][key] !== undefined) el.innerHTML = translations[currentLang][key];
    });
    $$(".lang-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === currentLang));
    renderProjects();
    renderLearning();
    updateBreadcrumb();
  }

  function renderProjects() {
    const grid = $("#projectsGrid");
    const projects = portfolioContent.projects.filter(p => activeFilter === "all" || p.category === activeFilter);
    grid.innerHTML = projects.map(p => `
      <article class="project-card">
        <button class="project-image-button" data-open-project="${escapeHTML(p.id)}" aria-label="${escapeHTML(text(p.title))}">
          <img src="${escapeHTML(p.image)}" alt="${escapeHTML(text(p.imageAlt))}" onerror="this.onerror=null;this.src='assets/images/project-placeholder.svg'">
          <span class="image-arrow">↗</span>
        </button>
        <div class="project-card-body">
          <div class="card-overline"><span>${escapeHTML(p.number)} / ${escapeHTML(text(p.tag))}</span><span class="card-period">${escapeHTML(text(p.period))}</span></div>
          <h3>${escapeHTML(text(p.title))}</h3>
          <p>${escapeHTML(text(p.short))}</p>
          <div class="card-footer"><span>${escapeHTML(text(p.role))}</span><button class="text-link" data-open-project="${escapeHTML(p.id)}">${escapeHTML(t("viewCase"))}</button></div>
        </div>
      </article>`).join("");
    $$("[data-open-project]", grid).forEach(btn => btn.addEventListener("click", () => openProject(btn.dataset.openProject)));
    $$(".filter-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.filter === activeFilter));
  }

  function renderList(items) {
    return `<ul class="detail-list">${items.map(item => `<li>${escapeHTML(text(item))}</li>`).join("")}</ul>`;
  }

  function renderSteps(items) {
    return `<div class="step-list">${items.map((item, i) => `<div class="step-item"><span class="step-index">${String(i+1).padStart(2,"0")}</span><div><strong>${escapeHTML(text(item.title))}</strong><p>${escapeHTML(text(item.text))}</p></div></div>`).join("")}</div>`;
  }

  function openProject(id) {
    const p = portfolioContent.projects.find(item => item.id === id);
    if (!p) return;
    const metrics = (p.metrics || []).map(m => `<div class="detail-metric"><strong>${escapeHTML(m.value)}</strong><span>${escapeHTML(text(m.label))}</span></div>`).join("");
    const gallery = (p.gallery || [p.image]).map(src => `<img src="${escapeHTML(src)}" alt="Project visual" onerror="this.onerror=null;this.src='assets/images/project-placeholder.svg'">`).join("");
    const architecture = p.architecture?.length ? `<section class="modal-section"><span class="section-kicker">${escapeHTML(t("architecture"))}</span>${renderSteps(p.architecture)}</section>` : "";
    const workflow = p.workflow?.length ? `<section class="modal-section"><span class="section-kicker">${escapeHTML(t("workflow"))}</span>${renderSteps(p.workflow)}</section>` : "";
    const note = p.note ? `<p class="detail-note"><strong>${escapeHTML(t("note"))}:</strong> ${escapeHTML(text(p.note))}</p>` : "";
    $("#modalContent").innerHTML = `
      <div class="modal-hero"><img src="${escapeHTML(p.image)}" alt="${escapeHTML(text(p.imageAlt))}" onerror="this.onerror=null;this.src='assets/images/project-placeholder.svg'"><div><span class="section-kicker">${escapeHTML(p.number)} / ${escapeHTML(text(p.tag))}</span><h2 id="modalTitle">${escapeHTML(text(p.title))}</h2><p>${escapeHTML(text(p.short))}</p><span class="modal-role">${escapeHTML(text(p.role))}</span></div></div>
      ${metrics ? `<section class="modal-section"><span class="section-kicker">${escapeHTML(t("projectMetrics"))}</span><div class="detail-metrics">${metrics}</div></section>` : ""}
      <section class="modal-section"><span class="section-kicker">${escapeHTML(t("challenge"))}</span><p class="modal-paragraph">${escapeHTML(text(p.challenge))}</p></section>
      <section class="modal-section"><span class="section-kicker">${escapeHTML(t("solution"))}</span><p class="modal-paragraph">${escapeHTML(text(p.solution))}</p></section>
      <section class="modal-section"><span class="section-kicker">${escapeHTML(t("contribution"))}</span>${renderList(p.contribution || [])}</section>
      ${architecture}${workflow}
      ${gallery ? `<section class="modal-section"><div class="modal-gallery">${gallery}</div></section>` : ""}
      ${note}`;
    const modal = $("#projectModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    $("#modalClose").focus();
  }

  function closeProject() {
    const modal = $("#projectModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function renderLearning() {
    $("#learningGrid").innerHTML = portfolioContent.learningSamples.map(item => `
      <article class="learning-card">
        <div class="learning-image"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(text(item.title))}" onerror="this.onerror=null;this.src='assets/images/project-placeholder.svg'"><span>LEARNING MODULE</span></div>
        <div class="learning-content">
          <h3>${escapeHTML(text(item.title))}</h3><p class="learning-subtitle">${escapeHTML(text(item.subtitle))}</p>
          <div class="learning-detail"><small>${escapeHTML(t("audience"))}</small><p>${escapeHTML(text(item.audience))}</p></div>
          <div class="learning-detail"><small>${escapeHTML(t("objectives"))}</small>${renderList(item.objectives)}</div>
          <div class="learning-detail"><small>${escapeHTML(t("structure"))}</small><p>${escapeHTML(text(item.structure))}</p></div>
        </div>
      </article>`).join("");
  }

  function updateBreadcrumb() {
    const active = $$(".nav-link").find(link => link.classList.contains("active"));
    if (active) $("#currentSection").textContent = active.textContent.trim().toUpperCase();
  }

  function setActiveNav() {
    const sections = $$("main section[id]");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          $$(".nav-link").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
          updateBreadcrumb();
        }
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sections.forEach(section => observer.observe(section));
  }

  function closeMobileMenu() {
    $("#sidebar").classList.remove("mobile-open");
    $("#mobileOverlay").classList.remove("show");
  }

  $$(".lang-btn").forEach(btn => btn.addEventListener("click", () => {
    currentLang = btn.dataset.lang;
    applyTranslations();
  }));

  $$(".filter-btn").forEach(btn => btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    renderProjects();
  }));

  $("#modalClose").addEventListener("click", closeProject);
  $("#projectModal").addEventListener("click", e => { if (e.target.id === "projectModal") closeProject(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeProject(); closeMobileMenu(); } });

  $("#menuToggle").addEventListener("click", () => {
    $("#sidebar").classList.add("mobile-open");
    $("#mobileOverlay").classList.add("show");
  });
  $("#closeMenu").addEventListener("click", closeMobileMenu);
  $("#mobileOverlay").addEventListener("click", closeMobileMenu);
  $$(".nav-link").forEach(link => link.addEventListener("click", closeMobileMenu));

  $("#year").textContent = new Date().getFullYear();
  applyTranslations();
  setActiveNav();
})();
