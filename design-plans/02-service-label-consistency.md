# Standardize Service Label Eyebrow Across All Service Surfaces

Written against: unavailable (not a git repository)

## Evidence chain

- Surface: `/`, `/layanan`, and `/layanan/[slug]` (`src/pages/index.astro`, `src/pages/layanan/index.astro`, `src/pages/layanan/[slug].astro`)
- Problem: The same `ServiceItem.shortLabel` field (`src/data/services.ts`) is rendered with three incompatible visual treatments across sibling surfaces: plain sans `text-xs font-medium text-accent` in `src/pages/index.astro` (L102), a bordered surface pill `inline-block border border-hairline bg-surface px-3 py-1 text-xs font-medium text-accent` in `src/pages/layanan/index.astro` (L52-54), and serif `font-display text-sm font-medium text-accent` in `src/pages/layanan/[slug].astro` (L63).
- Design evidence: `src/components/SectionHeading.astro` (L26-38, serif `font-display` eyebrow pattern in `text-accent`) and `src/pages/layanan/[slug].astro` (L63).
- Owner: `src/pages/index.astro`, `src/pages/layanan/index.astro`, `src/pages/layanan/[slug].astro`
- Scope and affected surfaces: Service cards on `/` (`#layanan`), `/layanan`, `/layanan/wedding-planning`, and `/layanan/wedding-organizer`.
- Uncertainty: none

## Design decision

Standardize all three consumer views of `service.shortLabel` to `font-display text-sm font-medium text-accent` without the boxed `bg-surface` border pill, matching the eyebrow pattern already established in `SectionHeading.astro` and `src/pages/layanan/[slug].astro`.

## Reuse

- `SectionHeading.astro` (L28-29, `font-display text-base font-medium` eyebrow convention in `text-accent`)
- Exemplar: `src/pages/layanan/[slug].astro` (L63, `<p class="font-display text-sm font-medium text-accent">{service.shortLabel}</p>`)

## Changes

1. `src/pages/index.astro`
   - Change: Update L102 from `text-xs font-medium text-accent` to `font-display text-sm font-medium text-accent`.
   - Preserve: Card layout, `scopePoints` list, detail link, and `WhatsAppCta`.
   - Verify: Service card labels on `/` match `/layanan` and `/layanan/[slug]`.
2. `src/pages/layanan/index.astro`
   - Change: Replace `<span class="inline-block border border-hairline bg-surface px-3 py-1 text-xs font-medium text-accent">` (L52-54) with `<p class="font-display text-sm font-medium text-accent">` and adjust heading top margin from `mt-4` to `mt-2` (L55) to match `index.astro` and `layanan/[slug].astro`.
   - Preserve: `16/10` service header image, `scopePoints`, `pricingStatus` callout, and CTA footer.
   - Verify: Service cards on `/layanan` no longer render an inconsistent boxed pill above the `<h2>`.
3. `src/pages/layanan/[slug].astro`
   - Change: Confirm L63 remains `<p class="font-display text-sm font-medium text-accent">{service.shortLabel}</p>` as the shared exemplar (no edit required unless typography tokens change in a separate theme pass).
   - Preserve: Sidebar other-services list (L137-146, compact `text-xs text-ink-muted` under `<a>` is a distinct secondary navigation list item, not a main service heading eyebrow).
   - Verify: Identical `shortLabel` styling across `/`, `/layanan`, and `/layanan/[slug]`.

## Scope

- Inherit: `/`, `/layanan`, `/layanan/wedding-planning`, `/layanan/wedding-organizer`
- Verify: Heading hierarchy (`h2`/`h3` spacing) on service cards at `360px`, `768px`, and `1440px`
- Exclude: `src/pages/layanan/[slug].astro` sidebar "Layanan Lainnya" list (`L137-146`) and `src/data/services.ts` data schema

## Validation

- Product: Users comparing `Wedding Planning` and `Wedding Organizer` from Home to `/layanan` to `/layanan/[slug]` see a cohesive, predictable service header hierarchy.
- Interface: Inspect `#layanan` on `/`, service cards on `/layanan`, and overview cards on `/layanan/wedding-planning` & `/layanan/wedding-organizer` at `360px`, `768px`, and `1440px`.
- System: Confirm `service.shortLabel` uses one consistent class string across all main card views without creating an unnecessary wrapper component for 2 cards.
- Repository: `ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp npm run check && ASTRO_TELEMETRY_DISABLED=1 XDG_CONFIG_HOME=/tmp npm run build` → 0 errors, 0 warnings, 13 pages built cleanly.

## Stop conditions

- Stop if a separate theme overhaul replaces `font-display` or `--color-accent` tokens first (reconcile class names with the updated token system).

## Design documentation

- After acceptance and validation: none.
