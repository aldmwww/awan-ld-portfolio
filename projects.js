/*
  EASY CONTENT UPDATE
  - Edit project descriptions and labels in this file.
  - Keep image paths inside assets/images/.
  - For bilingual content, update both "en" and "id".
  - Add a new project by copying one project object and changing its fields.
*/
const portfolioContent = {
  projects: [
    {
      id: "learning-monitoring",
      category: "operations",
      number: "01",
      tag: { en: "LEARNING OPERATIONS", id: "LEARNING OPERATIONS" },
      title: { en: "Onboarding & Early OJT Learning Monitoring System", id: "Onboarding & Early OJT Learning Monitoring System" },
      short: {
        en: "A centralized monitoring solution to organize participant records and improve visibility into Pre-OJT and early OJT progress.",
        id: "Sistem monitoring terpusat untuk mengelola data peserta dan meningkatkan visibilitas perkembangan Pre-OJT serta awal OJT."
      },
      image: "assets/images/monitoring-dashboard.png",
      imageAlt: { en: "Learning monitoring dashboard preview", id: "Pratinjau dashboard learning monitoring" },
      role: { en: "System design, data structuring & dashboard development", id: "System design, penyusunan data & pengembangan dashboard" },
      period: { en: "2026 · Operational learning", id: "2026 · Operational learning" },
      metrics: [
        { value: "450+", label: { en: "Cumulative participant records monitored", id: "Akumulasi data peserta yang dimonitor" } },
        { value: "6", label: { en: "Field trainer dashboard users", id: "Field trainer pengguna dashboard" } },
        { value: "Seconds", label: { en: "Data updates reflected within seconds", id: "Pembaruan data tercermin dalam hitungan detik" } }
      ],
      challenge: {
        en: "Participant information was previously collected and reported through separate processes, making it difficult for field trainers to access and monitor learning progress efficiently.",
        id: "Informasi peserta sebelumnya dikumpulkan dan dilaporkan melalui proses yang terpisah sehingga field trainer lebih sulit mengakses dan memantau perkembangan pembelajaran secara efisien."
      },
      solution: {
        en: "Established a centralized Single Source of Truth (SSOT), structured participant data, and developed a monitoring dashboard to improve data accessibility and operational visibility.",
        id: "Membangun Single Source of Truth (SSOT), menyusun struktur data peserta, dan mengembangkan dashboard monitoring untuk meningkatkan aksesibilitas data serta visibilitas operasional."
      },
      contribution: {
        en: ["Designed the participant data structure and centralized SSOT.", "Developed a monitoring dashboard for field trainers.", "Supported participant progress tracking through the first five days of OJT.", "Enabled access for relevant cross-functional stakeholders."],
        id: ["Merancang struktur data peserta dan SSOT terpusat.", "Mengembangkan dashboard monitoring untuk field trainer.", "Mendukung pemantauan perkembangan peserta hingga lima hari pertama OJT.", "Menyediakan akses bagi stakeholder lintas fungsi yang berkaitan dengan proses onboarding."]
      },
      architecture: [
        { title: { en: "Data sources", id: "Sumber data" }, text: { en: "Participant intake · Attendance · Assessment · Satisfaction", id: "Intake peserta · Kehadiran · Assessment · Kepuasan" } },
        { title: { en: "Centralized SSOT", id: "SSOT terpusat" }, text: { en: "Structured and consolidated participant database", id: "Database peserta yang terstruktur dan terkonsolidasi" } },
        { title: { en: "Data synchronization", id: "Sinkronisasi data" }, text: { en: "Automated data updates reflected in the monitoring dashboard", id: "Pembaruan data otomatis yang tercermin pada dashboard monitoring" } },
        { title: { en: "Monitoring dashboard", id: "Dashboard monitoring" }, text: { en: "Participant records and learning progress visibility", id: "Data peserta dan visibilitas perkembangan pembelajaran" } },
        { title: { en: "Users & stakeholders", id: "Pengguna & stakeholder" }, text: { en: "Field trainers and relevant cross-functional stakeholders", id: "Field trainer dan stakeholder lintas fungsi yang berkaitan" } }
      ],
      workflow: [
        { title: { en: "Participant intake", id: "Intake peserta" }, text: { en: "Participant information is collected and consolidated.", id: "Informasi peserta dikumpulkan dan dikonsolidasikan." } },
        { title: { en: "Pre-OJT learning", id: "Pembelajaran Pre-OJT" }, text: { en: "Learning activity, attendance, and assessment records are documented.", id: "Aktivitas pembelajaran, kehadiran, dan hasil assessment didokumentasikan." } },
        { title: { en: "Progress monitoring", id: "Monitoring perkembangan" }, text: { en: "Field trainers can review participant progress through the dashboard.", id: "Field trainer dapat melihat perkembangan peserta melalui dashboard." } },
        { title: { en: "Early OJT tracking", id: "Pemantauan awal OJT" }, text: { en: "Participant progress can be monitored through the first five days of OJT.", id: "Perkembangan peserta dapat dipantau hingga lima hari pertama OJT." } },
        { title: { en: "Cross-functional visibility", id: "Visibilitas lintas fungsi" }, text: { en: "Relevant stakeholders from connected teams and divisions can access the information.", id: "Stakeholder dari tim dan divisi lain yang berkaitan dapat mengakses informasi tersebut." } }
      ],
      gallery: ["assets/images/monitoring-dashboard.png", "assets/images/monitoring-workflow.png"],
      note: {
        en: "The workflow above describes the monitoring process and access described for this project. It does not imply that every follow-up action is automated.",
        id: "Workflow di atas menggambarkan proses monitoring dan akses yang dijelaskan pada project ini. Diagram tersebut tidak menyatakan bahwa seluruh tindak lanjut berjalan otomatis."
      }
    },
    {
      id: "operational-training",
      category: "training",
      number: "02",
      tag: { en: "TRAINING DELIVERY", id: "PELAKSANAAN TRAINING" },
      title: { en: "Operational Onboarding & Pre-OJT Programs", id: "Program Operational Onboarding & Pre-OJT" },
      short: {
        en: "Designed and facilitated role-based onboarding and Pre-OJT learning activities for Driver, Picker, and IC QA roles.",
        id: "Merancang dan memfasilitasi aktivitas onboarding dan Pre-OJT berbasis peran untuk posisi Driver, Picker, dan IC QA."
      },
      image: "assets/images/onboarding-training.png",
      imageAlt: { en: "Operational onboarding training session", id: "Sesi training operational onboarding" },
      role: { en: "Training design, facilitation & assessment", id: "Desain training, fasilitasi & assessment" },
      period: { en: "2026 · Operational training", id: "2026 · Operational training" },
      metrics: [
        { value: "2,200+", label: { en: "Onboarding participants", id: "Peserta onboarding" } },
        { value: "95%", label: { en: "Assessment completion (source metric)", id: "Penyelesaian assessment (metrik sumber)" } },
        { value: "4.6/5", label: { en: "Average training satisfaction", id: "Rata-rata kepuasan training" } },
        { value: "7–8", label: { en: "Sessions per week", id: "Sesi per minggu" } }
      ],
      challenge: {
        en: "Operational participants needed structured, role-specific learning activities before entering their work environments.",
        id: "Peserta operasional membutuhkan aktivitas pembelajaran terstruktur dan sesuai peran sebelum memasuki lingkungan kerja."
      },
      solution: {
        en: "Delivered online and HUB-based onboarding, combining role-specific knowledge, learning assessments, and practical training activities to support participant readiness.",
        id: "Menyelenggarakan onboarding online dan berbasis HUB dengan menggabungkan pengetahuan sesuai peran, assessment pembelajaran, dan aktivitas training praktis untuk mendukung kesiapan peserta."
      },
      contribution: {
        en: ["Facilitated virtual onboarding sessions for Driver, Picker, and IC QA participants.", "Delivered face-to-face onboarding during walk-in sessions at HUB locations.", "Administered post-training assessments to evaluate participant understanding."],
        id: ["Memfasilitasi onboarding virtual untuk peserta Driver, Picker, dan IC QA.", "Menyampaikan onboarding tatap muka pada sesi walk-in di lokasi HUB.", "Melaksanakan post-training assessment untuk mengevaluasi pemahaman peserta."]
      },
      note: {
        en: "The current portfolio source labels the 95% metric as assessment completion. Confirm the exact calculation and reporting period before publishing if you intend to relabel it as a pass rate.",
        id: "Portfolio sumber saat ini menyebut metrik 95% sebagai assessment completion. Pastikan definisi perhitungan dan periode pelaporannya sebelum mengubah label menjadi pass rate."
      }
    },
    {
      id: "booking-system",
      category: "technology",
      number: "03",
      tag: { en: "LEARNING TECHNOLOGY", id: "LEARNING TECHNOLOGY" },
      title: { en: "Mini Training Center Booking System", id: "Mini Training Center Booking System" },
      short: {
        en: "A web-based room booking solution to streamline reservations and utilization across seven Mini Training Center rooms.",
        id: "Sistem booking ruangan berbasis web untuk menyederhanakan reservasi dan pemanfaatan tujuh ruangan Mini Training Center."
      },
      image: "assets/images/booking-system.png",
      imageAlt: { en: "Mini Training Center booking system preview", id: "Pratinjau sistem booking Mini Training Center" },
      role: { en: "Requirements, workflow, UI, data structure & implementation", id: "Requirement, workflow, UI, struktur data & implementasi" },
      period: { en: "Project showcase", id: "Showcase project" },
      metrics: [
        { value: "7", label: { en: "Training rooms", id: "Ruangan training" } },
        { value: "4", label: { en: "Connected workflow stages", id: "Tahapan workflow terhubung" } }
      ],
      challenge: {
        en: "Manual booking coordination created challenges in reservation visibility and increased the risk of scheduling conflicts.",
        id: "Koordinasi booking manual menimbulkan tantangan dalam visibilitas reservasi dan meningkatkan risiko benturan jadwal."
      },
      solution: {
        en: "Developed a web-based booking workflow integrated with Google Sheets, Google Calendar, and email notifications.",
        id: "Mengembangkan alur booking berbasis web yang terintegrasi dengan Google Sheets, Google Calendar, dan notifikasi email."
      },
      contribution: {
        en: ["Handled system requirements and workflow design.", "Designed the user interface and data structure.", "Implemented the booking system and its integrations."],
        id: ["Menangani kebutuhan sistem dan desain workflow.", "Merancang user interface dan struktur data.", "Mengimplementasikan sistem booking beserta integrasinya."]
      },
      architecture: [
        { title: { en: "Booking website", id: "Website booking" }, text: { en: "User submits a room reservation.", id: "Pengguna mengajukan reservasi ruangan." } },
        { title: { en: "Google Sheets", id: "Google Sheets" }, text: { en: "Booking information is recorded.", id: "Informasi booking dicatat." } },
        { title: { en: "Google Calendar", id: "Google Calendar" }, text: { en: "Reservation is scheduled in the calendar.", id: "Reservasi dijadwalkan di kalender." } },
        { title: { en: "Email notification", id: "Notifikasi email" }, text: { en: "Confirmation is sent to the requester.", id: "Konfirmasi dikirim kepada pemohon." } }
      ],
      note: {
        en: "The project source describes calendar integration and email confirmation. Add availability validation only if it is implemented in the actual system.",
        id: "Sumber project menjelaskan integrasi kalender dan konfirmasi email. Tambahkan validasi ketersediaan hanya jika fitur tersebut benar-benar diterapkan."
      }
    }
  ],
  learningSamples: [
    {
      id: "graphic-design",
      title: { en: "Basic Graphic Design", id: "Basic Graphic Design" },
      subtitle: { en: "Public Service Advertisement (PSA) Poster", id: "Poster Public Service Advertisement (PSA)" },
      image: "assets/images/graphic-design-module.png",
      audience: { en: "10th-grade vocational high school students and general learners", id: "Siswa SMK kelas 10 dan pembelajar umum" },
      objectives: {
        en: ["Explain graphic media and poster concepts.", "Analyze existing posters.", "Create an original PSA poster."],
        id: ["Menjelaskan konsep media grafis dan poster.", "Menganalisis poster yang sudah ada.", "Membuat poster PSA orisinal."]
      },
      structure: { en: "3 chapters · 12 sequential learning activities · exercises · final evaluation and rubrics", id: "3 bab · 12 aktivitas pembelajaran berurutan · latihan · evaluasi akhir dan rubrik" }
    },
    {
      id: "bim",
      title: { en: "Building Information Modeling (BIM)", id: "Building Information Modeling (BIM)" },
      subtitle: { en: "Introduction to BIM and Revit", id: "Pengenalan BIM dan Revit" },
      image: "assets/images/bim-module.png",
      audience: { en: "Vocational high school students majoring in Building Modeling and Information Design (DPIB)", id: "Siswa SMK jurusan Desain Pemodelan dan Informasi Bangunan (DPIB)" },
      objectives: {
        en: ["Explain BIM fundamentals (3D–7D, LoD, CDE, BEP).", "Understand Revit's interface and core concepts.", "Identify tools across Revit Architecture, Structure, and MEP."],
        id: ["Menjelaskan dasar BIM (3D–7D, LoD, CDE, BEP).", "Memahami interface dan konsep dasar Revit.", "Mengidentifikasi tools Revit Architecture, Structure, dan MEP."]
      },
      structure: { en: "Introduction and glossary · 3 core learning activities · answer keys", id: "Pengantar dan glosarium · 3 aktivitas pembelajaran inti · kunci jawaban" }
    }
  ]
};

