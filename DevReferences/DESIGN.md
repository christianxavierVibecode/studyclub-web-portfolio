# DESIGN.md — Crimson Ronin Editorial

> Malam merah di puncak tebing: ilustrasi sinematik di hero, ruang kerja gelap yang tenang di bawahnya.

**Theme:** dark only

Sistem ini menggabungkan identitas Crimson Ronin (warna, ilustrasi, tipografi hero) dengan disiplin komponen bergaya Raycast (surface bertingkat, garis tipis, bayangan _keyboard key_, grid 8px). Jika keduanya bertentangan, **Crimson Ronin yang menang**.

### Keputusan penggabungan

| Topik                    | Referensi Raycast            | Yang dipakai di sini                                 |
| ------------------------ | ---------------------------- | ---------------------------------------------------- |
| Canvas                   | `#040506`                    | `--bg-void` `#0B070C`                                |
| Aksen                    | Coral `#ff6363`              | `--accent-crimson` dan `--accent-ember`              |
| Hero                     | Geometri gradien merah/biru  | Ilustrasi ronin penuh layar                          |
| Headline hero            | 56px / 400, tracking positif | 700, `-0.03em`, `clamp()`                            |
| Tombol utama             | Mist `#e6e6e6`               | `--moon-cream` dengan teks `--bg-void`               |
| Navbar                   | Pill kaca melayang           | Transparan di atas hero, menjadi kaca setelah scroll |
| Biru dan hijau dekoratif | Dipakai                      | Dihapus                                              |

---

## 1. Visual Theme & Atmosphere

- Suasana sinematik gelap bernuansa ilustrasi Jepang: siluet ronin di puncak tebing menghadap bulan purnama krem besar dan awan merah tua.
- Kontras tinggi antara ilustrasi satu layar (`100vh`) dan elemen UI minimalis berlapis kaca tipis (_frosted glass_).
- Dua babak: **hero** dramatis (warna penuh), lalu **konten** yang tenang (hampir monokrom, merah hanya sebagai tanda baca).
- Kedalaman berasal dari atmosfer ilustrasi di hero dan dari garis serta inset highlight di bawahnya, bukan drop shadow besar.
- Tidak memakai kartu berjejer tanpa alasan, gradien ungu/biru generik, atau dekorasi ikon berlebih.

---

## 2. Color Tokens

### 2.1 Token inti

| Token              | Nilai                    | Peran                                               |
| ------------------ | ------------------------ | --------------------------------------------------- |
| `--bg-void`        | `#0B070C`                | Canvas, bayangan tebing bawah, footer               |
| `--accent-crimson` | `#B82532`                | Awan merah, pantulan cakrawala, penanda brand       |
| `--accent-ember`   | `#D94B43`                | Highlight tepi awan, kabut lembah, aksen teks kecil |
| `--surface-slate`  | `#233044`                | Langit atas di balik awan                           |
| `--moon-cream`     | `#F3DFC1`                | Titik fokus bulan, tombol utama, focus ring         |
| `--text-primary`   | `#FFFFFF`                | Brand, judul, teks tombol kaca                      |
| `--text-secondary` | `rgba(255,255,255,0.86)` | Subjudul, link navigasi                             |
| `--glass-bg`       | `rgba(255,255,255,0.14)` | Pill CLI, tombol outline                            |
| `--glass-border`   | `rgba(255,255,255,0.32)` | Garis tepi 1px pada elemen kaca                     |

### 2.2 Token turunan (tambahan untuk area di bawah hero)

| Token                | Nilai                    | Peran                                                   |
| -------------------- | ------------------------ | ------------------------------------------------------- |
| `--surface-card`     | `#140E16`                | Kartu dan panel, satu tingkat di atas canvas            |
| `--surface-recessed` | `#1C141E`                | Input, code block, area tertanam                        |
| `--surface-tint`     | `#2A0F16`                | Latar hangat bernuansa crimson, maksimal satu per layar |
| `--text-muted`       | `rgba(255,255,255,0.64)` | Metadata, caption, placeholder                          |
| `--hairline`         | `rgba(255,255,255,0.12)` | Divider dan border kartu                                |

### 2.3 Jatah warna dan kontras

