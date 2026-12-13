/* ==========================================================================
   Arlindo B. Mayor Jr. — Portfolio Data & Interactive UI
   ========================================================================== */

const PROJECTS = [
  {
    id: 'safedegrees',
    title: 'SafeDegrees',
    tagline: 'Real-time ESP32 water temperature monitoring & accessibility alarm ecosystem.',
    category: 'IoT · Mobile · Cloud',
    role: 'Programmer',
    roleTone: 'programmer',
    filters: ['programmer', 'iot'],
    featured: true,
    codeLabel: 'IOT-01 // ESP32 + FLUTTER',
    repoUrl: 'https://github.com/cindigo-09/SafeDegrees-ESP32_Project',
    liveUrl: 'https://safedegrees.onrender.com/',
    liveLabel: 'Live Web Dashboard',
    summary:
      'Monitors water temperature with a waterproof DS18B20 probe and ESP32, alerting users via a Flutter mobile app, live web dashboard, and paired Bluetooth A2DP speaker when water gets dangerously hot or cold.',
    highlights: [
      'Designed with Dysesthesia accessibility in mind—combining audio voice alerts, visual dials, and phone notifications.',
      'Auto-discovers the ESP32 on local Wi-Fi (mDNS + UDP broadcast) and seamlessly falls back to the Render/Supabase cloud dashboard.',
      'Includes an Android home-screen widget, PDF event history export, and automated APK releases via GitHub Actions.'
    ],
    architecture:
      'Waterproof DS18B20 sensor → ESP32-WROOM-32 firmware (Bluetooth A2DP voice playback, captive-portal Wi-Fi setup, HTTP API) → Flutter Android/iOS app + Node.js/Supabase cloud dashboard hosted on Render.',
    roleDetails:
      'Built core firmware, mobile UI/telemetry flows, cloud ingestion pipeline, demo/test modes, PDF export, and automated Android APK CI/CD releases.',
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
        <path d="M58 119 A48 48 0 1 1 134 119" stroke="#34d399" stroke-width="8" stroke-linecap="round"/>
        <text x="96" y="86" text-anchor="middle" fill="currentColor" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700">34.2°C</text>
        <text x="96" y="105" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">NORMAL RANGE</text>
        <rect x="166" y="34" width="110" height="28" rx="7" fill="#34d399" fill-opacity="0.12" stroke="#34d399" stroke-opacity="0.35"/>
        <text x="178" y="51" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="9">PROBE: DS18B20</text>
        <rect x="166" y="72" width="110" height="28" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.14"/>
        <text x="178" y="89" fill="currentColor" fill-opacity="0.8" font-family="JetBrains Mono, monospace" font-size="9">A2DP: VOICE OK</text>
        <rect x="166" y="110" width="110" height="28" rx="7" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-opacity="0.35"/>
        <text x="178" y="127" fill="#f59e0b" font-family="JetBrains Mono, monospace" font-size="9">HOT LIMIT: 40°C</text>
      </svg>
    `
  },
  {
    id: 'restocksense',
    title: 'RestockSense',
    tagline: 'ESP32 + HX711 load-cell monitor for real-time facility handsoap & supply tracking.',
    category: 'IoT · Web Service',
    role: 'Programmer',
    roleTone: 'programmer',
    filters: ['programmer', 'iot'],
    featured: false,
    codeLabel: 'IOT-02 // ESP32 + HX711',
    repoUrl: 'https://github.com/cindigo-09/RestockSense-ESP32_Project',
    liveUrl: null,
    liveLabel: 'Live Demo (Placeholder)',
    summary:
      'Tracks handsoap dispenser weight in real time using an ESP32 DevKit and HX711 load cell, pushing smoothed gram and percentage readings to a clean web dashboard so staff know exactly when to restock.',
    highlights: [
      'Zero-config captive-portal Wi-Fi provisioning (RestockSense AP & restocksense.local) with physical BOOT-button reset.',
      'Responsive scale smoothing tuned to filter jitter while snapping immediately on real dispense events.',
      'Lightweight Node.js web service and animated SVG dispenser dashboard ready for Render deployment.'
    ],
    architecture:
      'HX711 24-bit ADC + Load Cell → ESP32 firmware (captive portal, mDNS, 300 ms cloud push) → Node.js HTTP server & live browser dashboard.',
    roleDetails:
      'Programmed the ESP32 + HX711 firmware, Wi-Fi captive portal flow, Node.js ingestion server, and live web UI.',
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
        <rect x="48" y="70" width="46" height="54" rx="7" fill="#34d399" fill-opacity="0.28" stroke="#34d399" stroke-opacity="0.7"/>
        <rect x="61" y="22" width="20" height="12" rx="3" fill="currentColor" fill-opacity="0.35"/>
        <text x="122" y="54" fill="currentColor" font-family="Space Grotesk, sans-serif" font-size="24" font-weight="700">68%</text>
        <text x="184" y="54" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11">340 g</text>
        <rect x="122" y="68" width="146" height="8" rx="4" fill="currentColor" fill-opacity="0.1"/>
        <rect x="122" y="68" width="99" height="8" rx="4" fill="#34d399"/>
        <text x="122" y="98" fill="currentColor" fill-opacity="0.75" font-family="JetBrains Mono, monospace" font-size="9">SCALE: HX711 LIVE</text>
        <text x="122" y="116" fill="currentColor" fill-opacity="0.55" font-family="JetBrains Mono, monospace" font-size="9">SYNC: 300ms CLOUD PUSH</text>
      </svg>
    `
  },
  {
    id: 'musika-ai',
    title: 'Musika.AI',
    tagline: 'Mood-driven AI web music player solving curation fatigue through NLP.',
    category: 'AI · Full-Stack Web',
    role: 'Programmer',
    roleTone: 'programmer',
    filters: ['programmer', 'ai-web'],
    featured: false,
    codeLabel: 'WEB-03 // REACT + OPENROUTER',
    repoUrl: 'https://github.com/cindigo-09/musika.ai',
    liveUrl: null,
    liveLabel: 'Live App (Placeholder)',
    summary:
      'An intelligent web music player styled as a digital grimoire that interprets a listener’s mood via natural language processing and curates playable tracks in seconds.',
    highlights: [
      'Uses OpenRouter AI to map free-form mood prompts to curated music discovery via the Jamendo API.',
      'Full-stack React 19 + Vite frontend paired with an Express 5 backend and Supabase persistence.',
      'Includes listening analytics visualizations (Chart.js) and PDF / CSV report exports.'
    ],
    architecture:
      'React 19 + Vite client (Bootstrap, Chart.js, jsPDF, PapaParse) → Node.js / Express 5 backend → Supabase + OpenRouter AI + Jamendo streaming API.',
    roleDetails:
      'Developed full-stack features across the React frontend and Express/Supabase backend, integrating AI mood matching and deployment configs for Vercel & Render.',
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
        <g fill="#38bdf8">
          <rect x="40" y="96" width="8" height="28" rx="4" fill-opacity="0.45"/>
          <rect x="56" y="82" width="8" height="42" rx="4" fill-opacity="0.75"/>
          <rect x="72" y="74" width="8" height="50" rx="4"/>
          <rect x="88" y="88" width="8" height="36" rx="4" fill-opacity="0.65"/>
          <rect x="104" y="78" width="8" height="46" rx="4" fill-opacity="0.9"/>
          <rect x="120" y="92" width="8" height="32" rx="4" fill-opacity="0.5"/>
        </g>
        <text x="150" y="93" fill="currentColor" font-family="Space Grotesk, sans-serif" font-size="13" font-weight="600">Mood Match Ready</text>
        <text x="150" y="111" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="9">OPENROUTER + JAMENDO</text>
      </svg>
    `
  },
  {
    id: 'aquagas',
    title: 'AquaGas (Capstone)',
    tagline: 'Smart AI-IoT biogas monitoring ecosystem with methane yield prediction & route optimization.',
    category: 'AI-IoT · Capstone · QA',
    role: 'QA Tester & Supporting Programmer',
    roleTone: 'hybrid',
    filters: ['qa', 'iot', 'ai-web'],
    featured: false,
    codeLabel: 'CAP-04 // AI-IOT + 115 QA CASES',
    repoUrl: 'https://github.com/cindigo-09/AquaGas-CAPSTONE',
    liveUrl: null,
    liveLabel: 'Live Demo (Placeholder)',
    summary:
      'Capstone AI-IoT ecosystem that monitors organic waste conversion and biogas parameters from ESP32 sensors, predicts methane yield via a Python FastAPI ML microservice, and calculates optimal waste collection routes.',
    highlights: [
      'Executed and verified structured QA across 115 documented unit, integration, and end-to-end test cases.',
      'Provided supporting programming contributions alongside the core engineering team across mobile and backend flows.',
      'Multi-service stack combining Flutter, TypeScript/Express, Python FastAPI, PostgreSQL/TimescaleDB, Redis, and Docker.'
    ],
    architecture:
      'ESP32-WROOM-32D Telemetry → Node.js/Express API Gateway (WebSockets + REST) → Python FastAPI AI Microservice + Redis Pub/Sub + PostgreSQL/TimescaleDB → Flutter Mobile Client.',
    roleDetails:
      'Served primarily as QA Tester—validating telemetry pipelines, auth/OTP flows, admin controls, emergency alarms, and 115 documented test scenarios—while also contributing supporting code fixes.',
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
        <rect x="26" y="34" width="66" height="40" rx="8" fill="#38bdf8" fill-opacity="0.12" stroke="#38bdf8" stroke-opacity="0.4"/>
        <text x="59" y="57" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="9">ESP32</text>
        <path d="M92 54 H116" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.8"/>
        <rect x="116" y="34" width="70" height="40" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22"/>
        <text x="151" y="57" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9">API + AI</text>
        <path d="M186 54 H210" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.8"/>
        <rect x="210" y="34" width="64" height="40" rx="8" fill="#34d399" fill-opacity="0.12" stroke="#34d399" stroke-opacity="0.4"/>
        <text x="242" y="57" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="9">FLUTTER</text>
        <rect x="26" y="94" width="248" height="38" rx="9" fill="#34d399" fill-opacity="0.09" stroke="#34d399" stroke-opacity="0.3"/>
        <text x="42" y="117" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">QA SUITE: 115 TEST CASES VERIFIED</text>
      </svg>
    `
  },
  {
    id: 'cramrumble',
    title: 'CramRumble',
    tagline: 'Turn your class notes into live multiplayer quizzes in seconds.',
    category: 'AI EdTech · Real-Time Multiplayer · QA',
    role: 'QA Tester',
    roleTone: 'qa',
    filters: ['qa', 'ai-web'],
    featured: false,
    codeLabel: 'QA-05 // GEMINI AI + SOCKET.IO',
    repoUrl: null,
    liveUrl: null,
    liveLabel: 'Live App (Placeholder)',
    summary:
      'Lets students and instructors upload lecture notes (PDF, DOCX, TXT, or pasted text), uses Google Gemini AI to generate editable multiple-choice quizzes, and hosts real-time study matches via 6-digit room codes.',
    highlights: [
      'Tested 3 shared-engine game modes: Cram Mode (untimed study), Party Mode (power-ups & streaks), and Team Battle (2v2–4v4 relays).',
      'Validated end-to-end MVP flow: reviewer PDF upload → Gemini 5–30 MCQ generation → 6-digit live multiplayer match → Team Podium, MVP & Weak Topics Report.',
      'Focused on API & Socket.io test suites, real-time room synchronization, and multiplayer edge-case testing.'
    ],
    architecture:
      'React + Vite + Tailwind CSS + Socket.io Client (/client) → Node.js + Express + MongoDB + Socket.io in-memory RoomManager + Multer/pdf-parse/mammoth (/server) → Google Gemini API Structured Outputs.',
    roleDetails:
      'Served as QA Tester (QA & DevOps track): verified API & Socket.io test suites, multiplayer concurrency/disconnect edge cases, quiz-generation outputs, and post-game analytics accuracy.',
    stack: [
      'QA Testing',
      'API & Socket.io Tests',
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
        <rect x="26" y="28" width="116" height="44" rx="9" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-opacity="0.38"/>
        <text x="38" y="46" fill="#f59e0b" font-family="JetBrains Mono, monospace" font-size="8.5">ROOM CODE</text>
        <text x="38" y="63" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600">482 910</text>
        <rect x="154" y="28" width="120" height="44" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.16"/>
        <text x="166" y="46" fill="currentColor" fill-opacity="0.65" font-family="JetBrains Mono, monospace" font-size="8.5">AI PARSER</text>
        <text x="166" y="62" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="10">PDF → 10 MCQs</text>
        <rect x="26" y="86" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.15"/>
        <text x="64" y="112" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9">CRAM</text>
        <rect x="112" y="86" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.15"/>
        <text x="150" y="112" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9">PARTY</text>
        <rect x="198" y="86" width="76" height="44" rx="8" fill="#f59e0b" fill-opacity="0.12" stroke="#f59e0b" stroke-opacity="0.35"/>
        <text x="236" y="112" text-anchor="middle" fill="#f59e0b" font-family="JetBrains Mono, monospace" font-size="9">2v2 TEAM</text>
      </svg>
    `
  }
];

/* Helpers */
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
  }, 2600);
}

/* Render Projects */
function renderProjects(filter = 'all') {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const visible =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filters.includes(filter));

  grid.innerHTML = visible
    .map((project) => {
      const featuredClass = filter === 'all' && project.featured ? ' is-featured' : '';
      const repoButton = project.repoUrl
        ? `<a class="btn btn-sm btn-secondary" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
        : `<button class="btn btn-sm btn-ghost" type="button" data-placeholder-link="${project.title} Repo">Repo (Placeholder)</button>`;

      const liveButton = project.liveUrl
        ? `<a class="btn btn-sm btn-primary" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">${project.liveLabel} ↗</a>`
        : '';

      return `
        <article class="project-card${featuredClass}" data-project-id="${project.id}">
          <div class="project-visual">
            <div class="visual-top">
              <span class="visual-code">${project.codeLabel}</span>
              <span class="${roleBadgeClass(project.roleTone)}">${project.role}</span>
            </div>
            <div class="visual-stage">${project.visual}</div>
          </div>

          <div class="project-content">
            <div class="project-title-row">
              <h3>${project.title}</h3>
              <span class="project-category">${project.category}</span>
            </div>

            <p class="project-summary">${project.summary}</p>

            <ul class="project-highlights">
              ${project.highlights.slice(0, 2).map((item) => `<li>${item}</li>`).join('')}
            </ul>

            <ul class="tag-list" aria-label="Tech stack">
              ${project.stack.slice(0, 6).map((tech) => `<li>${tech}</li>`).join('')}
              ${project.stack.length > 6 ? `<li>+${project.stack.length - 6}</li>` : ''}
            </ul>

            <div class="project-actions">
              ${liveButton}
              ${repoButton}
              <button class="btn btn-sm btn-ghost card-link-btn" type="button" data-open-modal="${project.id}">
                Details →
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* Modal */
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalTagline = document.getElementById('modalTagline');
const modalRole = document.getElementById('modalRole');
const modalBody = document.getElementById('modalBody');
const modalFoot = document.getElementById('modalFoot');
const modalClose = document.getElementById('modalClose');
let lastFocusedElement = null;

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project || !modal) return;

  lastFocusedElement = document.activeElement;
  modalRole.className = roleBadgeClass(project.roleTone);
  modalRole.textContent = `Role: ${project.role}`;
  modalTitle.textContent = project.title;
  modalTagline.textContent = project.tagline;

  modalBody.innerHTML = `
    <div class="modal-section">
      <h4>Overview</h4>
      <p>${project.summary}</p>
    </div>

    <div class="modal-section">
      <h4>My Contribution</h4>
      <p>${project.roleDetails}</p>
    </div>

    <div class="modal-section">
      <h4>Key Highlights</h4>
      <ul class="modal-list">
        ${project.highlights.map((h) => `<li>${h}</li>`).join('')}
      </ul>
    </div>

    <div class="modal-section">
      <h4>Architecture</h4>
      <p>${project.architecture}</p>
    </div>

    <div class="modal-section">
      <h4>Tech Stack</h4>
      <ul class="tag-list">
        ${project.stack.map((tech) => `<li>${tech}</li>`).join('')}
      </ul>
    </div>
  `;

  const actions = [];
  if (project.repoUrl) {
    actions.push(
      `<a class="btn btn-sm btn-secondary" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">View Source on GitHub ↗</a>`
    );
  } else {
    actions.push(
      `<button class="btn btn-sm btn-ghost" type="button" data-placeholder-link="${project.title} Repository">Repository Link (Placeholder)</button>`
    );
  }
  if (project.liveUrl) {
    actions.push(
      `<a class="btn btn-sm btn-primary" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">${project.liveLabel} ↗</a>`
    );
  }
  actions.push(`<button class="btn btn-sm btn-ghost" type="button" id="modalDoneBtn">Close</button>`);
  modalFoot.innerHTML = actions.join('');

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose?.focus();
}

function closeProjectModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

/* Events & Init */
document.addEventListener('DOMContentLoaded', () => {
  renderProjects('all');

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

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

  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    showToast(`Switched to ${next} theme`);
  });

  // Mobile nav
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

  // Delegated click handler (modal open/close + placeholders)
  document.addEventListener('click', (event) => {
    const openTrigger = event.target.closest('[data-open-modal]');
    if (openTrigger) {
      openProjectModal(openTrigger.dataset.openModal);
      return;
    }

    if (event.target.id === 'modalDoneBtn' || event.target === modal) {
      closeProjectModal();
      return;
    }

    const placeholder = event.target.closest('[data-placeholder-link]');
    if (placeholder) {
      event.preventDefault();
      const label = placeholder.dataset.placeholderLink;
      showToast(`${label} is a placeholder — update its URL in index.html or script.js`);
    }
  });

  modalClose?.addEventListener('click', closeProjectModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeProjectModal();
  });
});
