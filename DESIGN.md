---
name: Matin Mobini — Portfolio
description: An open studio wall in cobalt and citron, crossed with a ruled project ledger that opens into real case files.
colors:
  cobalt: "#1c33ee"
  cobalt-deep: "#1424b8"
  cobalt-wash: "#dfe3ff"
  ink: "#0d0f1e"
  ink-soft: "#333752"
  chalk: "#f4f3ee"
  paper: "#fdfcf8"
  citron: "#d9ff57"
  citron-bright: "#e7ff8f"
  coral: "#ff6b4d"
  muted: "#55586b"
  on-cobalt-soft: "#dfe3ff"
  on-ink-soft: "#c9d0f5"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Onest, sans-serif"
    fontSize: "clamp(3.4rem, 9vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, Onest, sans-serif"
    fontSize: "clamp(2.25rem, 4.9vw, 4.05rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.032em"
  title:
    fontFamily: "Bricolage Grotesque, Onest, sans-serif"
    fontSize: "clamp(1.5rem, 2.2vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Onest, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  lede:
    fontFamily: "Onest, sans-serif"
    fontSize: "clamp(1.03rem, 1.22vw, 1.17rem)"
    fontWeight: 400
    lineHeight: 1.66
    letterSpacing: "normal"
  body-strong:
    fontFamily: "Onest, sans-serif"
    fontSize: "0.97rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.005em"
  label:
    fontFamily: "DM Mono, monospace"
    fontSize: "0.7rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.05em"
  persian:
    fontFamily: "Vazirmatn, Onest, sans-serif"
    fontSize: "clamp(1.1rem, 1.42vw, 1.28rem)"
    fontWeight: 500
    lineHeight: 2.05
    letterSpacing: "normal"
rounded:
  sm: "10px"
  md: "14px"
  frame: "16px"
  lg: "20px"
  xl: "22px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  gutter: "clamp(20px, 4.2vw, 56px)"
  section: "clamp(68px, 8.4vw, 124px)"
components:
  button-citron:
    backgroundColor: "{colors.citron}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-citron-hover:
    backgroundColor: "{colors.citron-bright}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  button-cobalt:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.paper}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-cobalt-hover:
    backgroundColor: "{colors.cobalt-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.chalk}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-outline-ink:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-sm:
    padding: "0 15px"
    height: "40px"
    rounded: "{rounded.pill}"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.pill}"
    padding: "0 15px"
    height: "40px"
  filter-chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.pill}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 9px"
    height: "26px"
  preview-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "17px"
  project-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  side-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  sync-pill:
    backgroundColor: "rgba(7, 13, 70, 0.42)"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
---

# Design System: Matin Mobini — Portfolio

## Overview

**Creative North Star: "The Open Studio Ledger"**

The site is imagined as two surfaces pinned together. The first is an open studio wall painted saturated cobalt, marked with crop marks at the corners and a slowly turning *Open Studio · Always Learning* seal. Real screenshots hang on that wall like freshly printed plates, slightly tilted and stacked with generous gaps. The second surface is a warm chalk desk where the work is catalogued: ruled index rows, mono catalog numbers, and case files laid out like editorial spreads with a screenshot plate, a spec bar, and a sidebar of live GitHub facts.

The tension between the two is the identity — loud, confident color on the studio surfaces, quiet and exacting editorial order on the reading surfaces. Citron appears as a single highlighter signal, coral only as a small stamp (the star bursts and the offline status dot). Nothing is decorative for its own sake: every frame holds a real screenshot, every number is either live from GitHub or absent.

**Key Characteristics:**
- Saturated cobalt fields for the hero, header, footer and "next case" banner; warm chalk and paper for reading.
- Citron used as a signal accent on exactly one primary action or highlight per composition.
- Real app captures in browser chrome, tilted and shadowed like prints — never abstract mockups.
- Ruled lists and mono metadata that read like a design studio's project ledger.
- One display family (Bricolage Grotesque) with tight leading; Onest for reading, DM Mono for data, Vazirmatn for Persian.

## Colors

