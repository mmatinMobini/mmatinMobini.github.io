# Matin Mobini — Portfolio

Personal portfolio for **Matin Mobini** ([@mmatinMobini](https://github.com/mmatinMobini)). The site reads profile and repository data live from the public GitHub API, presents every public project as a row in a ruled index, and opens each one as an in-site **case file** with real screenshots, verified facts, and links out to the live demo and source code.

Live site: **https://mmatinmobini.github.io/**

Live data is fetched on every visit. If GitHub is unreachable or rate-limited, the page quietly falls back to a bundled snapshot and says so in the hero pill and About panel, with a Retry action.

## Stack

- **React 19** + **TypeScript 5.9** + **Vite 8**
- **SWR 2** for the GitHub request (deduped, snapshot as `fallbackData`)
- **lucide-react** icons, plus three hand-drawn SVG marks
- Hand-written CSS with design tokens — no UI or CSS framework
- Self-hosted variable fonts: Bricolage Grotesque (display), Onest (body), Vazirmatn (Persian), DM Mono (data and labels)
- Hash routing (`#/work/<slug>`, `#work`, `#about`, `#top`) — no server rewrite rules required

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Run `tsc --noEmit`, then build `dist/` |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Type-check only |
| `npm run snapshot` | Refresh `src/data/github-snapshot.json` from the GitHub API |
| `npm run capture` | Re-capture real app screenshots and optimise them to `public/previews/*.webp` |
| `npm run review` | Screenshot desktop, mobile, case files and 404 into `.impeccable/review/` |
| `npm run review:flows` | Run 49 functional checks (filters, routing, fallback, new-repo auto-listing, reduced motion) |

`capture`, `review` and `review:flows` use Playwright with your installed Chrome; adjust the `CHROME` path at the top of each script if Chrome lives elsewhere. `capture` expects local dev servers for Finora (5174), Shoply (5175), Weather (5176), RR Shop (5177) and its json-server (3000). `review` and `review:flows` take a base URL argument and default to `http://localhost:5180/`, so start `npm run preview -- --port 5180 --strictPort` first.

## How the GitHub sync works

1. `src/lib/useGitHubPortfolio.ts` requests `GET /users/mmatinMobini` and `GET /users/mmatinMobini/repos?per_page=100&sort=pushed` in parallel through SWR.
2. A successful response replaces the snapshot and marks the state **live**. Any HTTP, network, rate-limit or empty-list failure throws, so SWR keeps the snapshot on screen and reports **stale** with a Retry button.
3. `src/lib/portfolio.ts` merges each repository with the editorial layer in `src/data/projects.ts` by `repoName`. Curated entries supply the story, tags, role and screenshot; **any new public repo without an entry is still listed automatically** with a readable name, its GitHub description and generated case-file copy.
4. Forks and archived repositories are filtered out. Stars, forks, languages, topics, links and push dates always come from live data when available.

To relist a new repo with a proper story, add a `CuratedProject` entry in `src/data/projects.ts` and refresh the fallback snapshot with `npm run snapshot`.

## Project layout

```
index.html                     Meta, JSON-LD, preload, noscript fallback
public/
  previews/*.webp              Real screenshots of the projects
  avatar.webp  favicon.svg
scripts/                       Node utilities for snapshots, captures and QA
src/
  App.tsx                      Routing, scroll/focus/title orchestration
  pages/ProjectPage.tsx        Case file + not-found views
  components/                  Header, Hero, Marquee, Work, About, Footer, icons
  data/projects.ts             Curated editorial layer per repository
  data/site.ts                 Identity, contact, toolkit, Persian bio
  data/github-snapshot.json    Fallback snapshot (generated)
  lib/portfolio.ts             Normalisation, merge, stats, preview lookup
  lib/useGitHubPortfolio.ts    SWR hook and sync state
  lib/sync.ts  lib/format.ts   Status copy, formatting helpers
  lib/hashRoute.ts             Hash parser + hook
  styles/                      base, header-hero, work, about-footer, case
  assets/fonts/*.woff2         Self-hosted fonts
```

## Deploying

The site is hosted on **GitHub Pages** from the [`mmatinMobini/mmatinMobini.github.io`](https://github.com/mmatinMobini/mmatinMobini.github.io) repository, so the public URL is the account root: **https://mmatinmobini.github.io/**.

- Every push to `main` triggers `.github/workflows/deploy.yml`, which installs dependencies with `npm ci`, runs `npm run build` (type-check + Vite build), uploads `dist/` as a Pages artifact and deploys it with `actions/deploy-pages`.
- In the repository settings, **Pages → Build and deployment → Source** is set to **GitHub Actions**.
- You can also trigger a deploy manually from the Actions tab (`workflow_dispatch`).
- `npm run build` outputs a static site to `dist/` with relative asset paths (`base: './'`). Because navigation is hash-based, no server rewrite rules are needed, so the same build also works on Netlify, Vercel, Cloudflare Pages or any other static host.

## Notes

- The contact address in `src/data/site.ts` (`mmatinmobini84@gmail.com`) comes from local git configuration; update it there if a different public address is preferred.
- Finora, Nobat and InvoiceFlow have no `homepage` field on GitHub, so their verified live URLs are stored as curated `liveUrl` values. NoteFlow's demo URL and every repository link still come from GitHub.
- Shoply, Weather and Matinbuti are practice builds with no public demo; they are labelled **Source only** rather than presented as live products.
- The site's own repository (`mmatinMobini.github.io`) is curated as the **Portfolio** case file at `#/work/portfolio`, so the complete public repository list stays visible.
- Case-file screenshots contain clearly synthetic demo data (Finora is seeded locally, NoteFlow notes were written for the preview, Weather shows real Open-Meteo data for Tehran, Shoply and Matinbuti were captured from local builds).
- See [`PRODUCT.md`](PRODUCT.md) for product truth and [`DESIGN.md`](DESIGN.md) for the design system.
