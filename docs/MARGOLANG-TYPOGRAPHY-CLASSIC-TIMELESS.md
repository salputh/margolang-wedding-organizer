# Margolang Organizer — Typography Design System

**Document ID:** MWO-DS-TYPE-001  
**Version:** 1.0.0  
**Status:** Proposed baseline — ready for implementation review  
**Theme:** Classic Timeless  
**Scope:** Website Margolang Organizer (Astro), desktop, tablet, dan mobile  
**Language:** Bahasa Indonesia

---

## 1. Design direction

Classic Timeless adalah pendekatan tipografi yang menggabungkan karakter klasik Georgia dengan keterbacaan dan presisi Inter. Tujuannya adalah membangun kesan wedding brand yang bersih, elegan, mewah secara understated, hangat, dan profesional — tanpa terlihat seperti template luxury generik atau desain yang dihasilkan AI.

**Keputusan utama:** pertahankan layout editorial yang telah disukai. Refinement difokuskan pada tipografi, hierarki, copywriting, dan konsistensi penggunaan font. Tidak diperlukan redesign struktur halaman secara menyeluruh.

Prinsip desain:

- **Timeless:** gunakan bentuk huruf yang tidak bergantung pada tren visual.
- **Understated luxury:** kemewahan berasal dari proporsi, kualitas fotografi, ritme, dan whitespace, bukan ornamen berlebihan.
- **Clarity first:** informasi layanan dan navigasi tetap mudah dipahami.
- **Human voice:** gunakan bahasa natural, personal, dan tidak terlalu puitis.
- **Consistency:** satu sistem tipografi untuk seluruh halaman, bukan kombinasi font berbeda pada setiap section.

## 2. Font families

| Role | Primary font | Fallback | Weight | Penggunaan |
| --- | --- | --- | --- | --- |
| Display / heading | Georgia | `Times New Roman`, serif | 400, 700 jika benar-benar diperlukan | H1–H4, judul layanan, judul editorial |
| Body / UI | Inter | system-ui, -apple-system, BlinkMacSystemFont, `Segoe UI`, sans-serif | 400, 500, 600 | Paragraf, navigasi, CTA, FAQ, label, form |
| Wordmark konseptual | Georgia | serif | 400 | Tulisan Margolang |
| Wordmark descriptor | Inter | sans-serif | 500 | Tulisan ORGANIZER |

### 2.1 Georgia

Georgia dipilih karena bentuk serif klasik, proporsi yang cukup kokoh, dan keterbacaan yang baik. Ia memberikan karakter yang dewasa, familiar, dan tidak terlalu dekoratif.

- Gunakan Georgia Regular (400) sebagai default untuk heading.
- Georgia tidak memiliki native weight 500 atau 600 yang lazim tersedia pada instalasi sistem. Jangan mengandalkan weight tersebut untuk membangun hierarki.
- Georgia Bold (700) hanya digunakan jika diperlukan, misalnya penekanan editorial tertentu. Jangan menjadikannya default untuk semua heading.
- Italic hanya digunakan untuk kutipan atau penekanan yang memang relevan, bukan pola wajib baris kedua heading.

Georgia merupakan font sistem yang tersedia pada banyak perangkat, tetapi tidak dijamin tersedia pada semua platform. Jangan mendistribusikan file font Georgia tanpa hak lisensi yang sesuai. Jika Georgia tidak tersedia, fallback dapat mengubah metrik dan bentuk huruf; uji khususnya pada Android.

### 2.2 Inter

Inter adalah sans-serif utama untuk semua elemen fungsional. Karakternya bersih, netral, dan cocok untuk antarmuka digital.

- Regular 400: paragraf, deskripsi, informasi kontak.
- Medium 500: navigasi, label, text link, metadata penting.
- Semibold 600: tombol, pertanyaan FAQ, penekanan UI.
- Bold 700: opsional untuk kebutuhan penekanan kuat, tidak diperlukan dalam baseline.

Gunakan Inter variable (normal style) apabila tersedia. Untuk konsistensi dan performa, utamakan self-hosted WOFF2 atau package font yang sesuai dengan proyek. Simpan informasi lisensi bersama aset font yang didistribusikan.

