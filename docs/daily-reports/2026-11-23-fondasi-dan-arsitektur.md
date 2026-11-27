# Laporan Harian: 23 November 2026
**Fokus:** Inisialisasi Proyek, Konfigurasi Static Export, Struktur Folder Gambar, Pusat Data Terstruktur, dan Fondasi Komponen UI

---

## 1. Latar Belakang & Kebutuhan
Membangun fondasi website portofolio profesional untuk Muhammad Afriza, Fresh Graduate Diploma III Manajemen Informatika Politeknik Astra (IPK 3,58/4,00) yang ditargetkan untuk HR Recruitment & Hiring Manager. Website harus murni statis, berkinerja tinggi, ringan, serta dapat di-hosting di platform static hosting manapun (seperti GitHub Pages, Vercel, Netlify, atau Cloudflare Pages).

---

## 2. Pekerjaan yang Telah Diselesaikan

### A. Konfigurasi Proyek & Static Export
- Mengonfigurasi Next.js App Router agar menghasilkan build statis murni tanpa server runtime Node.js di sisi produksi.
- File konfigurasi `next.config.mjs`:
  ```javascript
  const nextConfig = {
    output: 'export',
    images: {
      unoptimized: true,
    },
  };
  export default nextConfig;
  ```
- Menambahkan flag `--webpack` pada build command untuk stabilitas kompilasi lingkungan sandbox Windows.
- Mengonfigurasi fallback font sistem untuk memastikan build statis dapat berjalan offline tanpa dependensi runtime eksternal Google Fonts.

### B. Arsitektur Folder Aset Gambar (`public/images/`)
Membuat struktur direktori gambar yang terisolasi per kategori kebutuhan portofolio, dilengkapi file `.gitkeep` agar struktur folder tetap terlacak di sistem kontrol versi Git meskipun file gambar belum diunggah:
- `public/images/profile/`: Untuk foto profil profesional kandidat.
- `public/images/education/`: Untuk logo kampus / institusi pendidikan formal.
- `public/images/experience/`: Untuk logo perusahaan magang/instansi dan dokumentasi kegiatan.
- `public/images/projects/`: Untuk thumbnail dan tangkapan layar (screenshots) aplikasi web.
- `public/images/certificates/`: Untuk foto/scan sertifikat resmi.

### C. Pusat Data Terstruktur (`portfolioData.js` & `portfolioData.d.ts`)
- Membuat file pusat data tunggal di `src/data/portfolioData.js` yang memuat seluruh data valid Muhammad Afriza tanpa hardcoding di dalam komponen UI.
- Menyediakan definisi tipe TypeScript / JSDoc di `src/data/portfolioData.d.ts` untuk memastikan konsistensi kontrak data di seluruh komponen:
  - Profil pribadi (nama, headline, domisili Buaran Jakarta Timur, kontak, link GitHub).
  - Ringkasan profesional dan minat karir.
  - Data pendidikan Politeknik Astra (IPK 3,58).
  - Data pengalaman kerja & magang (PT Aisin Indonesia Automotive, P4 Jakarta Timur).
  - Data organisasi dan pengajaran (Pengajar UI/UX, Staff Departemen Pendidikan HIMMA).
  - Data 4 proyek aplikasi web utama.
  - Data keahlian (Hard Skills & Soft Skills).
  - Data 4 sertifikasi kompetensi.

### D. Komponen Penunjang Awal
1. **`SafeImage.jsx`**:
   - Komponen penampil gambar dengan pencegahan *broken image* otomatis.
   - Menyediakan visual fallback berupa inisial teks atau ikon netral jika file belum tersedia atau gagal dimuat.
   - Menjaga rasio aspek kontainer untuk mencegah pergeseran tata letak kumulatif (*Cumulative Layout Shift - CLS*).
2. **`Navbar.jsx`**:
   - Menu floating navbar terpusat (*centered*) dengan 4 navigasi utama: **Home**, **About**, **Project**, dan **Certification and Training**.
   - Dilengkapi *scroll spy* otomatis untuk menandai posisi section yang sedang aktif.
   - Menyesuaikan label secara responsif untuk layar smartphone (*touch-friendly*).
3. **`Hero.jsx`**:
   - Menampilkan identitas kandidat, headline, domisili, ringkasan bio, tombol CTA "Lihat Project", dan link profil GitHub.
   - Bingkai foto profil dengan rasio 1:1 (*aspect-square*) dan fallback inisial kandidat "MA".
4. **`Education.jsx`**:
   - Kartu informasi akademik Politeknik Astra, program studi D3 Manajemen Informatika, periode 2023–2026, dan badge sorotan nilai IPK 3,58 / 4,00.

---

## 3. Kendala & Solusi Teknis
- **Versi Node.js:** Lingkungan bawaan sempat mendeteksi Node v18.20.8 (Next.js 16 membutuhkan Node `>=20.9.0`). Diselesaikan dengan mengarahkan eksekusi ke Node.js v22.16.0 yang terinstal di sistem.
- **Pencegahan Broken Image:** Mengimplementasikan fallback state pada `SafeImage` sehingga rendering awal tetap profesional meskipun aset foto belum diisi.
