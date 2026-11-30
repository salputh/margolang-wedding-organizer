# AGENTS.md

## Tujuan proyek

Margolang Organizer adalah situs publik berbahasa Indonesia untuk memperlihatkan layanan dan portofolio wedding organizer di Medan dan mengarahkan calon pengantin ke konsultasi WhatsApp. Dokumentasi ini disiapkan untuk AI coding agent yang bekerja di repository.

## Konteks tugas

- Baca [PRD](docs/PRD.md) untuk tujuan, batas MVP, dan kebutuhan kualitas.
- Baca [Architecture](docs/ARCHITECTURE.md) sebelum mengubah konfigurasi build, model konten, atau integrasi.
- Pakai [Features](docs/FEATURES.md) sebagai sumber kriteria penerimaan. Cocokkan perubahan dengan ID fitur yang relevan.
- Periksa package.json, lockfile, astro.config dan struktur src sebelum mengedit. Ikuti versi dan konvensi yang sudah dipakai repo. Jika repo sudah punya AGENTS.md, gabungkan panduan ini dengan instruksi yang berlaku.

## Implementasi

- Gunakan Astro static, Tailwind 4, dan TypeScript. Pakai komponen Astro dan HTML semantik untuk konten utama. Tambahkan dependensi hanya untuk kebutuhan fitur yang jelas.
- Letakkan nomor WhatsApp, tautan sosial dan data bisnis pada sumber terpusat. Gunakan pesan WhatsApp yang di-encode dan pastikan tombol hanya membuka percakapan.
- Pakai aset asli yang sudah disetujui untuk build publik. Tampilkan materi contoh hanya pada preview dengan label jelas. Pertahankan kredit fotografer sesuai persetujuan.
- Pakai copy Bahasa Indonesia yang ringkas. Gunakan judul bagian dan label tombol yang informatif. Ambil fakta bisnis dari brief dan konfirmasi berikutnya. Untuk detail yang belum terverifikasi, biarkan opsional. Jangan membuat testimoni, harga, tanggal acara, klaim layanan, atau alamat kantor.
- Pertahankan navigasi dan CTA inti sebagai tautan yang bekerja tanpa JavaScript. Pastikan fokus terlihat dan foto informatif memiliki alt text.
- Ikuti scope tugas. Perubahan integrasi eksternal, repository tujuan, domain, serta publikasi situs mengikuti otorisasi pengguna pada tugas terkait.

## Alur kerja

1. Cocokkan permintaan dengan ID fitur dan periksa file yang sudah ada.
2. Implementasikan perubahan hingga berfungsi pada rute normal. Gunakan struktur yang sudah ada jika sesuai.
3. Jalankan skrip check dan build yang tersedia. Uji perubahan pada halaman hasil build, termasuk pada ponsel dan dengan keyboard jika UI berubah.
4. Laporkan fitur yang selesai, hasil cek, dan materi atau keputusan yang masih diperlukan. Sebutkan pengujian yang belum bisa dijalankan.

## Prompt tugas pertama

> Implementasikan tahap fondasi Margolang Organizer untuk FEAT-001, FEAT-002 dan CTA utama FEAT-008. Mulai dari starter Astro yang sudah ada. Susun layout dasar, identitas bisnis dan tautan WhatsApp di satu sumber, hero berbahasa Indonesia, serta navigasi menuju portofolio, layanan, dan kontak. Pastikan setiap anchor yang ditampilkan punya bagian tujuan yang terlihat. Gunakan aset yang sudah disetujui atau tampilkan hero tanpa foto. Jalankan check dan build, lalu uji navigasi serta tujuan CTA di preview. Catat file yang berubah, hasil pengecekan, dan materi yang masih menunggu konfirmasi.
