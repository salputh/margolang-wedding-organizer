import type { ImageMetadata } from 'astro';
import heroAdatJawaLandscape from '../assets/hero-adat-jawa-landscape.webp';
import heroAdatJawaPortrait from '../assets/hero-adat-jawa-portrait.webp';
import portofolioAdatJawa from '../assets/portofolio-adat-jawa.webp';
import portofolioAdatMandailing from '../assets/portofolio-adat-mandailing.webp';
import portofolioAdatPelaminan from '../assets/portofolio-adat-pelaminan.webp';
import portofolioIndoor from '../assets/portofolio-indoor.webp';
import portofolioIndoorKirab from '../assets/portofolio-indoor-kirab.webp';
import portofolioIndoorPastel from '../assets/portofolio-indoor-pastel.webp';
import portofolioIndoorPelaminan from '../assets/portofolio-indoor-pelaminan.webp';
import portofolioIndoorProsesi from '../assets/portofolio-indoor-prosesi.webp';
import portofolioOutdoor from '../assets/portofolio-outdoor.webp';
import portofolioOutdoorKru from '../assets/portofolio-outdoor-kru.webp';
import portofolioOutdoorTaman from '../assets/portofolio-outdoor-taman.webp';
import portofolioOutdoorTangga from '../assets/portofolio-outdoor-tangga.webp';

export type EventCategory = 'Adat' | 'Indoor' | 'Outdoor';

export interface PortfolioPhoto {
	src?: ImageMetadata;
	alt: string;
	caption: string;
	credit?: string;
	objectPosition?: string;
}

export interface PortfolioItem {
	id: string;
	slug: string;
	title: string;
	category: EventCategory;
	summary: string;
	roleDescription: string;
	sourceUrl: string;
	isPreviewSlot: boolean;
	previewNote: string;
	venue?: string;
	year?: string;
	couple?: string;
	credit?: string;
	coverPhoto: PortfolioPhoto;
	galleryPhotos: readonly PortfolioPhoto[];
}

export interface GalleryItem {
	id: string;
	title: string;
	category: EventCategory;
	portfolioSlug: string;
	isPreviewSlot: boolean;
	photo: PortfolioPhoto;
}

/**
 * Daftar portofolio mengikuti urutan array.
 * Catatan venue, nama pasangan, kredit fotografer, dan foto diisi setelah disetujui tayang.
 */
