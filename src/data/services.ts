import type { ImageMetadata } from 'astro';
import layananWeddingOrganizer from '../assets/layanan-wedding-organizer.webp';
import layananWeddingPlanning from '../assets/layanan-wedding-planning.webp';

export interface ServiceItem {
	slug: string;
	name: string;
	shortLabel: string;
	image: ImageMetadata;
	imageAlt: string;
	summary: string;
	description: string;
	idealFor: string;
	scopePoints: readonly string[];
	processNotes: readonly string[];
	pricingStatus: string;
	whatsappPrompt: string;
}

export interface ServiceComparisonRow {
	aspect: string;
	planning: string;
	organizer: string;
}

export const services: readonly ServiceItem[] = [
	{
		slug: 'wedding-planning',
		name: 'Wedding Planning',
		shortLabel: 'Pendampingan Sejak Tahap Awal',
		image: layananWeddingPlanning,
		imageAlt: 'Pasangan pada rangkaian lamaran dan persiapan seserahan dengan penataan kotak hantaran dan dekorasi bunga',
		summary:
			'Pendampingan perencanaan pernikahan mulai dari pemetaan konsep, daftar kebutuhan, hingga kesiapan menuju hari acara.',
		description:
			'Ditujukan bagi calon pengantin dan keluarga yang membutuhkan pendampingan terstruktur sejak tahap persiapan awal agar setiap keputusan acara selaras dengan prioritas dan waktu yang tersedia.',
		idealFor:
			'Calon pengantin yang memulai persiapan dari awal atau membutuhkan arahan penyusunan jadwal dan kebutuhan vendor.',
		scopePoints: [
			'Diskusi gambaran konsep, format acara, dan prioritas keluarga',
			'Penyusunan daftar kebutuhan persiapan dan linimasa bertahap',
			'Pendampingan penjadwalan dan koordinasi teknis bersama vendor terpilih',
			'Penyusunan panduan susunan acara menuju hari pelaksanaan',
		],
		processNotes: [
			'Cakupan detail paket, jumlah personel, serta ketersediaan layanan luar kota Medan dikonfirmasi langsung saat konsultasi bersama tim.',
			'Rincian biaya tidak ditampilkan otomatis di situs sebelum paket final disetujui tim Margolang Organizer.',
		],
		pricingStatus: 'Detail paket & estimasi biaya dikonfirmasi tim saat konsultasi',
		whatsappPrompt: [
			'Halo Margolang Organizer, saya ingin berkonsultasi mengenai layanan Wedding Planning.',
			'',
			'Gambaran awal (opsional):',
			'- Perkiraan tanggal acara:',
			'- Lokasi atau venue:',
			'- Estimasi jumlah tamu:',
		].join('\n'),
	},
	{
		slug: 'wedding-organizer',
		name: 'Wedding Organizer',
		shortLabel: 'Koordinasi Hari Pelaksanaan',
		image: layananWeddingOrganizer,
		imageAlt: 'Tim kru Margolang Organizer bersama pengisi acara adat mengawal jalannya resepsi pernikahan di pelaminan',
		summary:
			'Koordinasi teknis dan pengawalan rangkaian acara pada hari pernikahan agar pengantin dan keluarga fokus menikmati momen.',
		description:
			'Berfokus pada penyatuan koordinasi menjelang acara dan pengendalian jalannya rundown di lokasi, sehingga setiap prosesi dan transisi vendor berlangsung tertib.',
		idealFor:
			'Calon pengantin yang sudah memiliki rancangan atau vendor utama dan membutuhkan tim pengawal eksekusi di hari pernikahan.',
		scopePoints: [
			'Review susunan acara dan kebutuhan teknis sebelum hari pelaksanaan',
			'Rapat koordinasi bersama pihak keluarga dan vendor yang terlibat',
			'Pengaturan alur prosesi, waktu tampil, dan transisi acara di hari-H',
			'Pendampingan langsung bagi pengantin dan keluarga inti selama acara berlangsung',
		],
		processNotes: [
			'Jumlah kru hari-H, durasi pendampingan, dan cakupan luar kota Medan menyesuaikan konfirmasi tim sesuai skala acara.',
			'Estimasi biaya dibagikan langsung melalui konsultasi WhatsApp setelah gambaran acara diterima.',
		],
		pricingStatus: 'Detail paket & estimasi biaya dikonfirmasi tim saat konsultasi',
		whatsappPrompt: [
			'Halo Margolang Organizer, saya ingin berkonsultasi mengenai layanan Wedding Organizer.',
			'',
			'Gambaran awal (opsional):',
			'- Tanggal acara:',
			'- Lokasi atau venue:',
			'- Estimasi jumlah tamu:',
		].join('\n'),
	},
];

export const serviceComparison: readonly ServiceComparisonRow[] = [
	{
		aspect: 'Fokus utama',
		planning: 'Pendampingan perencanaan sejak tahap awal persiapan',
		organizer: 'Koordinasi teknis menjelang dan saat hari pelaksanaan',
	},
	{
		aspect: 'Kondisi kesiapan',
		planning: 'Cocok bila konsep, jadwal, atau kebutuhan vendor masih disusun',
		organizer: 'Cocok bila vendor utama sudah mulai terkumpul dan perlu tim hari-H',
	},
	{
		aspect: 'Alur kerja',
		planning: 'Pemetaan kebutuhan, penjadwalan bertahap, hingga koordinasi hari-H',
		organizer: 'Technical meeting, penyelarasan rundown, dan eksekusi di lokasi',
	},
	{
		aspect: 'Informasi biaya & cakupan luar Medan',
		planning: 'Dikonfirmasi tim sesuai kebutuhan dan lokasi acara',
		organizer: 'Dikonfirmasi tim sesuai kebutuhan dan lokasi acara',
	},
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
	return services.find((item) => item.slug === slug);
}
