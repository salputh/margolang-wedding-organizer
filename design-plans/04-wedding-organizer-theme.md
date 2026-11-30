# Tailor Visual Theme and Editorial Layout to Margolang Wedding Organizer

Written against: unavailable (not a git repository)

## Evidence chain

- Surface: Global design tokens (`src/styles/global.css`, `src/layouts/BaseLayout.astro`), persistent chrome (`src/components/Header.astro`, `src/components/Footer.astro`, `src/components/PageBanner.astro`, `src/components/ConsultationBanner.astro`, `src/components/SectionHeading.astro`), and primary landing hero (`src/components/Hero.astro`, `src/pages/index.astro`)
- Problem: The site currently retains generic broadsheet/corporate starter chrome (explicitly noted in code comments as *ala Loveline*): dense 0px-radius boxed borders on every text block, a heavy double-bar desktop header with 7 top-level links, five copies of a generic Material-style heart SVG (`M12 21.35...`), a geometric `Poppins` body font, and an opaque white checklist card (`Hero.astro` L81-110) plus negative overlap (`index.astro` L26 `lg:-mt-10`) that obscure the newly added wedding couple hero photography (`hero-adat-jawa-landscape.webp` / `hero-adat-jawa-portrait.webp`).
- Design evidence:
  - Client photography in `src/assets/` (`hero-adat-jawa-landscape.webp`, `hero-adat-jawa-portrait.webp`, `portofolio-adat-jawa.webp`, `portofolio-indoor.webp`, `portofolio-outdoor.webp`, `detail-cincin-undangan.webp`), whose visual palette is deep charcoal velvet, warm pendopo wood, warm silk ivory, antique brass/gold embroidery, and garden greenery.
  - `docs/PRD.md` (`NFR-01` responsive 360/768/1440px, `NFR-02` WCAG AA contrast & keyboard focus, `NFR-03` eager hero / lazy below-the-fold images, `NFR-04` full static HTML functionality without JS) and `docs/FEATURES.md` (`FEAT-001`, `FEAT-002`, `FEAT-008`).
- Owner: `src/styles/global.css` (theme tokens), `src/layouts/BaseLayout.astro` (font loading), `src/components/Header.astro`, `src/components/Hero.astro`, `src/components/SectionHeading.astro`, `src/components/PageBanner.astro`, `src/components/ConsultationBanner.astro`, `src/components/Footer.astro`, `src/pages/index.astro`
- Scope and affected surfaces: All 13 generated routes inherit tokens from `global.css`/`BaseLayout.astro` and shared chrome from `Header`, `Footer`, `PageBanner`, `ConsultationBanner`, `SectionHeading`.
- Uncertainty: Confirm with client whether to keep all 7 nav links (`Beranda`, `Tentang`, `Layanan`, `Portofolio`, `Galeri`, `FAQ`, `Kontak`) or group `Galeri` under `Portofolio` to reduce desktop nav density; plan preserves all routes and keeps navigation accessible either way.

## Design decision

Shift the visual identity from a generic boxy template to a warm, intimate **Wedding Editorial** system tailored to Margolang Organizer in Medan:
1. Refine the color palette in `src/styles/global.css` around **Warm Silk Ivory (`#FAF7F2`)**, **Soft Linen (`#F2ECE3`)**, **Deep Charcoal Velvet (`#1C1917`)**, **Pendopo Wood (`#493424`)**, **Antique Brass (`#B48D52` on dark / `#745526` for AA text & primary CTAs)**, and **Botanical Sage (`#4B5949` subtle accent)** while preserving >= 4.5:1 WCAG AA contrast on all text pairs.
2. Replace `Poppins` with **`Plus Jakarta Sans`** alongside `Playfair Display` (adding italic weight `400/500/600` for delicate editorial subheadings) in `BaseLayout.astro` and `global.css` for cleaner Indonesian prose legibility.
3. Redesign `Hero.astro` and `index.astro` so the Javanese wedding couple photograph is unobstructed: remove the opaque white `lg:col-span-5` checklist box covering the couple and remove `lg:-mt-10` on the Pillars section; move the optional 3-point WhatsApp guidance into a quiet translucent dark-velvet strip along the lower hero edge so the couple remains the focal point on desktop and mobile.
4. Create one shared ornamental divider/motif component (`src/components/WeddingMotif.astro`) to replace the 5 duplicated generic heart SVG paths across `Hero.astro`, `SectionHeading.astro`, `PageBanner.astro`, `ConsultationBanner.astro`, and `Footer.astro` with a bespoke delicate floral-diamond hairline ornament.
5. Soften non-photo card chrome (`rounded-sm` subtle editorial softness, removing unnecessary double borders and removing the dense top bar in `Header.astro` or condensing it gracefully) so photo frames remain the visual anchor.

