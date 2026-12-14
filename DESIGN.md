---
name: Arlindo B. Mayor Jr. Portfolio
description: Architectural technical-editorial portfolio for a full-stack, ESP32 IoT, and QA developer.
colors:
  obsidian-ground: "#0b0e14"
  obsidian-recessed: "#111620"
  obsidian-surface: "#161c28"
  obsidian-hover: "#1e2738"
  obsidian-border: "#253044"
  obsidian-border-strong: "#3c4d6b"
  obsidian-ink: "#f2f5fa"
  obsidian-ink-secondary: "#c4cfdf"
  obsidian-ink-muted: "#98a8c0"
  cobalt-signal: "#63a4ff"
  cobalt-signal-ink: "#061325"
  cobalt-tint-dark: "#142744"
  cobalt-tint-ink-dark: "#a8ccff"
  mineral-paper: "#f7f8fa"
  mineral-recessed: "#eef2f7"
  mineral-surface: "#ffffff"
  mineral-border: "#d5dde8"
  mineral-ink: "#0d131c"
  mineral-ink-secondary: "#374357"
  mineral-ink-muted: "#4b5a72"
  blueprint-cobalt: "#0f52ba"
  pine-hybrid-dark: "#6ee7d8"
  pine-hybrid-bg-dark: "#0c2b28"
  amber-qa-dark: "#ffc078"
  amber-qa-bg-dark: "#2f1d0a"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.35rem, 4.7vw, 3.85rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.85rem, 3.2vw, 2.55rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label-mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
spacing:
  section-y: "84px"
  section-y-mobile: "60px"
  card-pad: "26px"
  container-max: "1160px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-signal}"
    textColor: "{colors.cobalt-signal-ink}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.obsidian-ink}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
    height: "44px"
  role-badge-programmer:
    backgroundColor: "{colors.cobalt-tint-dark}"
    textColor: "{colors.cobalt-tint-ink-dark}"
    rounded: "6px"
    padding: "4px 10px"
  role-badge-hybrid:
    backgroundColor: "{colors.pine-hybrid-bg-dark}"
    textColor: "{colors.pine-hybrid-dark}"
    rounded: "6px"
    padding: "4px 10px"
  role-badge-qa:
    backgroundColor: "{colors.amber-qa-bg-dark}"
    textColor: "{colors.amber-qa-dark}"
    rounded: "6px"
    padding: "4px 10px"
  project-card:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.obsidian-ink}"
    rounded: "{rounded.lg}"
    padding: "26px"
---

# Design System: Arlindo B. Mayor Jr. Portfolio

## Overview

**Creative North Star: "Field Test Dossier"**

This system treats Arlindo B. Mayor Jr.'s developer portfolio like an engineering field dossier rather than a decorative startup landing page. It pairs real hardware and interface photography with hairline structural borders, calibrated dark and light surfaces, and disciplined monospace telemetry so OJT recruiters and engineering leads can verify both builder and QA rigor within seconds.

The design explicitly rejects generic SaaS portfolio tropes: no multi-theme color gimmicks, no empty monogram avatar boxes, no uppercase kickers above headings, no decorative pulsing dots, no elastic bounce animations, and no justified text columns. Every surface exists to frame real work and keep the CV and contact actions effortless to reach.

**Key Characteristics:**
- Architectural two-mode calibration (Obsidian Bench dark mode and Mineral Paper light mode) clearing ≥6:1 contrast across core pairs.
- Immediate proof in the first viewport via a clickable ESP32 hardware proof plate and tabular dossier metadata.
- Strict semantic role color-coding distinguishing Programmer, Hybrid QA + Dev, and QA Tester contributions.
- Crisp inline SVG iconography in a single `1.75px` stroke weight replacing Unicode arrows and emoji.

## Colors

A restrained technical-editorial palette anchored in cool obsidian and mineral neutrals, led by Blueprint Cobalt for interactive actions and three calibrated semantic role inks.