- Di bawah hero, sekitar 95% permukaan netral gelap. Merah hanya untuk wordmark, badge, baris aktif, dan `--surface-tint`.
- `--accent-crimson` di atas `--bg-void` hanya **3,19:1**. Jangan dipakai untuk teks kecil. Boleh untuk ikon besar, garis, dan isian.
- `--accent-ember` di atas `--bg-void` **4,8:1**. Aman untuk teks kecil di canvas, tetapi tidak di `--surface-card` yang lebih terang tanpa cek ulang (4,56:1, pas-pasan) atau di `--surface-recessed` (4,31:1, gagal).
- Teks putih di atas `--accent-crimson` **6,27:1**, aman untuk badge.
- Teks putih langsung di atas `--moon-cream` hanya **1,3:1**. Karena headline melintasi bulan, scrim di bagian 6.2 wajib.

---

## 3. Typography

| Peran                | Font              | Fallback                             |
| -------------------- | ----------------- | ------------------------------------ |
| Display (`h1`, `h2`) | Plus Jakarta Sans | Inter, system-ui                     |
| UI dan body          | Inter             | system-ui, -apple-system, sans-serif |
| Mono                 | Geist Mono        | JetBrains Mono, ui-monospace         |

| Token        | Ukuran                         | Bobot | Line height | Tracking | Pemakaian              |
| ------------ | ------------------------------ | ----- | ----------- | -------- | ---------------------- |
| `display`    | `clamp(2.5rem, 5.2vw, 4.5rem)` | 700   | 1.05        | -0.03em  | `h1` hero saja         |
| `heading-lg` | `clamp(2rem, 4vw, 3.5rem)`     | 600   | 1.15        | -0.02em  | Judul section          |
| `heading`    | 32px                           | 600   | 1.15        | -0.01em  | Sub-section            |
| `heading-sm` | 24px                           | 600   | 1.2         | 0        | Judul blok besar       |
| `subheading` | 20px                           | 500   | 1.3         | 0        | Judul kartu            |
| `body-lg`    | 18px                           | 400   | 1.55        | 0        | Subjudul hero, lead    |
| `body`       | 16px                           | 400   | 1.6         | 0        | Paragraf               |
| `ui`         | 14px                           | 500   | 1.4         | 0        | Navbar, tombol, label  |
| `code`       | 14px                           | 500   | 1.5         | 0        | Perintah CLI           |
| `meta`       | 12px                           | 400   | 1.5         | 0.02em   | Footer meta (mono)     |
| `eyebrow`    | 11px                           | 500   | 1.2         | 0.08em   | Label uppercase (mono) |

- Subjudul hero: lebar maksimal `42ch`, dua baris ringkas.
- Paragraf panjang: maksimal `65ch`.
- OpenType: `font-feature-settings: 'calt', 'kern', 'liga'`.

---

## 4. Spacing, Shape & Elevation

### 4.1 Spacing

Unit dasar **8px**. Skala: `8, 16, 24, 32, 40, 48, 64, 80, 96, 120`. Nilai `12px` hanya untuk padding dalam komponen kecil.

| Aturan                | Nilai                          |
| --------------------- | ------------------------------ |
| Lebar konten maksimal | 1200px                         |
| Padding samping       | 24px (mobile), 48px (desktop)  |
| Jarak antar section   | 80px (mobile), 120px (desktop) |
| Padding kartu         | 24px                           |
| Jarak antar elemen    | 8–16px                         |

### 4.2 Radius

| Elemen                     | Radius |
| -------------------------- | ------ |
| Badge                      | 6px    |
| Input, tombol, code block  | 8px    |
| Kartu                      | 16px   |
| Panel besar, mockup        | 20px   |
| Pill CLI dan tombol navbar | 9999px |
| Wadah ikon                 | 50%    |

### 4.3 Surface

| Level  | Token                | Isi                     |
| ------ | -------------------- | ----------------------- |
| 0      | `--bg-void`          | Canvas                  |
| 1      | `--surface-card`     | Kartu, dropdown, panel  |
| 2      | `--surface-recessed` | Input, code block, well |
| Khusus | `--surface-tint`     | Sorotan hangat          |

### 4.4 Elevation