export const portfolioItems: readonly PortfolioItem[] = [
	{
		id: 'resepsi-adat-jawa',
		slug: 'resepsi-adat-jawa',
		title: 'Resepsi Adat Jawa',
		category: 'Adat',
		summary:
			'Pendampingan rangkaian prosesi adat Jawa dan resepsi keluarga agar setiap tahapan berjalan tertib dan selaras.',
		roleDescription:
			'Tim mengoordinasikan urutan prosesi adat, pendampingan keluarga inti, dan sinkronisasi waktu bersama perias, pembawa acara, serta dokumentasi.',
		sourceUrl: 'https://www.instagram.com/margolang_organizer/p/DL6hLlVpXQx/',
		isPreviewSlot: true,
		previewNote:
			'Kandidat acara tahap pratinjau — detail lokasi, nama pasangan, dan kredit fotografer akan ditampilkan setelah dikonfirmasi tim.',
		coverPhoto: {
			src: portofolioAdatJawa,
			alt: 'Pasangan pengantin dalam busana adat Jawa beludru hitam-emas di pelaminan yang didampingi Margolang Organizer',
			caption: 'Momen resepsi pengantin adat Jawa di area pelaminan',
			objectPosition: 'object-[50%_22%]',
		},
		galleryPhotos: [
			{
				src: heroAdatJawaPortrait,
				alt: 'Potret pengantin mengenakan busana adat Jawa hitam-emas lengkap dengan ronce melati dan cunduk mentul',
				caption: 'Potret busana adat Jawa dan riasan pengantin sebelum prosesi',
				objectPosition: 'object-[50%_24%]',
			},
			{
				src: portofolioAdatPelaminan,
				alt: 'Pengantin adat Jawa duduk berdampingan di kursi pelaminan berhias rangkaian bunga dan lampu hangat',
				caption: 'Suasana pelaminan resepsi adat Jawa',
				objectPosition: 'object-[50%_24%]',
			},
			{
				src: heroAdatJawaLandscape,
				alt: 'Pasangan pengantin berbusana adat Jawa putih bergandengan tangan di depan dekorasi bunga pelaminan',
				caption: 'Prosesi akad dan resepsi adat Jawa bernuansa putih',
				objectPosition: 'object-[50%_22%]',
			},
			{
				src: portofolioAdatMandailing,
				alt: 'Pasangan pengantin dalam busana adat Mandailing lengkap dengan bulang emas dan ulos di pelaminan',
				caption: 'Dokumentasi rangkaian prosesi adat Mandailing',
				objectPosition: 'object-[50%_26%]',
			},
		],
	},
	{
		id: 'pernikahan-indoor',
		slug: 'pernikahan-indoor',
		title: 'Pernikahan Indoor',
		category: 'Indoor',
		summary:
			'Pengaturan alur tamu, rundown panggung, dan koordinasi teknis vendor untuk resepsi pernikahan di dalam gedung.',
		roleDescription:
			'Tim mengawal kesiapan ruang resepsi, alur penyambutan tamu, ketepatan rundown panggung, serta komunikasi lintas vendor di area gedung.',
		sourceUrl: 'https://www.instagram.com/margolang_organizer/p/DVxVw1Tj1Ls/',
		isPreviewSlot: true,
		previewNote:
			'Kandidat acara indoor (catatan kandidat lokasi di Medan menunggu konfirmasi) — detail venue, nama pasangan, dan kredit resmi dikonfirmasi sebelum rilis final.',
		coverPhoto: {
			src: portofolioIndoor,
			alt: 'Pasangan pengantin berdiri di pelaminan gedung indoor berhias rangkaian bunga putih dan kain ulos merah',
			caption: 'Momen resepsi pernikahan indoor bersama keluarga di pelaminan',
			objectPosition: 'object-[50%_24%]',
		},
		galleryPhotos: [
			{
				src: portofolioIndoorPelaminan,
				alt: 'Pengantin duduk dan berdiri serasi di pelaminan ruang resepsi indoor berlatar instalasi bunga putih-merah',
				caption: 'Penataan pelaminan dan pencahayaan ruang resepsi indoor',
				objectPosition: 'object-[50%_24%]',
			},
			{
				src: portofolioIndoorProsesi,
				alt: 'Prosesi adat di dalam gedung resepsi dengan pengantin mengenakan ulos dan busana merah marun',
				caption: 'Pendampingan prosesi adat di panggung resepsi indoor',
				objectPosition: 'object-[50%_26%]',
			},
			{
				src: portofolioIndoorKirab,
				alt: 'Pasangan pengantin berjalan beriringan melewati gerbang dedaunan dan bunga di dalam ruang resepsi gedung',
				caption: 'Kirab masuk pengantin melewati lorong tamu di area gedung',
				objectPosition: 'object-[50%_24%]',
			},
			{
				src: portofolioIndoorPastel,
				alt: 'Pengantin wanita berbusana putih duduk di pelaminan indoor berhias rangkaian bunga pastel',
				caption: 'Detail penataan pelaminan indoor bernuansa putih dan pastel',
				objectPosition: 'object-[50%_24%]',
			},
		],
	},
	{
		id: 'pernikahan-outdoor',
		slug: 'pernikahan-outdoor',
		title: 'Pernikahan Outdoor',
		category: 'Outdoor',
		summary:
			'Koordinasi waktu acara, tata letak area terbuka, dan kenyamanan tamu untuk pernikahan berkonsep taman atau ruang terbuka.',
		roleDescription:
			'Tim mengatur transisi waktu acara di ruang terbuka, penempatan area tamu dan pelaminan, serta kesiapan teknis vendor di lokasi.',
		sourceUrl: 'https://www.instagram.com/margolang_organizer/p/DGzvk5eJyfq/',
		isPreviewSlot: true,
		previewNote:
			'Kandidat acara outdoor — detail venue, nama pasangan, dan kredit resmi akan ditampilkan setelah disetujui.',
		coverPhoto: {
			src: portofolioOutdoor,
			alt: 'Pasangan pengantin berbusana akad putih di pelaminan outdoor berlatar pepohonan hijau, bunga ungu, dan lampu gantung',
			caption: 'Prosesi akad di area pelaminan outdoor berlatar taman hijau',
			objectPosition: 'object-[50%_22%]',
		},
		galleryPhotos: [
			{
				src: portofolioOutdoorTaman,
				alt: 'Pasangan pengantin bergandengan tangan di halaman taman terbuka berlatar pepohonan saat sore hari',
				caption: 'Sesi potret pasangan di area taman terbuka menjelang sore',
				objectPosition: 'object-[50%_38%]',
			},
			{
				src: portofolioOutdoorKru,
				alt: 'Pengantin berfoto bersama tim kru Margolang Organizer berseragam rompi di lokasi acara outdoor',
				caption: 'Tim koordinator Margolang Organizer mendampingi acara outdoor',
				objectPosition: 'object-[50%_32%]',
			},
			{
				src: portofolioOutdoorTangga,
				alt: 'Pasangan pengantin di tangga area luar ruangan dengan latar rindang pepohonan hijau',
				caption: 'Momen kebersamaan pengantin di area ruang terbuka',
				objectPosition: 'object-[50%_26%]',
			},
		],
	},
];

export const galleryItems: readonly GalleryItem[] = portfolioItems.flatMap((item) => [
	{
		id: `${item.id}-cover`,
		title: item.title,
		category: item.category,
		portfolioSlug: item.slug,
		isPreviewSlot: item.isPreviewSlot,
		photo: item.coverPhoto,
	},
	...item.galleryPhotos.map((photo, index) => ({
		id: `${item.id}-${index + 1}`,
		title: item.title,
		category: item.category,
		portfolioSlug: item.slug,
		isPreviewSlot: item.isPreviewSlot,
		photo,
	})),
]);

export function getPortfolioBySlug(slug: string): PortfolioItem | undefined {
	return portfolioItems.find((item) => item.slug === slug);
}
