# Laporan Harian: 26 November 2026
**Fokus:** Pengembangan Fitur Interaktif (Pengalaman, Proyek, Keahlian, Sertifikasi, Kontak), Audit UI/UX Anti AI-Slop, Standarisasi Aksesibilitas, dan Polishing Visual

---

## 1. Latar Belakang & Kebutuhan
Melanjutkan pembangunan seluruh section portofolio dari data `portfolioData.js`, menambahkan interaktivitas (filtering, modal detail proyek, modal zoom sertifikat, salin kontak ke clipboard), serta melakukan audit desain komprehensif mengacu pada skill-skill standar industri:
- `antislop-ui`
- `antislop-human`
- `antislop-code`
- `antislop-layoutmobile`
- `ui-ux-pro-max`
- `frontend-design`

Tujuannya adalah menghilangkan pola-pola generik *AI-slop* (dekorasi tanpa fungsi, kontras rendah, pill eyebrow berlebih, panah pada setiap tombol, fake status dots) agar portofolio memiliki bobot editorial yang meyakinkan bagi HR Recruitment dan Hiring Manager.

---

## 2. Pekerjaan yang Telah Diselesaikan

### A. Section Pengalaman (`Experience.jsx`)
- **Pemisahan Kategori dengan Tab Interaktif:**
  - Menyediakan tab berpindah antara "Kerja & Magang" (PT Aisin Indonesia Automotive, P4 Jakarta Timur) dan "Organisasi & Pengajaran" (Pengajar Pelatihan UI/UX, Staff Departemen Pendidikan HIMMA).
  - Dilengkapi indikator jumlah item pada masing-masing tab.
- **Struktur Kartu Timeline:**
  - Menampilkan peran, instansi, lokasi, periode kerja/organisasi, dan badge tipe.
  - Daftar tanggung jawab & kontribusi utama disajikan dengan poin yang rapi dan mudah dibaca cepat (*skimmable*).
- **Galeri Foto Kegiatan & Lightbox Modal:**
  - Hanya dirender jika item pengalaman memiliki array `gallery` yang terisi (misalnya `TESGAMBAR.png` pada PT Aisin).
  - Klik pada foto membuka pratinjau resolusi tinggi (lightbox) dengan dukungan tombol Escape untuk menutup.

### B. Section Proyek (`Projects.jsx`)
- **Filter Interaktif Berbasis Stack Teknologi:**
  - Filter pills yang dihitung secara dinamis dari proyek ("Semua", "Laravel", "React.js", "ASP.NET Core", "Java Spring Boot", "Angular", "MySQL", "SQL Server").
- **Grid Kartu 16:9 yang Seragam:**
  - Menampilkan 4 proyek web app aplikasi bisnis nyata.
  - Setiap kartu memiliki kontainer thumbnail rasio video 16:9 dengan `SafeImage` fallback yang rapi.
- **Modal Detail Proyek:**
  - Menampilkan modal pop-up lengkap saat kartu proyek diklik.
  - Memuat deskripsi lengkap, rincian peran & proses bisnis, daftar penuh badge teknologi, instansi, periode, dan tombol tutup ramah aksesibilitas.

### C. Section Keahlian (`Skills.jsx`)
- **Kategorisasi Hard Skills:**
  - Dikelompokkan ke dalam 4 kategori terstruktur: *Programming & Frameworks*, *Database Management*, *UI/UX Design*, dan *Networking & Office Productivity*.
  - Disajikan dalam bentuk badge modern dengan kontras tinggi yang memudahkan HR melakukan pemindaian keahlian (*skill matching*).
- **Blok Khusus Karakteristik & Soft Skills:**
  - Ditempatkan dalam wadah khusus untuk menonjolkan etos kerja (Disiplin, Manajemen Waktu, Komunikasi, Kerja Sama Tim, Kemauan Belajar Tinggi, Pemecahan Masalah).

### D. Section Sertifikasi (`Certifications.jsx`)
- **Layout Horizontal Scroll ("Geser Kesamping"):**
  - Mengubah susunan grid vertikal menjadi horizontal scrolling carousel dengan touch snap (`snap-x snap-mandatory`) agar tidak memakan ruang vertikal berlebih.
  - Menyediakan tombol navigasi geser kiri/kanan (`ChevronLeft`, `ChevronRight`) berukuran target sentuh 44x44px dengan indikator status disabled dinamis saat mencapai batas awal/akhir konten.
  - Kartu berukuran optimal (`w-[290px] sm:w-[320px]`) dengan rasio 16:10 yang kompak, proporsional, dan elegan.