```css
--shadow-key:
  inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 0 0 1px var(--hairline),
  inset 0 -1px 0 rgba(0, 0, 0, 0.2);
--shadow-key-hover:
  inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.25),
  inset 0 -1px 0 rgba(0, 0, 0, 0.2);
--shadow-button: 0 4px 4px rgba(0, 0, 0, 0.25);
--shadow-overlay: 0 4px 40px 8px rgba(0, 0, 0, 0.4);
```

`--shadow-key` untuk kartu dan panel. `--shadow-overlay` hanya untuk elemen yang benar-benar melayang (dropdown, menu mobile).

---

## 5. Layout & Composition

### 5.1 Urutan halaman

Hero mengikuti desain asli. Section di bawahnya adalah usulan yang mengikuti menu navbar.

1. **Navbar**
2. **Hero** (`100vh`)
3. **Rules**: daftar aturan per kategori (UI, copy, code)
4. **Skills**: grid kartu
5. **Agents**: daftar agent yang didukung
6. **Docs**: quick start dengan mockup terminal
7. **Roadmap**: daftar vertikal
8. **Footer**

### 5.2 Hero

```
┌──────────────────────────────────────────────────────────────┐
│ /antislop     Rules Skills Agents Docs Roadmap   GitHub (Install) │
│                                                              │
│                  Rules for AI coding agents                  │
│                    subjudul dua baris, 42ch                  │
│                  ( npx antislop-ai        [⧉] )              │
│                                                              │
│             catatan satu kalimat di dasar layar              │
└──────────────────────────────────────────────────────────────┘
```

- Gambar latar `object-fit: cover; object-position: center`. Gunakan `min-height: 100svh`.
- Wordmark di kiri, menu di tengah, `GitHub` dan `Install antislop` di kanan.
- Judul, subjudul, dan pill CLI ditumpuk di tengah. Jarak 24px judul ke subjudul, 48px subjudul ke pill.
- Baris catatan di bagian paling bawah, di atas scrim gelap.

### 5.3 Ritme section

- Semua section berlatar `--bg-void`. Tidak ada selang-seling terang/gelap.
- Pemisah antar section: garis 1px `--hairline`.
- Setiap section punya satu pernyataan tipografi utama: eyebrow, judul, satu kalimat penjelas, lalu konten.
- Judul section rata kiri. Rata tengah hanya untuk hero.

---

## 6. Components

### 6.1 Navbar

- **Di puncak halaman:** transparan, satu baris, tinggi 64px, tanpa border.
- **Setelah scroll > 24px:** pill melayang berjarak 16px dari atas, `background: rgba(11,7,12,0.72)`, `backdrop-filter: blur(24px)`, border 1px `--hairline`, radius 9999px.
- Link: 14px/500, `--text-secondary`, hover menjadi `--text-primary`.
- `Install antislop`: pill kaca (`--glass-bg`, `--glass-border`), padding 12px 24px.

### 6.2 Hero Scrim

Dua lapis di atas ilustrasi, di bawah teks.

```css
.hero::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(
      to top,
      #0b070c 0%,
      rgba(11, 7, 12, 0.7) 18%,
      transparent 42%
    ),
    radial-gradient(
      ellipse 60% 34% at 50% 48%,
      rgba(11, 7, 12, 0.58) 0%,
      rgba(11, 7, 12, 0.55) 60%,
      transparent 100%
    );
}
```

Opasitas minimal `0.55` di belakang teks menjaga subjudul tetap 4,5:1 bahkan di bagian bulan yang paling terang. Verifikasi ulang jika gambar diganti.

### 6.3 Command Pill

- Lebar `min(550px, 100%)`, tinggi 64px, radius 9999px.
- `--glass-bg`, border `--glass-border`, `backdrop-filter: blur(12px)`.
- Teks mono 14px di kiri (padding 24px).
- Tombol salin 48×48px bulat di kanan dengan `aria-label="Salin perintah"`.
- Klik menyalin teks ke clipboard. Ikon berubah menjadi centang `--moon-cream` selama 2 detik, diumumkan lewat `aria-live="polite"`.
- Jika penyalinan gagal, pilih teks perintah dan tampilkan "Tekan Ctrl+C untuk menyalin".

