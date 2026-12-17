# Product

<!-- impeccable:product-schema 1 -->

> Inferred from the request ("build a personal portfolio for Matin Mobini, fetch projects from my GitHub, list them and connect visitors to the live projects or in-site project pages") and from Matin's public GitHub profile. Items marked *(inferred)* were not explicitly confirmed with the owner.

## Platform

web

## Stack

Static single-page site: Vite + React 19 + TypeScript, SWR for the GitHub API, hash routing, hand-written CSS, self-hosted fonts. Built output in `dist/` is deployable to any static host.

## Users

- **Recruiters, hiring reviewers and collaborators** who want a fast, honest read on what Matin can build, see real running products, and reach code or a live demo in one or two clicks. *(inferred)*
- **Fellow students and developers** who want to see how each project was built and read the source on GitHub. *(inferred)*
- **Matin himself**, who needs the project list to stay current automatically as new repositories are pushed, without redeploying.

## Product Purpose

A single trustworthy home for Matin's public work. It replaces a static list-of-links portfolio with a self-updating index: every public GitHub repository is listed, the strongest ones have a real case file with real screenshots, and every entry leads to a live demo, the repository, or both. Success means a visitor can understand who Matin is, see proof in real screens, and reach a live project or the source code within seconds on any device.

## Positioning

Live-synced to GitHub and honest about it. Counts, languages, stars, push dates and links are pulled from the GitHub API at visit time, and when GitHub cannot be reached the site discloses that it is showing a saved snapshot instead of silently serving stale numbers. Practice builds are labelled as such instead of being dressed up as products.

## Operating Context

- Visitors arrive at the home page (hero → work index → about) or land directly on a case file via `#/work/<slug>`.
- The site calls two unauthenticated GitHub endpoints in the browser; rate limits (60 requests/hour per IP) can trigger the snapshot fallback, which explains itself and offers Retry.
- The owner adds work by pushing to GitHub; a new public repo appears automatically with a generated case file, and can later be upgraded with a curated story and screenshots.

## Capabilities and Constraints

- GitHub profile and repositories load live through SWR; forks and archived repos are excluded; a bundled snapshot in `src/data/github-snapshot.json` is the fallback.
- Curated editorial content (tagline, summary, features, stack, role, screenshots, verified live URL) lives in `src/data/projects.ts` keyed by repo name.
- Three repositories have no `homepage` field in the GitHub API; Finora, Nobat and InvoiceFlow therefore use curated, verified live URLs. NoteFlow's live URL comes from GitHub.
- Shoply, Weather and Matinbuti have no public live demo and are shown as **Source only**.
- Routing is hash-based so the site works from any sub-path without server rewrites.
- No backend, no analytics, no tracking scripts, no contact form; the primary contact action is an email link.

## Brand Commitments

- Name: **Matin Mobini** (`mmatinMobini` on GitHub).
- Voice: first-person, plain, calm and optimistic; Persian heritage is visible through a Persian greeting, the original Persian GitHub bio, and right-to-left project work.
- No inflated claims, no invented testimonials, clients, or metrics. Stars, follower counts and repo counts are the only numbers shown and they come from GitHub.

## Evidence on Hand

- Live GitHub profile and eight public repositories (`mmatinMobini`) with descriptions, topics, languages, stars and dates — seven project repositories plus the site's own `mmatinMobini.github.io` repository.
- Verified live demos: Finora (`mmatinmobini.github.io/finora/`), Nobat (`mmatinmobini.github.io/appointment-system/`), InvoiceFlow (`mmatinmobini.github.io/InvoiceFlow/`), NoteFlow (`mmatinmobini.github.io/noteflow/`), and the portfolio itself at `mmatinmobini.github.io`.
- Real screenshots for all eight listed projects in `public/previews/`; raw captures in `.impeccable/reference/final/`.
- Avatar in `public/avatar.webp`, derived from Matin's GitHub avatar.
- **Absences to respect:** no testimonials, no client logos, no employment history, no blog, no contact form, and no public demo for the three practice projects. Do not fabricate them.

## Product Principles

1. **Proof over adjectives.** Show real screens of real builds; let the work carry the claim.
2. **Live by default, explicit when offline.** Prefer fresh GitHub data; if it is unavailable, say so plainly and keep the page useful.
3. **Every project is reachable.** No repo is hidden for lacking a story, and every entry leads somewhere real — a demo, source, or an in-site case file.
4. **Calm on any device.** Readable on a phone, scannable on a desktop, keyboard-operable, and respectful of reduced-motion preferences.
5. **Honest labels.** Practice work is named practice work; synthetic preview data is disclosed.

## Accessibility & Inclusion

- Target WCAG 2.2 AA: semantic landmarks, one `h1` per view, visible focus rings, a skip link that does not disturb routing, 44px+ primary touch targets, text contrast verified at ≥ 4.5:1 for body copy.
- Persian text carries `lang="fa"` and `dir="rtl"`; the interface itself is English.
- `prefers-reduced-motion: reduce` disables the marquee scroll, seal rotation, entrance animation, and smooth scrolling.
- Full keyboard path through header, work filters, project rows, case files, and the mobile menu (Escape closes it).
