const PORTFOLIO_DATA = {
  projects: [
    {
      id: "ojt-monitoring-dashboard",
      category: "technology",
      image: "assets/images/project-monitoring-dashboard.svg",
      caseStudyUrl: "case-study-monitoring.html",
      en: {
        categoryLabel: "Learning Analytics & Operations Tool",
        organization: "Astro",
        title: "Onboarding & Early OJT Learning Monitoring System",
        summary:
          "Built a structured monitoring dashboard tracking participant intake from onboarding completion through the first five days of On-the-Job Training (OJT) using SSOT POJ data.",
        metrics: ["Days 1–5 OJT Visibility", "SSOT POJ Integration", "Active Field & Stakeholder Use"],
        context:
          "Field Ranger trainers and cross-functional stakeholders needed clear visibility into new joiner progress between online onboarding and early OJT execution across operational Hubs.",
        approach:
          "Connected participant intake records with SSOT POJ tracking structures to standardize daily OJT check-ins, post-test readiness status, and early operational progression.",
        impact:
          "Actively adopted by field trainers and cross-functional stakeholders to monitor onboarding throughput, identify follow-up needs early, and align operational handoffs."
      },
      idLang: {
        categoryLabel: "Analitik Pembelajaran & Alat Operasional",
        organization: "Astro",
        title: "Sistem Monitoring Pembelajaran Onboarding & Awal OJT",
        summary:
          "Membangun dashboard pemantauan terstruktur untuk melacak peserta sejak selesai onboarding hingga lima hari pertama On-the-Job Training (OJT) menggunakan data SSOT POJ.",
        metrics: ["Visibilitas OJT Hari 1–5", "Integrasi SSOT POJ", "Digunakan Aktif oleh Tim Lapangan"],
        context:
          "Trainer lapangan (Ranger) dan pemangku kepentingan lintas divisi membutuhkan visibilitas yang jelas atas perkembangan peserta baru dari tahap onboarding daring hingga pelaksanaan awal OJT di berbagai Hub.",
        approach:
          "Menghubungkan data peserta masuk dengan struktur pelacakan SSOT POJ untuk menstandarkan pemantauan harian OJT, status kesiapan post-test, dan progres operasional awal.",
        impact:
          "Digunakan secara aktif oleh trainer lapangan dan tim terkait untuk memantau kelancaran onboarding, mendeteksi kebutuhan pendampingan lebih awal, dan menyelaraskan proses serah terima operasional."
      }
    },
    {
      id: "operational-onboarding-program",
      category: "operations",
      image: "assets/images/project-onboarding-operations.svg",
      caseStudyUrl: "case-study-onboarding.html",
      en: {
        categoryLabel: "Training Operations & Facilitation",
        organization: "Astro",
        title: "Multi-Hub Operational Onboarding & Pre-OJT Program",
        summary:
          "Managed end-to-end online onboarding delivery, post-test verification, and pre-OJT coordination across multiple Hubs, directly supporting five operational Hubs.",
        metrics: ["~2,200 Participants", "95% Assessment Completion", "4.6 / 5 Satisfaction"],
        context:
          "High-frequency operational hiring required consistent onboarding sessions 2–3 times per week without sacrificing participant readiness before field placement.",
        approach:
          "Standardized live online session delivery, participant data tracking, post-test administration, and pre-OJT readiness verification across multiple operational Hubs.",
        impact:
          "Trained approximately 2,200 participants with 95% assessment completion and an average session satisfaction score of 4.6 out of 5."
      },
      idLang: {
        categoryLabel: "Operasional Pelatihan & Fasilitasi",
        organization: "Astro",
        title: "Program Onboarding Operasional Multi-Hub & Pra-OJT",
        summary:
          "Mengelola pelaksanaan onboarding daring, verifikasi post-test, dan koordinasi pra-OJT di berbagai Hub, termasuk menangani lima Hub operasional secara langsung.",
        metrics: ["~2.200 Peserta", "95% Penyelesaian Asesmen", "Kepuasan 4,6 / 5"],
        context:
          "Rekrutmen operasional berfrekuensi tinggi membutuhkan sesi onboarding yang konsisten sebanyak 2–3 kali per minggu dengan tetap menjaga kesiapan peserta sebelum penempatan lapangan.",
        approach:
          "Menstandarkan penyampaian sesi daring, pencatatan data peserta, pelaksanaan post-test, serta verifikasi kesiapan pra-OJT di berbagai Hub operasional.",
        impact:
          "Melatih sekitar 2.200 peserta dengan tingkat penyelesaian asesmen 95% dan skor kepuasan sesi rata-rata 4,6 dari 5."
      }
    },
    {
      id: "mini-tc-booking-system",
      category: "technology",
      image: "assets/images/project-booking-system.svg",
      caseStudyUrl: "case-study-booking.html",
      en: {
        categoryLabel: "Training Facility Operations",
        organization: "Training Operations",
        title: "Mini Training Center Room Reservation & Check-Out System",
        summary:
          "Structured room scheduling, reservation tracking, and check-out management through a web-based facility system to keep training room usage organized.",
        metrics: ["Structured Scheduling", "Reservation & Check-Out Logs", "Reduced Booking Overlap"],
        context:
          "Coordinating shared training spaces required transparent booking records and clear check-out accountability across scheduled sessions.",
        approach:
          "Implemented structured reservation logging and check-out tracking through the Mini TC Web Application workflow.",
        impact:
          "Improved visibility of room availability and streamlined operational coordination for training sessions."
      },
      idLang: {
        categoryLabel: "Operasional Fasilitas Pelatihan",
        organization: "Operasional Pelatihan",
        title: "Sistem Reservasi & Check-Out Ruangan Mini Training Center",
        summary:
          "Menata penjadwalan ruangan, pencatatan reservasi, dan pengelolaan check-out melalui sistem berbasis web agar penggunaan ruang pelatihan tertib.",
        metrics: ["Penjadwalan Terstruktur", "Log Reservasi & Check-Out", "Minim Bentrok Jadwal"],
        context:
          "Koordinasi ruang pelatihan bersama membutuhkan pencatatan pemesanan yang transparan serta alur check-out yang jelas di setiap sesi.",
        approach:
          "Menerapkan pencatatan reservasi dan pemantauan check-out yang terstruktur melalui alur Mini TC Web Application.",
        impact:
          "Meningkatkan visibilitas ketersediaan ruangan dan mempermudah koordinasi operasional untuk setiap sesi pelatihan."
      }
    },
    {
      id: "school-enablement-tot",
      category: "training",
      image: "assets/images/project-school-enablement.svg",
      caseStudyUrl: "case-study-enablement.html",
      en: {
        categoryLabel: "Enablement & Training of Trainers",
        organization: "Visi Prima Nusantara / Portal Sekolah",
        title: "Partner School Enablement, TNA & Training of Trainers",
        summary:
          "Conducted Training Needs Analysis, 43 school monitoring visits, digital learning guides, and internal communication workshops to strengthen platform adoption.",
        metrics: ["43 Monitoring Visits", "TNA & User Guides", "Internal ToT & Communication"],
        context:
          "Partner schools and internal support teams needed structured onboarding materials, field follow-up, and stronger facilitation communication skills.",
        approach:
          "Combined Training Needs Analysis, step-by-step tutorials, 43 structured school monitoring visits, Training of Trainers, and internal public speaking sessions.",
        impact:
          "Established repeatable enablement guides and strengthened both internal trainer delivery and partner school implementation support."
      },
      idLang: {
        categoryLabel: "Pendampingan Mitra & Training of Trainers",
        organization: "Visi Prima Nusantara / Portal Sekolah",
        title: "Pendampingan Sekolah Mitra, TNA & Training of Trainers",
        summary:
          "Melaksanakan Training Needs Analysis, 43 kunjungan monitoring sekolah, panduan belajar digital, serta pelatihan komunikasi internal untuk memperkuat adopsi platform.",
        metrics: ["43 Kunjungan Monitoring", "TNA & Panduan Pengguna", "ToT & Komunikasi Internal"],
        context:
          "Sekolah mitra dan tim dukungan internal membutuhkan materi pendampingan yang terstruktur, tindak lanjut lapangan, serta keterampilan komunikasi fasilitasi yang kuat.",
        approach:
          "Menggabungkan Training Needs Analysis, tutorial langkah demi langkah, 43 kunjungan monitoring sekolah, Training of Trainers, serta sesi public speaking internal.",
        impact:
          "Menghasilkan panduan pendampingan yang terstandar serta memperkuat kualitas penyampaian trainer internal dan implementasi di sekolah mitra."
      }
    }
  ],
  learningSamples: [
    {
      id: "module-graphic-design",
      image: "assets/images/learning-graphic-design.svg",
      en: {
        format: "Instructional Module • Visual Communication",
        title: "Basic Graphic Design Module: Public Service Announcement (PSA) Poster",
        summary:
          "A structured practical module guiding learners from visual hierarchy fundamentals to producing a clear, high-impact public service poster.",
        audience: "Vocational / Entry-level visual communication learners",
        structure: "Visual hierarchy, typography contrast, layout balance, and message framing",
        assessment: "Project-based PSA poster creation evaluated against a visual clarity rubric",
        outcomes:
          "Equips learners with repeatable layout principles to translate public information into accessible visual artifacts."
      },
      idLang: {
        format: "Modul Instruksional • Komunikasi Visual",
        title: "Modul Desain Grafis Dasar: Poster Layanan Masyarakat (PSA)",
        summary:
          "Modul praktik terstruktur yang memandu peserta mulai dari dasar hierarki visual hingga merancang poster layanan masyarakat yang komunikatif.",
        audience: "Peserta didik vokasi / pemula bidang komunikasi visual",
        structure: "Hierarki visual, kontras tipografi, keseimbangan tata letak, dan perumusan pesan",
        assessment: "Tugas proyek pembuatan poster PSA yang dinilai menggunakan rubrik kejelasan visual",
        outcomes:
          "Membekali peserta dengan prinsip tata letak terstruktur untuk mengubah informasi publik menjadi media visual yang mudah dipahami."
      }
    },
    {
      id: "module-bim",
      image: "assets/images/learning-bim.svg",
      en: {
        format: "Technical Learning Module • Digital Construction",
        title: "Building Information Modeling (BIM) Foundational Learning Module",
        summary:
          "Step-by-step instructional material breaking down BIM workflows, spatial modeling concepts, and technical documentation standards for structured skill acquisition.",
        audience: "Technical learners & civil/architectural modeling trainees",
        structure: "BIM workflow concepts, 3D modeling fundamentals, and documentation standards",
        assessment: "Guided modeling exercises and structured technical checklist verification",
        outcomes:
          "Reduces cognitive load for complex technical software by sequencing concepts from basic navigation to structured model output."
      },
      idLang: {
        format: "Modul Pembelajaran Teknis • Konstruksi Digital",
        title: "Modul Pembelajaran Dasar Building Information Modeling (BIM)",
        summary:
          "Materi pembelajaran bertahap yang menguraikan alur kerja BIM, konsep pemodelan spasial, dan standar dokumentasi teknis secara sistematis.",
        audience: "Peserta pelatihan teknis & pemodelan arsitektur/sipil",
        structure: "Konsep alur kerja BIM, dasar pemodelan 3D, dan standar dokumentasi teknis",
        assessment: "Latihan pemodelan terpandu dan verifikasi daftar periksa (checklist) teknis",
        outcomes:
          "Mengurangi beban kognitif saat mempelajari perangkat lunak teknis melalui pengurutan materi dari navigasi dasar hingga penyusunan model terstruktur."
      }
    }
  ]
};
