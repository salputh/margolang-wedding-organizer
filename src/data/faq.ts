export interface FaqItem {
	id: string;
	question: string;
	answer: string;
	category: 'Konsultasi' | 'Layanan' | 'Pelaksanaan';
}

export const faqItems: readonly FaqItem[] = [
	{
		id: 'mulai-konsultasi',
		category: 'Konsultasi',
		question: 'Bagaimana cara memulai konsultasi dengan Margolang Organizer?',
		answer:
			'Anda dapat langsung menekan tombol Konsultasi Gratis via WhatsApp. Tautan akan membuka draf pesan awal ke nomor resmi tim yang dapat Anda ubah atau lengkapi sebelum dikirim.',
	},
	{
		id: 'belum-ada-tanggal',
		category: 'Konsultasi',
		question: 'Apakah bisa berkonsultasi jika tanggal atau venue belum pasti?',
		answer:
			'Bisa. Detail seperti perkiraan tanggal, lokasi atau venue, serta estimasi jumlah tamu bersifat opsional. Konsultasi awal tetap dapat dimulai untuk memetakan kebutuhan persiapan.',
	},
	{
		id: 'beda-planning-organizer',
		category: 'Layanan',
		question: 'Apa perbedaan layanan Wedding Planning dan Wedding Organizer?',
		answer:
			'Wedding Planning mendampingi perencanaan sejak tahap awal persiapan hingga hari acara, sedangkan Wedding Organizer berfokus pada penyelarasan teknis menjelang acara dan koordinasi jalannya rangkaian acara di hari pernikahan.',
	},
	{
		id: 'info-harga-paket',
		category: 'Layanan',
		question: 'Di mana rincian paket dan harga layanan dapat diperoleh?',
		answer:
			'Rincian paket, harga, dan cakupan layanan luar kota Medan dibagikan langsung oleh tim melalui konsultasi WhatsApp sesuai skala serta kebutuhan acara Anda.',
	},
	{
		id: 'konsep-adat-indoor-outdoor',
		category: 'Pelaksanaan',
		question: 'Apakah Margolang Organizer mendampingi acara adat, indoor, maupun outdoor?',
		answer:
			'Ya, struktur pendampingan disiapkan untuk menyesuaikan susunan prosesi adat, acara di gedung indoor, maupun rangkaian pernikahan di area terbuka. Kebutuhan teknis spesifik dibahas saat konsultasi.',
	},
	{
		id: 'ulasan-kantor',
		category: 'Konsultasi',
		question: 'Di mana saya dapat melihat profil bisnis dan ulasan klien?',
		answer:
			'Anda dapat meninjau profil bisnis beserta ulasan langsung melalui tautan Google Maps resmi dan akun Instagram @margolang_organizer yang tersedia di situs ini.',
	},
];