### Primary
- **Cobalt Signal (Dark)** (`#63a4ff`) & **Blueprint Cobalt (Light)** (`#0f52ba`): Primary CTAs, active filter states, focus rings, brand period accent, and interactive hover borders. Paired with Obsidian Ink (`#061325`) in dark mode and pure white (`#ffffff`) in light mode.

### Secondary (Semantic Roles)
- **Cobalt Programmer** (`#a8ccff` on `#142744` dark; `#0c4196` on `#e6effd` light): Dedicated exclusively to `Programmer` project role badges.
- **Pine Hybrid** (`#6ee7d8` on `#0c2b28` dark; `#0a5851` on `#e1f4f1` light): Dedicated to `QA Tester & Supporting Programmer` badges and QA matrix verification markers.
- **Burnt Amber QA** (`#ffc078` on `#2f1d0a` dark; `#873a00` on `#fff0dd` light): Dedicated to `QA Tester` role badges and QA matrix header tags.

### Neutral
- **Obsidian Ground / Recessed / Surface (Dark)** (`#0b0e14`, `#111620`, `#161c28`): Layered carbon tones separating alternating sections and media frames without heavy shadows.
- **Mineral Paper / Recessed / Surface (Light)** (`#f7f8fa`, `#eef2f7`, `#ffffff`): Cool architectural paper surfaces avoiding beige/cream tinting while keeping screenshots neutral.
- **Primary / Secondary / Muted Ink**: `#f2f5fa`, `#c4cfdf`, `#98a8c0` (dark) and `#0d131c`, `#374357`, `#4b5a72` (light).

### Named Rules
**The Six-to-One Floor Rule.** Every body, label, and role badge pairing must clear WCAG AA (`4.5:1`) in both dark and light modes, targeting `≥6:1` on primary surfaces so corporate Windows light-mode viewers never encounter washed-out buttons or metadata.

**The Role-Color Honesty Rule.** Semantic tints (Cobalt, Pine, Amber) carry meaning only for project contribution roles and verification indicators—never decorative gradients or random section accents.

## Typography

**Display Font:** `Bricolage Grotesque` (600, 700, 800) — an expressive architectural neo-grotesk with tight tracking that gives headlines personality without generic SaaS sameness.
**Body Font:** `Public Sans` (400, 500, 600, 700) — engineered for long-form legibility and crisp scannability across desktop and mobile viewports.
**Monospace Font:** `JetBrains Mono` (400, 500, 600) with `tabular-nums` — reserved strictly for counters, specs, dates, role badges, and QA test metrics.

### Hierarchy
- **Display** (`800`, `clamp(2.35rem, 4.7vw, 3.85rem)`, line-height `1.04`, tracking `-0.035em`, `max-width: 14ch`): Hero thesis statement only.
- **Headline** (`700`, `clamp(1.85rem, 3.2vw, 2.55rem)`, line-height `1.08`, tracking `-0.03em`): Section headings (`Selected work`, `Capabilities`, `Background & recognition`, `Contact`).
- **Title** (`700`, `1.55rem`–`2rem`, line-height `1.12`–`1.15`, tracking `-0.025em`): Project titles and Case Study drawer headers.
- **Body** (`400`, `0.95rem`–`1.0625rem`, line-height `1.65`–`1.68`, left-aligned with `text-wrap: pretty`, measure `56–65ch`): Project summaries, bio prose, and timeline entries.
- **Label / Mono** (`500`, `0.8125rem` / `13px` minimum floor, line-height `1.2`, normal tracking): Role badges, counters (`1 / 6`), tool counts, dates, and tech tags.

## Layout

Centered container (`min(100% - 2rem, 1160px)`) alternating full-bleed ground (`--bg`) and recessed (`--bg-alt`) bands separated by `1px` borders.

