# Arlindo B. Mayor Jr. — Developer, IoT Builder & QA Portfolio

A clean, zero-dependency portfolio website showcasing full-stack web applications, ESP32 IoT systems, and QA testing work.

- **GitHub:** [@cindigo-09](https://github.com/cindigo-09)
- **Email:** arlindo.mayoruc@gmail.com
- **Live Site (GitHub Pages):** `https://cindigo-09.github.io/Portfolio/` *(enable in repo **Settings → Pages → main / root**)*

---

## Featured Projects

| Project | Role | Stack | Links |
|---|---|---|---|
| **SafeDegrees** | Programmer | Flutter, Dart, ESP32, DS18B20, Bluetooth A2DP, Node.js, Supabase, Render, GitHub Actions | [Repo](https://github.com/cindigo-09/SafeDegrees-ESP32_Project) · [Live Web](https://safedegrees.onrender.com/) |
| **RestockSense** | Programmer | ESP32, C++, HX711 Load Cell, Node.js, HTML/CSS/JS, mDNS, Captive Portal, Render | [Repo](https://github.com/cindigo-09/RestockSense-ESP32_Project) |
| **Musika.AI** | Programmer | React 19, Vite, Node.js, Express 5, Supabase, OpenRouter AI, Jamendo API, Chart.js, Vercel | [Repo](https://github.com/cindigo-09/musika.ai) |
| **AquaGas (Capstone)** | QA Tester & Supporting Programmer | Flutter, TypeScript, Node.js, Python FastAPI, TimescaleDB, Redis, ESP32, Docker, 115 QA Test Cases | [Repo](https://github.com/cindigo-09/AquaGas-CAPSTONE) |
| **CramRumble** | QA Tester | React, Vite, Tailwind CSS, Node.js, Express, MongoDB, Socket.io, Google Gemini API | *Placeholder link* |

### Project Summaries

- **SafeDegrees** (*Programmer*): Real-time water temperature monitoring & accessibility alarm system (built with Dysesthesia accessibility in mind) using an ESP32 + waterproof DS18B20 probe, Flutter app, Bluetooth A2DP voice alerts, local Wi-Fi auto-discovery with cloud fallback, Android home-screen widget, and PDF event history export.
- **RestockSense** (*Programmer*): Facility handsoap & supply monitor using an ESP32 + HX711 load cell scale, zero-config captive-portal Wi-Fi setup (`restocksense.local`), noise-smoothed weight telemetry, and a live Node.js web dashboard.
- **Musika.AI** (*Programmer*): Mood-driven web music player tackling curation fatigue with OpenRouter NLP mood matching, Jamendo track streaming, Chart.js analytics, and PDF/CSV exports.
- **AquaGas (Capstone)** (*QA Tester & Supporting Programmer*): AI-IoT biogas monitoring ecosystem combining ESP32 telemetry, Python FastAPI methane yield prediction, waste collection routing, Flutter mobile client, TimescaleDB, and Redis—verified across 115 documented test cases.
- **CramRumble** (*QA Tester*): *"Turn your class notes into live multiplayer quizzes in seconds."* Upload PDF/DOCX/TXT notes to generate Gemini AI quizzes playable via 6-digit room codes across **Cram Mode**, **Party Mode**, and **Team Battle** (2v2–4v4) with Weak Topics Reports. Focused on API/Socket.io test suites and multiplayer edge-case QA.

---

## Features of This Portfolio Site

- Pure static **HTML, CSS, and Vanilla JS** — zero build step required, GitHub Pages ready (`.nojekyll` included)
- **6 built-in color themes** (`Carbon Dark`, `Paper Light`, `Ocean`, `Espresso`, `Forest`, `Crimson`) with swatch picker, `localStorage` persistence, and system-theme detection
- **Photos & Project Galleries (Media Studio)** — upload your portrait, personal photos, and multi-photo project galleries via drag-and-drop (saved in IndexedDB), zoom with a fullscreen Lightbox, and export `media-config.js` to publish photos permanently on GitHub Pages
- **Interactive role/category filtering** (`All`, `Programmer`, `QA & Testing`, `IoT / ESP32`, `AI & Web`)
- **Slide-over Case Study Drawer** with `#case-study/<id>` deep links, screenshot galleries, architecture overview, role breakdown, and tech stack
- **One-click email copy** with toast notifications and responsive mobile navigation

---

## Quick Customization (Placeholders)

Update the placeholder links and optional profile info whenever you're ready:

1. **Social links, Resume PDF, Location & Education:** edit `index.html` (search for `Placeholder` or `Editable`).
2. **Project live demos or CramRumble repo link:** edit the `PROJECTS` array in `script.js` (`repoUrl` and `liveUrl` fields).
3. **Your Pictures & Project Screenshots:** click **Photos** in the navbar to upload/preview right in the browser, or place permanent image files inside `assets/profile/` and `assets/projects/<project>/` and update `media-config.js` (or use **Export media-config.js**). See `assets/README.md` for details.

---

## Local Preview & Deployment

- **Preview locally:** open `index.html` in a browser, or run any static server (e.g., `npx serve .` or `python -m http.server 8080`).
- **Deploy on GitHub Pages:**
  1. Go to **Settings → Pages** in `cindigo-09/Portfolio`.
  2. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)` → **Save**.
  3. Your portfolio will be live at `https://cindigo-09.github.io/Portfolio/`.
