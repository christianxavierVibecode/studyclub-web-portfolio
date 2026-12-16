# PRD: Website Portofolio Pribadi

## 1\. Tujuan

Membangun website portofolio pribadi yang berfungsi sebagai media perkenalan diri (_personal branding_) dan portofolio digital untuk menampilkan latar belakang pendidikan, pengalaman lapangan, keahlian teknis di bidang jaringan komputer dan pengembangan web, serta proyek yang pernah dikerjakan oleh **Christian Xavier (Xavier)**.

---

## 2\. Target Pengguna

- **Rekruter / HRD:** Untuk meninjau kualifikasi, _skill_, pengalaman, dan portofolio proyek untuk kebutuhan magang atau pekerjaan.
- **Calon Klien:** Untuk melihat layanan (_Web Development_, _Web Apps_, Desain Grafis, Teknisi Komputer) dan menghubungi langsung.
- **Relasi Organisasi / Komunitas:** Untuk kebutuhan kolaborasi proyek, kegiatan sekolah atau organisasi, maupun jaringan profesional.

---

## 3\. Fitur dan Section

Website akan terdiri dari 8 bagian utama (_Single Page Application_ dengan navigasi _smooth scroll_):

1. **Navbar (Navigasi):**
   - Menampilkan logo berbentuk heksagon dengan ikon konektor **RJ45**.
   - Tautan navigasi cepat ke setiap _section_ (_Home_, _About_, _Skills_, _Projects_, _Contact_).
   - Menu _hamburger_ yang responsif untuk tampilan perangkat _mobile_.

2. **Hero Section:**
   - **Nama:** "CHRISTIAN XAVIER" berukuran besar dengan efek _glow_ biru.
   - **Headline:** "Junior Network Administrator & Web Developer" dengan efek _typing_ (kursor).
   - **Call-to-Action (CTA):** Tombol **Proyek Saya** menuju _section_ Proyek dan tombol **Hubungi Saya** menuju _section_ Kontak.
   - **Dekorasi:** Partikel lingkaran pada latar belakang dan indikator _scroll_ berbentuk _mouse_.

3. **Tentang Saya (About Me):**
   - **Visual:** Logo heksagon RJ45 berukuran besar dengan elemen dekoratif.
   - **Latar Belakang:**
     > _"Saya adalah seorang Junior Network Administrator & Web Developer dengan latar belakang pendidikan Teknik Komputer dan Jaringan. Memiliki pengalaman dalam instalasi jaringan, konfigurasi perangkat jaringan, serta pengembangan website menggunakan teknologi dasar seperti HTML, CSS, JavaScript, dan PHP dengan dukungan database MySQL. Saya berkomitmen untuk terus belajar dan mengembangkan keahlian di bidang IT, baik dalam sisi jaringan maupun pengembangan aplikasi web."_
   - **Data Diri:**
     - **Nama:** Xavier Christian Rihi
     - **Email:** christianxavier030@gmail.com
     - **Domisili:** Labuan Bajo, NTT
   - **CTA:** Tombol **Hubungi Saya**.

4. **Pendidikan & Pengalaman (Education & Experience):**
   - Ditampilkan dalam bentuk _timeline_ di dalam _section_ Tentang Saya, dengan judul "Riwayat Pendidikan & Project":
     - **SMK Negeri 1 Labuan Bajo** — Teknik Jaringan Komputer & Telekomunikasi _(2022 – 2025)_
     - **AYANA Komodo Waecicu Beach** — _Information Technology Trainee_ _(Februari 2023 – Juli 2023)_
     - **Proyek Crowne Plaza Labuan Bajo** — Instalasi jaringan bersama tim HWI _(Juni – Juli 2025)_

5. **Skill & Tools:**
   - **Deskripsi:** Skill dipelajari melalui pendidikan formal, pengalaman kerja lapangan, serta eksplorasi dan eksperimen pribadi.
   - **Keahlian Teknis** (ditampilkan sebagai _progress bar_):
     - HTML — 50%
     - CSS — 45%
     - JavaScript — 30%
     - PHP / MySQL — 50%
     - Cisco Packet Tracer — 60%
   - **Tech Stack Tambahan:** Java, Tailwind CSS, Chart.js, Apache, Git
   - **Tools** (ditampilkan dalam bentuk 4 kartu):
     - **Design & Content Creation:** Canva & Pixellab
     - **AI Tools & Productivity:** ChatGPT, Gemini AI, Leonardo AI, Suno AI, ElevenLabs, dan lainnya
     - **Web Development & Programming:** Visual Studio Code, XAMPP, Bootstrap & Tailwind
     - **Web Hosting & Deployment:** GitHub & InfinityFree