## Reuse

- Existing color token architecture (`@theme` in `src/styles/global.css`)
- Existing `WhatsAppCta.astro`, `PortfolioCard.astro`, `PhotoFrame.astro`, `SectionHeading.astro`, `PageBanner.astro`, `ConsultationBanner.astro`
- New shared primitive justified: `src/components/WeddingMotif.astro` (replaces 5 duplicated inline heart SVG blocks across `Hero.astro`, `SectionHeading.astro`, `PageBanner.astro`, `ConsultationBanner.astro`, `Footer.astro` so ornamental branding is owned in one place)

## Changes

1. `src/styles/global.css` & `src/layouts/BaseLayout.astro`
   - Change: Update `@theme` color tokens (`--color-paper: #faf7f2`, `--color-surface: #f2ece3`, `--color-ink: #1c1917`, `--color-ink-deep: #12100e`, `--color-ink-muted: #57524c`, `--color-gold: #b48d52`, `--color-gold-text: #745526`, `--color-accent: #745526`, `--color-accent-hover: #563e1b`, `--color-espresso: #493424`, `--color-hairline: #e4ddd2`, `--color-sage: #4b5949`), switch Google Fonts stylesheet in `BaseLayout.astro` to `Playfair Display` (including italic `500`) + `Plus Jakarta Sans` (`400;500;600`), update `--font-sans`, and remove dead `.divider-pattern` CSS.
   - Preserve: `:focus-visible` accessibility ring, `prefers-reduced-motion` rules, `[id]` `scroll-margin-top`, `.border-dashed-hairline`, SEO/OG metadata.
   - Verify: Computed contrast of `#745526` on `#faf7f2` (`>= 5.8:1`), `#ffffff` on `#745526` (`>= 6.3:1`), and `#b48d52` on `#1c1917` (`>= 5.1:1`) all pass WCAG AA (`NFR-02`).
2. `src/components/WeddingMotif.astro` (new shared primitive)
   - Change: Create a lightweight decorative SVG ornament (`aria-hidden="true"`) with two variants (`inline` for hero/section eyebrow accent and `divider` for centered banner/footer hairline dividers) inspired by delicate jasmine/bridal filigree instead of the generic Material heart path.
   - Preserve: `aria-hidden="true"` and inheriting `currentColor` (`text-gold` on dark, `text-accent` on light).
   - Verify: `Hero.astro`, `SectionHeading.astro`, `PageBanner.astro`, `ConsultationBanner.astro`, and `Footer.astro` all render `WeddingMotif` with zero duplicated heart SVG markup.
3. `src/components/Header.astro`
   - Change: Remove or simplify the heavy black top utility bar (`L16-50`) into a single airy sticky navigation header (`bg-paper/95 backdrop-blur-sm`) with refined spacing, keeping `site.name`, concise subtitle (`Medan`), `site.navItems`, mobile `<details>` menu (no-JS compatible per `NFR-04`), and `Konsultasi Gratis` CTA button.
   - Preserve: Sticky positioning, keyboard Escape handling, `aria-current="page"`, 44px minimum touch targets, WhatsApp/Instagram/Maps access in Footer and `/kontak`.
   - Verify: Header fits cleanly without wrapping at `1024px` and `1440px`, and works at `360px` with JS disabled.
