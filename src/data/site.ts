export interface NavItem {
	label: string;
	href: string;
}

export interface BusinessRating {
	value: number;
	count: number;
	checkedOn: string;
}

export interface OfficeInfo {
	address?: string;
	mapsUrl?: string;
	hours?: string;
}

export interface PillarItem {
	id: string;
	title: string;
	titleAccent: string;
	description: string;
	icon: 'compass' | 'users' | 'clipboard' | 'heart';
}

export interface WorkflowStep {
	step: string;
	title: string;
	description: string;
}

export interface SiteConfig {
	name: string;
	tagline: string;
	city: string;
	description: string;
	whatsappNumber: string;
	whatsappDisplay: string;
	whatsappMessage: string;
	instagramHandle: string;
	instagramUrl: string;
	reviewsUrl: string;
	navItems: readonly NavItem[];
	pillars: readonly PillarItem[];
	workflowSteps: readonly WorkflowStep[];
	rating?: BusinessRating;
	office?: OfficeInfo;
}

export const site: SiteConfig = {
	name: 'Margolang Organizer',
	tagline: 'Wedding Planner & Organizer di Medan',
	city: 'Medan',
	description:
		'Margolang Organizer adalah wedding planner dan wedding organizer di Medan. Jelajahi layanan, alur kerja, portofolio, dan mulai konsultasi gratis melalui WhatsApp.',
	whatsappNumber: '6285275342902',
	whatsappDisplay: '+62 852-7534-2902',
	whatsappMessage: [
		'Halo Margolang Organizer, saya ingin konsultasi gratis mengenai rencana pernikahan.',
		'',
		'Jika sudah ada gambaran (opsional):',
		'- Tanggal acara:',
		'- Lokasi atau venue:',
		'- Estimasi jumlah tamu:',
	].join('\n'),
	instagramHandle: '@margolang_organizer',
	instagramUrl: 'https://www.instagram.com/margolang_organizer/',
	reviewsUrl: 'https://maps.app.goo.gl/9y67Td5EJrWPr4tWA',
	navItems: [
		{ label: 'Beranda', href: '/' },
		{ label: 'Tentang', href: '/tentang' },
		{ label: 'Layanan', href: '/layanan' },
		{ label: 'Portofolio', href: '/portofolio' },
		{ label: 'Galeri', href: '/galeri' },
		{ label: 'FAQ', href: '/faq' },
		{ label: 'Kontak', href: '/kontak' },
	],
	pillars: [
		{
			id: 'perencanaan',
			title: 'Perencanaan',
			titleAccent: 'yang terarah',
			description: 'Mewujudkan visi Anda dengan persiapan matang.',
			icon: 'compass',
		},
		{
			id: 'koordinasi-vendor',
			title: 'Koordinasi',
			titleAccent: 'yang harmonis',
			description: 'Menyatukan setiap vendor dalam satu tujuan.',
			icon: 'users',
		},
		{
			id: 'rundown-rapi',
			title: 'Rangkaian Acara',
			titleAccent: 'yang terjaga',
			description: 'Menjaga ketepatan waktu dan setiap detail prosesi.',
			icon: 'clipboard',
		},
		{
			id: 'pendampingan-keluarga',
			title: 'Pendampingan',
			titleAccent: 'sepenuh hati',
			description: 'Hadir untuk pengantin dan seluruh keluarga.',
			icon: 'heart',
		},
	],
	workflowSteps: [
		{
			step: '01',
			title: 'Konsultasi Awal',
			description: 'Mengenal cerita dan rencana pernikahan Anda.',
		},
		{
			step: '02',
			title: 'Perencanaan Pernikahan',
			description: 'Merancang kebutuhan sesuai visi dan preferensi Anda.',
		},
		{
			step: '03',
			title: 'Persiapan & Koordinasi',
			description: 'Menyelaraskan setiap detail bersama keluarga dan vendor.',
		},
		{
			step: '04',
			title: 'Hari Istimewa',
			description: 'Menjaga setiap prosesi berjalan dengan harmonis.',
		},
		{
			step: '05',
			title: 'Akhir yang Berkesan',
			description: 'Menutup rangkaian acara dengan penuh perhatian.',
		},
	],
	// Biarkan kosong sampai verifikasi rating dan konfirmasi pin kantor selesai:
	// rating: undefined,
	// office: undefined,
};

/**
 * Membangun tautan wa.me terpusat dengan pesan awal yang sudah di-encode.
 * Pengunjung tetap dapat membaca dan mengedit pesan di WhatsApp sebelum mengirim.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
	const message = customMessage ?? site.whatsappMessage;
	const encodedText = encodeURIComponent(message);
	return `https://wa.me/${site.whatsappNumber}?text=${encodedText}`;
}
