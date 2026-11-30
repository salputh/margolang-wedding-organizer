# Margolang Organizer · Arsitektur teknis

Status · Usulan berdasarkan starter Astro yang sudah berjalan di Mac pengguna. Struktur aktual dan lockfile perlu diperiksa saat source tersedia.

## Keputusan desain

| Area | Pilihan | Alasan |
| --- | --- | --- |
| Rendering | Astro static | Seluruh konten MVP tersedia saat build dan bisa dilayani sebagai HTML, CSS, dan aset statis. |
| Styling | Tailwind CSS 4 melalui plugin Vite resmi | Konsisten dengan setup yang sudah dibahas. Token desain seperti warna, font dan spacing dasar diletakkan di satu CSS global. |
| Bahasa | TypeScript strict untuk data dan props | Membantu menjaga struktur kartu acara dan menghindari duplikasi info bisnis. |
| Konten | Data TypeScript lokal | Jumlah bagian kecil dan pembaruan diasumsikan dikelola pengembang. Perubahan konten masuk Git dan memicu build ulang. |
| Media | File asli terpilih di src/assets dan komponen Astro Image atau Picture | Optimasi gambar saat build, alt text, dimensi eksplisit, dan pilihan foto sesuai viewport. |
| Interaksi | HTML, CSS dan skrip browser seperlunya | Tautan navigasi, layanan, ulasan, dan WhatsApp bekerja tanpa runtime klien. |
| Hosting | Static hosting yang ditentukan saat rilis | Deploy direktori dist. Domain publik menjadi sumber canonical, sitemap dan URL Open Graph yang membutuhkan origin. |
| Integrasi | Tautan ke WhatsApp, Google Maps dan Instagram | Alur inti tidak membutuhkan panggilan API pihak ketiga saat halaman dimuat. |

## Alur build dan kunjungan

```mermaid
flowchart TD
    B["Data bisnis dan portofolio"] --> A["Build Astro"]
    F["Foto yang disetujui"] --> A
    A --> D["HTML, CSS dan gambar di dist"]
    D --> H["Hosting statis"]
    H --> U["Browser pengunjung"]
    U --> W["WhatsApp"]
    U --> M["Google Maps / Instagram"]
```

## Struktur sumber usulan

```text
AGENTS.md
docs/
  PRD.md
  ARCHITECTURE.md
  FEATURES.md
src/
  pages/index.astro
  layouts/BaseLayout.astro
  components/
    Header.astro
    Hero.astro
    PortfolioGrid.astro
    Contact.astro
  assets/portfolio/
  data/site.ts
  data/portfolio.ts
  styles/global.css
astro.config.mjs
tsconfig.json
```

Home menyusun bagian halaman. Layout menangani atribut lang, metadata, CSS global, dan kerangka HTML. Komponen menerima data melalui props ketika perlu digunakan ulang. Layanan atau cara kerja dapat mulai sebagai markup di home dan dipisahkan ketika keterbacaan membaik.

| Data | Kontrak awal |
| --- | --- |
| site.ts | name, city, whatsappNumber, whatsappMessage, instagramUrl, reviewsUrl. Rating opsional berbentuk value, count, checkedOn. Informasi kantor opsional berbentuk address, mapsUrl dan hours bila masing-masing datanya tersedia dan terkonfirmasi. |
| portfolio.ts | Urutan array menentukan urutan tampilan. Item memuat id stabil, title, summary, sourceUrl dan foto terpilih. Setiap foto punya src hasil import, alt dan kredit bila diperlukan. Venue, tahun acara, dan nama pasangan bersifat opsional. |
| Media | Foto hero dan portofolio masuk ke src/assets. Aset yang tidak perlu diproses, seperti favicon final, dapat masuk public. Metadata izin disimpan dalam catatan internal dan tidak perlu ikut ke halaman publik. |

Bangun URL WhatsApp dari nomor dan pesan terpusat. Render data bisnis, galeri, dan metadata saat build. Jika domain belum dipilih, gunakan konfigurasi preview dan hilangkan canonical absolut yang membutuhkan domain produksi.

## Operasi

1. Pakai package manager dan lockfile repo yang sudah ada. Untuk npm dengan lockfile, instalasi ulang menggunakan npm ci. Saat menambah dependensi, perbarui lockfile bersama package.json.
2. Gunakan npm run dev untuk pengembangan, npm run check untuk pengecekan Astro/TypeScript, npm run build untuk menghasilkan dist, serta npm run preview untuk meninjau hasil produksi secara lokal. Sesuaikan dengan skrip aktual repo.
3. Periksa alur navigasi, WhatsApp, gambar, metadata dan layout pada hasil build. Setelah domain dipilih, pasang site dan sitemap sesuai kebutuhan rilis.
4. Unggah isi dist ke hosting statis yang disetujui. Simpan referensi commit rilis agar pengelola bisa membangun dan memasang ulang versi sebelumnya bila diperlukan.

Referensi · [Konfigurasi Astro](https://docs.astro.build/en/reference/configuration-reference/) · [Tailwind 4 di Astro](https://docs.astro.build/en/guides/styling/#tailwind) · [Optimasi gambar](https://docs.astro.build/en/guides/images/) · [Sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
