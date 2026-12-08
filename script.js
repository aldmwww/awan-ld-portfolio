(function () {
  const TRANSLATIONS = {
    en: {
      brandRole: "L&D & Training Operations",
      sidebarTitle: "Learning & Development Professional",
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
        "I am Muhammad Ali Darmawan (Awan), a Learning & Development professional experienced in onboarding delivery, training operations, instructional design, and practical digital systems that improve training visibility and execution.",
      heroPrimaryCta: "Explore Projects & Case Studies",
      heroSecondaryCta: "Get in Touch",
      panelKicker: "CURRENT FOCUS",
      panelTitle: "Training HUB Officer at Astro Mitra Management",
      panelText:
        "Delivering operational onboarding and Pre-OJT programs, maintaining a centralized SSOT database for 450+ participants, and building real-time monitoring dashboards and facility booking systems.",
      factEduLabel: "Education",
      factEduValue: "B.Ed. in Educational Technology, UNY (GPA 3.88, Cum Laude)",
      factPrevLabel: "Previous Role",
      factPrevValue: "Assistant Supervisor – Training & Support, Visi Prima Nusantara",
      statsContextLabel: "ASTRO TRAINING & ONBOARDING REACH (TO DATE)",
      stat1Label: "Onboarding Participants",
      stat1Sub: "Driver, Picker & IC QA roles",
      stat2Label: "Post-Test Pass Rate",
      stat2Sub: "Pre-OJT readiness verification",
      stat3Label: "Average Satisfaction",
      stat3Sub: "Participant session feedback",
      stat4Label: "Weekly Sessions",
      stat4Sub: "Online & face-to-face delivery",
      aboutTag: "01 / PROFILE & EXPERIENCE",
      aboutHeading: "Bridging facilitation, instructional design, and training operations",
      aboutP1:
        "My background in Educational Technology shapes how I approach workplace learning: effective training requires clear learning objectives, structured delivery, reliable operational tracking, and continuous evaluation using ADDIE, CIPP, and Kirkpatrick frameworks.",
      aboutP2:
        "Across fast-paced operational and education-technology environments, I have facilitated large-scale onboarding and Training of Trainers programs, designed practical learning resources, and built lightweight digital systems that streamline training coordination and visibility.",
      eduBoxLabel: "ACADEMIC FOUNDATION",
      eduBoxTitle: "Universitas Negeri Yogyakarta (2020–2024)",
      eduBoxDesc:
        "Bachelor’s Degree in Educational Technology • GPA 3.88 / 4.00 (Cum Laude)",
      exp1Period: "July 2026 – Present",
      exp1Role: "Training HUB Officer",
      exp1B1:
        "Facilitate online and face-to-face onboarding programs (7–8 sessions weekly) for 2,200+ participants across Driver, Picker, and IC QA roles, achieving a 95% post-test pass rate and 4.6/5 satisfaction score.",
      exp1B2:
        "Conduct Pre-On-the-Job Training (Pre-OJT) programs for 40–60 participants per batch, directly supporting 3 out of 7 new HUB launch programs.",
      exp1B3:
        "Built a centralized Single Source of Truth (SSOT) database for 450+ Pre-OJT participants and a real-time learning monitoring dashboard used by 6 field trainers.",
      exp1B4:
        "Designed a web-based room booking system for 7 Mini Training Center rooms (integrating Google Apps Script, Sheets, Calendar, and automated emails) and structured the Trainer Book for field trainers and HUB supervisors.",
      exp2Period: "July 2025 – July 2026",
      exp2Role:
        "Assistant Supervisor – Training and Support (formerly Training and Support Staff)",
      exp2B1:
        "Conducted internal Training Needs Analysis (TNA) and designed a 4-day structured training program on public speaking and client communication, lifting post-training assessment scores from 79–88 to 100.",
      exp2B2:
        "Facilitated Training of Trainers (ToT) for Support Staff and handled escalated client issues to maintain service quality and product communication accuracy.",
      exp2B3:
        "Designed and delivered structured onboarding and product training programs for 21 partner schools to support platform adoption.",
      exp2B4:
        "Developed video tutorials, step-by-step guides, and interactive learning resources, and executed 43 on-site school monitoring visits.",
      capTag: "02 / CORE CAPABILITIES",
      capHeading: "End-to-end Learning & Development execution",
      cap1Title: "Instructional & Learning Experience Design",
      cap1Desc:
        "Structuring competency-based syllabi, Trainer Books, onboarding curricula, job aids, and blended learning modules aligned with operational tasks.",
      cap2Title: "Training Operations & Delivery",
      cap2Desc:
        "Coordinating high-volume participant cohorts, live online and face-to-face facilitation, Training of Trainers (ToT), HUB launch readiness, and facility scheduling.",
      cap3Title: "Learning Evaluation & TNA",
      cap3Desc:
        "Running Training Needs Analysis, pre/post-test assessment verification, early OJT tracking, on-site monitoring visits, and CIPP/Kirkpatrick evaluation.",
      cap4Title: "Digital Learning & Workflow Automation",
      cap4Desc:
        "Building real-time monitoring dashboards, centralized SSOT databases, asset trackers, and automated room reservation workflows.",
      projTag: "03 / PROJECTS & CASE STUDIES",
      projHeading: "Systems, programs, and operational solutions",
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
      modalContext: "Context & Operational Need",
      modalApproach: "Design & Execution Approach",
      modalImpact: "Outcome & Operational Impact",
      modalAudience: "Target Learners",
      modalStructure: "Module Structure & Activities",
      modalAssessment: "Assessment & Evaluation",
      footerNote: "Built with semantic HTML, CSS, and vanilla JavaScript."
      viewModuleDetails: "Open Sample PDF in Drive ↗",
    },
    id: {
      viewModuleDetails: "Lihat Sampel Modul di Drive ↗",
      brandRole: "L&D & Operasional Pelatihan",
      sidebarTitle: "Profesional Learning & Development",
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
        "Saya Muhammad Ali Darmawan (Awan), praktisi Learning & Development dengan pengalaman dalam fasilitasi onboarding, operasional pelatihan, desain instruksional, dan pengembangan sistem digital untuk meningkatkan visibilitas serta efektivitas pelatihan.",
      heroPrimaryCta: "Lihat Proyek & Studi Kasus",
      heroSecondaryCta: "Hubungi Saya",
      panelKicker: "FOKUS SAAT INI",
      panelTitle: "Training HUB Officer di Astro Mitra Management",
      panelText:
        "Membawakan program onboarding operasional dan Pre-OJT, mengelola database SSOT terpusat untuk 450+ peserta, serta membangun dashboard pemantauan real-time dan sistem booking ruangan.",
      factEduLabel: "Pendidikan",
      factEduValue: "S1 Teknologi Pendidikan, UNY (IPK 3,88, Cum Laude)",
      factPrevLabel: "Pengalaman Sebelumnya",
      factPrevValue: "Assistant Supervisor – Training & Support, Visi Prima Nusantara",
      statsContextLabel: "CAPAIAN TRAINING & ONBOARDING DI ASTRO (HINGGA SAAT INI)",
      stat1Label: "Peserta Onboarding",
      stat1Sub: "Peran Driver, Picker & IC QA",
      stat2Label: "Tingkat Kelulusan Post-Test",
      stat2Sub: "Verifikasi kesiapan pra-OJT",
      stat3Label: "Rata-Rata Kepuasan",
      stat3Sub: "Umpan balik sesi dari peserta",
      stat4Label: "Sesi Mingguan",
      stat4Sub: "Pelaksanaan daring & tatap muka",
      aboutTag: "01 / PROFIL & PENGALAMAN",
      aboutHeading:
        "Menghubungkan fasilitasi, desain instruksional, dan operasional pelatihan",
      aboutP1:
        "Latar belakang Teknologi Pendidikan membentuk cara saya merancang pembelajaran kerja: pelatihan yang efektif membutuhkan tujuan belajar yang jelas, penyampaian terstruktur, pencatatan operasional yang rapi, dan evaluasi berkelanjutan dengan kerangka ADDIE, CIPP, serta Kirkpatrick.",
      aboutP2:
        "Di lingkungan operasional yang bergerak cepat maupun teknologi pendidikan, saya telah memfasilitasi program onboarding berskala besar dan Training of Trainers, menyusun materi belajar praktis, serta membangun sistem digital yang menyederhanakan koordinasi pelatihan.",
      eduBoxLabel: "LATAR BELAKANG AKADEMIK",
      eduBoxTitle: "Universitas Negeri Yogyakarta (2020–2024)",
      eduBoxDesc: "S1 Teknologi Pendidikan • IPK 3,88 / 4,00 (Cum Laude)",
      exp1Period: "Juli 2026 – Sekarang",
      exp1Role: "Training HUB Officer",
      exp1B1:
        "Memfasilitasi program onboarding daring dan tatap muka (7–8 sesi per minggu) untuk 2.200+ peserta peran Driver, Picker, dan IC QA dengan tingkat kelulusan post-test 95% serta skor kepuasan 4,6/5.",
      exp1B2:
        "Menyelenggarakan program Pre-On-the-Job Training (Pre-OJT) untuk 40–60 peserta per batch, mendukung langsung 3 dari 7 peluncuran HUB baru.",
      exp1B3:
        "Membangun database Single Source of Truth (SSOT) terpusat untuk 450+ peserta Pre-OJT serta dashboard pemantauan belajar real-time yang digunakan oleh 6 field trainer.",
      exp1B4:
        "Merancang sistem booking ruangan berbasis web untuk 7 ruangan Mini Training Center (terintegrasi Google Apps Script, Sheets, Calendar, dan email otomatis) serta menyusun Trainer Book.",
      exp2Period: "Juli 2025 – Juli 2026",
      exp2Role:
        "Assistant Supervisor – Training and Support (sebelumnya Training and Support Staff)",
      exp2B1:
        "Melaksanakan Training Needs Analysis (TNA) internal dan merancang program pelatihan 4 hari tentang public speaking serta komunikasi klien, meningkatkan skor post-test dari 79–88 menjadi 100.",
      exp2B2:
        "Memfasilitasi Training of Trainers (ToT) bagi tim Support serta menangani eskalasi kendala klien untuk menjaga kualitas layanan dan akurasi komunikasi produk.",
      exp2B3:
        "Merancang dan membawakan program onboarding serta pelatihan produk terstruktur bagi 21 sekolah mitra untuk mendukung adopsi platform.",
      exp2B4:
        "Mengembangkan video tutorial, panduan langkah demi langkah, dan sumber belajar interaktif, serta melaksanakan 43 kunjungan monitoring sekolah.",
      capTag: "02 / KAPABILITAS UTAMA",
      capHeading: "Eksekusi Learning & Development secara menyeluruh",
      cap1Title: "Desain Instruksional & Pengalaman Belajar",
      cap1Desc:
        "Menyusun silabus berbasis kompetensi, Trainer Book, kurikulum onboarding, job aids, dan modul pembelajaran campuran yang selaras dengan tugas operasional.",
      cap2Title: "Operasional & Pelaksanaan Pelatihan",
      cap2Desc:
        "Mengelola peserta dalam jumlah besar, fasilitasi daring maupun tatap muka, Training of Trainers (ToT), kesiapan pembukaan HUB, serta penjadwalan fasilitas.",
      cap3Title: "Evaluasi Pembelajaran & TNA",
      cap3Desc:
        "Menjalankan Training Needs Analysis, verifikasi asesmen pre/post-test, pelacakan awal OJT, kunjungan monitoring lapangan, serta evaluasi CIPP/Kirkpatrick.",
      cap4Title: "Pembelajaran Digital & Otomatisasi Alur Kerja",
      cap4Desc:
        "Membangun dashboard pemantauan real-time, database SSOT terpusat, sistem pelacakan aset, dan alur reservasi ruangan otomatis.",
      projTag: "03 / PROYEK & STUDI KASUS",
      projHeading: "Sistem, program, dan solusi operasional",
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
  let lastFocusedElement = null;

  const projectsGrid = document.getElementById("projectsGrid");
  const learningGrid = document.getElementById("learningGrid");
  const langButtons = document.querySelectorAll(".lang-btn");
  const menuToggle = document.getElementById("menuToggle");
  const sidebarNav = document.getElementById("sidebarNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");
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

    projectsGrid.innerHTML = PORTFOLIO_DATA.projects
      .map((project) => {
        const content = getLocalizedItem(project);
        const metricsHtml = content.metrics
          .map((m) => `<span class="metric-pill">${escapeHTML(m)}</span>`)
          .join("");

        return `
          <article class="project-card">
            <div class="project-card__media">
              <img
                src="${escapeHTML(project.image)}"
                alt="${escapeHTML(content.title)}"
                loading="lazy"
                onerror="this.onerror=null;this.src='assets/images/project-placeholder.svg'"
              />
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
              <a
                href="${escapeHTML(sample.driveUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="learning-card__media-link"
                aria-label="${escapeHTML(content.title)}"
              >
                <img
                  src="${escapeHTML(sample.image)}"
                  alt="${escapeHTML(content.title)}"
                  loading="lazy"
                  onerror="this.onerror=null;this.src='assets/images/project-placeholder.svg'"
                />
              </a>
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
                <a
                  href="${escapeHTML(sample.driveUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="project-card__btn"
                >
                  ${escapeHTML(dict.viewModuleDetails)}
                </a>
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
      <img
        class="modal__image"
        src="${escapeHTML(project.image)}"
        alt="${escapeHTML(content.title)}"
        onerror="this.onerror=null;this.src='assets/images/project-placeholder.svg'"
      />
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
      <img
        class="modal__image"
        src="${escapeHTML(sample.image)}"
        alt="${escapeHTML(content.title)}"
        onerror="this.onerror=null;this.src='assets/images/project-placeholder.svg'"
      />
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
