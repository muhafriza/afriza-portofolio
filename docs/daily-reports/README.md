# Rangkuman Perkembangan Proyek Portofolio

Dokumentasi harian pencapaian arsitektur, implementasi fitur, pemutakhiran UI/UX, dan pemenuhan standar rekayasa perangkat lunak pada proyek Website Portofolio Statis Muhammad Afriza.

---

## Indeks Laporan Harian

| Tanggal | Fokus Pekerjaan | Dokumen Detail | Status |
| :--- | :--- | :--- | :--- |
| **2026-11-23** | Inisialisasi Proyek, Konfigurasi Static Export, Struktur Folder Gambar, Pusat Data Terstruktur, & Fondasi Komponen Utama | [2026-11-23-fondasi-dan-arsitektur.md](./2026-11-23-fondasi-dan-arsitektur.md) | Selesai |
| **2026-11-26** | Implementasi Section Pengalaman, Proyek, Keahlian, Sertifikasi, Kontak, Fitur Interaktif, serta Audit Desain Anti AI-Slop & Aksesibilitas | [2026-11-26-komponen-interaktif-dan-audit-design.md](./2026-11-26-komponen-interaktif-dan-audit-design.md) | Selesai |

---

## Ringkasan Metrik & Standar Kualitas

- **Arsitektur:** Murni static export (`output: 'export'`), tanpa backend server, database, atau CMS.
- **Framework & Styling:** Next.js (App Router), Tailwind CSS v4, Lucide React.
- **Performa & CLS:** Preservasi rasio aspek dengan komponen `SafeImage`, fallback gambar adaptif tanpa layout shift (CLS = 0).
- **Aksesibilitas (WCAG AA):**
  - Kontras teks normal minimal 4.5:1 terhadap latar belakang.
  - Ukuran target sentuh interaktif (touch targets) minimal 44x44px.
  - Navigasi keyboard penuh (`Tab`, `Enter`, modal ditutup dengan `Escape`, trap focus & scroll lock).
- **Desain & Tipografi:** Mengeliminasi seluruh karakteristik *AI-slop* (tidak ada *eyebrow tracking* dekoratif, tidak ada *fake status dots*, tidak ada panah dekoratif acak, serta hirarki visual editorial modern yang ditargetkan untuk HR / Hiring Manager).
