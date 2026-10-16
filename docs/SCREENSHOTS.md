# Adding real project screenshots

The site already renders a branded placeholder for every project. The moment you
drop a real image at the right path, it replaces the placeholder automatically —
no code change needed.

## Where they go

Save each screenshot into **`public/projects/`** using the exact filename below
(they match each project's `slug` in `src/data/site.ts`):

| Project                     | File                                  |
| --------------------------- | ------------------------------------- |
| Chakravyuh                  | `public/projects/chakravyuh.png`      |
| Face Recognition Attendance | `public/projects/face-attendance.png` |
| CraftNest                   | `public/projects/craftnest.png`       |
| Leads Pipeline              | `public/projects/leads-pipeline.png`  |
| Weather App                 | `public/projects/weather-app.png`     |

(Full list is whatever `image:` points to in `src/data/site.ts`.)

## Size & format

- **Aspect ratio 16:10** — e.g. **1600×1000 px**. The card crops to this ratio
  from the top, so anything close works; 16:10 is exactly right.
- **PNG or JPG.** Use JPG for photo-heavy shots to keep files small; PNG for
  crisp UI. Aim for **under ~400 KB** each (compress at <https://squoosh.app>).
- Filenames are **lowercase**, must match the table exactly.

## How to capture a good one

**Web apps (QuickCourt, GearGuard, Vroomly, CraftNest, Leads Pipeline):**
Run the app (`npm run dev`), open the most impressive screen — a dashboard, the
booking flow, a populated list — not an empty login page. Then either:
- Browser DevTools → device toolbar → set 1600×1000 → screenshot, or
- Just take a clean full-window screenshot and crop to 16:10.

**Flutter apps (Chakravyuh, Spotify Clone, SM Mall):**
Run on an emulator or `flutter run -d chrome`. A single phone screen looks great
centered; or place 2–3 screens side by side on a coloured background and export
at 1600×1000.

**Python / desktop (Face Recognition, AI Agents, Clinic Reports, Weather App):**
Screenshot the running app window — the recognition overlay, the Jarvis HUD, the
report preview. A terminal + output shot also reads well for CLI tools.

## Preview locally

```bash
npm run dev
```

Open the Projects section — your image should appear in place of the placeholder.
Then commit and push; Cloudflare redeploys automatically.

## Tip: make them feel like a set

Screenshots look most professional when they share a vibe — same browser theme,
similar zoom, no personal bookmarks bar or OS clutter in frame. Even 3–4
consistent real screenshots on the featured projects lift the whole page.
