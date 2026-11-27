# Noir & Gold — Luxury Chocolate

An **original rebuild** of the "NOIR & GOLD" luxury chocolate landing + store shown in a
Facebook reel by "Umair Web app developer" (reel 2 in the Umair catalog). All code was
written from scratch for this project; no code was copied from the video creator or any
seller. The on-site headline text in the video was garbled AI-generated text, so it was
**not** reproduced — clean equivalent luxury copy was written instead
("Bean to Bar, Crafted in Gold", "Single-origin cacao, finished by hand").

## What it is

A bilingual (English / Arabic, with RTL) demo storefront for single-origin chocolate:
cream/brown/gold luxury design, CSS/SVG cacao-pod hero art (no external images),
a 10-product collection, a working cart, a bean-to-bar craft stepper, and a
build-your-own gift box.

## Features

- Top nav: logo, Bars / Gifts / Story links, live product search, cart icon with count badge
- Hero with "Order now" scrolling to the product grid
- Product grid (10 products: dark 70/85/100%, milk, white, truffles, gift boxes) with
  category filter tabs (All / Dark / Milk / White / Gifts) and live search
- Working cart drawer: quantity +/-, remove, subtotal, demo checkout with confirmation
- "Our craft" bean-to-bar stepper: Source, Roast, Conche, Temper, Wrap — click to read
- Gifting: pick any 3 bars to build a gift box, see the total, add the box to the cart
- Footer newsletter with email validation and a success message
- Language toggle (EN/AR) saved to localStorage (`noir-gold-lang`); cart saved to
  localStorage (`noir-gold-cart`); responsive with a mobile hamburger menu

## Demo data

All products, prices and order numbers are **demo data**. Checkout is a demo only —
no payment is taken and no order is placed.

## Run

```bash
npm run build   # type-check + production build
npm run dev     # local dev server
```

Stack: React 19 + TypeScript + Vite + Tailwind CSS v4, `@phosphor-icons/react`.