const translations = {
  en: {
    roleShort:"Learning & Development", navHome:"Overview", navAbout:"About me", navExpertise:"Expertise", navProjects:"Projects", navLearning:"Learning design", navContact:"Contact",
    sidebarNote:"Open to meaningful L&D opportunities", breadcrumb:"PORTFOLIO", available:"Available for opportunities",
    heroEyebrow:"LEARNING & DEVELOPMENT PROFESSIONAL", heroTitle:"Designing learning.<br><em>Improving systems.</em>",
    heroDescription:"I work across instructional design, training operations, and technology-enabled learning solutions to make learning experiences more structured, measurable, and accessible.",
    exploreProjects:"Explore projects", moreAbout:"More about me", heroMeta1:"Learning design", heroMeta2:"Training operations", heroMeta3:"Learning technology", photoLabel:"EDUCATIONAL TECHNOLOGY BACKGROUND", floatingNote:"People-centered<br>and system-minded.",
    metricParticipants:"ONBOARDING PARTICIPANTS", metricParticipantsNote:"Across operational roles", metricAssessment:"ASSESSMENT COMPLETION", metricAssessmentNote:"As reported in the portfolio source", metricSatisfaction:"TRAINING SATISFACTION", metricSatisfactionNote:"Average participant feedback", metricSessions:"WEEKLY SESSIONS", metricSessionsNote:"Across operational roles",
    aboutTitle:"A little about me", aboutSide:"People · Process · Technology", aboutLead:"I am a Learning & Development professional with a background in Educational Technology and experience designing, delivering, and improving learning programs across corporate and educational environments.",
    aboutDetail:"My work spans instructional design, onboarding, training facilitation, learning evaluation, and learning operations. I am interested in using technology and data to improve learning processes, strengthen operational visibility, and support workforce capability development.",
    educationLabel:"EDUCATION", degree:"Bachelor's Degree in Educational Technology", expertiseTitle:"Areas of expertise", expertiseSide:"A multidisciplinary L&D toolkit",
    exp1Title:"Learning design & development", exp1Text:"Training Needs Analysis · Instructional Design · ADDIE · Curriculum Development · Learning Materials",
    exp2Title:"Training delivery & evaluation", exp2Text:"Onboarding · Training Facilitation · Operational Training · Training Evaluation · Kirkpatrick · CIPP",
    exp3Title:"Learning operations & technology", exp3Text:"Learning Data Management · Dashboard Development · Learning Monitoring · Workflow Automation",
    exp4Title:"Process & stakeholder management", exp4Text:"Process Improvement · Program Coordination · Stakeholder Collaboration · Trainer Support",
    projectsTitle:"Projects & case studies", projectsSide:"Selected work across learning and systems", projectsIntro:"A selection of learning programs, operational solutions, and digital tools I have contributed to.",
    filterAll:"All projects", filterOperations:"Operations", filterTechnology:"Technology", filterTraining:"Training", viewCase:"View case study ↗",
    learningTitle:"Learning design samples", learningSide:"From learning objectives to materials", audience:"TARGET AUDIENCE", objectives:"LEARNING OBJECTIVES", structure:"LEARNING STRUCTURE", viewSample:"View sample details ↗",
    contactTitle:"Let's make learning work better.", contactText:"Interested in learning design, training development, or technology-enabled learning projects? I would be glad to connect.",
    footerText:"Designed with curiosity and a learning mindset.", backTop:"Back to top ↑", challenge:"CHALLENGE", solution:"SOLUTION", contribution:"MY CONTRIBUTION", architecture:"SYSTEM ARCHITECTURE", workflow:"MONITORING WORKFLOW", projectMetrics:"PROJECT SNAPSHOTS", note:"NOTE"
  },
  id: {
    roleShort:"Learning & Development", navHome:"Ringkasan", navAbout:"Tentang saya", navExpertise:"Keahlian", navProjects:"Project", navLearning:"Desain pembelajaran", navContact:"Kontak",
    sidebarNote:"Terbuka untuk peluang L&D yang relevan", breadcrumb:"PORTOFOLIO", available:"Terbuka untuk peluang",
    heroEyebrow:"PROFESIONAL LEARNING & DEVELOPMENT", heroTitle:"Merancang pembelajaran.<br><em>Meningkatkan sistem.</em>",
    heroDescription:"Saya berfokus pada instructional design, operasional training, dan solusi pembelajaran berbasis teknologi untuk membuat pengalaman belajar lebih terstruktur, terukur, dan mudah diakses.",
    exploreProjects:"Lihat project", moreAbout:"Tentang saya", heroMeta1:"Desain pembelajaran", heroMeta2:"Operasional training", heroMeta3:"Teknologi pembelajaran", photoLabel:"LATAR BELAKANG TEKNOLOGI PENDIDIKAN", floatingNote:"Berpusat pada manusia<br>dan berorientasi sistem.",
    metricParticipants:"PESERTA ONBOARDING", metricParticipantsNote:"Dari berbagai peran operasional", metricAssessment:"PENYELESAIAN ASSESSMENT", metricAssessmentNote:"Sesuai keterangan pada portfolio sumber", metricSatisfaction:"KEPUASAN TRAINING", metricSatisfactionNote:"Rata-rata feedback peserta", metricSessions:"SESI PER MINGGU", metricSessionsNote:"Dari berbagai peran operasional",
    aboutTitle:"Tentang saya", aboutSide:"People · Process · Technology", aboutLead:"Saya adalah profesional Learning & Development dengan latar belakang Teknologi Pendidikan dan pengalaman merancang, menyampaikan, serta mengembangkan program pembelajaran di lingkungan korporat dan pendidikan.",
    aboutDetail:"Pengalaman saya mencakup instructional design, onboarding, fasilitasi training, evaluasi pembelajaran, dan learning operations. Saya tertarik memanfaatkan teknologi dan data untuk meningkatkan proses pembelajaran, memperkuat visibilitas operasional, dan mendukung pengembangan kompetensi tenaga kerja.",
    educationLabel:"PENDIDIKAN", degree:"Sarjana Teknologi Pendidikan", expertiseTitle:"Area keahlian", expertiseSide:"Keahlian multidisipliner L&D",
    exp1Title:"Desain & pengembangan pembelajaran", exp1Text:"Training Needs Analysis · Instructional Design · ADDIE · Pengembangan Kurikulum · Materi Pembelajaran",
    exp2Title:"Pelaksanaan & evaluasi training", exp2Text:"Onboarding · Fasilitasi Training · Operational Training · Evaluasi Training · Kirkpatrick · CIPP",
    exp3Title:"Learning operations & technology", exp3Text:"Pengelolaan Data Pembelajaran · Pengembangan Dashboard · Learning Monitoring · Workflow Automation",
    exp4Title:"Proses & pengelolaan stakeholder", exp4Text:"Perbaikan Proses · Koordinasi Program · Kolaborasi Stakeholder · Dukungan Trainer",
    projectsTitle:"Project & studi kasus", projectsSide:"Karya pilihan di bidang pembelajaran dan sistem", projectsIntro:"Pilihan program pembelajaran, solusi operasional, dan tools digital yang pernah saya kontribusikan.",
    filterAll:"Semua project", filterOperations:"Operasional", filterTechnology:"Teknologi", filterTraining:"Training", viewCase:"Lihat studi kasus ↗",
    learningTitle:"Contoh desain pembelajaran", learningSide:"Dari tujuan belajar hingga materi", audience:"TARGET PESERTA", objectives:"TUJUAN PEMBELAJARAN", structure:"STRUKTUR PEMBELAJARAN", viewSample:"Lihat detail contoh ↗",
    contactTitle:"Mari kembangkan pembelajaran yang lebih baik.", contactText:"Tertarik berdiskusi tentang desain pembelajaran, pengembangan training, atau project pembelajaran berbasis teknologi? Saya terbuka untuk terhubung.",
    footerText:"Dibangun dengan rasa ingin tahu dan semangat belajar.", backTop:"Kembali ke atas ↑", challenge:"TANTANGAN", solution:"SOLUSI", contribution:"KONTRIBUSI SAYA", architecture:"ARSITEKTUR SISTEM", workflow:"ALUR MONITORING", projectMetrics:"RINGKASAN PROJECT", note:"CATATAN"
  }
};