### 6.4 Tombol

| Varian  | Isian                           | Teks               | Pemakaian                   |
| ------- | ------------------------------- | ------------------ | --------------------------- |
| Primary | `--moon-cream`                  | `--bg-void`        | Satu aksi utama per section |
| Glass   | `--glass-bg` + `--glass-border` | `--text-primary`   | Navbar, di atas ilustrasi   |
| Ghost   | transparan                      | `--text-secondary` | Link sekunder               |

Padding 12px 16px, 14px/600, radius 8px (kecuali pill navbar), tinggi sentuh minimal 44px.

### 6.5 Dropdown Menu

- `--surface-card`, radius 16px, padding 8px, `--shadow-key` dan `--shadow-overlay`.
- Item: 14px/500, padding 12px 16px, radius 8px, hover `--surface-recessed`.
- Terbuka lewat klik, `Enter`, atau `Space`. `Escape` menutup dan mengembalikan fokus ke pemicu.
- Pemicu memakai `aria-expanded`. Hanya satu menu terbuka.

### 6.6 Rule Row

Daftar bergaris, bukan kartu. Kolom: nomor (mono, `--text-muted`), nama aturan (16px/500), deskripsi satu kalimat, badge kategori. Pemisah `--hairline`. Baris aktif mendapat garis kiri 2px `--accent-crimson`.

### 6.7 Feature Card

- `--surface-card`, radius 16px, padding 24px, `--shadow-key`.
- Isi: judul 20px/500, teks 16px `--text-secondary`, ikon opsional 24px hanya jika menambah informasi.
- Hover: `--shadow-key-hover`, tanpa bergeser atau membesar.
- Grid: 3 kolom (desktop), 2 (tablet), 1 (mobile), gap 16px.

### 6.8 Badge

`--surface-recessed`, teks putih 12px mono, radius 6px, padding 0 8px. Varian brand: isian `--accent-crimson`.

### 6.9 Input Field

`--surface-recessed`, radius 8px, padding 12px 16px, teks 16px, placeholder `--text-muted`, border `--hairline`.

### 6.10 Terminal Mockup

- Bingkai radius 20px, `--surface-card`, `--shadow-key`.
- Bar atas berisi judul mono 12px.
- Isi mono 14px di `--surface-recessed`, prompt `$` berwarna `--accent-ember` hanya jika latarnya `--bg-void`; selain itu `--moon-cream`.
- Tampilkan keluaran asli dari CLI, bukan teks karangan.

### 6.11 Footer

Latar `--bg-void`, garis atas `--hairline`, padding 48px. Baris meta mono 12px `--text-muted`, dipisah `|`: versi, syarat sistem, perintah instal. Isi dengan data rilis asli.

---

## 7. Imagery & Iconography

- Ilustrasi ronin hanya di hero. Section lain mengandalkan tipografi dan mockup produk.
- Format WebP/AVIF, sediakan 1920px dan 960px, target di bawah 300 KB, `fetchpriority="high"`.
- Di layar potret, atur `object-position` agar siluet dan bulan tetap terlihat.
- Ikon garis tunggal (misalnya Lucide), 16–24px, stroke 1.5px, warna `--text-secondary`.
- Tanpa foto stok atau emoji sebagai ikon.

---

## 8. Motion & Interaction

| Interaksi           | Durasi             | Easing                       |
| ------------------- | ------------------ | ---------------------------- |
| Hover warna/border  | 150ms              | ease-out                     |
| Dropdown buka/tutup | 180ms              | `cubic-bezier(0.2, 0, 0, 1)` |
| Transisi navbar     | 240ms              | ease-out                     |
| Masuknya teks hero  | 400ms, sekali saja | ease-out                     |

- Animasikan hanya `opacity` dan `transform`, serta warna untuk hover.
- Hormati `prefers-reduced-motion: reduce`.
- Focus ring: `outline: 2px solid var(--moon-cream); outline-offset: 2px;`.

---

## 9. Responsive

| Breakpoint   | Penyesuaian                                                                                    |
| ------------ | ---------------------------------------------------------------------------------------------- |
| `< 640px`    | Menu menjadi tombol, grid 1 kolom, pill CLI selebar layar, subjudul boleh lebih dari dua baris |
| `640–1023px` | Grid 2 kolom, menu tetap dalam tombol                                                          |
| `≥ 1024px`   | Navbar penuh, grid 3 kolom                                                                     |