Specimen: https://fonts.google.com/specimen/Inter

### 2.3 Wordmark

Wordmark konseptual menggunakan Georgia Regular dengan tulisan `Margolang` dan descriptor `ORGANIZER` menggunakan Inter Medium.

| Properti | Margolang | ORGANIZER |
| --- | --- | --- |
| Font | Georgia | Inter |
| Weight | 400 | 500 |
| Letter spacing | -0.025em | 0.42em |
| Line height | 1.05 | 1.2 |
| Case | Asli: Margolang | Uppercase |
| Ukuran acuan desktop | 44–52px | 10–12px |
| Ukuran acuan mobile | 34–40px | 9–10px |

Tracking yang lebar hanya menjadi pengecualian untuk descriptor wordmark, bukan label UI. Wordmark ini adalah konsep yang sebelumnya disukai, bukan persetujuan penggantian logo resmi. Jika logo resmi digunakan, pertahankan proporsi dan aturan brand asli.

## 3. Semantic typography scale

Ukuran berikut adalah baseline dalam CSS pixel pada root 16px; implementasi menggunakan rem dan clamp agar tetap mengikuti pengaturan ukuran teks pengguna. Ukuran desktop adalah target pada viewport lebar, bukan keharusan untuk semua layar.

| Token | Font | Weight | Mobile | Tablet | Desktop | Line height | Tracking |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `display` | Georgia | 400 | 40px | 56px | 72px | 1.08 | -0.035em |
| `page-title` | Georgia | 400 | 36px | 48px | 56px | 1.12 | -0.030em |
| `section-title` | Georgia | 400 | 30px | 38px | 44px | 1.18 | -0.025em |
| `subsection-title` | Georgia | 400 | 24px | 28px | 32px | 1.22 | -0.020em |
| `small-title` | Georgia | 400 | 21px | 23px | 24px | 1.30 | -0.010em |
| `body-lg` | Inter | 400 | 16px | 17px | 18px | 1.70 | 0 |
| `body` | Inter | 400 | 15px | 16px | 16px | 1.70 | 0 |
| `body-sm` | Inter | 400 | 14px | 14px | 14px | 1.65 | 0 |
| `label` | Inter | 500 | 13px | 13px | 13px | 1.50 | 0.01em |
| `nav` | Inter | 500 | 14px | 14px | 14px | 1.45 | 0 |
| `button` | Inter | 600 | 14px | 14px | 14px | 1.40 | 0 |
| `faq-question` | Inter | 500–600 | 16px | 17px | 18px | 1.50 | -0.01em |
| `caption` | Inter | 400 | 12px | 12px | 12px | 1.55 | 0 |
| `step-number` | Georgia | 400 | 32px | 36px | 40px | 1.10 | -0.02em |

Catatan: nilai tablet bersifat acuan; interpolasi fluid CSS dapat berbeda sedikit. Caption 12px hanya untuk informasi pelengkap, bukan informasi penting atau kontrol interaktif.

## 4. Typographic hierarchy

| HTML / component | Token | Aturan |
| --- | --- | --- |
| Homepage hero `h1` | `display` | Hanya satu headline utama; tidak dipakai di semua section |
| Inner page `h1` | `page-title` | Judul halaman jelas dan relevan |
| Section `h2` | `section-title` | Heading utama setiap section |
| Service title / `h3` | `subsection-title` | Judul layanan dan subbagian penting |
| Smaller `h4` | `small-title` | Judul konten tersier |
| FAQ trigger | `faq-question` | Inter agar pertanyaan panjang tetap mudah dipindai |
| Lead paragraph | `body-lg` | Pengantar hero atau brand story |
| Paragraph / FAQ answer | `body` | Konten umum |
| Helper text | `body-sm` | Petunjuk konsultasi dan informasi tambahan |
| Eyebrow / breadcrumb | `label` | Sentence case, tidak dekoratif |
| Navigation | `nav` | Konsisten pada desktop dan mobile |
| Button | `button` | Kata kerja yang jelas, weight 600 |
| Metadata / copyright | `caption` | Informasi nonutama |

