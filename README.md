# Shri Fogla Ashram, Vrindavan

Responsive pilgrim stay and visitor guide website for **Shri Fogla Ashram** (Raman Reti Marg, Opposite Shanti Sadan, Vrindavan, Uttar Pradesh 281121). Built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Features

- All 12 ashram photographs served in optimized **WebP** format (`public/images/`, ~978 KB total).
- Warm heritage design (royal maroon, saffron, antique gold, and ivory) with `Cinzel`, `Source Sans 3`, and `Tiro Devanagari Hindi` typography.
- Filterable Photo Gallery with keyboard-accessible lightbox (`ArrowLeft` / `ArrowRight` / `Escape`).
- AC & Non-AC room showcase, comparison table, and check-in essentials.
- Shri Krishna Satvik Bhojanalaya timings and Shravan Ras Lila details.
- Nearby sacred temples and transit guide with category filtering.
- Accessible FAQ accordion, OpenStreetMap location embed, and Google Maps link.
- Offline-friendly **Pilgrim Stay Checklist** modal (saves locally on the visitor's device, printable/copyable) with clear fraud-prevention notice (counter registration only — no advance online payment).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Before Going Live

1. **Phone / Desk Contact**: Update `phoneDisplay`, `phoneHref`, and `whatsappHref` in `src/data/ashram.ts` (and `telephone` in `index.html`) if the active desk number changes.
2. **SEO Domain**: Update the `canonical` / `og:url` domain in `index.html`, `public/robots.txt`, and `public/sitemap.xml` to your final production domain.
3. **Room Photos**: Replace representative room layout WebP images in `public/images/` if you capture fresh on-site room photos.
