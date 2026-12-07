(function () {
  const TRANSLATIONS = {
    en: {
      brandRole: "L&D & Training Operations",
      sidebarTitle: "Learning & Development Specialist",
      navHome: "Overview",
      navAbout: "Profile",
      navExpertise: "Capabilities",
      navProjects: "Projects",
      navLearning: "Learning Design",
      navContact: "Contact",
      availability:
        "Open to L&D, Training Operations, and Instructional Design opportunities.",
      heroEyebrow: "LEARNING & DEVELOPMENT • TRAINING OPERATIONS • DIGITAL LEARNING",
      heroHeadlineMain:
        "Designing structured learning systems and operational training that scale.",
      heroLead:
        "I am Muhammad Ali Darmawan (Awan), a Learning & Development practitioner experienced in onboarding delivery, training operations, instructional design, and practical digital tools that improve training visibility and execution.",
      heroPrimaryCta: "Explore Projects & Case Studies",
      heroSecondaryCta: "Get in Touch",
      panelKicker: "CURRENT FOCUS",
      panelTitle: "Training & Onboarding Officer at Astro",
      panelText:
        "Delivering operational onboarding sessions, managing pre-OJT readiness and participant data workflows, and building internal tracking tools for field trainers and cross-functional stakeholders.",
      factEduLabel: "Education",
      factEduValue: "B.Ed. in Educational Technology, UNY (GPA 3.88, Cum Laude)",
      factPrevLabel: "Previous Role",
      factPrevValue: "Assistant Supervisor – Training & Support, Visi Prima Nusantara",
      statsContextLabel: "ASTRO TRAINING & ONBOARDING REACH (TO DATE)",
      stat1Label: "Onboarding Participants",
      stat1Sub: "Operational roles across hubs",
      stat2Label: "Assessment Completion",
      stat2Sub: "Pre-OJT readiness verification",
      stat3Label: "Average Satisfaction",
      stat3Sub: "Participant session feedback",
      stat4Label: "Weekly Sessions",
      stat4Sub: "Live online onboarding delivery",
      aboutTag: "01 / PROFILE & EXPERIENCE",
      aboutHeading: "Bridging facilitation, instructional design, and training operations",
      aboutP1:
        "My background in Educational Technology shapes how I approach workplace learning: effective training requires clear learning objectives, structured delivery, reliable operational tracking, and continuous evaluation.",
      aboutP2:
        "Across fast-paced operations and educational technology environments, I have facilitated live onboarding and Training of Trainers programs, designed practical learning guides, and built lightweight digital systems that reduce manual coordination and improve visibility across teams.",
      eduBoxLabel: "ACADEMIC FOUNDATION",
      eduBoxTitle: "Universitas Negeri Yogyakarta (2020–2024)",
      eduBoxDesc:
        "Bachelor’s Degree in Educational Technology • GPA 3.88 / 4.00 (Cum Laude)",
      exp1Period: "Current Role",
      exp1Role: "Training & Onboarding Officer",
      exp1B1:
        "Facilitate online onboarding sessions 2–3 times per week for diverse operational roles.",
      exp1B2:
        "Manage participant administration, post-test completion, and pre-OJT readiness workflows across multiple Hubs, including direct coordination for five Hubs.",
      exp1B3:
        "Track participant intake through the first five days of OJT using SSOT POJ data structures.",
      exp1B4:
        "Developed an active OJT monitoring dashboard used by field Ranger trainers and cross-functional stakeholders to monitor learning progress.",
      exp2Period: "Previous Experience",
      exp2Role:
        "Assistant Supervisor – Training & Support (formerly Training & Support)",
      exp2B1:
        "Conducted Training Needs Analysis (TNA) and delivered structured platform training and ongoing support for partner schools.",
      exp2B2:
        "Completed 43 on-site and structured school monitoring visits to evaluate implementation and adoption.",
      exp2B3:
        "Designed user tutorials, step-by-step guides, and digital learning resources for educators and administrators.",
      exp2B4:
        "Facilitated Training of Trainers (ToT) and developed internal public speaking and client communication workshops.",
      capTag: "02 / CORE CAPABILITIES",
      capHeading: "End-to-end Learning & Development execution",
      cap1Title: "Instructional & Learning Experience Design",
      cap1Desc:
        "Structuring competency-based syllabi, onboarding curricula, facilitator guides, job aids, and self-paced learning modules aligned with real operational tasks.",
      cap2Title: "Training Operations & Delivery",
      cap2Desc:
        "Coordinating high-volume participant cohorts, live virtual facilitation, Training of Trainers (ToT), multi-site rollouts, and pre-OJT readiness pipelines.",
      cap3Title: "Learning Evaluation & TNA",
      cap3Desc:
        "Running Training Needs Analysis, pre/post-test verification, early OJT tracking, field monitoring visits, and satisfaction analysis to refine program quality.",
      cap4Title: "Digital Learning & Workflow Tools",
      cap4Desc:
        "Building practical dashboards, structured tracking sheets, and internal booking systems that connect training data with daily operational execution.",
      projTag: "03 / PROJECTS & CASE STUDIES",
      projHeading: "Systems, programs, and operational solutions",
      filterAll: "All",
      filterOps: "Operations",
      filterTech: "Technology",
      filterTrain: "Training",
      viewCaseStudy: "Quick Summary →",
      openFullCaseStudy: "Open Full Case Study ↗",
      viewModuleDetails: "Inspect Module Design →",
      learnTag: "04 / LEARNING DESIGN SAMPLES",
      learnHeading: "Instructional modules & structured learning artifacts",
      learnIntro:
        "Selected instructional design samples demonstrating learning objective mapping, structured content chunking, media integration, and practical skill assessment.",
      contactTag: "05 / CONTACT",
      contactHeading: "Let’s discuss Learning & Development initiatives",
      contactDesc:
        "Available for discussions regarding Learning & Development, Training Operations, Instructional Design, and digital learning projects.",
      copyEmailBtn: "Copy Email Address",
      copiedFeedback: "Email address copied to clipboard.",
      copyFallbackFeedback: "Please copy the email address shown above.",
      modalContext: "Context & Operational Need",
      modalApproach: "Design & Execution Approach",
      modalImpact: "Outcome & Operational Impact",
      modalAudience: "Target Learners",
      modalStructure: "Module Structure & Activities",
      modalAssessment: "Assessment & Evaluation",
      footerNote: "Built with semantic HTML, CSS, and vanilla JavaScript."
    },
    id: {
      brandRole: "L&D & Operasional Pelatihan",
      sidebarTitle: "Spesialis Learning & Development",
      navHome: "Ringkasan",
      navAbout: "Profil",
      navExpertise: "Kapabilitas",
      navProjects: "Proyek",
      navLearning: "Desain Pembelajaran",
      navContact: "Kontak",
      availability:
        "Terbuka untuk peluang di bidang L&D, Operasional Pelatihan, dan Desain Instruksional.",
      heroEyebrow: "LEARNING & DEVELOPMENT • OPERASIONAL PELATIHAN • DIGITAL LEARNING",
      heroHeadlineMain:
        "Merancang sistem pembelajaran terstruktur dan operasional pelatihan yang terukur.",
      heroLead:
        "Saya Muhammad Ali Darmawan (Awan), praktisi Learning & Development dengan pengalaman dalam fasilitasi onboarding, operasional pelatihan, desain instruksional, dan pengembangan alat digital untuk meningkatkan visibilitas serta efektivitas pelatihan.",
      heroPrimaryCta: "Lihat Proyek & Studi Kasus",
      heroSecondaryCta: "Hubungi Saya",
      panelKicker: "FOKUS SAAT INI",
      panelTitle: "Training & Onboarding Officer di Astro",
      panelText:
        "Membawakan sesi onboarding operasional, mengelola alur kesiapan pra-OJT dan data peserta, serta membangun sistem pemantauan internal bagi trainer lapangan dan pemangku kepentingan terkait.",
      factEduLabel: "Pendidikan",
      factEduValue: "S1 Teknologi Pendidikan, UNY (IPK 3,88, Cum Laude)",
      factPrevLabel: "Pengalaman Sebelumnya",
      factPrevValue: "Assistant Supervisor – Training & Support, Visi Prima Nusantara",
      statsContextLabel: "CAPAIAN TRAINING & ONBOARDING DI ASTRO (HINGGA SAAT INI)",
      stat1Label: "Peserta Onboarding",
      stat1Sub: "Peran operasional di berbagai hub",
      stat2Label: "Penyelesaian Asesmen",
      stat2Sub: "Verifikasi kesiapan pra-OJT",
      stat3Label: "Rata-Rata Kepuasan",
      stat3Sub: "Umpan balik sesi dari peserta",
      stat4Label: "Sesi Mingguan",
      stat4Sub: "Pelaksanaan onboarding daring rutin",
      aboutTag: "01 / PROFIL & PENGALAMAN",
      aboutHeading:
        "Menghubungkan fasilitasi, desain instruksional, dan operasional pelatihan",
      aboutP1:
        "Latar belakang Teknologi Pendidikan membentuk cara saya merancang pembelajaran kerja: pelatihan yang efektif membutuhkan tujuan belajar yang jelas, penyampaian terstruktur, pencatatan operasional yang rapi, dan evaluasi berkelanjutan.",
      aboutP2:
        "Di lingkungan operasional yang bergerak cepat maupun teknologi pendidikan, saya telah memfasilitasi program onboarding dan Training of Trainers, menyusun panduan belajar praktis, serta membangun sistem digital ringan yang mengurangi koordinasi manual.",
      eduBoxLabel: "LATAR BELAKANG AKADEMIK",
      eduBoxTitle: "Universitas Negeri Yogyakarta (2020–2024)",
      eduBoxDesc: "S1 Teknologi Pendidikan • IPK 3,88 / 4,00 (Cum Laude)",
      exp1Period: "Peran Saat Ini",
      exp1Role: "Training & Onboarding Officer",
      exp1B1:
        "Memfasilitasi sesi onboarding daring 2–3 kali per minggu untuk berbagai peran operasional.",
      exp1B2:
        "Mengelola administrasi peserta, penyelesaian post-test, dan alur kesiapan pra-OJT di berbagai Hub, termasuk menangani lima Hub secara langsung.",
      exp1B3:
        "Memantau data peserta masuk hingga lima hari pertama OJT menggunakan struktur data SSOT POJ.",
      exp1B4:
        "Mengembangkan dashboard pemantauan OJT yang digunakan secara aktif oleh trainer lapangan (Ranger) dan pemangku kepentingan lintas divisi.",
      exp2Period: "Pengalaman Sebelumnya",
      exp2Role:
        "Assistant Supervisor – Training & Support (sebelumnya Training & Support)",
      exp2B1:
        "Melaksanakan Training Needs Analysis (TNA) serta memberikan pelatihan penggunaan platform dan dukungan berkelanjutan bagi sekolah mitra.",
      exp2B2:
        "Menjalankan 43 kunjungan monitoring sekolah secara terstruktur untuk mengevaluasi implementasi dan adopsi sistem.",
      exp2B3:
        "Merancang tutorial pengguna, panduan langkah demi langkah, dan sumber belajar digital bagi pendidik dan admin sekolah.",
      exp2B4:
        "Memfasilitasi Training of Trainers (ToT) serta menyusun pelatihan internal public speaking dan komunikasi klien.",
      capTag: "02 / KAPABILITAS UTAMA",
      capHeading: "Eksekusi Learning & Development secara menyeluruh",
      cap1Title: "Desain Instruksional & Pengalaman Belajar",
      cap1Desc:
        "Menyusun silabus berbasis kompetensi, kurikulum onboarding, panduan fasilitator, job aids, dan modul belajar mandiri yang selaras dengan tugas operasional.",
      cap2Title: "Operasional & Pelaksanaan Pelatihan",
      cap2Desc:
        "Mengelola peserta dalam jumlah besar, fasilitasi kelas virtual, Training of Trainers (ToT), implementasi multi-lokasi, dan alur kesiapan pra-OJT.",
      cap3Title: "Evaluasi Pembelajaran & TNA",
      cap3Desc:
        "Menjalankan Training Needs Analysis, verifikasi pre/post-test, pemantauan awal OJT, kunjungan lapangan, dan analisis kepuasan peserta.",
      cap4Title: "Pembelajaran Digital & Sistem Alur Kerja",
      cap4Desc:
        "Membangun dashboard pemantauan, lembar pelacakan terstruktur, dan sistem reservasi internal yang menghubungkan data pelatihan dengan operasional harian.",
      projTag: "03 / PROYEK & STUDI KASUS",
      projHeading: "Sistem, program, dan solusi operasional",
      filterAll: "Semua",
      filterOps: "Operasional",
      filterTech: "Teknologi",
      filterTrain: "Pelatihan",
      viewCaseStudy: "Ringkasan Cepat →",
      openFullCaseStudy: "Buka Studi Kasus Lengkap ↗",
      viewModuleDetails: "Lihat Detail Modul →",
      learnTag: "04 / SAMPEL DESAIN PEMBELAJARAN",
      learnHeading: "Modul instruksional & perangkat pembelajaran terstruktur",
      learnIntro:
        "Contoh karya desain instruksional yang menunjukkan pemetaan tujuan belajar, penyusunan materi bertahap, integrasi media, dan evaluasi keterampilan praktis.",
      contactTag: "05 / KONTAK",
      contactHeading: "Mari diskusikan inisiatif Learning & Development",
      contactDesc:
        "Terbuka untuk diskusi seputar Learning & Development, Operasional Pelatihan, Desain Instruksional, dan proyek pembelajaran digital.",
      copyEmailBtn: "Salin Alamat Email",
      copiedFeedback: "Alamat email berhasil disalin.",
      copyFallbackFeedback: "Silakan salin alamat email yang tertera di atas.",
      modalContext: "Konteks & Kebutuhan Operasional",
      modalApproach: "Pendekatan Desain & Pelaksanaan",
      modalImpact: "Hasil & Dampak Operasional",
      modalAudience: "Target Peserta",
      modalStructure: "Struktur Materi & Aktivitas",
      modalAssessment: "Asesmen & Evaluasi",
      footerNote: "Dibangun dengan HTML semantik, CSS, dan JavaScript murni."
    }
  };

  let currentLang = "en";
  let currentFilter = "all";
  let lastFocusedElement = null;

  const projectsGrid = document.getElementById("projectsGrid");
  const learningGrid = document.getElementById("learningGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const langButtons = document.querySelectorAll(".lang-btn");
  const menuToggle = document.getElementById("menuToggle");
  const sidebarNav = document.getElementById("sidebarNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  const yearEl = document.getElementById("currentYear");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getLocalizedItem(item) {
    return currentLang === "id" ? item.idLang : item.en;
  }

  function applyStaticTranslations() {
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
  }

  function renderProjects() {
    if (!projectsGrid || typeof PORTFOLIO_DATA === "undefined") return;
    const dict = TRANSLATIONS[currentLang];

    const filtered = PORTFOLIO_DATA.projects.filter((project) => {
      return currentFilter === "all" || project.category === currentFilter;
    });

    projectsGrid.innerHTML = filtered
      .map((project) => {
        const content = getLocalizedItem(project);
        const metricsHtml = content.metrics
          .map((m) => `<span class="metric-pill">${escapeHTML(m)}</span>`)
          .join("");

        return `
          <article class="project-card">
            <div class="project-card__media">
              <img src="${escapeHTML(project.image)}" alt="${escapeHTML(content.title)}" loading="lazy" />
            </div>
            <div class="project-card__body">
              <div class="project-card__meta">
                <span class="project-card__tag">${escapeHTML(content.categoryLabel)}</span>
                <span class="project-card__org">${escapeHTML(content.organization)}</span>
              </div>
              <h3>${escapeHTML(content.title)}</h3>
              <p>${escapeHTML(content.summary)}</p>
              <div class="project-card__metrics">${metricsHtml}</div>
              <div class="project-card__footer">
                <button type="button" class="project-card__btn" data-project-id="${escapeHTML(project.id)}">
                  ${escapeHTML(dict.viewCaseStudy)}
                </button>
                <a href="${escapeHTML(project.caseStudyUrl)}" class="project-card__page-link">
                  ${escapeHTML(dict.openFullCaseStudy)}
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderLearningSamples() {
    if (!learningGrid || typeof PORTFOLIO_DATA === "undefined") return;
    const dict = TRANSLATIONS[currentLang];

    learningGrid.innerHTML = PORTFOLIO_DATA.learningSamples
      .map((sample) => {
        const content = getLocalizedItem(sample);
        return `
          <article class="learning-card">
            <div class="learning-card__media">
              <img src="${escapeHTML(sample.image)}" alt="${escapeHTML(content.title)}" loading="lazy" />
            </div>
            <div class="learning-card__body">
              <span class="learning-card__format">${escapeHTML(content.format)}</span>
              <h3>${escapeHTML(content.title)}</h3>
              <p>${escapeHTML(content.summary)}</p>
              <div class="learning-card__specs">
                <div><strong>${escapeHTML(dict.modalAudience)}:</strong> ${escapeHTML(content.audience)}</div>
                <div><strong>${escapeHTML(dict.modalStructure)}:</strong> ${escapeHTML(content.structure)}</div>
                <div><strong>${escapeHTML(dict.modalAssessment)}:</strong> ${escapeHTML(content.assessment)}</div>
              </div>
              <div class="learning-card__footer">
                <button type="button" class="project-card__btn" data-module-id="${escapeHTML(sample.id)}">
                  ${escapeHTML(dict.viewModuleDetails)}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openProjectModal(projectId) {
    const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
    if (!project || !modal) return;

    const content = getLocalizedItem(project);
    const dict = TRANSLATIONS[currentLang];
    lastFocusedElement = document.activeElement;

    modalCategory.textContent = `${content.categoryLabel} • ${content.organization}`;
    modalTitle.textContent = content.title;

    modalBody.innerHTML = `
      <img class="modal__image" src="${escapeHTML(project.image)}" alt="${escapeHTML(content.title)}" />
      <div class="modal__section">
        <h4>${escapeHTML(dict.modalContext)}</h4>
        <p>${escapeHTML(content.context)}</p>
      </div>
      <div class="modal__section">
        <h4>${escapeHTML(dict.modalApproach)}</h4>
        <p>${escapeHTML(content.approach)}</p>
      </div>
      <div class="modal__section">
        <h4>${escapeHTML(dict.modalImpact)}</h4>
        <p>${escapeHTML(content.impact)}</p>
      </div>
      <div class="modal__actions">
        <a href="${escapeHTML(project.caseStudyUrl)}" class="btn btn--primary">
          ${escapeHTML(dict.openFullCaseStudy)}
        </a>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeModalBtn.focus();
  }

  function openModuleModal(moduleId) {
    const sample = PORTFOLIO_DATA.learningSamples.find((m) => m.id === moduleId);
    if (!sample || !modal) return;

    const content = getLocalizedItem(sample);
    const dict = TRANSLATIONS[currentLang];
    lastFocusedElement = document.activeElement;

    modalCategory.textContent = content.format;
    modalTitle.textContent = content.title;

    modalBody.innerHTML = `
      <img class="modal__image" src="${escapeHTML(sample.image)}" alt="${escapeHTML(content.title)}" />
      <div class="modal__section">
        <h4>${escapeHTML(dict.modalAudience)}</h4>
        <p>${escapeHTML(content.audience)}</p>
      </div>
      <div class="modal__section">
        <h4>${escapeHTML(dict.modalStructure)}</h4>
        <p>${escapeHTML(content.structure)}</p>
      </div>
      <div class="modal__section">
        <h4>${escapeHTML(dict.modalAssessment)}</h4>
        <p>${escapeHTML(content.assessment)}</p>
      </div>
      <div class="modal__section">
        <h4>${escapeHTML(dict.modalImpact)}</h4>
        <p>${escapeHTML(content.outcomes)}</p>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeModalBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  // Event listeners
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-lang");
      if (!selected || selected === currentLang) return;
      currentLang = selected;
      langButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      applyStaticTranslations();
      renderProjects();
      renderLearningSamples();
    });
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderProjects();
    });
  });

  if (projectsGrid) {
    projectsGrid.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-project-id]");
      if (!trigger) return;
      openProjectModal(trigger.getAttribute("data-project-id"));
    });
  }

  if (learningGrid) {
    learningGrid.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-module-id]");
      if (!trigger) return;
      openModuleModal(trigger.getAttribute("data-module-id"));
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.getAttribute("data-close-modal") === "true") {
        closeModal();
      }
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  });

  if (menuToggle && sidebarNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = sidebarNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        sidebarNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailLink = document.getElementById("emailLink");
      const email = emailLink ? emailLink.getAttribute("data-email") : "";
      const dict = TRANSLATIONS[currentLang];

      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = dict.copiedFeedback;
      } catch (_err) {
        copyFeedback.textContent = dict.copyFallbackFeedback;
      }
    });
  }

  // Active section highlight on scroll
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("data-nav") === id);
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // Initial render
  applyStaticTranslations();
  renderProjects();
  renderLearningSamples();
})();
