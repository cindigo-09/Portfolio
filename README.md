# Arlindo B. Mayor Jr. | Software, IoT & QA Portfolio

Static portfolio site for my ESP32 hardware, mobile and web apps, and QA testing work.

- **GitHub:** [@cindigo-09](https://github.com/cindigo-09)
- **Email:** arlindo.mayoruc@gmail.com
- **Live site:** `https://cindigo-09.github.io/Portfolio/`

---

## Featured Projects

| Project | Role | Stack | Links |
|---|---|---|---|
| **AquaGas (Capstone)** | QA Tester & Supporting Programmer | Flutter, TypeScript, Node.js, Python FastAPI, TimescaleDB, Redis, ESP32, Docker, 115 QA Test Cases | [Repo](https://github.com/cindigo-09/AquaGas-CAPSTONE) |
| **SafeDegrees** | Programmer | Flutter, Dart, ESP32, DS18B20, Bluetooth A2DP, Node.js, Supabase, Render, GitHub Actions | [Repo](https://github.com/cindigo-09/SafeDegrees-ESP32_Project) · [Live Web](https://safedegrees.onrender.com/) |
| **RestockSense** | Programmer | ESP32, C++, HX711 Load Cell, Node.js, HTML/CSS/JS, mDNS, Captive Portal, Render | [Repo](https://github.com/cindigo-09/RestockSense-ESP32_Project) |
| **Musika.AI** | Programmer | React 19, Vite, Node.js, Express 5, Supabase, OpenRouter AI, Jamendo API, Chart.js, Vercel | [Repo](https://github.com/cindigo-09/musika.ai) |
| **CramRumble** | QA Tester | React, Vite, Tailwind CSS, Node.js, Express, MongoDB, Socket.io, Google Gemini API | [Repo](https://github.com/antonialexis/cramrumble) |

### Project Summaries

- **AquaGas (Capstone)** (*QA Tester & Supporting Programmer*): AI-IoT biogas monitor with ESP32 telemetry, Python FastAPI methane yield prediction, waste collection routing, a Flutter mobile client, TimescaleDB, and Redis. Verified across 115 documented QA test cases, with supporting bug fixes on the Flutter client and Node.js routes.
- **SafeDegrees** (*Programmer*): Real-time water temperature monitor and voice alarm for users with dysesthesia. Uses an ESP32 and waterproof DS18B20 probe, a Flutter app, Bluetooth A2DP voice alerts, local Wi-Fi discovery with Render/Supabase cloud fallback, an Android home-screen widget, and PDF event export.
- **RestockSense** (*Programmer*): Facility handsoap dispenser monitor using an ESP32 and HX711 load-cell scale, a captive-portal Wi-Fi setup (`restocksense.local`), noise-smoothed weight readings, and a Node.js web dashboard updating every 300ms.
- **Musika.AI** (*Programmer*): Web music player that turns plain-text mood prompts into playable playlists using OpenRouter AI and the Jamendo API, with Chart.js listening charts and PDF/CSV exports.
- **CramRumble** (*QA Tester*): Multiplayer quiz app that turns uploaded PDF, DOCX, or TXT lecture notes into live 6-digit room-code matches using Google Gemini Structured Outputs. Tested Cram Mode, Party Mode, Team Battle (2v2 to 4v4), Weak Topics reports, API and Socket.io test suites, and disconnect edge cases.

---

## Site Setup

- Pure static HTML, CSS, and vanilla JavaScript with no build step (`.nojekyll` included for GitHub Pages)
- Dark and light themes with `localStorage` persistence and system preference detection
- Role and category filters (`All`, `Programmer`, `QA & Testing`, `IoT / ESP32`, `AI & Web`)
- Slide-over case study drawer with `#case-study/<id>` deep links, architecture notes, role details, and tech stack
- Project galleries configured in `media-config.js` with fullscreen lightbox zoom and keyboard navigation
- One-click email copy and direct PDF resume link (`assets/Arlindo_Mayor-CV.pdf`)

---

## Updating Content

1. **Profile, bio, timeline, and contact links:** edit `index.html`.
2. **Project descriptions, highlights, architecture, and links:** edit the `PROJECTS` array in `script.js`.
3. **Project photos:** place image files inside `assets/projects/<project>/` and list them in `media-config.js`.

---

## Local Preview & Deployment

- **Preview locally:** open `index.html` in a browser, or run a static server such as `npx serve .` or `python -m http.server 8080`.
- **Deploy on GitHub Pages:**
  1. Open **Settings → Pages** in `cindigo-09/Portfolio`.
  2. Under **Build and deployment**, choose **Deploy from a branch** → `main` → `/ (root)` → **Save**.
  3. The site publishes to `https://cindigo-09.github.io/Portfolio/`.
