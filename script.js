/* ==========================================================================
   Arlindo. — Portfolio Data, Workbench Ledger & Case-Study Drawer
   ========================================================================== */

const THEMES = [
  {
    id: 'dark',
    name: 'Carbon Dark',
    themeColor: '#0b0d10',
    swatches: ['#0b0d10', '#141820', '#34d399', '#f3f2ee']
  },
  {
    id: 'light',
    name: 'Paper Light',
    themeColor: '#f6f5f0',
    swatches: ['#f6f5f0', '#ffffff', '#059669', '#11151c']
  },
  {
    id: 'ocean',
    name: 'Ocean',
    themeColor: '#0f2854',
    swatches: ['#0F2854', '#1C4D8D', '#4988C4', '#BDE8F5']
  },
  {
    id: 'espresso',
    name: 'Espresso',
    themeColor: '#fff8f0',
    swatches: ['#FFF8F0', '#C08552', '#8C5A3C', '#4B2E2B']
  },
  {
    id: 'forest',
    name: 'Forest',
    themeColor: '#091413',
    swatches: ['#091413', '#285A48', '#408A71', '#B0E4CC']
  },
  {
    id: 'crimson',
    name: 'Crimson',
    themeColor: '#5e0006',
    swatches: ['#5E0006', '#9B0F06', '#D53E0F', '#EED9B9']
  }
];

