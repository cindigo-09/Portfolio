# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are IT, software engineering, and QA internship (OJT) recruiters, hiring managers, and tech leads in Cebu (on-site or hybrid) or remote. They arrive from a resume, LinkedIn profile, or GitHub link with a few minutes to evaluate whether Arlindo B. Mayor Jr. can ship working code, work reliably across a real stack, and test software thoroughly before inviting him to interview.

## Product Purpose

Arlindo B. Mayor Jr.'s developer portfolio exists to turn recruiter visits into internship (OJT) interviews. It showcases five real software, IoT, and QA projects with concrete roles, technical architectures, and visual evidence, paired with direct access to his CV (`assets/Arlindo_Mayor-CV.pdf`) and contact details. Success means a visitor can verify his dual build-and-test capability within seconds and immediately open his resume or reach out.

## Positioning

A balanced full-stack/IoT builder and hands-on QA engineer: unlike typical student portfolios that only show frontend clones, Arlindo ships end-to-end systems spanning physical ESP32 hardware (DS18B20 probes, HX711 load cells, Bluetooth A2DP voice alerts), Flutter mobile apps, and Node.js/React/FastAPI backends—and backs that up with disciplined QA execution (115 documented unit, integration, and end-to-end test cases on the AquaGas capstone, plus API and Socket.io multiplayer edge-case testing on CramRumble).

## Operating Context

- Viewed on desktop and mobile browsers by recruiters scanning candidates quickly alongside a PDF resume or LinkedIn tab.
- Currently hosted as a zero-build static site (`index.html`, `styles.css`, `script.js`, `media-config.js`, `.nojekyll`) deployed on GitHub Pages (`cindigo-09.github.io/Portfolio`) and compatible with Vercel.
- Recruiters inspect both high-level project summaries and deeper case-study breakdowns (architecture, exact role, stack, live/repo links, and hardware/UI photos) before downloading the CV or copying the email address.

## Capabilities and Constraints

- **Must preserve:**
  - Interactive Case Study drawer with `#case-study/<id>` deep links, architecture/role/highlights breakdown, and next-project navigation.
  - Project photo lightbox (fullscreen zoom, captions, keyboard and arrow navigation) and multi-photo project galleries.
  - One-click CV download/view (`assets/Arlindo_Mayor-CV.pdf`) and one-click email copy (`arlindo.mayoruc@gmail.com`) with clear feedback.
  - Role/category filtering across projects (`All`, `Programmer`, `QA & Testing`, `IoT / ESP32`, `AI & Web`).
  - Honest, explicit role labeling distinguishing Programmer vs. QA Tester vs. QA Tester & Supporting Programmer contributions.
- **Not locked as mandatory (may be simplified or replaced during redesign):**
  - 6-theme color picker (Carbon Dark, Paper Light, Ocean, Espresso, Forest, Crimson).
  - In-browser Media Studio upload modal (IndexedDB + `media-config.js` export).
  - Personal social channels (Facebook, Instagram, Viber) vs. focusing on professional recruiter channels (GitHub, LinkedIn, Email, CV).
- **Open / undecided facts:**
  - No personal portrait photo or personal gallery photos are currently provided in `assets/profile/`.
  - CramRumble has no project screenshots yet (`assets/projects/cramrumble/` is empty) and no live deployment URL.
  - Additional certifications, awards, or conferences beyond Dean's Lister (2023–present, University of Cebu – Lapu-Lapu and Mandaue) are not yet supplied and must not be fabricated.

## Brand Commitments

- **Name & identity:** Arlindo B. Mayor Jr. (`Arlindo.`), BSIT student (Dean's Lister, expected graduation 2027) at University of Cebu – Lapu-Lapu and Mandaue, based in Lapu-Lapu City, Cebu, Philippines.
- **Voice:** Direct, grounded, factual, and honest about specific roles (no inflated titles or invented metrics).
- **Contact & links:**
  - Email: `arlindo.mayoruc@gmail.com`
  - Phone / Viber: `+63 928-934-6427`
  - GitHub: `https://github.com/cindigo-09`
  - LinkedIn: `https://www.linkedin.com/in/arlindomayor1104`
  - Resume PDF: `assets/Arlindo_Mayor-CV.pdf`
- **Volunteered reference constraint:** User wants the portfolio redesigned in the general editorial spirit/style of `https://marnol20-portfolio.vercel.app/` without copying it.

## Evidence on Hand

- **Resume:** `assets/Arlindo_Mayor-CV.pdf`
- **AquaGas (Pinned Capstone — QA Tester & Supporting Programmer):** 6 real photos in `assets/projects/aquagas/` (capstone defense, Flutter home monitor app, ESP32 enclosure, solenoid valve & scrubber, pressure sensor, MQ gas sensor); repo `https://github.com/cindigo-09/AquaGas-CAPSTONE`; 115 verified QA test cases.
- **SafeDegrees (Programmer):** 5 real photos in `assets/projects/safedegrees/` (team presentation, web dashboard, Flutter live dial, dispenser prototype, ESP32 wiring); repo `https://github.com/cindigo-09/SafeDegrees-ESP32_Project`; live site `https://safedegrees.onrender.com/`.
- **RestockSense (Programmer):** 4 real photos in `assets/projects/restocksense/` (Node.js dashboard, ESP32 DevKit, HX711 amplifier, 5kg load cell); repo `https://github.com/cindigo-09/RestockSense-ESP32_Project`.
- **Musika.AI (Programmer):** 3 real screenshots in `assets/projects/musika-ai/` (mood playlist, library/player, login screen); repo `https://github.com/cindigo-09/musika.ai`.
- **CramRumble (QA Tester):** repo `https://github.com/antonialexis/cramrumble`; no screenshots or live URL on hand (do not fabricate screenshots).
- **Absences not to fabricate:** portrait photo, testimonials, client logos, unverified awards/certifications, or live URLs for projects without them.

## Product Principles

1. **Proof over hype:** Lead with concrete systems, real hardware/UI photography, and verified engineering/QA outcomes (such as 115 test cases and working ESP32 prototypes) rather than generic buzzwords.
2. **Role clarity:** Always make Arlindo's exact contribution unmistakable on every project (Programmer vs. QA Tester vs. Hybrid) so recruiters trust the work immediately.
3. **Fast path to interview:** Keep the CV, email copy, GitHub, and LinkedIn effortlessly reachable without hunting through chrome or cluttered menus.
4. **Depth on demand:** Keep the main page scannable for a 60-second recruiter pass while letting technical leads open full architecture and role details in the Case Study drawer and Lightbox.

## Accessibility & Inclusion

- Maintain WCAG AA contrast (at least 4.5:1 for body text, 3:1 for large text), keyboard-accessible navigation and dialogs (skip link, Escape/arrow key handling in drawer and lightbox), readable body type sizes, and `prefers-reduced-motion` support.
