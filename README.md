# Jainish Shah — Portfolio

Editorial, single-page portfolio built with **React + Vite + TypeScript + Tailwind CSS v4**.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview  # preview the production build
```

## One thing left to do

Drop your résumé PDF into `public/` named **`Jainish-Shah-Resume.pdf`**. The nav and
contact "Résumé" links point at `/Jainish-Shah-Resume.pdf`. If you name it something
else, change `profile.resumeUrl` in [src/data/site.ts](src/data/site.ts).

## Editing content

**Everything you'd want to change lives in one file: [src/data/site.ts](src/data/site.ts).**
No component edits needed.

| What                    | Export           |
| ----------------------- | ---------------- |
| Name, bio, email, links | `profile`        |
| Social links            | `socials`        |
| Nav items               | `nav`            |
| The four numbers strip  | `stats`          |
| Jobs                    | `experience`     |
| Projects                | `projects`       |
| Skill columns           | `skillGroups`    |
| Scrolling ticker words  | `marqueeWords`   |
| Degrees                 | `education`      |
| Certificates            | `certifications` |

### Adding a project

Append to the `projects` array. Set `featured: true` to promote it into the big card
grid at the top; leave it off and it appears in the "Everything else" index only.
`category` must be one of `Web | Mobile | AI / Data | Desktop` — that's what the
filter pills use.

```ts
{
  slug: 'my-project',
  title: 'My Project',
  blurb: 'One line, shown in the index row.',
  description: 'A paragraph, shown in cards and expanded rows.',
  year: '2026',
  category: 'Web',
  stack: ['React', 'Postgres'],
  repo: 'https://github.com/Jainishcodee/my-project',
  live: 'https://example.com',   // optional
  featured: true,                // optional
  highlights: ['Bullet one.', 'Bullet two.'],
}
```

### Hero statement

`profile.heroStatement` supports `*asterisks*` — wrapped words render in the serif
italic accent face.

## Design system

All tokens live in the `@theme` block at the top of [src/index.css](src/index.css).

| Token           | Value     | Used for                          |
| --------------- | --------- | --------------------------------- |
| `--color-cream` | `#F4F2EA` | page background                   |
| `--color-ink`   | `#262626` | text, borders, dark bands         |
| `--color-lime`  | `#E4ED82` | About + Contact blocks, ticker    |
| `--color-peri`  | `#7385E9` | links, accents, card offsets      |
| `--color-pink`  | `#EEA2F2` | card offsets, top stripe          |
| `--color-blue`  | `#4570F6` | card offsets, top stripe          |

Shape tokens: `rounded-pill` (300px), `rounded-card` (28px), `rounded-block` (40px).
Type is Inter Tight throughout — 700 weight with tight negative tracking for
headings (`.display` / `.headline`), 400 for body.

Sections alternate between three tones via `<Section tone="cream | lime | ink">`.
Project cards pick their offset colour from `categoryColor` in `site.ts`.

`Reveal` in [src/components/primitives.tsx](src/components/primitives.tsx) wraps
anything that fades up on scroll. It respects `prefers-reduced-motion` and falls back
to visible if IntersectionObserver never fires.

## Structure

```
src/
├─ data/site.ts          ← all content
├─ components/
│  ├─ primitives.tsx     ← Reveal, Section, Heading, Badge, Button, Card, Tag, icons
│  ├─ Nav.tsx            ← top colour stripe, sticky header, mobile menu
│  ├─ Hero.tsx           ← name, tagline, dark stats band, tech ticker
│  ├─ About.tsx          ← bio + education/certifications card (lime)
│  ├─ Work.tsx           ← experience timeline
│  ├─ Projects.tsx       ← featured cards + filterable index
│  ├─ Stack.tsx          ← skills (dark)
│  └─ Contact.tsx        ← lime contact block + footer
└─ index.css             ← design tokens
```

## Deploying

Static output, no server needed. Build command `npm run build`, publish directory `dist`.

- **Vercel** — import the repo, defaults work.
- **Netlify** — build `npm run build`, publish `dist`.
- **GitHub Pages** — set `base: '/<repo-name>/'` in `vite.config.ts` first.