const PROJECTS = [
  {
    id: 'safedegrees',
    num: '01',
    title: 'SafeDegrees',
    tagline: 'Real-time ESP32 water temperature monitoring & accessibility alarm ecosystem.',
    category: 'IOT · MOBILE · CLOUD',
    role: 'Programmer',
    roleTone: 'programmer',
    filters: ['programmer', 'iot'],
    codeLabel: 'IOT-01 // ESP32 + FLUTTER',
    repoUrl: 'https://github.com/cindigo-09/SafeDegrees-ESP32_Project',
    liveUrl: 'https://safedegrees.onrender.com/',
    liveLabel: 'Live website',
    summary:
      'Monitors water temperature in real time using a waterproof DS18B20 probe and an ESP32 microcontroller, alerting users through a Flutter mobile app, live cloud dashboard, and paired Bluetooth A2DP voice speaker whenever water becomes dangerously hot or cold.',
    highlights: [
      'Designed with Dysesthesia accessibility in mind—pairing spoken Bluetooth alerts ("It’s hot!" / "It’s cold!") with clear visual dials and mobile notifications.',
      'Auto-discovers the ESP32 on local Wi-Fi via mDNS and UDP broadcast, then switches seamlessly to the Render + Supabase cloud dashboard when away on mobile data.',
      'Ships with an Android home-screen widget, PDF event history export, secret demo/test mode, and automated signed APK builds through GitHub Actions.'
    ],
    architecture:
      'Waterproof DS18B20 Probe → ESP32-WROOM-32 Firmware (Captive Wi-Fi Portal, HTTP API, Bluetooth A2DP Voice) → Flutter Mobile Client (Android/iOS) + Node.js & Supabase Cloud Dashboard deployed on Render.',
    roleDetails:
      'Worked as Programmer across the ESP32 firmware, Flutter mobile UI & local/cloud telemetry sync, Node.js ingestion pipeline, PDF export, and GitHub Actions APK release automation.',
    stack: [
      'Flutter',
      'Dart',
      'ESP32',
      'C++',
      'DS18B20',
      'Node.js',
      'Supabase',
      'Bluetooth A2DP',
      'Render',
      'GitHub Actions'
    ],
    visual: `
      <svg viewBox="0 0 300 175" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="8" y="8" width="284" height="159" rx="14" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.14"/>
        <circle cx="96" cy="90" r="48" stroke="currentColor" stroke-opacity="0.14" stroke-width="8"/>
        <path d="M58 119 A48 48 0 1 1 134 119" stroke="var(--accent)" stroke-width="8" stroke-linecap="round"/>
        <text x="96" y="86" text-anchor="middle" fill="currentColor" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700">34.2°C</text>
        <text x="96" y="105" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">NORMAL RANGE</text>
        <rect x="166" y="34" width="110" height="28" rx="7" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-opacity="0.35"/>
        <text x="178" y="51" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9">PROBE: DS18B20</text>
        <rect x="166" y="72" width="110" height="28" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.14"/>
        <text x="178" y="89" fill="currentColor" fill-opacity="0.8" font-family="JetBrains Mono, monospace" font-size="9">A2DP: VOICE OK</text>
        <rect x="166" y="110" width="110" height="28" rx="7" fill="var(--amber)" fill-opacity="0.12" stroke="var(--amber)" stroke-opacity="0.35"/>
        <text x="178" y="127" fill="var(--amber)" font-family="JetBrains Mono, monospace" font-size="9">HOT LIMIT: 40°C</text>
      </svg>
    `
  },
  {
    id: 'restocksense',
    num: '02',
    title: 'RestockSense',
    tagline: 'ESP32 + HX711 load-cell monitor for real-time facility handsoap & supply tracking.',
    category: 'IOT · WEB SERVICE',
    role: 'Programmer',
    roleTone: 'programmer',
    filters: ['programmer', 'iot'],
    codeLabel: 'IOT-02 // ESP32 + HX711',
    repoUrl: 'https://github.com/cindigo-09/RestockSense-ESP32_Project',
    liveUrl: null,
    liveLabel: 'Live website',
    summary:
      'Monitors facility handsoap and dispenser supply levels in real time using an ESP32 DevKit paired with an HX711 load cell scale, streaming smoothed gram and fill-percentage readings to a clean web dashboard so maintenance teams know when to refill.',
    highlights: [
      'Zero-config captive-portal Wi-Fi setup (RestockSense AP and restocksense.local) plus physical BOOT-button Wi-Fi reset.',
      'Tuned weight smoothing filters out sensor noise while snapping immediately to real dispense changes.',
      'Lightweight Node.js web service paired with a custom animated SVG dispenser dashboard ready for Render.'
    ],
    architecture:
      'HX711 24-bit Load Cell ADC → ESP32 Firmware (Captive Wi-Fi Portal, mDNS, 300 ms Cloud Push) → Node.js HTTP Service & Live Browser Dashboard.',
    roleDetails:
      'Programmed the ESP32 + HX711 firmware, Wi-Fi provisioning portal, Node.js telemetry server, and interactive frontend dashboard.',
    stack: [
      'ESP32',
      'C++ / Arduino',
      'HX711 Load Cell',
      'Node.js',
      'HTML / CSS / JS',
      'mDNS',
      'Captive Portal',
      'Render'
    ],
    visual: `
      <svg viewBox="0 0 300 165" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="8" y="8" width="284" height="149" rx="14" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.14"/>
        <rect x="42" y="34" width="58" height="96" rx="12" stroke="currentColor" stroke-opacity="0.3" stroke-width="2"/>
        <rect x="48" y="70" width="46" height="54" rx="7" fill="var(--accent)" fill-opacity="0.28" stroke="var(--accent)" stroke-opacity="0.7"/>
        <rect x="61" y="22" width="20" height="12" rx="3" fill="currentColor" fill-opacity="0.35"/>
        <text x="122" y="54" fill="currentColor" font-family="Space Grotesk, sans-serif" font-size="24" font-weight="700">68%</text>
        <text x="184" y="54" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11">340 g</text>
        <rect x="122" y="68" width="146" height="8" rx="4" fill="currentColor" fill-opacity="0.1"/>
        <rect x="122" y="68" width="99" height="8" rx="4" fill="var(--accent)"/>
        <text x="122" y="98" fill="currentColor" fill-opacity="0.75" font-family="JetBrains Mono, monospace" font-size="9">SCALE: HX711 LIVE</text>
        <text x="122" y="116" fill="currentColor" fill-opacity="0.55" font-family="JetBrains Mono, monospace" font-size="9">SYNC: 300ms CLOUD PUSH</text>
      </svg>
    `
  },
  {
    id: 'musika-ai',
    num: '03',
    title: 'Musika.AI',
    tagline: 'Mood-driven AI web music player solving curation fatigue through NLP.',
    category: 'AI · FULL-STACK WEB',
    role: 'Programmer',
    roleTone: 'programmer',
    filters: ['programmer', 'ai-web'],
    codeLabel: 'WEB-03 // REACT + OPENROUTER',
    repoUrl: 'https://github.com/cindigo-09/musika.ai',
    liveUrl: null,
    liveLabel: 'Live website',
    summary:
      'An intelligent web-based music player crafted as a digital grimoire that solves curation fatigue by interpreting natural-language mood prompts with AI and streaming matching tracks in seconds.',
    highlights: [
      'Integrates OpenRouter AI for natural-language mood interpretation and Jamendo API for playable music discovery.',
      'Full-stack React 19 + Vite frontend connected to a Node.js / Express 5 backend and Supabase persistence.',
      'Features interactive listening analytics via Chart.js plus PDF and CSV export workflows.'
    ],
    architecture:
      'React 19 + Vite SPA (Bootstrap, Chart.js, jsPDF, PapaParse) → Node.js / Express 5 REST API → Supabase + OpenRouter AI + Jamendo Streaming API, configured for Vercel & Render.',
    roleDetails:
      'Programmed full-stack features across the React frontend and Express/Supabase backend, integrating AI mood curation, analytics, and deployment routing.',
    stack: [
      'React 19',
      'Vite',
      'Node.js',
      'Express 5',
      'Supabase',
      'OpenRouter AI',
      'Jamendo API',
      'Chart.js',
      'Vercel'
    ],
    visual: `
      <svg viewBox="0 0 300 165" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="8" y="8" width="284" height="149" rx="14" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.14"/>
        <rect x="28" y="30" width="244" height="30" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.16"/>
        <text x="42" y="49" fill="currentColor" fill-opacity="0.75" font-family="JetBrains Mono, monospace" font-size="9.5">"late-night rain, calm focus..."</text>
        <g fill="var(--sky)">
          <rect x="40" y="96" width="8" height="28" rx="4" fill-opacity="0.45"/>
          <rect x="56" y="82" width="8" height="42" rx="4" fill-opacity="0.75"/>
          <rect x="72" y="74" width="8" height="50" rx="4"/>
          <rect x="88" y="88" width="8" height="36" rx="4" fill-opacity="0.65"/>
          <rect x="104" y="78" width="8" height="46" rx="4" fill-opacity="0.9"/>
          <rect x="120" y="92" width="8" height="32" rx="4" fill-opacity="0.5"/>
        </g>
        <text x="150" y="93" fill="currentColor" font-family="Space Grotesk, sans-serif" font-size="13" font-weight="600">Mood Match Ready</text>
        <text x="150" y="111" fill="var(--sky)" font-family="JetBrains Mono, monospace" font-size="9">OPENROUTER + JAMENDO</text>
      </svg>
    `
  },
  {
    id: 'aquagas',
    num: '04',
    title: 'AquaGas (Capstone)',
    tagline: 'Smart AI-IoT biogas monitoring ecosystem with methane yield prediction & collection routing.',
    category: 'CAPSTONE · AI-IOT · QA',
    role: 'QA Tester & Supporting Programmer',
    roleTone: 'hybrid',
    filters: ['qa', 'iot', 'ai-web'],
    codeLabel: 'CAP-04 // AI-IOT + 115 QA CASES',
    repoUrl: 'https://github.com/cindigo-09/AquaGas-CAPSTONE',
    liveUrl: null,
    liveLabel: 'Live website',
    summary:
      'Capstone AI-IoT platform designed to track organic waste conversion efficiency, monitor live biogas parameters from ESP32 sensors, predict methane yield through a Python FastAPI ML service, and compute optimal waste collection routes.',
    highlights: [
      'Executed and validated structured QA across 115 documented unit, integration, and end-to-end test cases.',
      'Contributed supporting programming work alongside the primary developers across Flutter and backend flows.',
      'Spans a production-grade stack: Flutter, TypeScript/Express, Python FastAPI, PostgreSQL/TimescaleDB, Redis, ESP32, and Docker.'
    ],
    architecture:
      'ESP32-WROOM-32D Telemetry → Node.js / Express Gateway (REST + WebSockets) → Python FastAPI AI Microservice + Redis Pub/Sub + PostgreSQL / TimescaleDB → Flutter Mobile Client.',
    roleDetails:
      'Served primarily as QA Tester—validating telemetry pipelines, auth/OTP flows, admin controls, emergency alarms, and 115 test cases—while pitching in as a supporting programmer on bug fixes and refinements.',
    stack: [
      'QA Testing (115 Cases)',
      'Flutter',
      'TypeScript',
      'Node.js / Express',
      'Python FastAPI',
      'TimescaleDB',
      'Redis',
      'ESP32',
      'Docker'
    ],
    visual: `
      <svg viewBox="0 0 300 165" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="8" y="8" width="284" height="149" rx="14" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.14"/>
        <rect x="26" y="34" width="66" height="40" rx="8" fill="var(--sky)" fill-opacity="0.14" stroke="var(--sky)" stroke-opacity="0.45"/>
        <text x="59" y="57" text-anchor="middle" fill="var(--sky)" font-family="JetBrains Mono, monospace" font-size="9">ESP32</text>
        <path d="M92 54 H116" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.8"/>
        <rect x="116" y="34" width="70" height="40" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22"/>
        <text x="151" y="57" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9">API + AI</text>
        <path d="M186 54 H210" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.8"/>
        <rect x="210" y="34" width="64" height="40" rx="8" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-opacity="0.45"/>
        <text x="242" y="57" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9">FLUTTER</text>
        <rect x="26" y="94" width="248" height="38" rx="9" fill="var(--accent)" fill-opacity="0.1" stroke="var(--accent)" stroke-opacity="0.34"/>
        <text x="42" y="117" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">QA SUITE: 115 TEST CASES VERIFIED</text>
      </svg>
    `
  },
  {
    id: 'cramrumble',
    num: '05',
    title: 'CramRumble',
    tagline: 'Turn your class notes into live multiplayer quizzes in seconds.',
    category: 'AI EDTECH · MULTIPLAYER · QA',
    role: 'QA Tester',
    roleTone: 'qa',
    filters: ['qa', 'ai-web'],
    codeLabel: 'QA-05 // GEMINI AI + SOCKET.IO',
    repoUrl: null,
    liveUrl: null,
    liveLabel: 'Live website',
    summary:
      'Lets students and instructors upload lecture notes (PDF, DOCX, TXT, or pasted text), generates editable 5–30 question multiple-choice quizzes via Google Gemini AI, and lets study groups join via 6-digit room codes to review together in real time.',
    highlights: [
      'Tested all 3 shared-engine game modes: Cram Mode (untimed study with immediate explanations), Party Mode (streaks & power-ups like 50/50 and Steal Points), and Team Battle (2v2–4v4 relays with comeback round, podium & MVP).',
      'Verified full MVP end-to-end flow: reviewer PDF upload → Gemini Structured Output quiz generation → 4-player 2v2 live match → Weak Topics Report analytics.',
      'Owned QA verification across API & Socket.io test suites, live RoomManager state transitions, and multiplayer disconnect/concurrency edge cases.'
    ],
    architecture:
      'React + Vite + Tailwind CSS + Socket.io Client (/client) → Node.js + Express + MongoDB (Mongoose) + Socket.io in-memory RoomManager + Multer/pdf-parse/mammoth (/server) → Google Gemini API Structured Outputs.',
    roleDetails:
      'Served as QA Tester (QA & DevOps track): verified API & Socket.io test suites, real-time room synchronization, multiplayer edge cases, Gemini quiz parser outputs, and post-game Weak Topics analytics.',
    stack: [
      'QA Testing',
      'API & Socket.io Suites',
      'Multiplayer Edge Cases',
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js / Express',
      'MongoDB',
      'Google Gemini API'
    ],
    visual: `
      <svg viewBox="0 0 300 165" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="8" y="8" width="284" height="149" rx="14" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.14"/>
        <rect x="26" y="28" width="116" height="44" rx="9" fill="var(--amber)" fill-opacity="0.14" stroke="var(--amber)" stroke-opacity="0.4"/>
        <text x="38" y="46" fill="var(--amber)" font-family="JetBrains Mono, monospace" font-size="8.5">ROOM CODE</text>
        <text x="38" y="63" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600">482 910</text>
        <rect x="154" y="28" width="120" height="44" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.16"/>
        <text x="166" y="46" fill="currentColor" fill-opacity="0.65" font-family="JetBrains Mono, monospace" font-size="8.5">AI PARSER</text>
        <text x="166" y="62" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">PDF → 10 MCQs</text>
        <rect x="26" y="86" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.15"/>
        <text x="64" y="112" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9">CRAM</text>
        <rect x="112" y="86" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.15"/>
        <text x="150" y="112" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9">PARTY</text>
        <rect x="198" y="86" width="76" height="44" rx="8" fill="var(--amber)" fill-opacity="0.14" stroke="var(--amber)" stroke-opacity="0.4"/>
        <text x="236" y="112" text-anchor="middle" fill="var(--amber)" font-family="JetBrains Mono, monospace" font-size="9">2v2 TEAM</text>
      </svg>
    `
  }
];

