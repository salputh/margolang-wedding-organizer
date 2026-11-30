# Enforce Gold Text Contrast Token on Light Surfaces

Written against: unavailable (not a git repository)

## Evidence chain

- Surface: `/`, `/faq`, and `/404` (`src/pages/index.astro`, `src/pages/faq.astro`, `src/pages/404.astro`)
- Problem: `src/styles/global.css` defines `--color-gold: #a88757` (`3.35:1` on `#ffffff`) alongside `--color-gold-text: #7b5e34` (`6.01:1` on `#ffffff`), yet `--color-gold-text` has zero consumers while `src/pages/index.astro` (L150), `src/pages/faq.astro` (L39), and `src/pages/404.astro` (L17) apply `text-gold` on `bg-white` and `bg-paper` light backgrounds.
- Design evidence: `src/styles/global.css` (L11-13, `--color-gold` vs `--color-gold-text`) and `docs/PRD.md` (`NFR-02`: WCAG AA text contrast across main color pairs).
- Owner: `src/styles/global.css` (token definition), `src/pages/index.astro`, `src/pages/faq.astro`, `src/pages/404.astro` (light-surface consumers)
- Scope and affected surfaces: Workflow step numbers on `/` (`#cara-kerja`) and `/faq`, and the `404` display numeral on `/404`.
- Uncertainty: none

## Design decision

Apply `text-gold-text` to all gold-toned text/numerals placed on light surfaces (`bg-white`, `bg-paper`, `bg-surface`), reserving `text-gold` strictly for dark `bg-ink` and `bg-ink-deep` surfaces (`Hero.astro`, `PageBanner.astro`, `ConsultationBanner.astro`, `Footer.astro`, `SectionHeading.astro` when `dark={true}`).

## Reuse

- `--color-gold-text` (`text-gold-text`) defined in `src/styles/global.css` (L12)
- Exemplar: `src/components/SectionHeading.astro` (L29, using `text-gold` only when `dark` is true and `text-accent` `#7b5e34` on light surfaces)

## Changes

1. `src/pages/index.astro`
   - Change: Update L150 workflow step numeral class from `text-gold` to `text-gold-text`.
   - Preserve: `font-display text-3xl font-semibold`, `aria-hidden="true"`, and 5-step grid layout.
   - Verify: Step numerals `01`–`05` on `bg-white` render in `#7b5e34` (`6.01:1` contrast).
2. `src/pages/faq.astro`
   - Change: Update L39 workflow step numeral class from `text-gold` to `text-gold-text`.
   - Preserve: `font-display text-3xl font-semibold`, `aria-hidden="true"`, and 5-step grid layout.
   - Verify: Step numerals `01`–`05` on `/faq` match `/` and meet > 4.5:1 contrast.
3. `src/pages/404.astro`
   - Change: Update L17 display numeral class from `text-gold` to `text-gold-text`.
   - Preserve: `font-display text-6xl font-semibold sm:text-7xl` hierarchy.
   - Verify: `404` numeral on `bg-paper` (`#faf8f5`) achieves > 4.5:1 contrast.

## Scope

- Inherit: `/`, `/faq`, `/404`
- Verify: All remaining occurrences of `text-gold` across `src/` only exist on dark `bg-ink`/`bg-ink-deep` surfaces (`Hero.astro`, `PageBanner.astro`, `ConsultationBanner.astro`, `Footer.astro`, `SectionHeading.astro` dark variant, hover states on dark buttons)
- Exclude: Decorative `bg-gold` `1.5px`/`2px` dots, lines, and dark-surface CTA buttons (`bg-gold text-ink-deep`, `5.68:1`)

## Validation

- Product: Workflow numbers and 404 heading remain clearly legible in bright daylight and on low-contrast mobile screens.
- Interface: Inspect `#cara-kerja` on `/`, `#heading-alur` on `/faq`, and `/404` at `360px` and `1440px`.
- System: Grep `text-gold` across `src/` and confirm zero instances remain on light backgrounds.
- Repository: `ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp npm run check && ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp npm run build` → 0 errors, 0 warnings, 13 pages built cleanly.

## Stop conditions

- Stop if `--color-gold-text` or `--color-paper` hex tokens are altered by a broader theme change before this plan runs (re-verify computed contrast >= 4.5:1 first).

## Design documentation

- After acceptance and validation: record the light-vs-dark gold token usage rule (`text-gold-text` on light surfaces, `text-gold` on dark surfaces) in a brief CSS comment in `src/styles/global.css`.