- **Hero:** Asymmetric 2-column grid (`1.22fr` / `0.92fr`, `3rem` gap) collapsing to single column at `≤1024px`.
- **Selected Work:** Full-width pinned capstone (`1.05fr` / `0.95fr`) above alternating project cards (`0.96fr` / `1.14fr`). Every grid column enforces `min-width: 0` to prevent horizontal overflow on `390px` viewports.
- **Capabilities:** 4-column hairline-topped grid (`repeat(4, minmax(0, 1fr))`), collapsing to 2 columns at `≤1024px` and 1 column at `≤720px`.
- **Background & Recognition:** 2-column split (`0.85fr` / `1.15fr`) with static intro + `Dean's Lister` card beside a tabular-date chronological ledger.
- **Spacing Rhythm:** `84px` (`5.25rem`) desktop vertical section padding, `60px` (`3.75rem`) on mobile (`≤720px`).

## Elevation & Depth

Depth relies primarily on tonal surface layering (`--bg` → `--bg-alt` → `--surface`) and crisp `1px` structural borders, reserving soft offset shadows only for focal plates, hovered cards, and modal overlays.

- **Shadow Vocabulary:**
  - `shadow-sm`: `0 6px 20px rgba(3, 6, 12, 0.32)` (dark) / `0 4px 16px rgba(13, 19, 28, 0.06)` (light) — hero proof plate, capstone card, carousel arrows, card hover lift.
  - `shadow-lg`: `0 24px 64px rgba(2, 4, 10, 0.62)` (dark) / `0 22px 56px rgba(13, 19, 28, 0.14)` (light) — slide-over Case Study drawer and toast notifications.

## Shapes

Structured architectural corners scaling cleanly by surface hierarchy:
- **Small (`8px`)**: Buttons, icon controls, filter tabs, thumbnails, and drawer gallery items.
- **Medium (`12px`)**: Media frames, QA Verification Matrix card, and recognition callout.
- **Large (`16px`)**: Hero Featured Proof Plate, Pinned Capstone container, and Project cards.
- **Badges & Tags (`6px`)**: Role badges and stack tags use crisp `6px` corners rather than bloated pill shapes.

## Components

- **Buttons (Primary, Secondary, Ghost):** `44px` minimum height (`40px` compact `.btn-sm`), `8px` radius, `Public Sans` `600`, `1.75px` inline SVG trailing icon. Active press shifts `1px` downward; hover uses subtle brightness/surface shifts with `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Sticky Navigation:** `72px` height with `Arlindo.` mark, 4 scroll-spy links (`aria-current="location"`), single-click `44×44px` Light/Dark toggle, and persistent `Resume` CTA across desktop and mobile.
- **Featured Proof Plate:** Hero hardware frame (`16:10` real photo) paired with a 3-row hairline dossier list and full-width cobalt-tinted action bar opening the AquaGas case study.
- **QA Verification Scope Card (Signature Component):** Interactive HTML/CSS test matrix for `CramRumble` presenting verified QA areas and statuses without relying on placeholder illustrations.
- **Case Study Drawer & Lightbox:** Accessible `role="dialog"` overlays with `inert` background isolation, `Tab`/`Shift+Tab` focus trapping, `history.pushState`/`popstate` browser-Back sync, and opener focus restoration.

## Do's and Don'ts

### Do:
- **Do** keep `min-width: 0` on every CSS Grid child that wraps media or horizontal thumbnail strips so `390px` viewports never overflow.
- **Do** use `JetBrains Mono` strictly for tabular numbers, dates, counters, role badges, and technical specifications at `≥13px` (`0.8125rem`).
- **Do** pair every local drawer trigger with a right-arrow SVG and reserve up-right external-arrow SVGs strictly for external URLs and PDFs.
- **Do** update project thumbnails in place without re-rendering surrounding lists so keyboard focus and carousel state remain intact.

### Don't:
- **Don't** place uppercase kickers or eyebrows above headings (`<h1>` or `<h2>`).
- **Don't** apply `text-align: justify`, elastic bounce easing (`cubic-bezier` with `y > 1`), or pulsing status dots.
- **Don't** add multi-theme color pickers, blank initial-letter avatar boxes, or personal social links (Facebook, Instagram, `viber://`) to recruiter CTAs.
- **Don't** ship empty `<img src="">` elements in static HTML or gate initial project rendering behind IndexedDB.
