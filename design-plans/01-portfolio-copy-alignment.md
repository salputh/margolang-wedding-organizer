# Align Portfolio and Gallery Copy With Rendered Photography

Written against: unavailable (not a git repository)

## Evidence chain

- Surface: `/`, `/portofolio`, `/portofolio/[slug]`, and `/galeri` (`src/pages/index.astro`, `src/pages/portofolio/index.astro`, `src/pages/portofolio/[slug].astro`, `src/pages/galeri.astro`)
- Problem: `portfolioItems[0].summary` still states *"dan foto menunggu konfirmasi izin tayang"*, all three `portfolioItems` summaries begin with developer-template phrasing (*"Slot pratinjau untuk dokumentasi..."*), and `src/pages/portofolio/index.astro` still says *"Setiap kartu disiapkan untuk memuat foto resmi yang disetujui..."* even though all six photography assets in `src/assets/` are already wired into `coverPhoto.src` and `galleryPhotos` and rendered on screen.
- Design evidence: `docs/FEATURES.md` (`FEAT-003` — portfolio cards show approved photo, title, and a short description of Margolang's role while omitting unconfirmed venue/couple/credit fields) and `src/pages/index.astro` (L50-55, updated heading description).
- Owner: `src/data/portfolio.ts` and `src/pages/portofolio/index.astro`
- Scope and affected surfaces: `src/data/portfolio.ts` (`portfolioItems`, `galleryItems`) consumed by `src/components/PortfolioCard.astro`, `src/pages/index.astro`, `src/pages/portofolio/index.astro`, `src/pages/portofolio/[slug].astro`, and `src/pages/galeri.astro`.
- Uncertainty: none

## Design decision

Update `portfolioItems` summaries/role descriptions in `src/data/portfolio.ts` and the section intro copy in `src/pages/portofolio/index.astro` so they describe the wedding concepts (`Adat`, `Indoor`, `Outdoor`) and Margolang Organizer's coordination scope shown in the rendered photos, while preserving `isPreviewSlot: true`, `previewNote`, and omitted `venue`/`couple`/`year`/`credit` fields until official client confirmation (`FEAT-003`).

## Reuse

- `PortfolioItem` & `PortfolioPhoto` interfaces in `src/data/portfolio.ts`
- Exemplar: `src/pages/index.astro` (L50-55, `SectionHeading` copy pattern for portfolio concepts)

## Changes

1. `src/data/portfolio.ts`
   - Change: Rewrite `summary` (L56-57, L90-91, L118-119) and `roleDescription` (L58-59, L92-93, L120-121) for `resepsi-adat-jawa`, `pernikahan-indoor`, and `pernikahan-outdoor` to describe the wedding concept and coordination scope directly in natural Indonesian without claiming that photos are missing or using meta-template phrasing (*"Slot pratinjau..."* / *"Menunjukkan struktur penyajian..."*).
   - Preserve: `isPreviewSlot: true`, `previewNote`, `sourceUrl`, `coverPhoto`, `galleryPhotos`, and omitted unconfirmed `venue`/`couple`/`year`/`credit` fields (`FEAT-003`).
   - Verify: None of the `summary` or `roleDescription` strings on `/` (`PortfolioCard`), `/portofolio`, or `/portofolio/[slug]` claim photos are pending.
2. `src/pages/portofolio/index.astro`
   - Change: Update `SectionHeading` `description` (L34) from *"Setiap kartu disiapkan untuk memuat foto resmi yang disetujui..."* to match the live state (exemplar: `src/pages/index.astro` L54), explaining that three wedding concepts are presented while venue, couple, and photographer credit await confirmation.
   - Preserve: Progressive category filter buttons (`Semua`, `Adat`, `Indoor`, `Outdoor`), `PortfolioCard` grid, and `ConsultationBanner`.
   - Verify: `/portofolio` intro copy aligns with `/` and accurately reflects the rendered photography cards.

## Scope

- Inherit: `src/components/PortfolioCard.astro`, `src/pages/index.astro`, `src/pages/portofolio/index.astro`, `src/pages/portofolio/[slug].astro`, `src/pages/galeri.astro`
- Verify: All 3 portfolio cards on `/` and `/portofolio`, plus all 3 detail routes `/portofolio/resepsi-adat-jawa`, `/portofolio/pernikahan-indoor`, and `/portofolio/pernikahan-outdoor`
- Exclude: `src/pages/tentang.astro` team preview slots (`FEAT-006`, still legitimately awaiting team photos) and `venue`/`couple`/`credit` fields in `src/data/portfolio.ts`

## Validation

- Product: Visitor can read clear descriptions of Margolang Organizer's role across Adat, Indoor, and Outdoor weddings without contradictory claims about missing photos.
- Interface: Inspect `/`, `/portofolio`, `/portofolio/resepsi-adat-jawa`, `/portofolio/pernikahan-indoor`, `/portofolio/pernikahan-outdoor`, and `/galeri` at `360px`, `768px`, and `1440px` (with JS enabled and disabled).
- System: Confirm `PortfolioItem` shape remains unchanged and no duplicate data file is introduced.
- Repository: `ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp npm run check && ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp npm run build` → 0 errors, 0 warnings, 13 pages built cleanly.

## Stop conditions

- Stop if the client provides confirmed `venue`, `couple`, `year`, or `credit` values before execution (which would also transition `isPreviewSlot` to `false` under `FEAT-003`).

## Design documentation

- After acceptance and validation: none (already consistent with `docs/FEATURES.md` `FEAT-003`).
