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

| ID  | Specs | Route  | Status  | Commit |
| --- | ----- | ------ | ------- | ------ |
| T1  | S4    | inline | pending |        |
| T2  | S6    | inline | pending |        |
| T3  | S2    | inline | pending |        |
| T4  | S3    | inline | pending |        |
| T5  | S1    | inline | pending |        |
| T6  | S5    | inline | pending |        |

Route evidence: the units share `App.tsx` and `products.ts`, so they are not disjoint and no writer trigger holds. Everything runs inline in sequence.

## Log

- L1 (2026-12-04, user): "que podriamos mejorar en la pagina en temas de buenas practicaS?" → audit delivered; follow-up request: "haz todos".
- L2 (2026-12-04): CSS review showed image containers use `aspect-ratio`, absolute positioning or fixed sizes, so the CLS claim from the audit was wrong; width/height attributes were dropped from S1.
