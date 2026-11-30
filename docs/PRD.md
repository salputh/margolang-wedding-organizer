# Margolang Organizer · Product Requirements Document

Versi 0.1 · 30 November 2026 · Draft untuk review

## Tujuan

Membuat company profile satu halaman bagi calon pengantin yang ingin memahami layanan Margolang Organizer di Medan, melihat contoh acara, dan memulai konsultasi melalui WhatsApp. Halaman ini juga dapat dibagikan dari bio Instagram dan profil Google Maps setelah domain resmi tersedia.

**Alur utama** — Buka halaman di ponsel → lihat contoh acara → pahami layanan dan cara kerja → buka WhatsApp untuk konsultasi.

| Pengguna | Kebutuhan |
| --- | --- |
| Calon pengantin atau keluarga | Melihat gaya acara dan peran Margolang, memahami cara mendapatkan layanan, lalu menghubungi tim. |
| Tim Margolang | Menerima percakapan awal yang bisa memuat tanggal, kota atau venue, dan estimasi tamu. |
| Pengelola situs | Mengganti fakta bisnis, foto dan kartu portofolio dari sumber konten yang jelas. Asumsi MVP adalah tim pengembang mengurus pembaruan. |

## Ruang lingkup MVP

Satu halaman berbahasa Indonesia dengan urutan **hero → portofolio → layanan → cara kerja → tentang tim → ulasan → kontak**. Navigasi menggunakan tautan ke bagian halaman. CTA utama berbunyi **Konsultasi Gratis via WhatsApp**, sesuai penawaran yang tercatat di bio saat riset. Isi setiap bagian dan kriteria penerimaannya ada di [FEATURES.md](FEATURES.md).

CMS, dashboard, database lead, formulir server, ketersediaan tanggal, booking, pembayaran, halaman detail pernikahan, dan feed Instagram otomatis berada di backlog setelah MVP. Jika tim Margolang ingin menerbitkan konten sendiri, validasi dahulu alur editorial dan frekuensi pembaruan sebelum memilih CMS.

## Kebutuhan kualitas

| ID | Kebutuhan | Verifikasi |
| --- | --- | --- |
| NFR-01 | Halaman bisa digunakan pada layar 360, 768, dan 1440 px tanpa scroll horizontal. | Cek tiga viewport. Pastikan teks, navigasi, galeri dan CTA terbaca. |
| NFR-02 | Navigasi dan CTA dapat diakses dengan keyboard, fokus terlihat, heading berurutan dan foto informatif punya alt text. Kontras teks memenuhi WCAG AA. | Uji Tab, Shift+Tab, Enter, dan cek kontras pasangan warna utama. |
| NFR-03 | Foto responsif dan dimensi gambar dicadangkan agar layout stabil. Foto hero diprioritaskan dan foto galeri di bawah lipatan dimuat secara lazy. | Periksa HTML build, permintaan gambar, dan layout pada viewport ponsel. |
| NFR-04 | Seluruh informasi inti tersedia di HTML statis. Navigasi inti dan tautan kontak berfungsi dengan JavaScript nonaktif. | Buka build produksi dengan JavaScript dinonaktifkan. |
| NFR-05 | Metadata inti menggunakan nama serta deskripsi situs yang faktual. URL kanonik dan sitemap memakai domain produksi ketika sudah ditetapkan. | Periksa title, description, og:title, og:description, canonical dan sitemap sesuai tahap rilis. |
| NFR-06 | Data konsultasi diarahkan ke WhatsApp. Situs MVP tidak menyimpan atau meminta email, nomor pengunjung, ataupun data pribadi melalui formulir. | Cek DOM dan network. Pembukaan tautan WhatsApp tidak mengirim pesan otomatis. |

## Tolok ukur dan penerimaan

- Dalam uji penerimaan, calon pengantin harus bisa menemukan contoh acara, memahami layanan inti, dan membuka percakapan ke nomor bisnis dalam alur yang sama.
- Setelah rilis, indikator awal yang berguna adalah klik CTA dan jumlah percakapan konsultasi yang dilaporkan tim. Klik tidak menunjukkan pesan terkirim. Pengukuran klik melalui analytics bisa ditambahkan jika disetujui. Target angka ditentukan setelah ada data dasar.
- Hasil preview dapat ditinjau sebelum aset lengkap. Untuk rilis MVP, siapkan tiga acara dengan bukti peran Margolang dan penggunaan foto yang disetujui, logo atau wordmark yang diterima, serta copy layanan dan kontak yang ditinjau.

## Keputusan konten sebelum rilis

| Topik | Keputusan sementara |
| --- | --- |
| Kandidat acara | Resepsi adat Jawa, pernikahan indoor yang mencantumkan Asrama Haji Medan, dan unggahan outdoor Alaman Raya. Konfirmasi peran, venue, kredit, nama, dan izin tayang. |
| Alamat dan kunjungan | Tampilkan basis Medan. Alamat, jam konsultasi, dan petunjuk kunjungan menyusul setelah pin kantor baru dikonfirmasi. |
| Paket dan layanan | Wedding Planning dan Wedding Organizer untuk draf. Harga, detail paket, layanan tambahan, dan cakupan luar Medan menunggu tim. |
| Ulasan | Catatan riset menunjukkan 4,9 dari 46 ulasan. Verifikasi kembali menjelang rilis dan catat tanggal cek. Kutipan hanya dari materi yang boleh ditayangkan. |
| Domain dan deploy | Gunakan target yang dipilih pengelola. Jangan memasukkan domain tebakan pada metadata produksi. |

Sumber proyek · [Brief-Konten-Margolang-Organizer.md](https://chatgpt.com/library?file_id=libfile_d8ec524d1d5c819194b44389a2f40263&account_id=personal) · [Instagram](https://www.instagram.com/margolang_organizer/) · [Google Maps](https://maps.app.goo.gl/9y67Td5EJrWPr4tWA)