A three-color system with high contrast: a saturated cobalt primary, a citron highlighter, and warm paper neutrals with coral reserved for small stamps and warnings.

### Primary
- **Studio Cobalt** (`#1c33ee`): hero, header, footer, "next case" banner, primary links, active markers, heading ink on paper. The signature field color.
- **Deep Cobalt** (`#1424b8`): hover state for cobalt buttons and the next-case banner.
- **Cobalt Wash** (`#dfe3ff`): inline note background (auto-generated case notes) and avatar fallback.

### Tertiary
- **Citron Signal** (`#d9ff57`): primary CTA on cobalt, the accent line of the name lockup, the marquee strip, seal fill, brand mark tile, focus rings on dark surfaces. Always paired with ink or cobalt text, never with white.
- **Citron Bright** (`#e7ff8f`): hover state for citron buttons.
- **Coral Stamp** (`#ff6b4d`): star bursts beside the name and section titles, offline/warning status dots. Never used for body text.

### Neutral
- **Ink** (`#0d0f1e`): body text on light surfaces, the About section background, active filter fill, primary icon marks.
- **Ink Soft** (`#333752`): secondary reading copy on chalk and paper.
- **Muted** (`#55586b`): metadata, captions, labels on light surfaces (6.31:1 on chalk).
- **Chalk** (`#f4f3ee`): page background and light cards on dark surfaces.
- **Paper** (`#fdfcf8`): raised cards, panels and browser chrome on chalk.
- **Soft on Cobalt** (`#dfe3ff`) / **Soft on Ink** (`#c9d0f5`): secondary copy on cobalt and ink fields.

### Named Rules

**The Cobalt Field Rule.** Cobalt is a full-bleed wall for the hero, the sticky header, the footer and the next-case banner; reading sections (Work, case files) stay on chalk with paper cards. Cobalt is never a thin decorative stripe.

**The Citron Signal Rule.** Citron marks the single most important action or highlight in a view. It always carries ink or cobalt text on top, and focus rings switch to citron whenever the surface is cobalt, ink or citron.

## Typography

**Display Font:** Bricolage Grotesque (variable 200–800), with Onest as fallback.
**Body Font:** Onest (variable 100–900), with system sans fallback.
**Label / Mono Font:** DM Mono (400, 500) — every number, URL, catalog index, status and label.
**Persian Font:** Vazirmatn (variable, Arabic subset) for the Persian greeting and bio.

Bricolage Grotesque gives the name lockup and case titles an ink-trap, editorial-poster character without relying on a default system face. Onest keeps reading copy quiet and modern. DM Mono makes live data (repo names, stars, dates, clock times) feel instrument-like and clearly separable from prose.

### Hierarchy
- **Display** (Bricolage Grotesque 800, `clamp(3.4rem, 9vw, 6rem)`, line-height 0.88, tracking -0.035em, uppercase): hero name only. Never exceeds 6rem; case titles top out at 6rem with -0.04em tracking.
- **Headline** (Bricolage Grotesque 700, `clamp(2.25rem, 4.9vw, 4.05rem)`, line-height 0.98, tracking -0.032em): section titles (Work, About, footer CTA, not-found).
- **Title** (Bricolage Grotesque 700, `clamp(1.5rem, 2.2vw, 2rem)`, line-height 1.05, tracking -0.025em): project row titles and preview panel titles.
- **Lede** (Onest 400, `clamp(1.03rem, 1.22vw, 1.17rem)`, line-height 1.66, max 46ch): hero intro and case summaries.
- **Body** (Onest 400, 1rem, line-height 1.55): descriptions, features, sidebars. Secondary copy sits at 0.86–0.99rem with line-height ≥ 1.55.
- **Label** (DM Mono 400/500, 0.65–0.75rem, uppercase tracking 0.03–0.06em): status, meta labels, catalog numbers, sync readouts, frame URLs.
- **Persian** (Vazirmatn 500, `clamp(1.1rem, 1.42vw, 1.28rem)`, line-height 2.05): greeting and bio, always with `lang="fa"` and `dir="rtl"`.

## Layout

