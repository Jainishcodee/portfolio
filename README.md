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

## Interactive homepage

The desktop computer is procedural Three.js geometry in `src/components/machine.ts`. `Arcade.tsx` draws the face and Pixel Catch on a canvas used as the monitor texture. Without WebGL, the homepage uses `public/mac.webp` and the game runs on the canvas directly. Drag horizontally or use left and right arrow keys while the computer has focus. Escape exits the game.

The selected work carousel uses the same image entries as the project archive. Check a swipe, arrow navigation, the project dialog, the Live filter and reduced motion after changing gallery behavior.