Gunakan hierarki heading semantik berdasarkan struktur konten; jangan memilih `h1`–`h4` hanya demi ukuran visual. Satu H1 utama per halaman merupakan konvensi proyek ini. Jangan melompati tingkat heading tanpa alasan struktur yang jelas.

## 5. Typography usage rules

### 5.1 Heading

- Gunakan sentence case: `Setiap pernikahan memiliki cerita.`
- Judul boleh menggunakan dua atau tiga baris secara natural, tanpa memaksa baris kedua menjadi italic atau emas.
- Pertahankan satu warna teks dominan dalam satu heading.
- Hindari text-shadow, gradient text, outline text, dan forced line breaks untuk semua viewport.
- Gunakan tracking negatif yang ringan; jangan mengorbankan keterbacaan.
- Targetkan panjang judul yang ringkas. Nama layanan seperti Wedding Planning dan Wedding Organizer tetap dipertahankan.

### 5.2 Body text

- Gunakan Inter Regular dan line-height 1.65–1.75 untuk paragraf.
- Default rata kiri; jangan justify pada web karena spasi antarkata dapat menjadi tidak merata.
- Lebar baca yang disarankan: 50–70 karakter untuk paragraf panjang, lebih pendek untuk copy hero.
- Hindari paragraf panjang dalam card sempit. Ringkas tanpa menghapus informasi layanan penting.

### 5.3 Labels, navigation, CTA

- Gunakan Bahasa Indonesia sebagai default, kecuali nama layanan dan nama brand.
- Hindari all caps dan tracking lebar pada eyebrow. Contoh: `Tentang Margolang`, bukan `A B O U T  M A R G O L A N G`.
- CTA gunakan kalimat pendek yang menjelaskan tindakan. Contoh: `Konsultasi gratis via WhatsApp`.
- Text link harus terlihat sebagai link, dengan underline atau indikator visual yang jelas; jangan mengandalkan warna saja.
- Jangan memakai bold, uppercase, dan warna emas secara bersamaan tanpa kebutuhan hierarki.

### 5.4 Spacing and measure

| Relationship | Mobile | Desktop |
| --- | ---: | ---: |
| Eyebrow → heading | 12px | 16px |
| Heading → lead paragraph | 16px | 20px |
| Heading → body | 12px | 16px |
| Paragraph → paragraph | 16px | 20px |
| Body → CTA | 24px | 28–32px |
| FAQ question → answer | 12px | 16px |
| Caption → related content | 8px | 8px |

Jarak di atas adalah token relasi teks, bukan instruksi mengganti grid, padding section, atau layout yang sudah disukai.

## 6. Color and contrast

Palet ini mempertahankan arah visual sebelumnya, dengan penyesuaian warna teks emas untuk keterbacaan.

| Token | Hex | Penggunaan |
| --- | --- | --- |
| `ink` | `#211C17` | Heading dan body utama pada permukaan terang |
| `ivory` | `#F8F5EF` | Background terang dan teks utama pada gelap |
| `linen` | `#EFEAE1` | Background alternatif |
| `muted` | `#706A60` | Body sekunder pada permukaan terang |
| `gold-decorative` | `#947343` | Aksen visual dan garis dekoratif, bukan default teks kecil |
| `gold-text` | `#795C32` | Link dan label aksen pada ivory/linen |
| `champagne` | `#D5B985` | Aksen dan link pada background gelap |
| `muted-on-dark` | `#C6BEB2` | Body sekunder pada background espresso |
| `line` | `#D9CEBB` | Separator dekoratif pada background terang |

Gunakan target kontras minimum 4.5:1 untuk teks normal dan 3:1 untuk teks besar. Periksa pasangan warna aktual, termasuk hover/focus dan overlay foto; jangan menganggap warna yang terlihat mewah otomatis mudah dibaca. Garis yang berfungsi sebagai satu-satunya batas kontrol harus tetap terlihat jelas.

## 7. Application across pages

