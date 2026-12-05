# Best-practices pass

Objective: apply the best-practices audit findings to the LinaNaturals storefront.
Branch: `que-podriamos-mejorar-en-16fee6b6`. Delivery strategy: `ask-on-risk`. Test runner: Vitest (added in T1).

## Specs

- S1 (images): "Cada foto es un PNG de ~2 MB (1122×1402)… Convertirlas a WebP/AVIF (bajarían a ~100–200 KB cada una) y generar varios tamaños con `srcset`." Plus `loading="lazy"` except the hero image. Correction logged in L2: width/height attributes are not needed because every image container is sized by CSS.
- S2 (stored catalog): "Es frágil y crece con cada producto. Lo mejor es una clave versionada (`catalog.v2`) y descartar o fusionar los datos guardados según esa versión." New products must appear for returning visitors without per-product migration code.
- S3 (clock): "`useNow` actualiza el estado cada 1 s en `App`, y eso vuelve a dibujar **toda la página** cada segundo. Solo la cuenta regresiva necesita ese ritmo."
- S4 (quality/CI): "No hay tests, ni ESLint, ni Prettier." Pure business rules (`catalog.ts`, `dates.ts`, the stored-catalog merge, the stock cap in `addToCart`) get Vitest tests. "Falta un job de CI en los PR que ejecute lint, typecheck y tests antes del merge."
- S5 (SEO): add a favicon and Open Graph/Twitter tags so shared links show an image and a description.
- S6 (`addToCart`): "usa `setTimeout(…, 0)` y una variable `added` que se modifica dentro del setter de estado… Es mejor calcular el resultado antes de llamar a `setCart`."
- S7 (open product decisions, not implemented): the "tienda de demostración" description, the publicly visible inventory editor, and the US/CA/UK countries with USD prices. These are decided by the user.

## Tasks

| ID  | Specs | Route  | Status  | Commit                    |
| --- | ----- | ------ | ------- | ------------------------- |
| T1  | S4    | inline | done    | c08f406, 10f6b44, 8d938c6 |
| T2  | S6    | inline | done    | (see L5)                  |
| T3  | S2    | inline | pending |                           |
| T4  | S3    | inline | pending |                           |
| T5  | S1    | inline | pending |                           |
| T6  | S5    | inline | pending |                           |

Route evidence: the units share `App.tsx` and `products.ts`, so they are not disjoint and no writer trigger holds. Everything runs inline in sequence.

## Log

- L1 (2026-12-04, user): "que podriamos mejorar en la pagina en temas de buenas practicaS?" → audit delivered; follow-up request: "haz todos".
- L2 (2026-12-04): CSS review showed image containers use `aspect-ratio`, absolute positioning or fixed sizes, so the CLS claim from the audit was wrong; width/height attributes were dropped from S1.
- L3 (2026-12-04): T1 done. ESLint found 3 real react-hooks errors (setState in effects in QuickViewModal and CheckoutModal, ref write during render in useOverlayFocus), fixed in c08f406. Vitest 5, ESLint 10, Prettier 3 added; `npm audit fix` patched the Vite 8 dev-server advisories (vite 8.4.1). Checks: lint OK, tsc OK, 15 tests passed, build OK. Node requirement raised to 22.13+ (Vitest/ESLint engines).
- L4 (2026-12-04): review assess on 3e32d12..8d938c6 returned high_risk (new CI workflow). Preflight STATUS is blocked on an untracked-file declaration for the pre-existing `.atl/` folder; review deferred to the end of the branch.
- L5 (2026-12-04): T2 done. `addProductToCart` (src/utils/cart.ts) is a pure function with outcomes added/stock-limit/unavailable; RED observed (module missing), GREEN 20 tests. App no longer uses setTimeout(0); the highlight timer is reset on repeated adds and cleared on unmount.
- L6 (2026-12-04): T3 done. Storage now keeps only editor overrides under `field-and-form.catalog-overrides.v2` (src/utils/catalogOverrides.ts, validated on read); `demoProducts` is static and new products appear automatically. The Sol cítrico release date moved to `getInitialCatalogOverrides()` so it stays fixed per visitor as before. The v1 key is removed on load: edits made with the old editor are discarded once (intentional). RED observed (module missing), GREEN 27 tests.
- L7 (2026-12-04): T4 done. App uses `useBoundaryNow` (wakes at the next release, local midnight or UTC midnight via `getNextClockBoundary`); only `CountdownTimer` ticks every second with `useNow`. RED observed (module missing), GREEN 31 tests.
- L8 (2026-12-04): T5 done. 28 PNG photos (51.7 MB) replaced by WebP at 1024/640/320 px (1.02/0.40/0.12 MB in total); a visual side-by-side crop showed no visible loss. `getImageSrcSet` adds srcset; every img has sizes, lazy loading except the hero (fetchPriority high). public/og-image.jpg (1200x630, 77 KB) was composed from the original PNGs for T6. dist went to 2.3 MB.
- L9 (2026-12-04): T6 done. Added public/favicon.svg (brand colors), public/apple-touch-icon.png (180 px), canonical link and Open Graph/Twitter tags pointing to https://4b1t-git.github.io/PaginaClienteJabones/ (confirmed with `gh api .../pages`). The description text was kept as is pending S7.
- L10 (2026-12-04): Browser check on `vite preview` (Paradev pane, 1280 px, DPR 2): hero and card images load as WebP (1024 variant chosen at DPR 2), no broken images, no console errors; countdown ticks; the stock cap stops Arcilla y caléndula at 7 with the limit notice; the added notice and highlight work; quick view reopens on the first photo after Escape; checkout confirms, empties the cart and shows the form again on reopen; an editor stock change persists across reload; the v1 key is removed; the Sol cítrico date stays fixed across reloads; 12 products render.
- L11 (2026-12-04): Independent verifier: no blockers, S1-S6 pass (format, lint, typecheck, 33 tests, build all exit 0; 112-case differential of addProductToCart vs baseline identical; hostile stored overrides never reach non-editable fields). Parent spot check: npm test 33 passed. Advisory applied: `engines.node` added to package.json. Remaining advisories accepted: no lazy on overlay images (render only when open), useBoundaryNow not DOM-tested (browser-checked in L10).
