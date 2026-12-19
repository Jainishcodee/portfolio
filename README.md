# Jainish Shah — Portfolio

Editorial, single-page portfolio built with **React + Vite + TypeScript + Tailwind CSS v4**.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview  # preview the production build
```

## Editing the portfolio

Edit [site.ts](src/data/site.ts) for the profile, navigation, experience, projects, education and skills. Update the introduction in Hero.tsx and inquiry copy in Contact.tsx. Replace public/Jainish-Shah-Resume.pdf when updating the résumé.

The gallery is curated. Add public repositories to the projects array and include a live link only for a public demo. See [project previews](docs/SCREENSHOTS.md) for image instructions.

## Cloudflare

Build with `npm run build` and serve `dist` as static assets. The canonical URL, social metadata, sitemap and robots file use https://portfolio.jainish.workers.dev/. Update those together if the domain changes.