- **Lightbox Zoom Sertifikat:**
  - Memungkinkan pembesar dokumen sertifikat dalam dialog modal gelap beresolusi tinggi saat file gambar tersedia.

### E. Section Kontak & Footer (`Contact.jsx` & `Footer.jsx`)
- **Saluran Komunikasi Lengkap:**
  - Email (`muhafriza49@gmail.com`), Telepon/WhatsApp (`+6285385961637`), GitHub (`github.com/muhafriza`), dan Domisili (`Buaran, Jakarta Timur`).
- **Fitur Salin ke Clipboard Instan:**
  - Tombol "Salin" pada email dan nomor telepon yang memberikan umpan balik visual langsung ("Tersalin!") selama 2 detik.
- **Aksi Langsung:**
  - Tombol langsung buka email client (`mailto:`) dan chat WhatsApp (`wa.me`).
- **Footer:**
  - Tombol kembali ke atas (*smooth scroll to top*), tautan navigasi internal, dan informasi hak cipta.

---

## 3. Hasil Audit Desain Anti AI-Slop & Pemutakhiran UX

Berdasarkan audit panduan `antislop-ui` dan `antislop-human`, dilakukan perbaikan menyeluruh terhadap elemen-elemen yang teridentifikasi sebagai *AI-slop*:

| Karakteristik AI-Slop | Lokasi Ditemukan | Tindakan Perbaikan (Antislop Fix) |
| :--- | :--- | :--- |
| **Eyebrow Badge di atas H1/H2** | Hero, Education, Experience, Projects, Certifications, Contact, page.js | **Dihapus total.** Judul utama dibiarkan memimpin hirarki visual tanpa pill dekoratif bertuliskan *"Portofolio Aplikasi Web"* atau *"Koneksi Profesional"*. Lokasi pada Hero diintegrasikan secara natural ke dalam baris metadata. |
| **Pulsing / Decorative Status Dot** | Certifications, Contact (Domisili), Skills | **Dihapus.** Lingkaran hijau/biru yang menyerupai indikator sistem live dihapus karena halaman bersifat statis. Digantikan dengan ikon penghargaan atau teks status bersih. |
| **Panah Dekoratif di Setiap Tombol** | Hero ("Lihat Project →"), Projects ("Pelajari Detail >") | **Dihapus.** Panah dekoratif dihapus dari tombol internal sesuai aturan R-08; tombol CTA tampil percaya diri dan bersih. |
| **Tracked-out Uppercase Typography** | Label metadata pada seluruh komponen | Diubah dari `text-xs uppercase tracking-wider` menjadi tipografi semantik yang proporsional dan mudah dibaca. |
| **Sub-AA Text Contrast** | Penggunaan `text-zinc-500` pada latar terang | Ditingkatkan ke `text-zinc-600` (atau `text-zinc-700`) pada mode terang dan `text-zinc-400` pada mode gelap guna memenuhi ambang batas rasio kontras **WCAG AA 4.5:1**. |
| **Touch Target Accessibility** | Filter pills proyek (`min-h-[40px]`) | Ditingkatkan menjadi `min-h-[44px]` sesuai pedoman interaksi sentuh human/mobile. |
| **Code Hygiene** | Unused imports di `Hero.jsx`, `Projects.jsx`, `page.js` | Import ikon yang tidak lagi digunakan (`ArrowRight`, `ChevronRight`, `ShieldCheck`) dibersihkan dari kode sumber. |

---

### F. Transformasi Global Layout Kartu Menjadi Horizontal Slider ("Geser Kesamping")
Sesuai arahan pengguna untuk mengubah seluruh komponen yang memiliki kartu lebih dari 1 menjadi horizontal geser kesamping, telah diimplementasikan arsitektur *horizontal scrolling carousel* dengan konsistensi antarmuka:
1. **Section Pengalaman (`Experience.jsx`):** Kartu riwayat kerja/magang (2 item) dan organisasi (2 item) ditampilkan dalam slider horizontal dengan touch-snap dan tombol geser kiri/kanan.
2. **Section Proyek (`Projects.jsx`):** 4 kartu proyek 16:9 ditampilkan dalam slider horizontal dengan tombol navigasi, filter teknologi yang tetap terintegrasi, dan modal detail interaktif.
3. **Section Sertifikasi (`Certifications.jsx`):** 4 kartu sertifikat rasio 16:10 ditampilkan dalam slider horizontal dengan tombol navigasi dan modal lightbox zoom.
4. **Section Keahlian (`Skills.jsx`):** 4 kartu kategori Hard Skills (Programming, Database, UI/UX, Networking) disusun horizontal geser kesamping dengan navigasi panah.
5. **Section Kontak (`Contact.jsx`):** 4 kartu saluran komunikasi (Email, WhatsApp, GitHub, Lokasi) disusun dalam slider horizontal yang rapi dan mudah digeser.

