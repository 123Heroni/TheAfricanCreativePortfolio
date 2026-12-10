# Asset Replacement & Launch Handoff

All visual and video slots are currently pre-populated with local filler media in `/public/media/` and configured in `src/content.ts`. Replace those files (or update the URLs/IDs in `src/content.ts`) with Joshua's real assets before publishing.

---

## Quick Swap Locations

| Slot | Current Asset | How to Replace |
| --- | --- | --- |
| **Joshua Portrait (Hero & About)** | `/public/assets/aistudio/raw___4_of_18__8dfbd3bc.jpg` | Real portrait wired; swap path in `site.portrait` (`src/content.ts`) if changing later |
| **Showreel (2.39:1)** | `/public/media/showreel-filler.mp4` + `/public/media/showreel-poster.svg` | Update `site.showreel` with a YouTube/Vimeo `provider` + `id`, or drop a `.mp4` in `public/media/` and set `isFiller: false` |
| **01 · Bowen Report Video** | `/public/media/project-01-report.svg` + `/public/media/project-01-filler.mp4` | Update `projects[0].lead` and `projects[0].film` in `src/content.ts` |
| **02 · Salome Hope Foundation** | `/public/media/project-02-salome.svg` + `/public/media/project-02-filler.mp4` | Update `projects[1].lead` and `projects[1].film` in `src/content.ts` |
| **03 · Choir Concert** | `/public/media/project-03-choir.svg` + `/public/media/project-03-filler.mp4` | Update `projects[2].lead` and `projects[2].film` in `src/content.ts` |
| **04 · A-Level Photography** | `/public/media/project-04-alevel-1..4.svg` | Replace `projects[3].lead` and the 4–6 frames in `projects[3].gallery` |
| **05 · Independent Short-Form** | `published: false` | Add real 9:16 vertical `clips` in `projects[4]` and set `published: true` |

---

## Pre-Launch Checklist (`src/content.ts`)

1. Confirm `site.email` (`thetemiajeigbe@gmail.com`) is approved for public display.
2. Add public links (`Instagram`, `LinkedIn`, `Vimeo`, `YouTube`) to `site.profiles`.
3. Optionally supply `site.cvUrl` for a downloadable PDF CV.
4. Set `isFiller: false` on real photos and films so `[ Filler ... ]` overlay markers disappear automatically.
5. Update `site.seo.ogImage` with a 1200×630 raster `.jpg`/`.png` still for social share previews.