| Section / halaman | Heading direction | Body & UI | Catatan |
| --- | --- | --- | --- |
| Hero homepage | Georgia Regular 56–72px desktop | Inter 16–18px | Headline satu warna; fotografi tetap dominan |
| Value proposition | Georgia 21–24px | Inter 14–16px | Tanpa heading italic seragam |
| Layanan | Georgia 44px / 32px | Inter 16px | Nama layanan jelas; detail sebagai text link |
| Portofolio & galeri | Georgia 44px / 24px | Inter 14px | Foto sebagai fokus, caption minimal |
| Alur persiapan | Georgia 44px / 24px | Inter 15–16px | Nomor tahap Georgia Regular, bukan bold dekoratif |
| Tentang Kami | Georgia 44–56px | Inter 16–18px | Storytelling natural dan ringkas |
| FAQ | Georgia untuk heading section | Inter 16–18px pada pertanyaan, 15–16px jawaban | Prioritaskan scanning dan aksesibilitas |
| Kontak | Georgia 56px / 32px | Inter 16px | CTA WhatsApp jelas, informasi kontak sederhana |
| Final CTA | Georgia 44px | Inter 16px | Personal tetapi tidak terlalu puitis |
| Footer | Wordmark Georgia | Inter 13–14px | Navigasi dan kontak mudah dibaca |

## 8. Copywriting refinement examples

Contoh di bawah merupakan usulan copy; bukan klaim baru mengenai cakupan layanan Margolang.

| Sebelumnya | Classic Timeless |
| --- | --- |
| Pernikahan Impian, Dirangkai Sepenuh Hati. | Wedding planner & organizer di Medan |
| Pendampingan yang Tepat, Untuk Setiap Perjalanan. | Pendampingan sesuai kebutuhan pernikahan Anda |
| Setiap Langkah, Menuju Hari Istimewa. | Alur persiapan pernikahan |
| THE MARGOLANG EXPERIENCE | Pendekatan kami |
| Hadir untuk Anda, Di Setiap Momen. | Mengenal Margolang Organizer |
| FREQUENTLY ASKED QUESTIONS | Pertanyaan umum |
| Sebelum Kita Memulai. | Hal yang sering ditanyakan |
| Mari Merangkai Hari Istimewa Anda. | Mari bicarakan rencana pernikahan Anda. |
| Setiap Kisah Indah Berawal dari Percakapan. | Siap merencanakan pernikahan Anda? |
| LET'S BEGIN YOUR STORY | Konsultasi pernikahan |

Judul tidak harus selalu literal. Satu headline emosional pada hero dapat bekerja jika deskripsi layanan dan lokasi tetap jelas. Hindari mengulang formula copy yang sama di setiap section.

## 9. Astro implementation

### 9.1 Font installation

Contoh opsi self-host via Fontsource, jika proyek belum memiliki Inter:

```bash
npm install @fontsource-variable/inter
```

Import sekali dari layout root Astro yang digunakan seluruh halaman:

```astro
---
import '@fontsource-variable/inter';
import '../styles/typography.css';
---

<!-- Pertahankan markup, props, dan slot layout yang sudah ada. -->
```

Sesuaikan path dengan struktur proyek. Jika Inter sudah dimuat melalui mekanisme lain, gunakan mekanisme tersebut dan hindari duplicate font loading. Package variable ini umumnya menggunakan nama family `Inter Variable`; konfirmasi dari stylesheet package yang terpasang. Georgia cukup menggunakan system font stack.

### 9.2 Global typography tokens

Contoh file `src/styles/typography.css`. Integrasikan dengan design token existing dan jangan menduplikasi definisi yang telah ada.

