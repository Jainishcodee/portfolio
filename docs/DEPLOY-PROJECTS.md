# Getting your projects live (clickable demo links)

Once a project has a public URL, add it to that project in `src/data/site.ts`:

```ts
live: 'https://quickcourt.vercel.app',
```

The card then shows a green **Live** badge and a **Live demo** button, and the
card's main click goes to the demo instead of the repo. Send me the URLs and I'll
wire them in, or edit `site.ts` yourself — it's one line each.

Deploy the **web** projects first; they give the most impressive clickable demos.
Flutter/desktop apps are better shown with screenshots or a short video.

---

## QuickCourt — Next.js 15 + Prisma + PostgreSQL

Your strongest full-stack piece. Needs a hosted database.

1. **Database** — create a free Postgres at <https://neon.tech> (or Supabase).
   Copy the connection string.
2. **Vercel** — go to <https://vercel.com>, sign in with GitHub, **Add New →
   Project**, import `Jainishcodee/quickcourt`.
3. **Environment variables** — in the import screen add whatever the repo's
   `.env.example` lists. Typically:
   - `DATABASE_URL` = your Neon string
   - `NEXTAUTH_SECRET` = run `openssl rand -base64 32` (or any long random string)
   - `NEXTAUTH_URL` = `https://<your-project>.vercel.app`
4. **Build** — Vercel auto-detects Next.js. If Prisma needs a migration on first
   deploy, set the build command to `prisma generate && prisma migrate deploy && next build`.
5. Deploy → you get `quickcourt.vercel.app`.

## GearGuard — Next.js + Supabase

Supabase already hosts the DB, so this is mostly env vars.

1. Open your existing Supabase project → **Settings → API**. Copy the project URL
   and the `anon` public key.
2. Vercel → import `Jainishcodee/Gearguard`.
3. Env vars (check the repo's `.env.example` for exact names):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy → `gearguard.vercel.app`.

## Vroomly & CraftNest — React/Vite + Supabase

Static builds — deploy on **Cloudflare Pages** (same as your portfolio) or Vercel.

1. Grab the Supabase URL + anon key from each project's Supabase dashboard.
2. Cloudflare Pages → **Create → Pages → Connect to Git** → pick the repo.
3. Build command `npm run build`, output `dist`.
4. Env vars — the `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` pair (confirm
   names in `.env.example`).
5. Deploy → `vroomly.pages.dev`, `craftnest.pages.dev`.

## Leads Pipeline — React/Vite (no backend)

Easiest of all — pure static, no env vars.

1. Cloudflare Pages → connect `Jainishcodee/Leads_pipeline`.
2. Build `npm run build`, output `dist`. Deploy.

---

## Flutter & desktop — use visuals, not links

- **Chakravyuh / Spotify Clone / SM Mall** — `flutter build web` can be hosted on
  Cloudflare Pages if you want a link, but a clean phone screenshot (see
  `SCREENSHOTS.md`) is usually enough and looks great.
- **Face Recognition / AI Agents / Clinic Reports / Weather App** — screenshot the
  running app; a short screen-recording GIF is even better for the CV-facing ones.

## Security note

Only ever put **public/anon** keys and non-secret config in front-end env vars —
Supabase `anon` keys are safe (protected by row-level security), a Postgres
`DATABASE_URL` is server-side only (Next.js API routes), which is fine. Never
commit a Supabase **service_role** key or any private secret to the repo.
