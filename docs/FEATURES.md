# Margolang Organizer · Fitur dan kriteria penerimaan

P0 wajib untuk MVP. P1 dapat dikerjakan setelah alur kunjungan dan konsultasi berfungsi.

| ID | Prioritas | Fitur | Kriteria penerimaan |
| --- | --- | --- | --- |
| FEAT-001 | P0 | Header dan navigasi | Identitas tampil, tautan Portofolio, Layanan, dan Kontak menuju bagian yang sesuai. Tautan bisa digunakan di ponsel dan dengan keyboard. |
| FEAT-002 | P0 | Hero | Menyebut Wedding Planner & Organizer di Medan. CTA utama membuka WhatsApp. CTA sekunder menuju galeri. Foto hero memiliki alt text bila memberi informasi. |
| FEAT-003 | P0 | Portofolio | Rilis menampilkan tiga acara yang disetujui. Kartu memuat foto, judul, deskripsi singkat tentang peran Margolang, dan kredit sesuai kebutuhan. Venue dan nama pasangan hanya tampil bila terkonfirmasi dan layak dipublikasikan. Urutan kartu mengikuti data. |
| FEAT-004 | P0 | Layanan | Menjelaskan Wedding Planning dan Wedding Organizer dengan copy yang disetujui. Rincian harga atau paket menggunakan data aktif dari tim. |
| FEAT-005 | P0 | Cara kerja | Menampilkan urutan yang ditinjau tim, mulai dari konsultasi awal hingga koordinasi hari acara. Label dan urutan tetap dapat dipahami tanpa ikon. |
| FEAT-006 | P0 | Tentang Margolang | Memuat profil bisnis yang ringkas. Foto tim, peran dan riwayat diterbitkan setelah disetujui. |
| FEAT-007 | P0 | Ulasan | Ada jalan menuju listing Google Maps. Jika rating dan jumlah ulasan ditampilkan, angka mempunyai tanggal pengecekan. Bagian tetap bisa menampilkan tautan jika data angka belum siap. |
| FEAT-008 | P0 | Kontak dan konsultasi | Tombol pada hero dan kontak menggunakan nomor terpusat yang sama, 6285275342902. Pesan awal berhasil didekode dan dapat diedit sebelum dikirim. Footer memberi akses ke Instagram. Tautan kantor dan jam hanya muncul setelah konfirmasi pin. |
| FEAT-009 | P0 | Metadata dan rilis statis | Home punya satu H1, title, description dan Open Graph dasar. Canonical dan sitemap menuju domain final. Build menghasilkan halaman yang bisa dilayani static hosting. |
| FEAT-010 | P1 | Pembesar foto | Jika dibutuhkan, galeri memiliki kontrol buka dan tutup yang dapat dipakai dengan keyboard. Escape menutup dan fokus kembali ke pemicu. Kartu dan konteks acara tetap dapat dilihat tanpa JavaScript. |
| FEAT-011 | P1 | Ukur klik konsultasi | Jika analytics disepakati, catat klik tanpa isi pesan, nomor pengunjung, atau data calon pengantin. Bedakan sumber CTA seperti hero dan kontak. |

## Perilaku yang perlu dijaga

- Ketika materi foto belum tersedia, preview bisa menggunakan media contoh yang diberi label. Materi contoh tidak masuk build produksi sebagai dokumentasi Margolang.
- Jika belum ada venue, jam, harga, atau detail lain yang terkonfirmasi, komponen menghilangkan field tersebut dan tetap memberi jalur ke WhatsApp.
- CTA menggunakan URL wa.me dengan pesan yang di-encode. Draf pesan meminta tanggal, kota atau venue, dan estimasi tamu secara opsional di WhatsApp. Pengunjung tetap bisa mengirim pesan ketika rencana belum lengkap.
- Arahkan tautan ulasan ke listing bisnis. Beri label sesuai tujuan tautan. Petunjuk lokasi kantor memakai pin yang telah dikonfirmasi.

## Urutan pengerjaan

| Tahap | Pekerjaan | Bukti selesai |
| --- | --- | --- |
| 1 · Fondasi | Periksa starter, layout dasar, Tailwind, TypeScript, data bisnis, hero, CTA, dan anchor galeri. | FEAT-001, FEAT-002 dan jalur utama FEAT-008 berfungsi. Check dan build lulus. |
| 2 · Konten | Portofolio, layanan, proses, tentang, ulasan, dan kontak lengkap sesuai materi yang tersedia. | FEAT-003 sampai FEAT-008 dapat ditinjau pada ponsel dan desktop. Konten sementara tertandai di preview. |
| 3 · Rilis | Metadata, aset final, pemeriksaan aksesibilitas, tautan, dan preview produksi. | FEAT-009 serta NFR PRD diperiksa. Keputusan konten yang memengaruhi publikasi sudah ditinjau. |