```css
:root {
  /* Font families */
  --font-display: Georgia, 'Times New Roman', serif;
  --font-body: 'Inter Variable', Inter, system-ui, -apple-system,
    BlinkMacSystemFont, 'Segoe UI', sans-serif;

  /* Font weights */
  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  --fw-bold: 700;

  /* Fluid type scale */
  --fs-display: clamp(2.5rem, 1.5rem + 4vw, 4.5rem);
  --fs-page-title: clamp(2.25rem, 1.625rem + 2.5vw, 3.5rem);
  --fs-section-title: clamp(1.875rem, 1.4375rem + 1.75vw, 2.75rem);
  --fs-subsection-title: clamp(1.5rem, 1.25rem + 1vw, 2rem);
  --fs-small-title: clamp(1.3125rem, 1.21875rem + 0.375vw, 1.5rem);
  --fs-body-lg: clamp(1rem, 0.9375rem + 0.25vw, 1.125rem);
  --fs-body: clamp(0.9375rem, 0.90625rem + 0.125vw, 1rem);
  --fs-body-sm: 0.875rem;
  --fs-label: 0.8125rem;
  --fs-nav: 0.875rem;
  --fs-button: 0.875rem;
  --fs-faq-question: clamp(1rem, 0.9375rem + 0.25vw, 1.125rem);
  --fs-caption: 0.75rem;
  --fs-step-number: clamp(2rem, 1.75rem + 1vw, 2.5rem);

  /* Line heights */
  --lh-display: 1.08;
  --lh-page-title: 1.12;
  --lh-section-title: 1.18;
  --lh-subsection-title: 1.22;
  --lh-small-title: 1.30;
  --lh-body: 1.70;
  --lh-body-sm: 1.65;
  --lh-label: 1.50;
  --lh-nav: 1.45;
  --lh-button: 1.40;
  --lh-caption: 1.55;

  /* Letter spacing */
  --ls-display: -0.035em;
  --ls-page-title: -0.030em;
  --ls-section-title: -0.025em;
  --ls-subsection-title: -0.020em;
  --ls-small-title: -0.010em;
  --ls-label: 0.01em;
  --ls-normal: 0;

  /* Typography colors — map to existing project tokens if present */
  --type-ink: #211c17;
  --type-ivory: #f8f5ef;
  --type-linen: #efeae1;
  --type-muted: #706a60;
  --type-gold: #795c32;
  --type-gold-decorative: #947343;
  --type-champagne: #d5b985;
  --type-muted-on-dark: #c6beb2;
  --type-line: #d9cebb;

  /* Semantic text colors; inherited by section variants */
  --text-primary: var(--type-ink);
  --text-secondary: var(--type-muted);
  --text-accent: var(--type-gold);
}

html {
  font-size: 100%;
}

body {
  font-family: var(--font-body);
  font-size: var(--fs-body);
  font-weight: var(--fw-regular);
  line-height: var(--lh-body);
  color: var(--text-primary);
  font-optical-sizing: auto;
}

h1, h2, h3, h4, h5, h6,
.type-display, .type-page-title, .type-section-title,
.type-subsection-title, .type-small-title {
  font-family: var(--font-display);
  font-style: normal;
  font-weight: var(--fw-regular);
  color: var(--text-primary);
  text-transform: none;
  overflow-wrap: break-word;
}

h1, .type-page-title {
  font-size: var(--fs-page-title);
  line-height: var(--lh-page-title);
  letter-spacing: var(--ls-page-title);
}

.type-display {
  font-size: var(--fs-display);
  line-height: var(--lh-display);
  letter-spacing: var(--ls-display);
}

h2, .type-section-title {
  font-size: var(--fs-section-title);
  line-height: var(--lh-section-title);
  letter-spacing: var(--ls-section-title);
}

h3, .type-subsection-title {
  font-size: var(--fs-subsection-title);
  line-height: var(--lh-subsection-title);
  letter-spacing: var(--ls-subsection-title);
}

h4, h5, h6, .type-small-title {
  font-size: var(--fs-small-title);
  line-height: var(--lh-small-title);
  letter-spacing: var(--ls-small-title);
}

.type-lead {
  font-size: var(--fs-body-lg);
  line-height: var(--lh-body);
  color: var(--text-secondary);
}

.type-body {
  font-size: var(--fs-body);
  line-height: var(--lh-body);
}

.type-body-sm {
  font-size: var(--fs-body-sm);
  line-height: var(--lh-body-sm);
}

.type-muted {
  color: var(--text-secondary);
}

.type-measure {
  max-inline-size: 65ch;
}

.type-eyebrow, .type-label, .type-breadcrumb {
  font-family: var(--font-body);
  font-size: var(--fs-label);
  font-weight: var(--fw-medium);
  line-height: var(--lh-label);
  letter-spacing: var(--ls-label);
  text-transform: none;
  font-style: normal;
  color: var(--text-secondary);
}

.type-nav {
  font-family: var(--font-body);
  font-size: var(--fs-nav);
  font-weight: var(--fw-medium);
  line-height: var(--lh-nav);
}

button, input, select, textarea {
  font: inherit;
}

.type-button {
  font-family: var(--font-body);
  font-size: var(--fs-button);
  font-weight: var(--fw-semibold);
  line-height: var(--lh-button);
  letter-spacing: var(--ls-normal);
  text-transform: none;
}

.type-faq-question {
  font-family: var(--font-body);
  font-size: var(--fs-faq-question);
  font-weight: var(--fw-medium);
  line-height: 1.5;
  letter-spacing: -0.01em;
  color: var(--text-primary);
  text-align: start;
}

.type-caption {
  font-family: var(--font-body);
  font-size: var(--fs-caption);
  font-weight: var(--fw-regular);
  line-height: var(--lh-caption);
  color: var(--text-secondary);
}

.type-step-number {
  font-family: var(--font-display);
  font-size: var(--fs-step-number);
  font-weight: var(--fw-regular);
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-variant-numeric: lining-nums tabular-nums;
  color: var(--text-accent);
}

.type-link {
  font-weight: var(--fw-medium);
  color: var(--text-accent);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.type-link:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

/* Apply to an existing dark section rather than introducing new sections. */
.theme-dark {
  --text-primary: var(--type-ivory);
  --text-secondary: var(--type-muted-on-dark);
  --text-accent: var(--type-champagne);
  color: var(--text-primary);
}

/* Optional concept wordmark; not the approved official logo. */
.wordmark-name {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(2.125rem, 1.5625rem + 2.25vw, 3.25rem);
  font-weight: var(--fw-regular);
  line-height: 1.05;
  letter-spacing: -0.025em;
}

.wordmark-descriptor {
  display: block;
  font-family: var(--font-body);
  font-size: clamp(0.625rem, 0.5625rem + 0.25vw, 0.75rem);
  font-weight: var(--fw-medium);
  line-height: 1.2;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  color: var(--text-accent);
}
```

