# Apeksha Khodave — Portfolio

A warm, editorial portfolio for **Apeksha Khodave**, an aspiring AI Engineer and third-year B.Tech
Artificial Intelligence & Data Science student at Government College of Engineering, Kolhapur.

**Live:** https://apeksha-khodave.vercel.app/ · **Source:** https://github.com/ApekshaKhodave/portfolio

The design uses an ivory paper canvas, plum ink, raspberry-rose accents, serif display type and
solid surfaces with hairline rules — no glassmorphism or neon gradients.

The site is a single responsive page built with **React 19 + TypeScript + Vite**, hand-written CSS
(no UI framework), and a small set of interactive pieces:

- An editorial hero with a plum profile card, staggered serif headline reveal and a continuously
  looping focus marquee (pauses on hover, shown as a static list under reduced motion).
- An interactive **NEXUS AI workflow** — step through Route → Plan → Approve → Edit, including an
  approval-gated multi-file edit preview.
- A **NEXUS system notes** modal with a conceptual architecture diagram, focus trap, Esc/backdrop
  close and scroll lock.
- Filterable **technical skills** panel and a copy-to-clipboard email button.
- A downloadable, ATS-friendly one-page résumé PDF.

## Quick start

```bash
npm install
npm run dev        # local dev server (http://localhost:5173)
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build (http://localhost:4173)
npm run typecheck  # TypeScript only
```

Requires **Node.js 20+**.

## Deploying

`npm run build` outputs a fully static site to `dist/`. Vite is configured with `base: './'`, so the
build works from any host or sub-path — Vercel, Netlify, Cloudflare Pages, GitHub Pages, or a plain
static file server — with no extra configuration.

- **Build command:** `npm run build` (type-checks, then builds)
- **Publish directory:** `dist`

The site is hosted on **Vercel** at https://apeksha-khodave.vercel.app/ as the `apeksha-khodave` project,
with `vercel.json` pinning the framework preset, build command and output directory. The Vercel project
is connected to this GitHub repository, so every push to `main` triggers a production deployment. To
deploy manually from this folder:

```bash
vercel --prod
```

## Editing content

Almost everything editable lives in one file: **`src/data/content.ts`**

| What | Where |
| --- | --- |
| Email / GitHub / LinkedIn / live & repo links | `LINKS` |
| Résumé path | `RESUME_PATH` (file lives in `public/`) |
| Navigation | `NAV_ITEMS` |
| About focus cards | `FOCUS_AREAS` |
| NEXUS AI flagship copy, features, tags | `FLAGSHIP` |
| PrepWise AI / Financial Predictor / Truthguard cards | `PROJECTS` |
| Experience & leadership timeline | `EXPERIENCE` |
| Skill categories and skills | `SKILL_CATEGORIES`, `SKILLS` |
| Certifications | `CERTIFICATIONS` |

Design tokens (colors, fonts, radii, easing) are CSS custom properties at the top of
`src/styles/base.css`. Styles are split by section under `src/styles/` and imported in cascade order
by `src/styles/global.css`.

Project previews for PrepWise AI, the AI Financial News Impact Predictor and Truthguard AI are
**hand-built illustrative mockups** (`src/components/ProjectVisuals.tsx`), labelled “Illustrative UI”
in the interface. The NEXUS workbench is labelled “Illustrative preview”. They are intentionally not
screenshots or real product data.

## Résumé PDF

The downloadable résumé is generated from `resume/Apeksha-Khodave-Resume.html` (A4, single column,
ATS-friendly) into `public/Apeksha-Khodave-Resume.pdf`.

```bash
npm run resume
```

This uses Playwright’s Chromium if available, otherwise the first installed Chrome/Edge. It prints a
preview to `qa-shots/resume-preview.png` and fails if the résumé grows beyond one page. After
editing the HTML (or the PDF), rebuild the site so `dist/` picks up the new file.

## Project structure

```
index.html                 document shell + meta tags
public/
  favicon.svg
  Apeksha-Khodave-Resume.pdf
resume/
  Apeksha-Khodave-Resume.html   source of the résumé PDF
scripts/
  build-resume.mjs              HTML → PDF generator + one-page check
src/
  main.tsx                    entry, fonts, global styles
  App.tsx                     page composition, reveal observer
  data/content.ts             all editable content and links
  components/                 Header, Hero, Marquee, About, NexusWorkbench, ProjectVisuals,
                              Projects, Experience, Skills, Education, Contact, Footer, Icons,
                              SectionHeading
  hooks/                      useInView, useReducedMotion
  lib/                        css (typed CSS custom properties)
  styles/                     base + one partial per section, aggregated in global.css
```

## Accessibility & motion

- Skip-to-content link, semantic landmarks, labelled sections and controls.
- Visible focus styles; mobile menu and modal close on Escape; modal traps focus and restores it.
- `prefers-reduced-motion: reduce` disables animations and transitions and shows all reveal content
  immediately.
- Decorative icons and mockups are hidden from assistive tech; mockups carry descriptive `role="img"`
  labels.

## Notes before launch

- **NEXUS AI repository:** the repo exists (`ApekshaKhodave/NEXUS-AI`) but is currently **private**, so
  visitors following the project link get a 404. Make it public in the repository settings — or update
  `LINKS.nexusRepo` / `FLAGSHIP.repo` in `src/data/content.ts` and the link in the résumé HTML — before
  sharing the portfolio widely.
- **Truthguard AI:** no public repository or live demo was supplied, so its card uses an
  “Ask for a walkthrough” email link. Add `live` / `repo` fields in `PROJECTS` once they exist.
- **Streamlit app:** the live financial-news demo is hosted on Streamlit Community Cloud and may
  show a “wake this app up” screen after a period of inactivity; clicking “Yes, get this app back
  up!” starts it (takes a few seconds).
- LinkedIn blocks automated link checkers (HTTP 999); the URL is the one supplied and works in a
  browser.