6. **Kontak (Contact):**
   - Informasi kontak langsung dan tautan media sosial yang dapat diklik:
     - **Email:** [christianxavier030@gmail.com](mailto:christianxavier030@gmail.com)
     - **WhatsApp:** [+62 812-8779-9219](https://wa.me/6281287799219)
     - **GitHub:** [github.com/christianxavierVibecode](https://github.com/christianxavierVibecode)
     - **Instagram:** [instagram.com/christianxavier.vibecode](https://instagram.com/christianxavier.vibecode)
     - **Facebook & YouTube:** _[Placeholder - tautan belum tersedia]_
     - **Domisili:** Labuan Bajo, NTT
     - **Jam Kerja:** Senin – Jum'at, 09:00 – 18:00
   - Formulir "Kirim sebuah pesan" (Nama Anda, Nama Project Anda, Pesan) dengan validasi JS dan tombol **Kirim Pesan**.

7. **Footer:**
   - Nama **Xavier** bergaya tulisan tangan dengan deskripsi:
     > _"Menciptakan pengalaman digital yang mulus dengan menggabungkan keandalan jaringan, desain web interaktif, dan kekuatan seni berbasis AI."_
   - _Quick Links:_ Home, About, Skills, Projects, Contact.
   - _Services:_ Web Development, Web Apps, Desain Grafis, Teknisi Komputer.
   - Ikon media sosial, hak cipta "© 2025 Christian Xavier", dan keterangan "Designed and developed with AI".

---

## 4\. Desain (UI/UX)

- **Gaya Visual:** Modern, _dark mode_, bertema teknologi/jaringan, dengan tata letak terstruktur dan fokus pada keterbacaan (_readability_).
- **Filosofi Logo:** Terinspirasi dari konektor **RJ45** sebagai simbol penghubung utama dalam jaringan. Logo merepresentasikan konektivitas dalam pengembangan perangkat lunak, yaitu integrasi antara kode, sistem, dan layanan (_bridging systems, powering connections_).
- **Palet Warna:**
  - **Background Utama:** Hitam pekat (`#0A0A0A`)
  - **Background Sekunder (Section):** Biru gelap (`#101F31`) dan _navy_ (`#111827`)
  - **Background Card:** Abu-abu kebiruan (`#1F2937`) dan cokelat tua (`#431407`)
  - **Warna Aksen Utama:** Biru terang (`#00A3FF`) untuk tombol, sorotan teks, ikon, dan garis bawah judul.
  - **Teks Utama:** Putih (`#FFFFFF`) dan abu-abu terang untuk deskripsi.
- **Tipografi:** Menggunakan font **Space Grotesk** untuk judul dan **Inter** untuk teks isi (diimpor dari Google Fonts), serta font bergaya tulisan tangan untuk nama pada _footer_.

---

## 5\. Teknologi

- **Struktur:** HTML5 semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
- **Styling:** Tailwind CSS, dilengkapi CSS3 kustom untuk efek _glow_, partikel, dan animasi.
- **Interaktivitas:** JavaScript (ES6+) murni (_Vanilla JS_) untuk navigasi _mobile_, efek _typing_, efek _scroll_, filter proyek, dan validasi formulir.
- **Aset:** File logo (`.svg` atau `.png` transparan) dan gambar _preview_ proyek lokal (disarankan format `.webp` dengan ukuran optimal `< 500KB`).

---

## 6\. Kriteria Selesai (Definition of Done)

- [ ] Seluruh 8 bagian (Navbar, Hero, Tentang Saya, Pendidikan & Pengalaman, Skill & Tools, Proyek, Kontak, Footer) telah terimplementasi dengan lengkap.
- [ ] Logo RJ45 sudah terpasang dengan rapi dan proporsional.
- [ ] Seluruh 6 proyek tampil dengan gambar _preview_, dan filter kategori berfungsi.
- [ ] Desain menerapkan tema gelap dengan aksen biru serta tipografi yang konsisten.
- [ ] Formulir kontak tervalidasi dan pesan berhasil terkirim.
- [ ] **Responsif:** Tampilan website berjalan baik tanpa _horizontal scroll_ pada ukuran layar Desktop, Tablet, dan Mobile.
- [ ] **Online di GitHub Pages:** _Source code_ telah diunggah ke repositori GitHub (`christianxavierVibecode`) dan berhasil di-_deploy_ secara publik menggunakan GitHub Pages.