---

## 10. Do's and Don'ts

### Do

- Pakai `--bg-void` sebagai satu-satunya canvas.
- Pertahankan scrim di belakang teks hero.
- Pakai `--shadow-key` pada kartu dan panel.
- Pakai satu tombol primary per section.
- Ikuti grid 8px.

### Don't

- Jangan memakai gradien ungu atau biru.
- Jangan memakai crimson untuk paragraf atau link kecil.
- Jangan menambah warna aksen baru.
- Jangan memberi drop shadow besar pada kartu.
- Jangan memakai `backdrop-filter` pada kartu konten.
- Jangan mengarang angka, versi, testimoni, atau keluaran terminal.

---

## 11. CSS Custom Properties

```css
:root {
  --bg-void: #0b070c;
  --accent-crimson: #b82532;
  --accent-ember: #d94b43;
  --surface-slate: #233044;
  --moon-cream: #f3dfc1;
  --text-primary: #ffffff;
  --text-secondary: rgba(255, 255, 255, 0.86);
  --glass-bg: rgba(255, 255, 255, 0.14);
  --glass-border: rgba(255, 255, 255, 0.32);

  --surface-card: #140e16;
  --surface-recessed: #1c141e;
  --surface-tint: #2a0f16;
  --text-muted: rgba(255, 255, 255, 0.64);
  --hairline: rgba(255, 255, 255, 0.12);

  --font-display: "Plus Jakarta Sans", "Inter", system-ui, sans-serif;
  --font-sans: "Inter", system-ui, -apple-system, sans-serif;
  --font-mono: "Geist Mono", "JetBrains Mono", ui-monospace, monospace;

  --space-1: 8px;
  --space-2: 16px;
  --space-3: 24px;
  --space-4: 32px;
  --space-5: 40px;
  --space-6: 48px;
  --space-8: 64px;
  --space-10: 80px;
  --space-12: 96px;
  --space-15: 120px;

  --radius-badge: 6px;
  --radius-control: 8px;
  --radius-card: 16px;
  --radius-panel: 20px;
  --radius-pill: 9999px;

  --shadow-key:
    inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 0 0 1px var(--hairline),
    inset 0 -1px 0 rgba(0, 0, 0, 0.2);
  --shadow-key-hover:
    inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.25),
    inset 0 -1px 0 rgba(0, 0, 0, 0.2);
  --shadow-button: 0 4px 4px rgba(0, 0, 0, 0.25);
  --shadow-overlay: 0 4px 40px 8px rgba(0, 0, 0, 0.4);

  --page-max-width: 1200px;
}
```

---

## 12. Agent Prompt Guide

**Instruksi umum:** baca seluruh DESIGN.md sebelum menulis UI. Pakai token, jangan menulis hex langsung di komponen. Jika sebuah kebutuhan tidak diatur di sini, tanyakan dulu.

1. **Hero:** "Bangun hero `100svh` sesuai 5.2 dengan scrim 6.2, `h1` token `display`, dan command pill 6.3 yang benar-benar menyalin."
2. **Navbar:** "Bangun navbar 6.1 dengan dropdown 6.5, dapat dipakai penuh dengan keyboard."
3. **Rules:** "Bangun section Rules memakai Rule Row 6.6 dari data JSON, tanpa kartu."
4. **Skills:** "Bangun grid Feature Card 6.7 dengan `--shadow-key`, 3/2/1 kolom."
5. **Docs:** "Bangun quick start dengan Terminal Mockup 6.10 memakai keluaran CLI yang saya berikan."

### Checklist sebelum selesai

- [ ] Teks hero terbaca di atas bulan pada lebar 360px, 768px, dan 1920px
- [ ] Semua elemen interaktif punya focus ring
- [ ] Dropdown bisa dibuka, dijelajahi, dan ditutup dengan keyboard
- [ ] Tombol salin berfungsi dan memberi umpan balik
- [ ] Tidak ada warna di luar token
- [ ] `prefers-reduced-motion` dihormati