- **Container:** max-width 1320px with a fluid gutter of `clamp(20px, 4.2vw, 56px)`. Sections breathe with `clamp(68px, 8.4vw, 124px)` vertical padding.
- **Header:** sticky, 72px tall, cobalt, full-bleed. Sections carry `scroll-margin-top` so hash navigation lands 76px below the viewport top, clear of the header.
- **Hero (≥ 980px):** two-column grid — copy on the left, a square collage stage (max 540px) on the right with three absolutely positioned, tilted screenshot slots, an overlapping rotating seal, and crop marks around the section. Below 980px the columns stack, copy first.
- **Work (≥ 1000px):** ruled index (1.15fr) beside a sticky preview panel (0.85fr) with the active project; hovering or focusing a row updates the panel. Below 1000px the split is replaced by stacked project cards (two columns from 720px).
- **Case files (≥ 960px):** 5-column meta bar, full-width cover plate, then a body grid (1.5fr main, 0.82fr sticky sidebar). Below 960px the sidebar drops beneath the story; the meta bar folds to two columns below 820px.
- **About:** two columns (bio card 5fr, toolkit + GitHub panel 7fr), single column below 1000px; GitHub stat tiles fold from 4 columns to 2×2 below 620px.
- **Breakpoints:** 420, 520, 600, 620, 720, 760 (mobile nav), 820, 860, 980, 999/1000 (work layout). Phone-first testing at 390×844.

## Elevation & Depth

The system uses ambient, soft, colored shadows that lift paper off chalk and prints off cobalt — never hard offset shadows. On dark fields, cards flip to chalk/paper to create depth through tonal contrast rather than glow.

**Shadow Vocabulary**
- **Soft floating card** — `0 26px 54px -38px rgba(10, 14, 40, 0.4)`: preview panel, project cards at rest/hover, browser frames.
- **Pinned print** — `0 34px 64px -30px rgba(4, 7, 38, 0.72), 0 14px 26px -18px rgba(4, 7, 38, 0.5)`: tilted hero screenshots; deepens and lifts 8px on hover/focus.
- **Dark-room card** — `0 34px 64px -44px rgba(0, 0, 0, 0.9)`: chalk cards sitting inside the ink About section.
- **Menu drop** — `0 28px 44px -26px rgba(5, 8, 40, 0.7)`: mobile navigation sheet and skip link.
- **Seal lift** — `drop-shadow(0 10px 16px rgba(4, 7, 38, 0.35))`: the rotating studio seal.

**The Print-on-the-Wall Rule.** Screenshots always appear as real captures inside a light frame with browser chrome; when they sit on cobalt they are tilted (-3°, 3°, 1.5°) and shadowed like pinned prints, and straighten/lift only in response to hover or keyboard focus.

## Shapes

- **Pills (999px):** every button, filter chip, topic chip and the sync readout. Actions are capsules, never rectangles.
- **Rounded plates:** 10–16px for browser chrome and inset media, 20–22px for cards, panels, cover plates and the next-case banner, 14px for inline auto-notes.
- **Borders:** 1px hairline rules in ink at 12–24% opacity for dividers and outlines; 1.5px for outlined buttons and crop marks. On dark fields, borders flip to chalk at 16–22% opacity.
- **Marks:** four corner crop marks on the hero, an 8-point star burst (coral) as the recurring punctuation, and a circular studio seal with a 4-point star centre. Icon buttons and step arrows are perfect circles.
- **Browser chrome:** three muted dots and a mono URL on a warm off-white bar; compact variant (11px radius, 0.62rem URL) for secondary frames.

## Components

**Buttons** — Capsule actions with 48px minimum height, 600 Onest at 0.97rem, gap 9px and a trailing icon that shifts on hover. Variants: citron (ink text on citron, the single primary action on cobalt), cobalt (white on cobalt, primary on light), outline-light (chalk border on cobalt/ink), outline-ink (ink border on chalk), small (`btn--sm`, 40px height, used in panels and cards). Hover deepens background and adds a soft colored shadow; active nudges down 1px; disabled drops to 70% opacity. Focus-visible shows a 3px outline with 3px offset in `--focus`.

