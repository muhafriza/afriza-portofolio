import { PortfolioData } from "./portfolioData.d";

/**
 * Central dataset for Muhammad Afriza's static portfolio website.
 * All image paths point to public subdirectories and can be left undefined
 * to trigger automatic UI fallback badges/initials without broken image links.
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: "Muhammad Afriza",
    headline: "Web & Mobile Application Developer",
    domicile: "Buaran, Jakarta Timur",
    email: "muhafriza49@gmail.com",
    phone: "+6285385961637",
    github: "https://github.com/muhafriza",
    summary:
      "Lulusan D3 Manajemen Informatika dengan minat pada aplikasi web dan mobile. Terlibat dalam proses pengembangan dari analisis kebutuhan dan perancangan basis data hingga implementasi serta pengujian menggunakan Laravel, React, ASP.NET, dan Java.",
    avatar: "/images/profile/4x6.jpg",
  },

  education: [
    {
      id: "politeknik-astra",
      institution: "Politeknik Astra",
      location: "Bekasi, Indonesia",
      degree: "Diploma 3",
      major: "Manajemen Informatika",
      gpa: "3,58",
      maxGpa: "4,00",
      period: "2023 - 2026",
      logo: undefined,
    },
  ],

  workExperiences: [
    {
      id: "exp-aisin-it-dev",
      role: "IT Development (Magang)",
      company: "PT Aisin Indonesia Automotive",
      location: "Karawang",
      type: "internship",
      period: "Februari 2026 - Juli 2026",
      responsibilities: [
        "Mengembangkan Web App Learning Management System (LMS) untuk mendukung proses pelatihan dan pengembangan karyawan",
        "Melakukan maintenance, perbaikan, dan pengembangan fitur pada Web App HR System khususnya modul People Development",
        "Membuat dokumentasi teknis terkait pengembangan aplikasi",
        "Melakukan testing untuk memastikan fitur berjalan sesuai kebutuhan",
        "Berkoordinasi dengan user dalam proses pengembangan dan evaluasi aplikasi",
      ],
      logo: "/images/experience/TESGAMBAR.png",
      gallery: ["/images/experience/TESGAMBAR.png", "/images/experience/aisinlast.jpeg"],
    },
    {
      id: "exp-p4-it-infra",
      role: "IT Infrastruktur (PKL)",
      company: "Pusat Pelatihan dan Pengembangan Pendidikan (P4)",
      location: "Jakarta Timur",
      type: "internship",
      period: "Maret 2022 - Mei 2022",
      responsibilities: [
        "Melakukan maintenance pada LAB seperti mengganti/memperbarui perangkat jaringan, update software dll",
        "Memperluas akses internet dengan Access Point di berbagai titik yang sulit dijangkau",
      ],
      logo: undefined,
      gallery: [],
    },
  ],

  organizationAndTeaching: [
    {
      id: "org-pengajar-uiux",
      role: "Pengajar - Pelatihan UI/UX",
      organization: "Pelatihan UI/UX",
      location: "Bekasi",
      type: "teaching",
      period: "Juni 2025",
      responsibilities: [
        "Memberikan materi pelatihan seputar dasar dan praktik UI serta UX",
        "Memberikan pendampingan dalam sesi praktik desain menggunakan Figma",
        "Membantu peserta dalam membuat portfolio desain profesional",
        "Melakukan evaluasi hasil desain peserta dan memberikan umpan balik",
      ],
      logo: undefined,
      gallery: [],
    },
    {
      id: "org-himma-pendidikan",
      role: "Staff Departemen Pendidikan",
      organization: "Pengurus HIMMA Manajemen Informatika",
      location: "Bekasi",
      type: "organization",
      period: "Maret 2025",
      responsibilities: [
        "Menyusun dan melaksanakan program kerja Departemen Pendidikan",
        "Membuat rancangan program aplikasi UI/UX sebagai referensi pengembangan aplikasi mahasiswa",
        "Memberikan pengajaran dan pendampingan rutin mahasiswa melalui kegiatan 911 Study Buddy",
        "Membantu mahasiswa memecahkan masalah pemrograman dan pengembangan aplikasi",
      ],
      logo: undefined,
      gallery: [],
    },
  ],

  projects: [
    {
      id: "proj-lms-aisin",
      title: "Learning Management System (Web App)",
      type: "Web App",
      institution: "PT Aisin Indonesia Automotive",
      period: "Maret 2026 - Juli 2026",
      technologies: ["PHP", "Laravel", "Apache", "MySQL", "VS Code", "GitHub"],
      description:
        "Aplikasi web LMS untuk PT Aisin Indonesia Automotive guna mendigitalisasi pelatihan karyawan sekaligus memantau dan mengevaluasi kompetensi karyawan, mencakup manajemen course, training plan dan peserta pelatihan, evaluasi, pemantauan progres, skill matrix, serta gap analysis kompetensi.",
      thumbnail: undefined,
      screenshots: [],
      liveUrl: undefined,
      repoUrl: undefined,
    },
    {
      id: "proj-innovation-tracker",
      title: "Innovation Tracker (Web App)",
      type: "Web App",
      institution: "Politeknik Astra",
      period: "Maret 2025 - Agustus 2025",
      technologies: ["ASP.NET Core", "React.js", "Bootstrap", "Node.js", "SQL Server"],
      description:
        "Aplikasi web pengelolaan lomba inovasi karyawan di Politeknik Astra mulai dari registrasi digital, upload proposal, dashboard monitoring koordinator, penilaian digital juri, hingga publikasi hasil, dilengkapi master data, notifikasi otomatis, landing page publik, dan laporan rekap.",
      thumbnail: undefined,
      screenshots: [],
      liveUrl: undefined,
      repoUrl: undefined,
    },
    {
      id: "proj-monitoring-maintenance-mesin",
      title: "Sistem Monitoring Proses Maintenance Mesin (Web App)",
      type: "Web App",
      institution: "Politeknik Astra",
      period: "Januari 2025 - Februari 2025",
      technologies: [
        "Laravel",
        "MySQL",
        "Apache",
        "React.js",
        "ASP.NET Core",
        "SQL Server",
        "Node.js",
        "Bootstrap",
      ],
      description:
        "Aplikasi web pengelolaan data mesin dan sparepart untuk kebutuhan maintenance mesin di Politeknik Astra dengan fitur pencatatan laporan kerusakan mesin, pencatatan perbaikan mesin, hingga penjadwalan perbaikan mesin secara otomatis.",
      thumbnail: undefined,
      screenshots: [],
      liveUrl: undefined,
      repoUrl: undefined,
    },
    {
      id: "proj-digitalisasi-production-planning",
      title: "Digitalisasi Production Planning (Web App)",
      type: "Web App",
      institution: "PT Suryaraya Rubberindo Industries (SRI)",
      period: "September 2024 - September 2025",
      technologies: ["Java Spring Boot", "Angular"],
      description:
        "Aplikasi web pengelolaan proses marketing order dan monthly planning di PT Suryaraya Rubberindo Industries (SRI), meliputi pengaturan master data, entri serta revisi order FED & FDR, pencarian dan filter, penguncian formulir, ekspor data ke Excel, hingga otomatisasi penyusunan rencana produksi bulanan berdasarkan marketing order.",
      thumbnail: undefined,
      screenshots: [],
      liveUrl: undefined,
      repoUrl: undefined,
    },
  ],

  skills: {
    programmingAndFrameworks: [
      "C",
      "C#",
      "Java",
      "PHP",
      "ASP.NET",
      "CodeIgniter",
      "Laravel",
      "React.js",
      "React Native (Expo)",
      "Spring Boot",
      "Android",
      "Angular",
      "Dart",
    ],
    database: ["MySQL", "SQL Server", "Oracle"],
    design: ["Figma"],
    networkingAndOffice: [
      "Basic Networking (MikroTik MTCNA)",
      "Microsoft Office (Word, Excel, PowerPoint)",
    ],
    softSkills: [
      "Disiplin",
      "Manajemen Waktu",
      "Komunikasi",
      "Kerja Sama Tim",
      "Kepemimpinan",
      "Pemecahan Masalah",
      "Etika Kerja",
      "Adaptasi",
    ],
  },

  certifications: [
    {
      id: "cert-dart-training-2026",
      title: "Basic Pemrograman Dart Training 2026",
      issuer: "LMS ID Networkers",
      issueDate: "Agustus 2026",
      credentialUrl: undefined,
      image: undefined,
    },
    {
      id: "cert-cisco-training-2025",
      title: "Basic Cisco Training 2025",
      issuer: "LMS ID Networkers",
      issueDate: "Juni 2025",
      credentialUrl: undefined,
      image: undefined,
    },
    {
      id: "cert-mtcna-2025",
      title: "MikroTik Certified Network Associate (MTCNA)",
      issuer: "MikroTik Academy - Politeknik Astra",
      issueDate: "Februari 2025",
      credentialUrl: undefined,
      image: undefined,
    },
    {
      id: "cert-python-fundamental-2024",
      title: "Python Fundamental for Data Science Course 2024",
      issuer: "DQLAB",
      issueDate: "April 2024",
      credentialUrl: undefined,
      image: undefined,
    },
  ],
};

export default portfolioData;