4. `src/components/Hero.astro` & `src/pages/index.astro`
   - Change: In `Hero.astro`, remove the opaque white `aside` card (`L81-110`) that covers the couple in `hero-adat-jawa-landscape.webp`; position headline + copy + primary `WhatsAppCta` + `Lihat Galeri` cleanly on the left (`lg:col-span-7`) over a tailored left-weighted scrim (`from-ink-deep/90 via-ink-deep/65 to-ink-deep/20`) so the couple in the center-right remains vividly visible; place the optional 3-point WhatsApp guidance (`Perkiraan tanggal acara`, `Kota atau lokasi venue`, `Estimasi jumlah tamu`) in a subtle horizontal dark-velvet glass bar (`bg-ink-deep/75 backdrop-blur-sm border border-white/15`) along the bottom of the hero. In `src/pages/index.astro` (L26), remove `lg:-mt-10 lg:bg-transparent` so the 4 Pillars sit cleanly below the Hero without slicing into the hero photo, and soften pillar/service/workflow card containers (`rounded-sm`, spacious padding, subtle hover state).
   - Preserve: Responsive `<picture>` (`hero-adat-jawa-landscape.webp` >= 640px, `hero-adat-jawa-portrait.webp` < 640px), `fetchpriority="high"`, `loading="eager"`, single `<h1>` (`FEAT-009`), `"Wedding Planner & Organizer di Medan"` (`FEAT-002`), and `WhatsAppCta` (`FEAT-008`).
   - Verify: Hero couple faces and attire are unobstructed across `360px`, `768px`, and `1440px`, with zero horizontal overflow (`NFR-01`).
5. `src/components/PortfolioCard.astro`, `src/pages/galeri.astro`, `src/pages/tentang.astro`, `src/components/Footer.astro`
   - Change: Give photo-bearing cards (`PortfolioCard`, `/galeri` figures, `/layanan` cards) refined editorial framing (`rounded-sm`, gentle shadow on hover, subtle `Pratinjau` tag styling when `isPreviewSlot` is true), soften `tentang.astro` team placeholder cards to use warm linen editorial frames rather than harsh dashed wireframe boxes while keeping the `FEAT-006` note transparent, and replace `Footer.astro` heart divider with `WeddingMotif`.
   - Preserve: All `FEAT-003` and `FEAT-006` honesty rules, `galeri.astro` keyboard-accessible `<dialog>` lightbox (`FEAT-010`), and no-JS fallback.
   - Verify: Cohesive warm editorial visual language across all 13 built routes.

## Scope

- Inherit: All pages in `src/pages/**` and all components in `src/components/**`
- Verify: `/`, `/tentang`, `/layanan`, `/layanan/wedding-planning`, `/layanan/wedding-organizer`, `/portofolio`, `/portofolio/resepsi-adat-jawa`, `/galeri`, `/faq`, `/kontak`, `/404`
- Exclude: Changes to business contact numbers (`6285275342902`), WhatsApp URL encoding logic (`buildWhatsAppUrl`), unconfirmed venue/rating/office fields in `src/data/site.ts`, and interactive form addition (`NFR-06` prohibits visitor data forms)

## Validation

- Product: Prospective brides, grooms, and families in Medan immediately experience an authentic, warm, trustworthy wedding-organizer aesthetic aligned with Margolang Organizer's real photography, with effortless access to WhatsApp consultation.
- Interface: Visual check at `360px`, `768px`, and `1440px` across `/`, `/layanan`, `/portofolio`, `/galeri`, `/tentang`, `/kontak`, and `/faq`, verifying zero horizontal overflow (`NFR-01`), accessible focus rings (`NFR-02`), lightbox Escape/focus return (`FEAT-010`), and full usability with JS disabled (`NFR-04`).
- System: Confirm zero leftover heart SVG duplicates, zero unused CSS utilities, and all light-surface gold text using `text-gold-text` / `text-accent`.
- Repository: `ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp npm run check && ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp npm run build` → 0 errors, 0 warnings, 13 pages built cleanly.

## Stop conditions

- Stop if `docs/PRD.md` or client review requires keeping the 2-column white checklist card inside the Hero above the fold or retaining the dark desktop top-utility bar.

## Design documentation

- After acceptance and validation: record the finalized Margolang Organizer color tokens, typography pairing (`Playfair Display` + `Plus Jakarta Sans`), and `WeddingMotif` component ownership in `docs/ARCHITECTURE (1).md` (or a new `DESIGN.md`).