function roleBadgeClass(tone) {
  if (tone === 'qa') return 'role-badge role-qa';
  if (tone === 'hybrid') return 'role-badge role-hybrid';
  return 'role-badge';
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

/* Render Hero Workbench Ledger */
function renderLedger() {
  const ledger = document.getElementById('ledgerList');
  if (!ledger) return;

  ledger.innerHTML = PROJECTS.map(
    (project) => `
      <li class="ledger-item">
        <button class="ledger-btn" type="button" data-open-case="${project.id}">
          <span class="ledger-num">${project.num}</span>
          <span class="ledger-meta">
            <span class="ledger-title">${project.title}</span>
            <span class="ledger-role">${project.role}</span>
          </span>
          <span class="ledger-arrow" aria-hidden="true">↗</span>
        </button>
      </li>
    `
  ).join('');
}

/* Render 01 / PROJECTS Alternating Editorial Rows */
function renderProjects(filter = 'all') {
  const container = document.getElementById('projectsList');
  if (!container) return;

  const visible =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filters.includes(filter));

  container.innerHTML = visible
    .map((project, idx) => {
      const reversedClass = idx % 2 === 1 ? ' is-reversed' : '';
      const repoAction = project.repoUrl
        ? `<a class="btn btn-sm btn-secondary" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
        : `<button class="btn btn-sm btn-ghost is-placeholder" type="button" data-placeholder-link="${project.title} GitHub Repo">Repo (Placeholder)</button>`;

      const liveAction = project.liveUrl
        ? `<a class="btn btn-sm btn-primary" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">${project.liveLabel} ↗</a>`
        : '';

      return `
        <article class="project-row${reversedClass}" id="project-${project.id}">
          <div class="row-visual">
            <div class="row-visual-top">
              <span class="row-index">${project.codeLabel}</span>
              <span class="${roleBadgeClass(project.roleTone)}">${project.role}</span>
            </div>
            <div class="row-svg">${project.visual}</div>
          </div>

          <div class="row-body">
            <div class="row-meta-top">
              <span class="row-category">${project.num} · ${project.category}</span>
            </div>

            <h3>${project.title}</h3>
            <p class="row-summary">${project.summary}</p>

            <ul class="tag-list" aria-label="Technologies used">
              ${project.stack.slice(0, 6).map((tech) => `<li>${tech}</li>`).join('')}
              ${project.stack.length > 6 ? `<li>+${project.stack.length - 6}</li>` : ''}
            </ul>

            <div class="row-actions">
              <button class="btn btn-sm btn-secondary" type="button" data-open-case="${project.id}">
                Case study ↗
              </button>
              ${liveAction}
              ${repoAction}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* Slide-Over Case Study Drawer */
const drawer = document.getElementById('caseDrawer');
const drawerCode = document.getElementById('drawerCode');
const drawerRole = document.getElementById('drawerRole');
const drawerBody = document.getElementById('drawerBody');
const drawerFoot = document.getElementById('drawerFoot');
const drawerClose = document.getElementById('drawerClose');
let lastFocusedElement = null;

function openCaseStudy(projectId, updateHash = true) {
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  if (index === -1 || !drawer) return;

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  if (drawer.hidden) {
    lastFocusedElement = document.activeElement;
  }

  drawerCode.textContent = project.codeLabel;
  drawerRole.className = roleBadgeClass(project.roleTone);
  drawerRole.textContent = project.role;

  drawerBody.innerHTML = `
    <div>
      <h3 class="drawer-title" id="drawerTitle">${project.title}</h3>
      <p class="drawer-tagline">${project.tagline}</p>
    </div>

    <div class="drawer-preview">${project.visual}</div>

    <div class="drawer-block">
      <h4>Overview</h4>
      <p>${project.summary}</p>
    </div>

    <div class="drawer-block">
      <h4>My Role &amp; Contribution</h4>
      <p>${project.roleDetails}</p>
    </div>

    <div class="drawer-block">
      <h4>Key Highlights</h4>
      <ul class="drawer-list">
        ${project.highlights.map((item) => `<li>${item}</li>`).join('')}
      </ul>
    </div>

    <div class="drawer-block">
      <h4>System Architecture</h4>
      <p>${project.architecture}</p>
    </div>

    <div class="drawer-block">
      <h4>Full Tech Stack</h4>
      <ul class="tag-list">
        ${project.stack.map((tech) => `<li>${tech}</li>`).join('')}
      </ul>
    </div>
  `;

  const links = [];
  if (project.liveUrl) {
    links.push(
      `<a class="btn btn-sm btn-primary" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">${project.liveLabel} ↗</a>`
    );
  }
  if (project.repoUrl) {
    links.push(
      `<a class="btn btn-sm btn-secondary" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
    );
  } else {
    links.push(
      `<button class="btn btn-sm btn-ghost is-placeholder" type="button" data-placeholder-link="${project.title} Repo">Repo (Placeholder)</button>`
    );
  }

  drawerFoot.innerHTML = `
    <div class="drawer-foot-links">${links.join('')}</div>
    <button class="btn btn-sm btn-ghost" type="button" data-open-case="${nextProject.id}">
      Next: ${nextProject.title} →
    </button>
  `;

  drawer.hidden = false;
  document.body.style.overflow = 'hidden';
  drawerBody.scrollTop = 0;
  drawerClose?.focus();

  if (updateHash && window.location.hash !== `#case-study/${project.id}`) {
    history.replaceState(null, '', `#case-study/${project.id}`);
  }
}

function closeCaseStudy() {
  if (!drawer || drawer.hidden) return;
  drawer.hidden = true;
  document.body.style.overflow = '';
  if (window.location.hash.startsWith('#case-study/')) {
    history.replaceState(null, '', '#projects');
  }
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

/* Init & Events */
document.addEventListener('DOMContentLoaded', () => {
  renderLedger();
  renderProjects('all');

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Open deep-linked case study if present in URL hash
  if (window.location.hash.startsWith('#case-study/')) {
    const id = window.location.hash.replace('#case-study/', '');
    openCaseStudy(id, false);
  }

  // Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter || 'all');
    });
  });

  // Theme picker
  const themePicker = document.getElementById('themePicker');
  const themePickerBtn = document.getElementById('themePickerBtn');
  const themeMenu = document.getElementById('themeMenu');
  const themeTriggerDots = document.getElementById('themeTriggerDots');
  const themeTriggerLabel = document.getElementById('themeTriggerLabel');

  function applyTheme(themeId, announce = false) {
    const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
    document.documentElement.setAttribute('data-theme', theme.id);
    localStorage.setItem('portfolio-theme', theme.id);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme.themeColor);

    if (themeTriggerDots) {
      themeTriggerDots.innerHTML = theme.swatches
        .slice(0, 3)
        .map((hex) => `<span style="background:${hex}"></span>`)
        .join('');
    }
    if (themeTriggerLabel) {
      themeTriggerLabel.textContent = theme.name;
    }

    if (themeMenu) {
      themeMenu.innerHTML = THEMES.map((item) => {
        const active = item.id === theme.id;
        return `
          <button
            class="theme-option${active ? ' is-active' : ''}"
            type="button"
            role="option"
            aria-selected="${active}"
            data-theme-select="${item.id}"
          >
            <span class="theme-option-name">${item.name}</span>
            <span class="theme-swatches" aria-hidden="true">
              ${item.swatches.map((hex) => `<span style="background:${hex}"></span>`).join('')}
            </span>
          </button>
        `;
      }).join('');
    }

    if (announce) {
      showToast(`Theme switched to ${theme.name}`);
    }
  }

  function closeThemeMenu() {
    if (!themeMenu || themeMenu.hidden) return;
    themeMenu.hidden = true;
    themePickerBtn?.setAttribute('aria-expanded', 'false');
  }

  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark', false);

  themePickerBtn?.addEventListener('click', () => {
    if (!themeMenu) return;
    const isOpen = !themeMenu.hidden;
    themeMenu.hidden = isOpen;
    themePickerBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  themeMenu?.addEventListener('click', (event) => {
    const option = event.target.closest('[data-theme-select]');
    if (!option) return;
    applyTheme(option.dataset.themeSelect, true);
    closeThemeMenu();
  });

  document.addEventListener('click', (event) => {
    if (themePicker && !themePicker.contains(event.target)) {
      closeThemeMenu();
    }
  });

  // Mobile menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle?.addEventListener('click', () => {
    const isOpen = !mobileMenu.hidden;
    mobileMenu.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });
  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.hidden = true;
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Copy email
  const copyBtn = document.getElementById('copyEmailBtn');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || 'arlindo.mayoruc@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard');
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  // Delegated click handler
  document.addEventListener('click', (event) => {
    const caseTrigger = event.target.closest('[data-open-case]');
    if (caseTrigger) {
      openCaseStudy(caseTrigger.dataset.openCase);
      return;
    }

    if (event.target === drawer) {
      closeCaseStudy();
      return;
    }

    const placeholder = event.target.closest('[data-placeholder-link]');
    if (placeholder) {
      event.preventDefault();
      const label = placeholder.dataset.placeholderLink;
      showToast(`${label} is a placeholder — update its URL in index.html or script.js`);
    }
  });

  drawerClose?.addEventListener('click', closeCaseStudy);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeCaseStudy();
      closeThemeMenu();
    }
  });
});
