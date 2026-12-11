# CROSSFIELD storefront prototype

Concept-stage prototype for a proposed golf and lifestyle accessories brand. Built with Next.js (App Router), TypeScript and Tailwind CSS v4. Nothing here is for sale. There is no checkout, no payment and no data collection.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build && npm start
```

No environment variables are needed. `.env.example` holds placeholders for a future Shopify integration.

## Routes

`/`, `/shop`, `/products/course-organizer`, `/about`, `/faq`, `/cart`, `/privacy`, `/terms` (the last two are marked drafts).

## File structure

```
src/
  app/                    routes, layout, metadata, robots.ts
  components/             Header, BrandMark, MobileMenu, Hero, ProductCard, ProductGallery,
                          ProductDetails, EditorialSplit, InterestForm, CartDrawer, CartLines,
                          Footer, EmptyState, Dialog, Placeholder, Faq, PageIntro
  lib/
    cart.ts               demo cart store (sessionStorage, useSyncExternalStore)
    commerce/             types, mock catalog, adapter entry point, price formatting
public/icon.svg           favicon built from the brand mark
```

## Design tokens

Defined in `src/app/globals.css` under `@theme`.

| Token | Value | Use |
| --- | --- | --- |
| forest | #14251D | primary dark background |
| ivory | #F4F0E6 | main light background |
| ink | #171B18 | text |
| moss | #52634F | secondary accent (about 5.7:1 on ivory) |
| stone | #D8D2C5 | borders and surfaces |
| white | #FFFFFF | utility |

Type uses system fallbacks (Cormorant Garamond, then Georgia, for headings, and Inter, then system sans, for UI). No fonts are bundled. Add licensed font files if you want Cormorant Garamond to render everywhere. Headlines scale 38 to 80px, body is 16px, labels are 12px with tracking. Spacing follows an 8px rhythm.

## Brand mark

`BrandMark.tsx` renders the asymmetric four-line symbol using the specified path geometry, with a slightly inset viewBox so round caps are not clipped. Variants are `symbol`, `horizontal` and `stacked`. The home link carries the accessible label "CROSSFIELD home".

## Commerce architecture

Pages read products through `catalog` in `src/lib/commerce/index.ts`, which implements the `CatalogAdapter` interface. The only implementation is a local mock. The product status is `concept`, and colorways are proposals with `available: false`. The demo cart supports add, quantity change, removal and a subtotal. It calculates no tax or shipping and cannot check out.

## Shopify integration (future, needs owner approval)

1. Create the store and enable Storefront API access yourself. This prototype creates nothing.
2. Copy `.env.example` to `.env.local` and fill in real values. Never commit it.
3. Write `src/lib/commerce/shopify-catalog.ts` implementing `CatalogAdapter` with the Storefront API, and swap the export in `src/lib/commerce/index.ts`.
4. Replace the demo cart with Storefront API carts and send buyers to Shopify-hosted checkout.
5. Keep the admin token server-side only.
6. Remove noindex (`layout.tsx`, `robots.ts`) only after launch approval.

## Accessibility and performance notes

Semantic landmarks, skip link, visible focus, native `<dialog>` for the mobile menu and cart drawer (focus trap, Escape, focus return), reduced-motion support, reserved image aspect ratios, 150 to 250ms transitions. No Lighthouse run has been performed, so no scores are claimed.

## Remaining launch blockers

- Trademark and domain clearance for the provisional name
- Demand validation, supplier quotes, samples, verified specifications and margins
- Real photography and verified copy replacing all placeholders
- Reviewed privacy policy and terms, account ownership, parent or guardian controlled accounts
- Real contact details
- Checkout, returns and fulfillment set up and tested
- Licensed fonts if desired, and a full accessibility audit
- Explicit owner approval before spending money or enabling checkout

The commercial model in the build specification is internal and is deliberately not shown anywhere on the site.
