# Grace Sport

Marketing catalogue and quotation site for Grace Sport, a table tennis equipment
manufacturer in Meerut, India. Visitors browse products, build a quotation list and
send it to the factory on WhatsApp.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- lucide-react icons
- Sharp for the image pipeline

## Local development

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:3000`.

## Production build

```bash
npm run lint
npm run build
npm run preview
```

The build is written to `dist/` and deployed to Hostinger by
`.github/workflows/deploy.yml` on every push to `main`.

## Images

All product, category, hero and about images are WebP. Gallery thumbnails and the
gallery manifest are generated automatically:

```bash
npm run images
```

This command:

1. Converts PNG/JPG product images to WebP and removes the originals.
2. Recompresses oversized gallery photos.
3. Writes 720px thumbnails to `public/images/gallery/thumbs/`.
4. Regenerates `src/data/gallery-manifest.json`.

Run it after adding or replacing any image. Do not edit the manifest by hand.

## Project structure

```
src/
  App.tsx                 Routing, page metadata, inquiry state
  pages/                  Home and catalogue pages
  components/             Header, footer, sections and overlays
  data/                   Products, categories, testimonials, gallery manifest
  lib/                    Site config, router, SEO, formatting, dialog hooks
  index.css               Tailwind theme and reusable component classes
public/
  images/                 Product, gallery and brand imagery
  .htaccess               HTTPS, SPA fallback, caching, compression, headers
  robots.txt
  sitemap.xml
scripts/
  optimize-images.mjs     Image conversion + gallery thumbnail pipeline
```

## Notes

- Navigation uses real paths (`/catalogue`, `/about`, …) with the `.htaccess` SPA
  fallback, so deep links and browser back/forward work.
- Product and contact actions route to WhatsApp. There is no checkout or payment
  processing on the site.
- Keep prices and business claims in `src/data/products.ts` and
  `src/data/testimonials.ts` up to date.