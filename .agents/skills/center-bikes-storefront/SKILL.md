---
name: center-bikes-storefront
description: Project-specific guidance for the Center Bikes Elétricas scooter catalog, product data, imagery, and product pages. Use when adding or updating scooters, variants, specifications, or storefront behavior.
---

# Center Bikes Storefront

Use this skill for changes specific to the scooter storefront. For general React performance, UI design, or interface audits, also follow the corresponding installed skills.

## Project map

- `src/app/products.ts` is the source of truth for product content and the `Product` / `ProductColorVariant` types.
- `src/app/storefront.tsx` renders the home-page catalog and its client-side interactions.
- `src/app/produtos/[slug]/page.tsx` renders product details, metadata, and static routes.
- Product images live under `public/imagens-produtos/` and are referenced with root-relative paths.

## Instructions

1. Keep product data in `src/app/products.ts`; extend its existing types instead of creating parallel product schemas.
2. Keep each product's `slug` stable and unique. `showInCatalog` controls whether it appears in the home catalog; product detail routes are generated from the full `products` array.
3. Keep variant names, swatches, and image paths together in `colorVariants`. Use `next/image` for product imagery and verify every referenced asset exists.
4. Preserve product specifications, prices, range, speed, and legal or regulatory claims as supplied. Do not invent or strengthen product claims; keep qualifiers such as “Até”.
5. Write customer-facing copy in Brazilian Portuguese (`pt-BR`) and keep terminology consistent across catalog and detail pages.
6. Preserve product metadata and static route behavior when changing detail pages. Before using or changing Next.js APIs, read the relevant guides in `node_modules/next/dist/docs/` and follow the root `AGENTS.md`.
7. Keep interactive behavior scoped to the client. The current cart is only local UI feedback; do not describe it as checkout or persisted cart functionality.
8. Run `npm run lint` and `npm run build` after code changes when practical.