Catatan implementasi:

- Gunakan class semantik untuk override visual, bukan mengganti struktur HTML heading.
- Jangan menimpa warna tombol existing dengan warna body; warna CTA ditentukan oleh komponen dan state-nya.
- Jangan menerapkan `text-wrap: balance` secara global. Jika diperlukan, terapkan hanya pada heading pendek dan periksa hasil responsive.
- CSS di atas tidak menyertakan layout, reset margin, atau styling accordion lengkap karena struktur existing harus dipertahankan.

### 9.3 Example component markup

```astro
<section aria-labelledby="services-heading">
  <p class="type-eyebrow">Layanan kami</p>
  <h2 id="services-heading">Pendampingan sesuai kebutuhan pernikahan Anda</h2>
  <p class="type-lead type-measure">
    Pilih pendampingan sejak persiapan awal atau koordinasi menjelang
    dan selama hari pernikahan.
  </p>
  <h3>Wedding Planning</h3>
  <p class="type-body type-muted">
    Pendampingan sejak tahap persiapan awal.
  </p>
  <!-- Pertahankan CTA dan route existing. -->
</section>
```

## 10. AI agent implementation instructions

Gunakan dokumen ini sebagai single source of truth untuk tipografi Margolang. Jika terdapat konflik dengan keputusan layout atau brand yang sudah disetujui, laporkan konflik sebelum mengganti keputusan tersebut.

### Required workflow

1. Audit global styles, font imports, design tokens, layout Astro, dan seluruh component-level typography.
2. Identifikasi penggunaan font lama (misalnya Cormorant Garamond dan Jost), italic dekoratif, uppercase eyebrow, serta hardcoded typography yang tidak konsisten.
3. Integrasikan Georgia + Inter sebagai font system tunggal. Reuse font loading yang sudah sesuai.
4. Terapkan semantic type scale pada seluruh halaman dan komponen reusable.
5. Hapus style tipografi yang bertentangan setelah memastikan tidak lagi dipakai; jangan menghapus font/aset milik logo resmi.
6. Pertahankan struktur grid, section order, navigation, CTA destinations, FAQ behavior, dan fungsi WhatsApp.
7. Lakukan review screenshot desktop, tablet, dan mobile serta periksa fallback Georgia.
8. Jalankan build, lint, dan test yang tersedia. Laporkan hasil aktual dan perubahan yang belum diverifikasi.

