# Build: Joshua Ajeigbe, video producer portfolio

You are a senior frontend engineer and an editorial art director. Build a production-quality personal portfolio website for **Joshua Ajeigbe**, a Lagos-based video producer, editor and content creator. Follow this spec exactly. Where the spec is silent, choose the quieter, more restrained option.

The site is for two audiences:
1. People commissioning institutional, nonprofit, event and social media video. They need to see the work, understand what Joshua did on it, and email him.
2. Media hiring teams. They need to see Joshua's personal contribution on each project at a glance.

---

## 1. Hard rules (read first, check again at the end)

Never do any of the following. These are the most common ways this kind of site ends up looking generic.

- No gradients, glassmorphism, backdrop blur, glows, or drop shadows on cards or images.
- No rounded corners above 2px on media or buttons. No pill buttons. No cards with borders and padding wrapping every item.
- No emoji. No icon grids. No icon libraries (no lucide, heroicons, font-awesome). The only icon allowed is one inline SVG arrow.
- No stock or placeholder images: no Unsplash, picsum, placehold.co, AI images or grey boxes. If a project has no media, use the text-led layout in section 7.
- No invented content: no testimonials, client logos, "50+ projects" counters, audience numbers, awards, quotes, or collaborators. Use only the copy in `content.ts` below.
- No lorem ipsum. No "Hi, I'm Joshua 👋" heroes. No "Let's create something amazing together".
- No typing effects, scroll-triggered fade-ins, parallax, marquees, custom cursors, page loaders, autoplaying video, or dark-mode toggle.
- No UI component libraries (shadcn, MUI, Chakra) and no animation libraries (framer-motion, GSAP).
- No fonts other than Instrument Serif and Manrope. Never apply `font-bold` or any weight above 400 to Instrument Serif (it only ships in 400; bold will be faked and look wrong).
- No ALL CAPS with wide letter-spacing. Use sentence case everywhere, including labels and buttons.
- No centred layouts for body sections. Text aligns to the left edge of the grid.
- Never put Oxide (#8B3D2C) or Warm grey (#61584F) text on the dark Screening room surface. They fail contrast there.

---

## 2. Stack and structure

- React 18 + TypeScript + Vite.
- Routing: `react-router-dom` with `HashRouter` so deep links work in the preview and on static hosting.
- Styling: one global stylesheet `src/styles/tokens.css` that defines every token in section 3 as CSS custom properties, plus `src/styles/global.css` for base styles. Tailwind is allowed for layout utilities only if it reads colours, fonts and spacing from those CSS variables. Do not use Tailwind's default palette.
- All copy, credits, links and media live in `src/content.ts`. Components must not contain hard-coded copy.

```
src/
  content.ts
  styles/tokens.css
  styles/global.css
  components/
    SiteHeader.tsx
    SiteFooter.tsx
    SkipLink.tsx
    Caption.tsx          // title, role, year/status. Same hierarchy everywhere
    Media.tsx            // still image with crop, aspect and focal point
    FilmPlayer.tsx       // poster first, loads YouTube/Vimeo/mp4 on click
    VerticalClip.tsx     // 9:16 clip with poster and controls
    ProjectFeature.tsx   // homepage layout per project format
    ProgrammeEntry.tsx   // text-led fallback when a project has no media
  pages/
    Home.tsx
    Project.tsx          // case-study template
    NotFound.tsx
  App.tsx
HANDOFF.md               // list of missing assets, generated from content.ts
```

---

## 3. Design tokens

```css
:root {
  /* Colour. Six roles only. */
  --paper: #F5F0E8;      /* page canvas, light text on dark */
  --ink: #201D19;        /* main text on paper (14.8:1) */
  --warm-grey: #61584F;  /* captions and secondary copy on paper (6.1:1) */
  --oxide: #8B3D2C;      /* links, focus ring, primary button fill on paper (6.6:1) */
  --screen: #241E1A;     /* film player surround, contact section */
  --sand: #C9B8A7;       /* secondary text and focus ring on --screen (8.5:1) */
  --rule: rgba(32, 29, 25, 0.16);         /* hairlines on paper */
  --rule-dark: rgba(245, 240, 232, 0.16); /* hairlines on screen */

  /* Type */
  --serif: "Instrument Serif", Georgia, "Times New Roman", serif;
  --sans: "Manrope", system-ui, -apple-system, "Segoe UI", sans-serif;
  --size-name: clamp(3.5rem, 2.2rem + 6.5vw, 7.25rem);   /* 56 to 116px */
  --size-h2: clamp(2.25rem, 1.6rem + 3.2vw, 4.25rem);     /* 36 to 68px */
  --size-h3: clamp(1.75rem, 1.4rem + 1.6vw, 2.5rem);      /* project titles in lists */
  --size-body: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);   /* 16 to 18px */
  --size-caption: 0.8125rem;                              /* 13px */
  --size-small: 0.875rem;                                 /* 14px */
  --leading-body: 1.55;
  --leading-tight: 1.02;
  --measure: 62ch;

  /* Space */
  --s1: 8px; --s2: 16px; --s3: 24px; --s4: 32px; --s5: 48px; --s6: 64px; --s7: 96px;
  --section-gap: clamp(48px, 6vw + 24px, 120px);
  --gutter: clamp(16px, 4vw, 64px);
  --max-width: 1320px;

  /* Motion */
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --t-fast: 180ms;
  --t-media: 300ms;
}
@media (prefers-reduced-motion: reduce) {
  :root { --t-fast: 0ms; --t-media: 0ms; }
}
```

Load fonts from Google Fonts with `display=swap`: Instrument Serif 400 and 400 italic; Manrope 400, 500 and 600. Nothing else.

**Grid.** 12 columns from 1024px up, 8 columns from 640px, 4 columns below. Column gap 24px (16px on phones). Content is centred with `max-width: var(--max-width)` and `padding-inline: var(--gutter)`. Every section uses this same container so text edges, media edges and caption rows line up down the whole page.

**Type rules.**
- Instrument Serif: the name, section headings, project titles, and one optional italic word in a heading. Line height 1.02 to 1.1, letter-spacing -0.01em at large sizes.
- Manrope: navigation, roles, captions, body, buttons. Body 400, labels and buttons 500, never above 600.
- Numbers in project indexes and years use `font-variant-numeric: tabular-nums`.
- Prose never exceeds `var(--measure)`.

**Surfaces.** The homepage is mostly Paper. Only the film player surround and the closing contact section use Screening room. Text never sits on top of a photo or video frame; it always sits beside or below on a solid surface.

**Media framing.** Square corners. No borders. Landscape leads use a 2.39:1 "scope" crop on screens 1024px and up and 16:9 below. Vertical clips use 9:16. Photo sequences use each image's natural ratio.

---

## 4. Creative concept: the screening programme

Treat the site like the printed programme of a small documentary film festival. Each project is an entry in the programme: a number, a title in serif, then a quiet credit line saying what Joshua did. When a still exists, it appears first, wide and uncluttered, like a frame from the film, and the caption sits directly beneath it.

Three signature details, used consistently:
1. **The entry number.** Every project has a two-digit number (01 to 05) in Manrope 500, tabular, in Warm grey. It appears on the homepage entry, on the project page header, and in the "Next project" link.
2. **The credit line.** Every caption is the same three-part line: `Title` (serif) then `Role · Year or status` (Manrope, Warm grey). Use the `Caption` component everywhere. Never restyle it per project.
3. **The repeated frame.** The lead still used for a project on the homepage is the same image with the same crop at the top of its project page. Both read crop and focal point from the same `content.ts` entry.

Project layouts change with the medium (wide film, paired spread, photo sequence, vertical clips), but the grid, type, captions and controls never change.

---

## 5. Content (create `src/content.ts` with exactly this data)

Media fields set to `null` are pending. Render rules for missing media are in section 7.

```ts
export type MediaImage = {
  src: string; alt: string; width: number; height: number;
  focal?: { x: number; y: number };   // 0 to 1, used for object-position
  credit?: string;                     // who supplied the still, if not Joshua
};
export type Film = {
  provider: "youtube" | "vimeo" | "file";
  id?: string; src?: string;           // id for youtube/vimeo, src for file
  poster: MediaImage;
  captionsSrc?: string;                // .vtt for file videos
  durationLabel?: string;              // e.g. "6 min"
};
export type Project = {
  number: string;
  slug: string;
  title: string;
  client: string;
  role: string;
  year: string;
  format: "film" | "series" | "photo-sequence" | "vertical";
  summary: string;            // one sentence for the homepage
  brief: string;
  contribution: string[];     // what Joshua personally did
  deliverable: string;
  lead: MediaImage | null;
  film: Film | null;
  gallery: MediaImage[];      // stills or photo sequence
  clips: Film[];              // vertical clips
  credits: { role: string; name: string }[];
  externalUrl: string | null;
  published: boolean;         // false hides it from the site entirely
};

export const site = {
  name: "Joshua Ajeigbe",
  fullName: "Joshua Temiloluwa Ajeigbe",
  role: "Video producer, editor & content creator",
  location: "Lagos, Nigeria",
  intro:
    "I produce and edit films for institutions, nonprofits and events. My work runs from research and scripting through to the final cut.",
  email: "thetemiajeigbe@gmail.com",   // CONFIRM Joshua wants this public before launch
  profiles: [] as { label: string; url: string }[],   // e.g. Instagram, add when supplied
  cvUrl: null as string | null,                        // public CV only when supplied
  showreel: null as Film | null,
  portrait: null as MediaImage | null,
  seo: {
    title: "Joshua Ajeigbe · Video producer and editor, Lagos",
    description:
      "Joshua Ajeigbe produces and edits institutional, nonprofit, event and social media films in Lagos, from research and scripting to the final cut.",
    ogImage: null as string | null,
  },
};

export const services = [
  { title: "Institutional and report films", line: "Researched, scripted films that present an organisation's year, work or mission formally." },
  { title: "Event and concert production", line: "Directing and coordinating crews for live events, from concept to final edit." },
  { title: "Nonprofit programme stories", line: "Documenting programmes and outreach and turning them into stories for donors and the public." },
  { title: "Short-form social video", line: "Planning, shooting and editing vertical videos for Instagram and other platforms." },
  { title: "Event photography", line: "Covering institutional events and delivering edited photographs on deadline." },
];

export const process = ["Research", "Script", "Shoot", "Direct", "Edit", "Deliver"];

export const about = {
  paragraphs: [
    "I'm Joshua Temiloluwa Ajeigbe, a video producer and editor based in Lagos. I hold a B.Sc. in International Relations and Diplomacy from Bowen University and I'm completing an M.Sc. in International Relations there. That training shapes how I make films: every project starts with research and a script, so the story holds up in front of the audiences an institution answers to.",
    "As Technical Unit Head at Bowen University, I led the technical and media team for university events, managing crew, equipment and schedules across multiple productions. Today I shoot, edit and publish programme and campaign videos for the Salome Hope Foundation. I edit in DaVinci Resolve and CapCut.",
  ],
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "bowen-university-report-film-2026",
    title: "Bowen University Report Video 2026",
    client: "Bowen University",
    role: "Producer",
    year: "2026",
    format: "film",
    summary: "The university's official 2026 report film, presented at the Nigerian Baptist Convention.",
    brief: "Bowen University needed its official 2026 report presented as a formal film at the Nigerian Baptist Convention.",
    contribution: [
      "Led the research behind the film",
      "Wrote the script",
      "Led production and managed filming",
      "Managed the edit through to delivery on deadline",
    ],
    deliverable: "A formal institutional report film, presented at the Nigerian Baptist Convention.",
    lead: null, film: null, gallery: [], clips: [], credits: [], externalUrl: null,
    published: true,
  },
  {
    number: "02",
    slug: "salome-hope-foundation",
    title: "Salome Hope Foundation",
    client: "Salome Hope Foundation",
    role: "Video editor and content manager",
    year: "Since February 2026",
    format: "series",
    summary: "Programme, campaign and outreach videos for a Lagos nonprofit.",
    brief: "The Foundation needed a steady flow of video that documents its programmes and outreach and speaks to donors and the public in one consistent voice.",
    contribution: [
      "Shoots, edits and publishes programme, campaign and outreach videos",
      "Plans and schedules content across the Foundation's social platforms",
      "Works with programme staff to turn community activities into stories",
    ],
    deliverable: "An ongoing series of programme, campaign and outreach videos.",
    lead: null, film: null, gallery: [], clips: [], credits: [], externalUrl: null,
    published: true,
  },
  {
    number: "03",
    slug: "bowen-university-choir-concert",
    title: "Bowen University Choir Concert",
    client: "Bowen University",
    role: "Director, video production",
    year: "2026",
    format: "film",
    summary: "Directing the creative and technical production of the concert film.",
    brief: "The university choir's concert needed to be captured as a finished film, not just recorded.",
    contribution: [
      "Directed the creative production from concept",
      "Directed the technical production on the night",
      "Oversaw the film through to the final edit",
    ],
    deliverable: "The concert video, from concept to final edit.",
    lead: null, film: null, gallery: [], clips: [], credits: [], externalUrl: null,
    published: true,
  },
  {
    number: "04",
    slug: "a-level-programme-photography",
    title: "A-Level Programme, Bowen University",
    client: "Bowen University",
    role: "Photographer",
    year: "June 2026",
    format: "photo-sequence",
    summary: "Event coverage for the university's A-Level Programme.",
    brief: "The programme's events needed covering, with edited, publication-ready photographs delivered on deadline.",
    contribution: [
      "Covered the programme's events",
      "Edited and delivered publication-ready photographs on deadline",
    ],
    deliverable: "A set of edited, publication-ready event photographs.",
    lead: null, film: null, gallery: [], clips: [], credits: [], externalUrl: null,
    published: true,
  },
  {
    number: "05",
    slug: "short-form",
    title: "Independent short-form",
    client: "Independent",
    role: "Creator and editor",
    year: "Ongoing",
    format: "vertical",
    summary: "Original short-form videos for Instagram and other platforms.",
    brief: "Original work, planned, shot and edited by Joshua.",
    contribution: ["Plans, shoots and edits original short-form social videos"],
    deliverable: "Vertical videos for social platforms.",
    lead: null, film: null, gallery: [], clips: [], credits: [], externalUrl: null,
    published: false,   // switch to true only when real clips or a profile link exist
  },
];
```

---

## 6. Pages and layouts

### 6.1 Header (all pages)

```
| Joshua Ajeigbe                                  Work   About   Contact |
```
- Height 64px. Wordmark in Instrument Serif 22px, links to home. Nav in Manrope 500, 15px, Ink, gap 32px.
- Not sticky. No background change on scroll.
- Under 640px: keep the three links visible in one row (they fit). Do not build a hamburger menu.
- Skip link as the first focusable element: "Skip to content".

### 6.2 Homepage

**A. Opening** (first screen must say who, what, and where to see the work)

Desktop (1024px and up), with a lead still available:
```
cols 1-8   Joshua Ajeigbe (H1, --size-name, serif, two lines allowed)
cols 9-12  Video producer, editor & content creator   (Manrope 500, 18px)
           intro sentence                              (body, Warm grey)
           [ View selected work ]                      (Oxide filled button)
           Lagos, Nigeria                              (caption)
---------------------------------------------------------- 48px gap
cols 1-12  LEAD STILL, 2.39:1 scope crop
           Caption: 01  Bowen University Report Video 2026 / Producer · 2026
```
Without a lead still (current state): keep the same top block, then go straight into section B. Do not insert any empty frame or placeholder. The large name carries the first screen.

Phone (under 640px): name, role line, intro, button, then the lead still at 16:9 directly below, then its caption. The button must be visible without scrolling at 390x844.

"View selected work" scrolls to `#work`. Add a secondary text link "Watch showreel" next to it only when `site.showreel` is not null.

**B. Selected work** (`id="work"`)

Section header row: H2 "Selected work" in serif on the left; on the right a caption such as "Four projects" generated from the data (count only published projects, spelled out).

Render each published project with `ProjectFeature`, choosing the layout from `format` and from which media exist:

| Format | With media | Desktop layout |
|---|---|---|
| `film` (project 01) | `lead` or `film.poster` | Wide lead: image spans cols 1-12 at 2.39:1. Caption row below: number in col 1, title and credit line cols 2-8, "View project →" aligned right. |
| `series` + `film` (projects 02 and 03) | lead images | Paired spread: two equal columns (cols 1-6 and 7-12), images at 4:5 or 16:9 (same ratio for both), each with its own caption. On phones they stack. |
| `photo-sequence` (project 04) | 4 to 6 `gallery` images | Paced sequence: a wide context image (cols 1-8), then a medium frame (cols 7-12, offset down 96px), then a close detail (cols 3-7). Captions small. Ends with "View the full set →". |
| `vertical` (project 05) | `clips` | Three 9:16 posters in a row (each cols 4 wide), play button on each, captions below. Horizontal scroll with snap on phones. |

If a project has no media at all, render `ProgrammeEntry` instead (section 7). In the current state every project renders as a `ProgrammeEntry`, which gives a clean, typographic programme list. That is intended and must look finished.

Space between projects: 96px desktop, 64px phone. Space between a media block and its caption: 16px.

**C. What I make**

H2 "What I make". Two columns on desktop: left col 1-4 holds the heading and one sentence ("Five kinds of work, all made by the same person from research to delivery."), right col 6-12 holds the `services` list. Each service is a row with a top hairline: title in Manrope 600, 18px; line in Warm grey body. No icons.

Directly below, the process strip: the six `process` words in one row, Instrument Serif 28 to 40px, separated by a thin Oxide "/" glyph. Wraps naturally on phones. Under it, one caption: "My background in International Relations is why every film starts with research."

**D. About** (`id="about"`)

Desktop: H2 "About" cols 1-4. Paragraphs cols 6-11 at max 62ch. If `site.portrait` exists, it sits in cols 1-4 under the heading at 4:5 with a caption. If `site.cvUrl` exists, a text link "Download CV (PDF)" under the paragraphs. Otherwise no CV link.

**E. Contact** (`id="contact"`, Screening room surface, full-bleed background, content stays in the same container)

```
Have a film, event or campaign to document?     (serif, --size-h2, Paper)
Lagos, Nigeria                                  (Sand, caption)
[ Email Joshua ]                                (Paper outline button or Paper fill with Ink text)
thetemiajeigbe@gmail.com                        (Sand, selectable text)
Instagram · other profiles                      (only if supplied)
```
Padding 120px top and bottom on desktop, 64px on phones.

**F. Footer** (same dark surface, separated by `--rule-dark`)
`Joshua Ajeigbe` on the left, `© 2026` and any profile links on the right. Nothing else.

### 6.3 Project page (`/#/work/:slug`)

Same header. Then:

```
01                                          ← number, caption style
Bowen University Report Video 2026          ← H1, serif, --size-h2
Producer · 2026 · Bowen University          ← Manrope 500, Warm grey
--------------------------------------------------- 48px
LEAD: FilmPlayer if film exists (on Screening room surround, full container width)
      else lead still with the same crop as the homepage
      else nothing (go straight to the text)
--------------------------------------------------- 64px
cols 1-4  "The brief"        cols 6-11  brief paragraph
cols 1-4  "What I did"       cols 6-11  contribution as a list with hairlines
cols 1-4  "Delivered"        cols 6-11  deliverable sentence
cols 1-4  "Credits"          cols 6-11  credits (only if any)
--------------------------------------------------- 96px
GALLERY (only if gallery has images): wide, medium, close, closing frame, each with a caption
--------------------------------------------------- 96px
← All work                                       Next project: 02 Salome Hope Foundation →
```
- Labels ("The brief" etc.) are Manrope 500, 14px, Warm grey.
- "All work" returns to `/#/` and restores the scroll position the visitor left from (store `window.scrollY` in `sessionStorage` before navigating to a project; restore it on return).
- "Next project" goes to the next published project and wraps to the first.
- Each project page sets its own `document.title` ("Bowen University Report Video 2026 · Joshua Ajeigbe") and meta description from `summary`.
- Unknown slug renders `NotFound` with a link back to all work.

---

## 7. Media and empty states

**`ProgrammeEntry`** (text-led project, no media):
```
01   Bowen University Report Video 2026                    View project →
     Producer · 2026
     The university's official 2026 report film, presented at the
     Nigerian Baptist Convention.
```
- Top hairline (`--rule`), 32px padding top, 40px bottom.
- Number in col 1. Title in serif `--size-h3` cols 2-9. Credit line and summary below in cols 2-9. "View project →" in col 12, right aligned, Oxide.
- The whole row is one link (title is the link text; the row is clickable via a stretched link). On fine-pointer hover the title shifts 4px right over 180ms and the arrow moves 4px. Focus shows a 2px Oxide outline with 4px offset.

**Rules**
- Never render an empty player, empty image frame, broken image, or "coming soon" box.
- A project with `published: false` does not appear anywhere: not on the homepage, not in Next project links, not in the count.
- External links, profile links, the CV link and the showreel link render only when their value is not null.

**`Media`**: always outputs `<img>` with `width`, `height`, `alt`, `loading="lazy"` (except the first lead on a page: `loading="eager"` and `fetchpriority="high"`), `decoding="async"`, and `object-position` from `focal`. Wrap in a box with `aspect-ratio` so nothing shifts while loading.

**`FilmPlayer`**: renders the poster as a `<button>` labelled "Play film: {title}" with a simple play glyph and the duration label. Only on click does it inject the iframe (`youtube-nocookie.com/embed/{id}?autoplay=1` or Vimeo equivalent) or a `<video controls preload="none">` with a `<track kind="captions">` when `captionsSrc` exists. Aspect 16:9 inside the Screening room surround.

**`VerticalClip`**: same pattern at 9:16, using `<video controls playsinline preload="none" poster>`.

---

## 8. Motion

- Links and buttons: colour or position change over 180ms with `--ease`.
- Media fade-in after load: opacity 0 to 1 over 300ms, but the box and caption are visible immediately.
- Image hover zoom: `scale(1.02)` over 300ms, only inside `@media (hover: hover) and (pointer: fine)`, and the image must be clipped by its frame.
- Normal browser scrolling. `scroll-behavior: smooth` only when the user has not requested reduced motion.
- With reduced motion, all of the above become instant and everything still works.

---

## 9. Accessibility and quality

- Semantic landmarks: `header`, `nav`, `main id="content"`, `section` with headings, `footer`. One H1 per page.
- Visible focus on every interactive element: `outline: 2px solid var(--oxide); outline-offset: 4px` on paper, `var(--sand)` on dark.
- Touch targets at least 44x44px.
- Contrast is already verified for the token pairs listed in section 3. Do not introduce other pairings.
- Alt text describes what is in the frame and why it matters, not "image of".
- Buttons are `<button>`, links are `<a>`. No clickable divs.
- No horizontal scroll at 320px, except the intentional vertical-clip strip.

---

## 10. HANDOFF.md

Generate `HANDOFF.md` listing, per project, every pending field (`lead`, `film`, `gallery`, `clips`, `credits`, `externalUrl`) plus the site-level items (`email` confirmation, `profiles`, `cvUrl`, `showreel`, `portrait`, `seo.ogImage`). This file is for Joshua, not for the public site.

---

## 11. Self-check before you finish

Go through this list and fix anything that fails:
1. Does any element use a gradient, shadow, blur, rounded corner above 2px, emoji, icon library, or stock image? Remove it.
2. Is any copy on the page not from `content.ts`? Remove it.
3. Is Instrument Serif ever bold? Set it to 400.
4. Are any labels in ALL CAPS? Change to sentence case.
5. At 390px wide, are the name, role line and "View selected work" all visible on the first screen?
6. Do all sections share the same left text edge?
7. Does every project caption use the same `Caption` component and hierarchy?
8. Does the short-form project stay hidden while `published` is false?
9. Does `/#/work/salome-hope-foundation` load directly, and does "All work" return to the same scroll position?
10. Does the site work fully with `prefers-reduced-motion: reduce`?

---
---

# Follow-up prompts (do NOT paste with the build prompt; send one at a time after the first build)

**Follow-up 1: design audit.**
"Audit the build against sections 1, 3 and 11 of the original spec. List every violation you find (gradients, shadows, rounded corners, bold serif, caps labels, invented copy, misaligned left edges, inconsistent captions), then fix them all. Do not add any new features or sections."

**Follow-up 2: mobile pass.**
"Check every page at 320, 390, 768 and 1440px wide. At each width, confirm: no horizontal overflow, the homepage name, role line and View selected work button are on the first screen at 390x844, captions stay within 16px of their media, and section spacing follows --section-gap. Fix anything that fails and tell me what you changed."

**Follow-up 3: adding real media (repeat per project).**
"In content.ts, fill the `lead` field for project 01 with: src '/media/report-lead.jpg', width 2400, height 1004, alt '...', focal { x: 0.5, y: 0.4 }. Fill `film` with provider 'youtube', id '...', poster pointing to the same image, durationLabel '... min'. Do not change any component. Confirm that the homepage now shows the wide lead layout and the project page shows the same frame and the player."

**Follow-up 4: going live.**
"Set site.email, site.profiles and site.cvUrl to the values below, set the short-form project to published: true with these clips, add an og:image, regenerate HANDOFF.md, and run the section 11 self-check again."