Seluruh slider dilengkapi dengan:
- Tombol navigasi (`ChevronLeft` & `ChevronRight`) berukuran target sentuh aksesibilitas `44x44px` dengan *disabled state* otomatis.
- Properti CSS `snap-x snap-mandatory` untuk pengalaman geser/swipe yang halus di perangkat mobile dan desktop.
- `scrollbarWidth: "thin"` untuk kenyamanan visual.

---

### G. Optimasi SEO Metadata & Verifikasi Responsif Multi-Layar
1. **Metadata SEO & OpenGraph Profesional (`layout.js` & `layout.tsx`):**
   - Mengonfigurasi `title`, `description`, `keywords`, `authors`, `creator`, dan `publisher` yang mencerminkan profil spesifik Muhammad Afriza sebagai Fresh Graduate D3 Manajemen Informatika Politeknik Astra.
   - Konfigurasi OpenGraph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) dan Twitter Card (`summary_large_image`) agar tampilan pratinjau tautan (*link preview*) saat dibagikan ke recruiter/HR di WhatsApp, LinkedIn, atau email terlihat profesional dan meyakinkan.
   - Konfigurasi `viewport` terpisah (`theme-color: #09090b`, `maximum-scale: 5` untuk aksesibilitas zoom).
2. **Audit Responsif Multi-Layar (Mobile 375px, Tablet 768px, Desktop 1280px):**
   - **Mobile (375px):** Seluruh slider kartu (`w-[280px]` - `w-[310px]`) muat di dalam viewport 343px tanpa horizontal layout break, dengan visual peek 30-50px pada kartu berikutnya sebagai indikator geser natural. Tag `html` dan `body` diberi `overflow-x: hidden` untuk mencegah pergeseran halaman horizontal. Target sentuh semua tombol ≥ 44x44px.
   - **Tablet (768px):** Navigasi floating bar bertransformasi dengan label penuh. Slider horizontal menampilkan 2 kartu sekaligus secara proporsional.
   - **Desktop (1280px):** Tata letak terpusat maksimal `max-w-5xl` dengan kontras tinggi, tombol navigasi panah aktif dan responsif.
3. **Panduan Pengelolaan Aset Gambar di `portfolioData.ts` / `portfolioData.js`:**
   - Seluruh slot gambar (`avatar`, `logo`, `gallery`, `thumbnail`, `screenshots`, `image`) telah dipetakan ke direktori `public/images/`.

---

## 4. Validasi Kompilasi & Hasil Akhir
- Build statis Next.js (`npm run build`) berhasil dijalankan dengan kode keluar `0`.
- Direktori ekspor statis `out/` memuat seluruh aset HTML, JS, dan CSS statis siap deploy tanpa ketergantungan server runtime.

---

## 5. Polishing Visual Sesi Sore (18:00 WIB)

### H. Scroll-Padding & Navbar Overlap Fix
- Menambahkan `scroll-padding-top: 6rem` pada `html` di `globals.css` agar anchor-link dari navbar tidak tertutup oleh floating navbar saat halaman di-scroll.
- Menambahkan class `scroll-mt-24 sm:scroll-mt-28` pada section `#home`, `#about`, `#project`, dan `#certification-and-training` di `page.js` dan komponen terkait untuk margin scroll-top yang konsisten.

### I. Pagination Dots & Hover Elevation pada Kontak
- **Contact.jsx:** Menambahkan `activeScrollIndex` state dan carousel pagination indicator dots (4 titik) di bawah slider kontak, konsisten dengan desain pagination di Certifications, Experience, Projects, dan Skills.
- **Hover Elevation:** Menerapkan `hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl` pada keempat kartu kontak (Email, WhatsApp, GitHub, Domisili) agar memberikan kedalaman taktil saat interaksi hover, sejajar dengan kartu-kartu di section lain.

### J. Sinkronisasi File
- Seluruh komponen (`*.jsx`) dan data (`portfolioData.*`) telah disinkronisasi dari `portofolio/src/` ke `src/` root.

### K. Validasi Build Ulang
- Build statis Next.js (`npm run build --webpack`) berhasil **100%** dengan kode keluar `0`.
- Compiled successfully dalam 6.8 detik, 4 halaman statis tergenenerasi (4/4).
- Output: `portofolio/out/index.html` siap deploy.