**Filter chips** — 40px pill toggles with a count in DM Mono. Rest: transparent with a hairline border; hover: paper fill with ink border; pressed (`aria-pressed="true"`): ink fill with chalk text. They control the Work index without changing the URL.

**Sync pill** — Mono readout on the cobalt hero: a dot, a status line, and, when warning, an underlined citron Retry action with inline spinner. Live dot is citron; warning dot is coral; busy dot pulses.

**Project rows (Work index)** — Ruled ledger rows, not cards: 36px mono index, display title, two-line summary, a meta line (status, language, stars, year) and a 38px circular arrow. Hover or focus sets `data-active="true"`, fills the row with paper, shows a 4px cobalt edge bar and turns the arrow cobalt. The first row is active by default.

**Preview panel** — Sticky paper card (22px radius) whose body re-keyed by slug enters with a 0.28s fade-lift. Tinted around the project's own screenshot; contains browser frame, title, category · year, three-line summary, up to four topic chips, and actions (Open case file + live demo / source).

**Project cards** — The mobile/tablet form of Work: paper card, compact browser frame with the tint behind it, title above a mono meta line, three-line summary, topic chips and an "Open case file" footer row with a cobalt circle arrow that nudges right on hover.

**Browser frame** — Paper plate with a chrome bar (three 8px dots, centered mono URL) and a 16:10 screenshot cropped from the top-left. Compact and hero modifiers tighten the chrome.

**Case-file meta bar** — Five ruled cells (Year, Language, Status, GitHub stars, Last push) with mono uppercase labels and 600 values; folds to 2 columns with hairline dividers on small screens.

**Side cards** — Paper cards with 20px radius: "The build" (role, stack chips), "Repository" (mono repo name, ruled rows for stars/forks/dates, topic chips, cobalt repo link), each with a 30px black circular glyph in the header.

**Next case banner** — Full-width cobalt capsule-card with a mono "Next case file" label in citron, white display title, tagline, and a 56px citron circle arrow that slides right on hover.

**Status labels** — Mono uppercase with a 7px dot: filled cobalt for "Live demo", hollow ring for "Source only".

**Studio seal** — Circular citron stamp with rotating circular text and a 4-point star, positioned at the top-right of the hero stage; drop-shadowed and non-interactive.

## Do's and Don'ts

### Do:
- **Do** keep display type at or below 6rem with line-height ≤ 0.98 and tracking no tighter than -0.04em.
- **Do** pair citron with ink or cobalt text, and verify every new color combination reaches 4.5:1 for body copy (existing pairs: white on cobalt 7.62, chalk on cobalt 6.85, citron on cobalt 6.67, citron on ink 16.66, coral on ink 6.76, muted on chalk 6.31).
- **Do** show real screenshots inside browser chrome with descriptive `alt` text that states what is visible.
- **Do** keep at least one explicit primary action per section, and make every external link open in a new tab with `rel="noreferrer noopener"` plus visually hidden "(opens in new tab)" text.
- **Do** keep the focus ring at 3px with 3px offset and switch `--focus` to citron inside cobalt, ink and citron surfaces.
- **Do** let the GitHub sync disclose its state: live (clock time + repo count), checking, snapshot, or stale with Retry.

### Don't:
- **Don't** add kicker/eyebrow labels above headings; headings speak for themselves.
- **Don't** use gradient text, hard offset shadows, emoji or unicode glyphs as icons, or system display faces — use Bricolage Grotesque and the SVG marks in `src/components/icons.tsx`.
- **Don't** box list items in cards on desktop; the Work index stays a ruled ledger until the 1000px breakpoint.
- **Don't** invent metrics, quotes, clients or projects; if GitHub does not provide a number or a demo, omit it or label the project "Source only".
- **Don't** animate when `prefers-reduced-motion: reduce` is set; the marquee becomes horizontally scrollable and the seal stops spinning.
- **Don't** let any layout cause horizontal page overflow between 320px and 1440px; wide elements clip inside their own section instead.