### Non-goals

- Tidak merombak layout editorial yang telah disukai pengguna.
- Tidak mengganti logo resmi tanpa persetujuan.
- Tidak menambahkan klaim, rating, harga, atau layanan yang tidak terverifikasi.
- Tidak menambahkan font family ketiga, gradient typography, atau animasi dekoratif.
- Tidak mengubah routing, mekanisme konsultasi, atau data bisnis demi perubahan visual.

## 11. Acceptance criteria and QA

### Visual consistency

- [ ] Seluruh heading utama menggunakan Georgia Regular atau fallback yang ditetapkan.
- [ ] Seluruh body dan UI menggunakan Inter dengan weight yang sesuai.
- [ ] Tidak ada pola sistematis heading dua warna, baris kedua italic, atau eyebrow uppercase dengan tracking lebar.
- [ ] Wordmark resmi tetap tidak berubah tanpa persetujuan.
- [ ] Layout dan fungsi existing tetap berjalan.
- [ ] Tidak ada judul yang terpotong, overlap, atau keluar container.

### Responsive and accessibility

- [ ] Review viewport 320, 375, 390, 768, 1024, 1440, dan 1920px.
- [ ] Review browser Chrome, Safari, dan Firefox; periksa setidaknya satu perangkat Android dan iOS jika tersedia.
- [ ] Tidak ada horizontal overflow akibat ukuran atau panjang heading.
- [ ] Teks tetap terbaca ketika zoom 200% dan ketika ukuran teks default browser diperbesar.
- [ ] Uji reflow pada lebar 320 CSS px tanpa scroll horizontal yang tidak diperlukan.
- [ ] Uji perubahan text spacing pengguna tanpa teks terpotong.
- [ ] Kontras teks normal minimal 4.5:1 dan teks besar minimal 3:1 pada warna aktual.
- [ ] CTA dan FAQ dapat digunakan dengan keyboard, memiliki focus state yang jelas, dan label yang dapat dipahami.
- [ ] Target sentuh kontrol utama minimal 44 × 44px sebagai baseline desain proyek, kecuali tautan inline dalam paragraf.
- [ ] Konten penting tidak hanya dibedakan melalui warna.

### Technical and performance

- [ ] Inter dimuat satu kali per mekanisme font loading, tanpa import duplikat.
- [ ] Tidak ada file Georgia yang didistribusikan tanpa lisensi yang sesuai.
- [ ] Fallback tetap tampil jika font web gagal dimuat; periksa perubahan line wrap dan layout shift.
- [ ] Periksa konfigurasi font-display yang digunakan oleh font loader; prioritaskan teks yang tetap terlihat selama loading.
- [ ] Tidak ada font lama yang dimuat tanpa kebutuhan.
- [ ] Build Astro berhasil dan tidak menghasilkan error baru.
- [ ] Tidak ada regresi pada navigasi, FAQ, CTA WhatsApp, dan halaman layanan.

## 12. Final design decision

**Classic Timeless = Georgia + Inter.**

Georgia membangun karakter klasik dan editorial. Inter menjaga keterbacaan, konsistensi, serta ketepatan antarmuka. Kemewahan Margolang harus datang dari kualitas komposisi, fotografi, dan perhatian pada detail, bukan dari tipografi yang terlalu dramatis.

**Implementation status:** dokumen ini merupakan spesifikasi desain yang siap digunakan sebagai baseline. Source code Astro, font loading aktual, logo resmi, screenshot hasil implementasi, dan hasil QA belum diperiksa dalam penyusunan dokumen ini. Nilai ukuran, spacing, dan weight ditetapkan sebagai rekomendasi teknis awal dan dapat disesuaikan berdasarkan hasil pengujian tanpa mengubah arah Classic Timeless.
