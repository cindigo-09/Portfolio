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
        <text x="96" y="86" text-anchor="middle" fill="currentColor" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="22" font-weight="700">34.2°C</text>
        <text x="96" y="105" text-anchor="middle" fill="var(--accent)" font-family="Inter, Open Sans, sans-serif" font-size="9" font-weight="600">NORMAL RANGE</text>
        <rect x="166" y="34" width="110" height="28" rx="7" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-opacity="0.35"/>
        <text x="178" y="51" fill="var(--accent)" font-family="Inter, Open Sans, sans-serif" font-size="9">PROBE: DS18B20</text>
        <rect x="166" y="72" width="110" height="28" rx="7" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.14"/>
        <text x="178" y="89" fill="currentColor" fill-opacity="0.8" font-family="Inter, Open Sans, sans-serif" font-size="9">A2DP: VOICE OK</text>
        <rect x="166" y="110" width="110" height="28" rx="7" fill="var(--amber)" fill-opacity="0.12" stroke="var(--amber)" stroke-opacity="0.35"/>
        <text x="178" y="127" fill="var(--amber)" font-family="Inter, Open Sans, sans-serif" font-size="9">HOT LIMIT: 40°C</text>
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
        <text x="122" y="54" fill="currentColor" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="24" font-weight="700">68%</text>
        <text x="184" y="54" fill="var(--accent)" font-family="Inter, Open Sans, sans-serif" font-size="11">340 g</text>
        <rect x="122" y="68" width="146" height="8" rx="4" fill="currentColor" fill-opacity="0.1"/>
        <rect x="122" y="68" width="99" height="8" rx="4" fill="var(--accent)"/>
        <text x="122" y="98" fill="currentColor" fill-opacity="0.75" font-family="Inter, Open Sans, sans-serif" font-size="9">SCALE: HX711 LIVE</text>
        <text x="122" y="116" fill="currentColor" fill-opacity="0.55" font-family="Inter, Open Sans, sans-serif" font-size="9">SYNC: 300ms CLOUD PUSH</text>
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
        <text x="42" y="49" fill="currentColor" fill-opacity="0.75" font-family="Inter, Open Sans, sans-serif" font-size="9.5">"late-night rain, calm focus..."</text>
        <g fill="var(--sky)">
          <rect x="40" y="96" width="8" height="28" rx="4" fill-opacity="0.45"/>
          <rect x="56" y="82" width="8" height="42" rx="4" fill-opacity="0.75"/>
          <rect x="72" y="74" width="8" height="50" rx="4"/>
          <rect x="88" y="88" width="8" height="36" rx="4" fill-opacity="0.65"/>
          <rect x="104" y="78" width="8" height="46" rx="4" fill-opacity="0.9"/>
          <rect x="120" y="92" width="8" height="32" rx="4" fill-opacity="0.5"/>
        </g>
        <text x="150" y="93" fill="currentColor" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="13" font-weight="600">Mood Match Ready</text>
        <text x="150" y="111" fill="var(--sky)" font-family="Inter, Open Sans, sans-serif" font-size="9">OPENROUTER + JAMENDO</text>
      </svg>
    `
  },
  {
    id: 'aquagas',
    num: '04',
    pinned: true,
    title: 'AquaGas (Capstone)',
    tagline: 'Smart AI-IoT biogas monitoring ecosystem with methane yield prediction & collection routing.',
    category: 'THESIS · CAPSTONE · AI-IOT · QA',
    role: 'QA Tester & Supporting Programmer',
    roleTone: 'hybrid',
    filters: ['qa', 'iot', 'ai-web'],
    codeLabel: 'THESIS // AI-IOT + 115 QA CASES',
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
        <text x="59" y="57" text-anchor="middle" fill="var(--sky)" font-family="Inter, Open Sans, sans-serif" font-size="9">ESP32</text>
        <path d="M92 54 H116" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.8"/>
        <rect x="116" y="34" width="70" height="40" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.22"/>
        <text x="151" y="57" text-anchor="middle" fill="currentColor" font-family="Inter, Open Sans, sans-serif" font-size="9">API + AI</text>
        <path d="M186 54 H210" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.8"/>
        <rect x="210" y="34" width="64" height="40" rx="8" fill="var(--accent)" fill-opacity="0.14" stroke="var(--accent)" stroke-opacity="0.45"/>
        <text x="242" y="57" text-anchor="middle" fill="var(--accent)" font-family="Inter, Open Sans, sans-serif" font-size="9">FLUTTER</text>
        <rect x="26" y="94" width="248" height="38" rx="9" fill="var(--accent)" fill-opacity="0.1" stroke="var(--accent)" stroke-opacity="0.34"/>
        <text x="42" y="117" fill="var(--accent)" font-family="Inter, Open Sans, sans-serif" font-size="10" font-weight="600">QA SUITE: 115 TEST CASES VERIFIED</text>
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
    repoUrl: 'https://github.com/antonialexis/cramrumble',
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
        <text x="38" y="46" fill="var(--amber)" font-family="Inter, Open Sans, sans-serif" font-size="8.5">ROOM CODE</text>
        <text x="38" y="63" fill="currentColor" font-family="Inter, Open Sans, sans-serif" font-size="14" font-weight="600">482 910</text>
        <rect x="154" y="28" width="120" height="44" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.16"/>
        <text x="166" y="46" fill="currentColor" fill-opacity="0.65" font-family="Inter, Open Sans, sans-serif" font-size="8.5">AI PARSER</text>
        <text x="166" y="62" fill="var(--accent)" font-family="Inter, Open Sans, sans-serif" font-size="10">PDF → 10 MCQs</text>
        <rect x="26" y="86" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.15"/>
        <text x="64" y="112" text-anchor="middle" fill="currentColor" font-family="Inter, Open Sans, sans-serif" font-size="9">CRAM</text>
        <rect x="112" y="86" width="76" height="44" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.15"/>
        <text x="150" y="112" text-anchor="middle" fill="currentColor" font-family="Inter, Open Sans, sans-serif" font-size="9">PARTY</text>
        <rect x="198" y="86" width="76" height="44" rx="8" fill="var(--amber)" fill-opacity="0.14" stroke="var(--amber)" stroke-opacity="0.4"/>
        <text x="236" y="112" text-anchor="middle" fill="var(--amber)" font-family="Inter, Open Sans, sans-serif" font-size="9">2v2 TEAM</text>
      </svg>
    `
  }
];

function roleBadgeClass(tone) {
  if (tone === 'qa') return 'role-badge role-qa';
  if (tone === 'hybrid') return 'role-badge role-hybrid';
  return 'role-badge';
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

/* ==========================================================================
   Media Storage (Static media-config.js + Browser IndexedDB Persistence)
   ========================================================================== */

const MEDIA_DB_NAME = 'portfolio-media-db';
const MEDIA_STORE_NAME = 'media';
const MEDIA_RECORD_KEY = 'portfolio-media-v1';

function createEmptyMedia() {
  const projects = {};
  PROJECTS.forEach((p) => {
    projects[p.id] = [];
  });
  return {
    profile: { avatar: '', avatarName: '', gallery: [] },
    projects
  };
}

function normalizePhotoItem(item, fallbackCaption = '') {
  if (typeof item === 'string') {
    return { src: item, caption: fallbackCaption, fileName: item.split('/').pop() || '' };
  }
  return {
    src: item?.src || '',
    caption: item?.caption || fallbackCaption,
    fileName: item?.fileName || (item?.src && !item.src.startsWith('data:') ? item.src.split('/').pop() : '')
  };
}

function normalizeMediaState(raw) {
  const base = createEmptyMedia();
  if (!raw || typeof raw !== 'object') return base;

  if (raw.profile) {
    base.profile.avatar = typeof raw.profile.avatar === 'string' ? raw.profile.avatar : '';
    base.profile.avatarName = typeof raw.profile.avatarName === 'string' ? raw.profile.avatarName : '';
    if (Array.isArray(raw.profile.gallery)) {
      base.profile.gallery = raw.profile.gallery
        .map((item) => normalizePhotoItem(item))
        .filter((item) => item.src);
    }
  }

  if (raw.projects && typeof raw.projects === 'object') {
    PROJECTS.forEach((p) => {
      const list = raw.projects[p.id];
      if (Array.isArray(list)) {
        base.projects[p.id] = list
          .map((item) => normalizePhotoItem(item))
          .filter((item) => item.src);
      }
    });
  }
  return base;
}

let mediaState = normalizeMediaState(window.PORTFOLIO_MEDIA);
let currentFilter = 'all';
let openCaseProjectId = null;
let activeMediaTab = 'profile';
let activeMediaProjectId = 'aquagas';
const projectSelectedThumb = {};
let capstoneSlideIdx = 0;
let capstoneAutoplay = true;
let capstoneHovering = false;
let capstoneTimer = null;

function openMediaDb() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(MEDIA_DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(MEDIA_STORE_NAME)) {
        req.result.createObjectStore(MEDIA_STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function mergeMediaWithConfig(savedRecord) {
  const staticConfig = normalizeMediaState(window.PORTFOLIO_MEDIA);
  const saved = normalizeMediaState(savedRecord);
  const merged = createEmptyMedia();

  merged.profile.avatar = staticConfig.profile.avatar || saved.profile.avatar;
  merged.profile.avatarName = staticConfig.profile.avatar
    ? staticConfig.profile.avatarName
    : saved.profile.avatarName;
  merged.profile.gallery = staticConfig.profile.gallery.length
    ? staticConfig.profile.gallery
    : saved.profile.gallery;

  for (const project of PROJECTS) {
    merged.projects[project.id] = staticConfig.projects[project.id].length
      ? staticConfig.projects[project.id]
      : saved.projects[project.id];
  }
  return merged;
}

async function loadSavedMedia() {
  try {
    const db = await openMediaDb();
    const record = await new Promise((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE_NAME, 'readonly');
      const req = tx.objectStore(MEDIA_STORE_NAME).get(MEDIA_RECORD_KEY);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    if (record) {
      mediaState = mergeMediaWithConfig(record);
    }
  } catch {
    try {
      const fallback = localStorage.getItem(MEDIA_RECORD_KEY);
      if (fallback) mediaState = mergeMediaWithConfig(JSON.parse(fallback));
    } catch {
      /* ignore storage restrictions */
    }
  }
}

async function saveMediaState() {
  try {
    const db = await openMediaDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite');
      tx.objectStore(MEDIA_STORE_NAME).put(mediaState, MEDIA_RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    try {
      localStorage.setItem(MEDIA_RECORD_KEY, JSON.stringify(mediaState));
    } catch {
      showToast('Storage limit reached — try smaller images or use assets/ paths');
    }
  }
}

async function clearSavedMedia() {
  try {
    const db = await openMediaDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite');
      tx.objectStore(MEDIA_STORE_NAME).delete(MEDIA_RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    /* ignore */
  }
  try {
    localStorage.removeItem(MEDIA_RECORD_KEY);
  } catch {
    /* ignore */
  }
  mediaState = normalizeMediaState(window.PORTFOLIO_MEDIA);
}

function readAndResizeImage(file, maxSize = 1500) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const dataUrl = reader.result;
      if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const { width, height } = img;
        if (width <= maxSize && height <= maxSize && file.size < 450 * 1024) {
          resolve(dataUrl);
          return;
        }
        const scale = Math.min(1, maxSize / Math.max(width, height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const outType = file.type === 'image/png' ? 'image/webp' : 'image/jpeg';
        resolve(canvas.toDataURL(outType, 0.86));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

function sanitizeFileName(name, fallback = 'photo.jpg') {
  const cleaned = String(name || fallback)
    .trim()
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/-+/g, '-');
  return cleaned || fallback;
}

function exportMediaConfigFile() {
  const exported = {
    profile: {
      avatar: '',
      gallery: []
    },
    projects: {}
  };

  if (mediaState.profile.avatar) {
    exported.profile.avatar = mediaState.profile.avatar.startsWith('data:')
      ? `assets/profile/${sanitizeFileName(mediaState.profile.avatarName, 'portrait.jpg')}`
      : mediaState.profile.avatar;
  }

  exported.profile.gallery = mediaState.profile.gallery.map((item, i) => ({
    src: item.src.startsWith('data:')
      ? `assets/profile/${sanitizeFileName(item.fileName, `photo-${i + 1}.jpg`)}`
      : item.src,
    caption: item.caption || ''
  }));

  PROJECTS.forEach((p) => {
    exported.projects[p.id] = (mediaState.projects[p.id] || []).map((item, i) => ({
      src: item.src.startsWith('data:')
        ? `assets/projects/${p.id}/${sanitizeFileName(item.fileName, `shot-${i + 1}.jpg`)}`
        : item.src,
      caption: item.caption || ''
    }));
  });

  const content =
    `/* Generated by Portfolio Media Studio — drop your image files into assets/ and commit this file. */\n\n` +
    `window.PORTFOLIO_MEDIA = ${JSON.stringify(exported, null, 2)};\n`;

  const blob = new Blob([content], { type: 'application/javascript' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'media-config.js';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Exported media-config.js — copy your images into assets/ and replace the root file');
}

/* ==========================================================================
   Render Hero Portrait, Personal Gallery, Workbench Ledger & Project Rows
   ========================================================================== */

function renderHeroPortrait() {
  const container = document.getElementById('heroPortrait');
  if (!container) return;

  if (mediaState.profile.avatar) {
    container.innerHTML = `
      <button class="portrait-img-btn" type="button" data-open-avatar-lightbox="true" title="View portrait">
        <img src="${escapeHtml(mediaState.profile.avatar)}" alt="Arlindo B. Mayor Jr." />
      </button>
    `;
  } else {
    container.innerHTML = `
      <div class="portrait-placeholder" aria-label="Arlindo Mayor">
        <span class="portrait-initials">AM</span>
      </div>
    `;
  }
}

function renderPersonalGallery() {
  const block = document.getElementById('personalGalleryBlock');
  const grid = document.getElementById('personalGalleryGrid');
  if (!grid) return;

  const photos = mediaState.profile.gallery;
  if (!photos.length) {
    if (block) block.hidden = true;
    grid.innerHTML = '';
    return;
  }

  if (block) block.hidden = false;
  grid.innerHTML = photos
    .map(
      (photo, idx) => `
        <button class="personal-photo-card" type="button" data-lightbox-group="profile" data-lightbox-index="${idx}">
          <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.caption || `Arlindo photo ${idx + 1}`)}" loading="lazy" />
          ${photo.caption ? `<span class="personal-photo-caption">${escapeHtml(photo.caption)}</span>` : ''}
        </button>
      `
    )
    .join('');
}

function renderLedger() {
  const ledger = document.getElementById('ledgerList');
  if (!ledger) return;

  const ordered = [
    ...PROJECTS.filter((p) => p.pinned),
    ...PROJECTS.filter((p) => !p.pinned)
  ];

  ledger.innerHTML = ordered
    .map(
      (project, idx) => `
        <li class="ledger-item">
          <button class="ledger-btn" type="button" data-open-case="${project.id}">
            <span class="ledger-num">${String(idx + 1).padStart(2, '0')}</span>
            <span class="ledger-meta">
              <span class="ledger-title-row">
                <span class="ledger-title">${project.title}</span>
                ${project.pinned ? '<span class="ledger-pin-badge">Pinned · Thesis</span>' : ''}
              </span>
              <span class="ledger-role">${project.role}</span>
            </span>
            <span class="ledger-arrow" aria-hidden="true">↗</span>
          </button>
        </li>
      `
    )
    .join('');
}

function stopCapstoneAutoplay() {
  if (capstoneTimer) {
    clearInterval(capstoneTimer);
    capstoneTimer = null;
  }
}

function startCapstoneAutoplay() {
  stopCapstoneAutoplay();
  const photos = mediaState.projects.aquagas || [];
  if (!capstoneAutoplay || photos.length <= 1) return;

  capstoneTimer = setInterval(() => {
    const isOverlayOpen =
      (drawer && !drawer.hidden) ||
      (mediaModal && !mediaModal.hidden) ||
      (lightbox && !lightbox.hidden);
    if (capstoneHovering || isOverlayOpen) return;
    goToCapstoneSlide(capstoneSlideIdx + 1);
  }, 4800);
}

function goToCapstoneSlide(targetIndex) {
  const photos = mediaState.projects.aquagas || [];
  if (!photos.length) return;

  capstoneSlideIdx = ((targetIndex % photos.length) + photos.length) % photos.length;

  const track = document.getElementById('capstoneCarouselTrack');
  const captionEl = document.getElementById('capstoneCarouselCaption');
  const counterEl = document.getElementById('capstoneCarouselCounter');

  if (track) {
    track.style.transform = `translateX(-${capstoneSlideIdx * 100}%)`;
  }
  if (captionEl) {
    captionEl.textContent = photos[capstoneSlideIdx].caption || `AquaGas Capstone — Photo ${capstoneSlideIdx + 1}`;
  }
  if (counterEl) {
    counterEl.textContent = `${capstoneSlideIdx + 1} / ${photos.length}`;
  }

  document.querySelectorAll('[data-carousel-goto]').forEach((el) => {
    const active = Number(el.dataset.carouselGoto) === capstoneSlideIdx;
    el.classList.toggle('is-active', active);
    if (el.hasAttribute('aria-current')) {
      el.setAttribute('aria-current', active ? 'true' : 'false');
    }
  });
}

function renderPinnedCapstone(filter = currentFilter) {
  const wrap = document.getElementById('pinnedCapstone');
  if (!wrap) return;

  const capstone = PROJECTS.find((p) => p.pinned);
  if (!capstone || (filter !== 'all' && !capstone.filters.includes(filter))) {
    stopCapstoneAutoplay();
    wrap.innerHTML = '';
    return;
  }

  const photos = mediaState.projects[capstone.id] || [];
  if (capstoneSlideIdx >= photos.length) capstoneSlideIdx = 0;

  let carouselMarkup = '';
  if (photos.length) {
    const currentPhoto = photos[capstoneSlideIdx];
    const hasMultiple = photos.length > 1;
    carouselMarkup = `
      <div class="carousel-viewport" id="capstoneViewport">
        <div class="carousel-track" id="capstoneCarouselTrack" style="transform: translateX(-${capstoneSlideIdx * 100}%)">
          ${photos
            .map(
              (photo, idx) => `
                <div class="carousel-slide">
                  <button
                    class="carousel-slide-btn"
                    type="button"
                    data-lightbox-group="project:${capstone.id}"
                    data-lightbox-index="${idx}"
                    title="Click to zoom photo"
                  >
                    <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.caption || `AquaGas Capstone photo ${idx + 1}`)}" loading="lazy" />
                  </button>
                </div>
              `
            )
            .join('')}
        </div>

        ${
          hasMultiple
            ? `
              <button class="carousel-arrow is-prev" type="button" data-carousel-step="-1" aria-label="Previous capstone photo">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6"></path>
                </svg>
              </button>
              <button class="carousel-arrow is-next" type="button" data-carousel-step="1" aria-label="Next capstone photo">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M9 18l6-6-6-6"></path>
                </svg>
              </button>
            `
            : ''
        }

        <div class="carousel-overlay-bar">
          <span class="carousel-caption" id="capstoneCarouselCaption">
            ${escapeHtml(currentPhoto.caption || `AquaGas Capstone — Photo ${capstoneSlideIdx + 1}`)}
          </span>
          <div class="carousel-overlay-right">
            <span class="carousel-counter" id="capstoneCarouselCounter">${capstoneSlideIdx + 1} / ${photos.length}</span>
            ${
              hasMultiple
                ? `<button class="carousel-play-btn" type="button" data-carousel-toggle-play="true" aria-label="Toggle carousel autoplay">
                    ${capstoneAutoplay ? 'Pause' : 'Play'}
                  </button>`
                : ''
            }
          </div>
        </div>
      </div>

      ${
        hasMultiple
          ? `
            <div class="carousel-controls-row">
              <div class="carousel-dots" role="tablist" aria-label="Capstone slides">
                ${photos
                  .map(
                    (_, idx) => `
                      <button
                        class="carousel-dot${idx === capstoneSlideIdx ? ' is-active' : ''}"
                        type="button"
                        data-carousel-goto="${idx}"
                        aria-label="Go to slide ${idx + 1}"
                        aria-current="${idx === capstoneSlideIdx ? 'true' : 'false'}"
                      ></button>
                    `
                  )
                  .join('')}
              </div>
            </div>

            <div class="carousel-thumbs">
              ${photos
                .map(
                  (photo, idx) => `
                    <button
                      class="carousel-thumb${idx === capstoneSlideIdx ? ' is-active' : ''}"
                      type="button"
                      data-carousel-goto="${idx}"
                      aria-label="Select slide ${idx + 1}"
                    >
                      <img src="${escapeHtml(photo.src)}" alt="" loading="lazy" />
                    </button>
                  `
                )
                .join('')}
            </div>
          `
          : ''
      }
    `;
  } else {
    carouselMarkup = `
      <div class="carousel-viewport">
        <div class="carousel-empty-stage">
          ${capstone.visual}
        </div>
      </div>
    `;
  }

  wrap.innerHTML = `
    <article class="capstone-card" id="project-${capstone.id}">
      <div class="capstone-banner">
        <span class="pin-pill">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 17v5"></path>
            <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"></path>
          </svg>
          Pinned · Thesis / Capstone Project
        </span>
        <div class="capstone-banner-meta">
          <span class="row-index">${capstone.codeLabel}</span>
          <span class="${roleBadgeClass(capstone.roleTone)}">${capstone.role}</span>
        </div>
      </div>

      <div class="capstone-layout">
        <div class="capstone-carousel-col">
          ${carouselMarkup}
        </div>

        <div class="capstone-body-col">
          <span class="row-category">${capstone.category}</span>
          <h3>${capstone.title}</h3>
          <p class="capstone-subtitle">${capstone.tagline}</p>
          <p class="row-summary">${capstone.summary}</p>

          <ul class="capstone-highlights">
            ${capstone.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>

          <ul class="tag-list" aria-label="Capstone tech stack">
            ${capstone.stack.map((tech) => `<li>${tech}</li>`).join('')}
          </ul>

          <div class="row-actions">
            <button class="btn btn-sm btn-primary" type="button" data-open-case="${capstone.id}">
              Case study ↗
            </button>
            <a class="btn btn-sm btn-secondary" href="${capstone.repoUrl}" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  `;

  // Bind hover pause & touch swipe on carousel viewport
  const viewport = document.getElementById('capstoneViewport');
  if (viewport && photos.length > 1) {
    viewport.addEventListener('mouseenter', () => {
      capstoneHovering = true;
    });
    viewport.addEventListener('mouseleave', () => {
      capstoneHovering = false;
    });
    let touchStartX = 0;
    viewport.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.touches[0]?.clientX || 0;
      },
      { passive: true }
    );
    viewport.addEventListener(
      'touchend',
      (e) => {
        const endX = e.changedTouches[0]?.clientX || 0;
        const dx = endX - touchStartX;
        if (Math.abs(dx) > 40) {
          goToCapstoneSlide(capstoneSlideIdx + (dx < 0 ? 1 : -1));
        }
      },
      { passive: true }
    );
  }

  startCapstoneAutoplay();
}

function renderProjects(filter = currentFilter) {
  currentFilter = filter;
  renderPinnedCapstone(filter);

  const container = document.getElementById('projectsList');
  if (!container) return;

  const nonPinned = PROJECTS.filter((project) => !project.pinned);
  const visible =
    filter === 'all'
      ? nonPinned
      : nonPinned.filter((project) => project.filters.includes(filter));

  container.innerHTML = visible
    .map((project, idx) => {
      const reversedClass = idx % 2 === 1 ? ' is-reversed' : '';
      const photos = mediaState.projects[project.id] || [];
      const activeIdx = Math.min(projectSelectedThumb[project.id] || 0, Math.max(0, photos.length - 1));
      const activePhoto = photos[activeIdx];

      const visualStage = photos.length
        ? `
          <div class="row-photo-stage">
            <button
              class="row-photo-cover"
              type="button"
              data-lightbox-group="project:${project.id}"
              data-lightbox-index="${activeIdx}"
              title="Click to zoom screenshot"
            >
              <img src="${escapeHtml(activePhoto.src)}" alt="${escapeHtml(activePhoto.caption || project.title)}" loading="lazy" />
              <span class="row-photo-badge">${activeIdx + 1} / ${photos.length} ${photos.length === 1 ? 'photo' : 'photos'}</span>
            </button>
            ${
              photos.length > 1
                ? `<div class="row-photo-strip">
                    ${photos
                      .map(
                        (shot, sIdx) => `
                          <button
                            class="row-thumb-btn${sIdx === activeIdx ? ' is-active' : ''}"
                            type="button"
                            data-select-thumb="${project.id}:${sIdx}"
                            aria-label="Preview ${escapeHtml(project.title)} photo ${sIdx + 1}"
                          >
                            <img src="${escapeHtml(shot.src)}" alt="" loading="lazy" />
                          </button>
                        `
                      )
                      .join('')}
                  </div>`
                : ''
            }
          </div>
        `
        : `<div class="row-svg">${project.visual}</div>`;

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
            ${visualStage}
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

function renderAllMediaViews() {
  renderHeroPortrait();
  renderPersonalGallery();
  renderProjects(currentFilter);
  if (openCaseProjectId && drawer && !drawer.hidden) {
    openCaseStudy(openCaseProjectId, false);
  }
}

/* ==========================================================================
   Slide-Over Case Study Drawer
   ========================================================================== */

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

  openCaseProjectId = projectId;
  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];
  const photos = mediaState.projects[project.id] || [];

  if (drawer.hidden) {
    lastFocusedElement = document.activeElement;
  }

  drawerCode.textContent = project.codeLabel;
  drawerRole.className = roleBadgeClass(project.roleTone);
  drawerRole.textContent = project.role;

  const galleryBlock = photos.length
    ? `
      <div class="drawer-block">
        <h4>Project Pictures (${photos.length})</h4>
        <div class="drawer-gallery-grid">
          ${photos
            .map(
              (shot, i) => `
                <button
                  class="drawer-gallery-item"
                  type="button"
                  data-lightbox-group="project:${project.id}"
                  data-lightbox-index="${i}"
                >
                  <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.caption || `${project.title} screenshot ${i + 1}`)}" />
                  ${shot.caption ? `<span class="drawer-gallery-cap">${escapeHtml(shot.caption)}</span>` : ''}
                </button>
              `
            )
            .join('')}
        </div>
      </div>
    `
    : `<div class="drawer-preview">${project.visual}</div>`;

  drawerBody.innerHTML = `
    <div>
      <h3 class="drawer-title" id="drawerTitle">${project.title}</h3>
      <p class="drawer-tagline">${project.tagline}</p>
    </div>

    ${galleryBlock}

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
  openCaseProjectId = null;
  if (mediaModal?.hidden && lightbox?.hidden) {
    document.body.style.overflow = '';
  }
  if (window.location.hash.startsWith('#case-study/')) {
    history.replaceState(null, '', '#projects');
  }
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

/* ==========================================================================
   Media Manager Modal
   ========================================================================== */

const mediaModal = document.getElementById('mediaModal');
const mediaModalBody = document.getElementById('mediaModalBody');
const mediaModalClose = document.getElementById('mediaModalClose');
const mediaModalDone = document.getElementById('mediaModalDone');

function openMediaManager(tab = 'profile', projectId = null) {
  if (!mediaModal) return;
  activeMediaTab = tab === 'projects' ? 'projects' : 'profile';
  if (projectId && PROJECTS.some((p) => p.id === projectId)) {
    activeMediaProjectId = projectId;
  }
  renderMediaManager();
  mediaModal.hidden = false;
  document.body.style.overflow = 'hidden';
  mediaModalClose?.focus();
}

function closeMediaManager() {
  if (!mediaModal || mediaModal.hidden) return;
  mediaModal.hidden = true;
  if (drawer?.hidden && lightbox?.hidden) {
    document.body.style.overflow = '';
  }
}

function renderMediaThumbGrid(items, kind, projectId = '') {
  if (!items.length) {
    return `<div class="media-hint-box"><p>No pictures added yet. Upload files above or paste an image path/URL like <code>assets/${kind === 'profile' ? 'profile/photo.jpg' : `projects/${projectId}/screen1.png`}</code>.</p></div>`;
  }

  return `
    <div class="media-thumb-grid">
      ${items
        .map(
          (item, i) => `
            <div class="media-thumb-card">
              <div class="media-thumb-preview">
                <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption || `Photo ${i + 1}`)}" />
                ${kind === 'project' && i === 0 ? '<span class="cover-pill">COVER</span>' : ''}
              </div>
              <div class="media-thumb-controls">
                <input
                  class="media-caption-input"
                  type="text"
                  value="${escapeHtml(item.caption)}"
                  placeholder="Add a caption..."
                  data-caption-kind="${kind}"
                  data-caption-project="${projectId}"
                  data-caption-index="${i}"
                />
                <div class="media-thumb-actions">
                  <div>
                    ${
                      kind === 'project' && i > 0
                        ? `<button class="mini-action" type="button" data-media-action="cover" data-kind="${kind}" data-project="${projectId}" data-index="${i}">Set Cover</button>`
                        : ''
                    }
                    ${
                      i > 0
                        ? `<button class="mini-action" type="button" data-media-action="left" data-kind="${kind}" data-project="${projectId}" data-index="${i}" title="Move earlier">←</button>`
                        : ''
                    }
                    ${
                      i < items.length - 1
                        ? `<button class="mini-action" type="button" data-media-action="right" data-kind="${kind}" data-project="${projectId}" data-index="${i}" title="Move later">→</button>`
                        : ''
                    }
                  </div>
                  <button class="mini-action is-danger" type="button" data-media-action="delete" data-kind="${kind}" data-project="${projectId}" data-index="${i}">Remove</button>
                </div>
              </div>
            </div>
          `
        )
        .join('')}
    </div>
  `;
}

function renderMediaManager() {
  if (!mediaModalBody) return;

  document.querySelectorAll('[data-media-tab]').forEach((tabBtn) => {
    const isActive = tabBtn.dataset.mediaTab === activeMediaTab;
    tabBtn.classList.toggle('is-active', isActive);
    tabBtn.setAttribute('aria-selected', String(isActive));
  });

  if (activeMediaTab === 'profile') {
    const hasAvatar = Boolean(mediaState.profile.avatar);
    mediaModalBody.innerHTML = `
      <div class="media-section">
        <div class="media-section-head">
          <h4>Profile Portrait (Hero Avatar)</h4>
        </div>
        <div class="portrait-editor-row">
          <div class="portrait-preview-lg">
            ${
              hasAvatar
                ? `<img src="${escapeHtml(mediaState.profile.avatar)}" alt="Profile portrait preview" />`
                : '<span>AM</span>'
            }
          </div>
          <div class="portrait-editor-controls">
            <p>Displayed beside your name in the Hero section. Square or vertical portraits look best.</p>
            <div class="portrait-btn-row">
              <label class="btn btn-sm btn-primary">
                ${hasAvatar ? 'Change Portrait' : 'Upload Portrait'}
                <input type="file" id="avatarFileInput" accept="image/*" hidden />
              </label>
              ${
                hasAvatar
                  ? `<button class="btn btn-sm btn-ghost" type="button" id="removeAvatarBtn">Remove</button>`
                  : ''
              }
            </div>
            <div class="media-url-row">
              <input class="media-input" id="avatarUrlInput" type="text" placeholder="Or paste path/URL (e.g. assets/profile/me.jpg)" />
              <button class="btn btn-sm btn-secondary" type="button" id="applyAvatarUrlBtn">Set</button>
            </div>
          </div>
        </div>
      </div>

      <div class="media-section">
        <div class="media-section-head">
          <h4>Personal Gallery (${mediaState.profile.gallery.length})</h4>
        </div>

        <div class="dropzone" id="mediaDropzone" data-drop-kind="profile">
          <span class="dropzone-title">Drag &amp; drop your pictures here</span>
          <span class="dropzone-sub">PNG, JPG, WebP · Multiple photos supported · Saved automatically in your browser</span>
          <label class="btn btn-sm btn-secondary">
            Choose Pictures
            <input type="file" id="galleryFileInput" accept="image/*" multiple hidden />
          </label>
        </div>

        <div class="media-url-row">
          <input class="media-input" id="galleryUrlInput" type="text" placeholder="Or add image path/URL (e.g. assets/profile/bench.jpg)" />
          <input class="media-input" id="galleryCaptionInput" type="text" placeholder="Optional caption" />
          <button class="btn btn-sm btn-secondary" type="button" id="addGalleryUrlBtn">Add</button>
        </div>

        ${renderMediaThumbGrid(mediaState.profile.gallery, 'profile')}
      </div>

      <div class="media-hint-box">
        <p><strong>Publishing to GitHub Pages:</strong> Uploaded images save instantly in this browser. To make them visible to everyone on GitHub Pages, copy your image files into <code>assets/profile/</code> and <code>assets/projects/&lt;project&gt;/</code>, click <strong>Export media-config.js</strong> below, replace the root <code>media-config.js</code>, and push.</p>
      </div>
    `;
  } else {
    const project = PROJECTS.find((p) => p.id === activeMediaProjectId) || PROJECTS[0];
    const photos = mediaState.projects[project.id] || [];
    mediaModalBody.innerHTML = `
      <div class="media-section">
        <div class="media-section-head">
          <h4>Select Project</h4>
        </div>
        <div class="media-project-pills">
          ${PROJECTS.map((p) => {
            const count = (mediaState.projects[p.id] || []).length;
            return `
              <button
                class="media-project-pill${p.id === project.id ? ' is-active' : ''}"
                type="button"
                data-select-media-project="${p.id}"
              >
                ${p.title}${count ? ` (${count})` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="media-section">
        <div class="media-section-head">
          <h4>${project.title} Pictures (${photos.length})</h4>
        </div>

        <div class="dropzone" id="mediaDropzone" data-drop-kind="project" data-drop-project="${project.id}">
          <span class="dropzone-title">Drag &amp; drop ${project.title} screenshots or hardware photos</span>
          <span class="dropzone-sub">First picture becomes the project cover on the main page</span>
          <label class="btn btn-sm btn-secondary">
            Choose Pictures
            <input type="file" id="projectFileInput" accept="image/*" multiple hidden />
          </label>
        </div>

        <div class="media-url-row">
          <input class="media-input" id="projectUrlInput" type="text" placeholder="Or add path/URL (e.g. assets/projects/${project.id}/home.png)" />
          <input class="media-input" id="projectCaptionInput" type="text" placeholder="Optional caption" />
          <button class="btn btn-sm btn-secondary" type="button" id="addProjectUrlBtn">Add</button>
        </div>

        ${renderMediaThumbGrid(photos, 'project', project.id)}
      </div>

      <div class="media-hint-box">
        <p><strong>Tip:</strong> Put permanent files inside <code>assets/projects/${project.id}/</code>, then click <strong>Export media-config.js</strong> and commit so all visitors see your screenshots.</p>
      </div>
    `;
  }

  bindMediaDropzoneEvents();
}

async function handleImageFiles(files, kind, projectId = '') {
  const imageFiles = Array.from(files || []).filter((f) => f.type.startsWith('image/'));
  if (!imageFiles.length) {
    showToast('Please select valid image files (PNG, JPG, WebP)');
    return;
  }

  if (kind === 'avatar') {
    const file = imageFiles[0];
    const dataUrl = await readAndResizeImage(file, 720);
    mediaState.profile.avatar = dataUrl;
    mediaState.profile.avatarName = file.name;
    await saveMediaState();
    renderAllMediaViews();
    renderMediaManager();
    showToast('Profile portrait updated');
    return;
  }

  for (const file of imageFiles) {
    const dataUrl = await readAndResizeImage(file, 1500);
    const defaultCaption = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
    const entry = { src: dataUrl, caption: defaultCaption, fileName: file.name };
    if (kind === 'profile') {
      mediaState.profile.gallery.push(entry);
    } else if (kind === 'project' && projectId) {
      mediaState.projects[projectId] = mediaState.projects[projectId] || [];
      mediaState.projects[projectId].push(entry);
    }
  }

  await saveMediaState();
  renderAllMediaViews();
  renderMediaManager();
  showToast(`Added ${imageFiles.length} ${imageFiles.length === 1 ? 'picture' : 'pictures'}`);
}

function bindMediaDropzoneEvents() {
  const dropzone = document.getElementById('mediaDropzone');
  if (dropzone) {
    ['dragenter', 'dragover'].forEach((ev) => {
      dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((ev) => {
      dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
      });
    });
    dropzone.addEventListener('drop', (e) => {
      const files = e.dataTransfer?.files;
      if (files && files.length) {
        handleImageFiles(files, dropzone.dataset.dropKind, dropzone.dataset.dropProject || '');
      }
    });
  }

  document.getElementById('avatarFileInput')?.addEventListener('change', (e) => {
    handleImageFiles(e.target.files, 'avatar');
  });

  document.getElementById('galleryFileInput')?.addEventListener('change', (e) => {
    handleImageFiles(e.target.files, 'profile');
  });

  document.getElementById('projectFileInput')?.addEventListener('change', (e) => {
    handleImageFiles(e.target.files, 'project', activeMediaProjectId);
  });

  document.getElementById('removeAvatarBtn')?.addEventListener('click', async () => {
    mediaState.profile.avatar = '';
    mediaState.profile.avatarName = '';
    await saveMediaState();
    renderAllMediaViews();
    renderMediaManager();
    showToast('Portrait removed');
  });

  document.getElementById('applyAvatarUrlBtn')?.addEventListener('click', async () => {
    const input = document.getElementById('avatarUrlInput');
    const val = input?.value.trim();
    if (!val) return;
    mediaState.profile.avatar = val;
    mediaState.profile.avatarName = val.split('/').pop() || 'portrait.jpg';
    await saveMediaState();
    renderAllMediaViews();
    renderMediaManager();
    showToast('Profile portrait updated');
  });

  document.getElementById('addGalleryUrlBtn')?.addEventListener('click', async () => {
    const src = document.getElementById('galleryUrlInput')?.value.trim();
    const caption = document.getElementById('galleryCaptionInput')?.value.trim() || '';
    if (!src) return;
    mediaState.profile.gallery.push({ src, caption, fileName: src.split('/').pop() || '' });
    await saveMediaState();
    renderAllMediaViews();
    renderMediaManager();
    showToast('Added picture to My Pictures');
  });

  document.getElementById('addProjectUrlBtn')?.addEventListener('click', async () => {
    const src = document.getElementById('projectUrlInput')?.value.trim();
    const caption = document.getElementById('projectCaptionInput')?.value.trim() || '';
    if (!src) return;
    mediaState.projects[activeMediaProjectId].push({ src, caption, fileName: src.split('/').pop() || '' });
    await saveMediaState();
    renderAllMediaViews();
    renderMediaManager();
    showToast('Added project picture');
  });
}

/* ==========================================================================
   Fullscreen Lightbox
   ========================================================================== */

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let lightboxItems = [];
let lightboxIndex = 0;

function renderLightbox() {
  const current = lightboxItems[lightboxIndex];
  if (!current || !lightboxImg) return;
  lightboxImg.src = current.src;
  lightboxImg.alt = current.caption || 'Portfolio image';
  if (lightboxCaption) lightboxCaption.textContent = current.caption || '';
  if (lightboxCounter) {
    lightboxCounter.textContent = lightboxItems.length > 1 ? `${lightboxIndex + 1} / ${lightboxItems.length}` : '';
  }
  const showNav = lightboxItems.length > 1;
  if (lightboxPrev) lightboxPrev.hidden = !showNav;
  if (lightboxNext) lightboxNext.hidden = !showNav;
}

function openLightbox(items, startIndex = 0) {
  if (!items || !items.length || !lightbox) return;
  lightboxItems = items;
  lightboxIndex = Math.max(0, Math.min(startIndex, items.length - 1));
  renderLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  if (drawer?.hidden && mediaModal?.hidden) {
    document.body.style.overflow = '';
  }
}

function stepLightbox(delta) {
  if (lightboxItems.length <= 1) return;
  lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
  renderLightbox();
}

/* ==========================================================================
   High-Impact Motion Engine (Selective Scroll, Parallax & 3D Tilt/Spotlight)
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const supportsFineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
let revealObserver = null;

function observeRevealElements(root = document) {
  const targets = root.querySelectorAll('.capstone-card, .project-row, .journey-item, .contact-panel');
  if (!targets.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => {
      el.setAttribute('data-reveal', '');
      el.classList.add('is-revealed');
    });
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
  }

  targets.forEach((el, idx) => {
    if (el.dataset.revealBound === 'true') return;
    el.dataset.revealBound = 'true';
    el.setAttribute('data-reveal', '');
    if (el.classList.contains('journey-item') || el.classList.contains('project-row')) {
      el.style.setProperty('--reveal-delay', `${Math.min(idx * 55, 220)}ms`);
    }
    revealObserver.observe(el);
  });
}

function bindInteractiveTilt(el, maxTiltDeg = 0) {
  if (!el || !supportsFineHover || prefersReducedMotion || el.dataset.tiltBound === 'true') return;
  el.dataset.tiltBound = 'true';
  el.setAttribute('data-tilt-card', '');

  el.addEventListener('pointermove', (event) => {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    el.style.setProperty('--mx', `${x.toFixed(1)}px`);
    el.style.setProperty('--my', `${y.toFixed(1)}px`);
    el.style.setProperty('--spot-opacity', '0.75');

    if (maxTiltDeg > 0) {
      const rx = (0.5 - py) * maxTiltDeg * 2;
      const ry = (px - 0.5) * maxTiltDeg * 2;
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      el.classList.add('is-tilting');
    }
  });

  el.addEventListener('pointerleave', () => {
    el.style.setProperty('--spot-opacity', '0');
    if (maxTiltDeg > 0) {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.classList.remove('is-tilting');
    }
  });
}

function initScrollParallax() {
  if (prefersReducedMotion || !supportsFineHover) return;
  const heroAmbient = document.querySelector('.hero-ambient');
  let ticking = false;

  const updateParallax = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const vh = window.innerHeight || 800;

    if (heroAmbient && scrollY < vh * 1.3) {
      heroAmbient.style.transform = `translate3d(0, ${(scrollY * 0.14).toFixed(1)}px, 0)`;
    }

    document.querySelectorAll('.capstone-carousel-col .carousel-viewport, .row-visual .row-photo-cover').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > vh) return;
      const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const shift = Math.max(-8, Math.min(8, progress * -14));
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    });
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    },
    { passive: true }
  );
  updateParallax();
}

function initPortfolioMotion() {
  if (!prefersReducedMotion) {
    document.documentElement.classList.add('js-motion');
  }
  observeRevealElements(document);
  bindInteractiveTilt(document.querySelector('.workbench-ledger'), 3.4);
  bindInteractiveTilt(document.querySelector('.capstone-card'), 0);
  bindInteractiveTilt(document.querySelector('.contact-panel'), 0);
  initScrollParallax();
}

/* ==========================================================================
   Init & Events
   ========================================================================== */

document.addEventListener('DOMContentLoaded', async () => {
  renderLedger();
  await loadSavedMedia();
  renderAllMediaViews();
  initPortfolioMotion();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Open deep-linked case study if present in URL hash
  if (window.location.hash.startsWith('#case-study/')) {
    const id = window.location.hash.replace('#case-study/', '');
    openCaseStudy(id, false);
  }

  // Filters
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter || 'all');
      observeRevealElements(document.getElementById('projects') || document);
      bindInteractiveTilt(document.querySelector('.capstone-card'), 0);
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
  mobileMenu?.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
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

  // Media manager tabs & footer actions
  document.querySelectorAll('[data-media-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      activeMediaTab = tabBtn.dataset.mediaTab;
      renderMediaManager();
    });
  });

  mediaModalClose?.addEventListener('click', closeMediaManager);
  mediaModalDone?.addEventListener('click', closeMediaManager);
  document.getElementById('exportMediaConfigBtn')?.addEventListener('click', exportMediaConfigFile);
  document.getElementById('clearLocalMediaBtn')?.addEventListener('click', async () => {
    await clearSavedMedia();
    renderAllMediaViews();
    renderMediaManager();
    showToast('Reset local uploads back to media-config.js');
  });

  // Caption editing inside Media Manager
  mediaModalBody?.addEventListener('input', async (event) => {
    const input = event.target.closest('[data-caption-kind]');
    if (!input) return;
    const kind = input.dataset.captionKind;
    const projectId = input.dataset.captionProject;
    const idx = Number(input.dataset.captionIndex);
    const list = kind === 'profile' ? mediaState.profile.gallery : mediaState.projects[projectId];
    if (list && list[idx]) {
      list[idx].caption = input.value;
      await saveMediaState();
      renderAllMediaViews();
    }
  });

  // Lightbox controls
  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => stepLightbox(-1));
  lightboxNext?.addEventListener('click', () => stepLightbox(1));

  // Delegated click handler
  document.addEventListener('click', async (event) => {
    const openMedia = event.target.closest('[data-open-media]');
    if (openMedia) {
      openMediaManager(openMedia.dataset.openMedia, openMedia.dataset.mediaProject || null);
      return;
    }

    const selectMediaProj = event.target.closest('[data-select-media-project]');
    if (selectMediaProj) {
      activeMediaProjectId = selectMediaProj.dataset.selectMediaProject;
      renderMediaManager();
      return;
    }

    const mediaAction = event.target.closest('[data-media-action]');
    if (mediaAction) {
      const { mediaAction: action, kind, project, index } = mediaAction.dataset;
      const idx = Number(index);
      const list = kind === 'profile' ? mediaState.profile.gallery : mediaState.projects[project];
      if (!list || idx < 0 || idx >= list.length) return;

      if (action === 'delete') {
        list.splice(idx, 1);
      } else if (action === 'left' && idx > 0) {
        [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
      } else if (action === 'right' && idx < list.length - 1) {
        [list[idx], list[idx + 1]] = [list[idx + 1], list[idx]];
      } else if (action === 'cover' && idx > 0) {
        const [chosen] = list.splice(idx, 1);
        list.unshift(chosen);
        projectSelectedThumb[project] = 0;
      }

      await saveMediaState();
      renderAllMediaViews();
      renderMediaManager();
      return;
    }

    const thumbBtn = event.target.closest('[data-select-thumb]');
    if (thumbBtn) {
      const [projId, rawIdx] = thumbBtn.dataset.selectThumb.split(':');
      projectSelectedThumb[projId] = Number(rawIdx) || 0;
      renderProjects(currentFilter);
      return;
    }

    const carouselStep = event.target.closest('[data-carousel-step]');
    if (carouselStep) {
      goToCapstoneSlide(capstoneSlideIdx + Number(carouselStep.dataset.carouselStep));
      startCapstoneAutoplay();
      return;
    }

    const carouselGoto = event.target.closest('[data-carousel-goto]');
    if (carouselGoto) {
      goToCapstoneSlide(Number(carouselGoto.dataset.carouselGoto) || 0);
      startCapstoneAutoplay();
      return;
    }

    const carouselTogglePlay = event.target.closest('[data-carousel-toggle-play]');
    if (carouselTogglePlay) {
      capstoneAutoplay = !capstoneAutoplay;
      carouselTogglePlay.textContent = capstoneAutoplay ? 'Pause' : 'Play';
      if (capstoneAutoplay) startCapstoneAutoplay();
      else stopCapstoneAutoplay();
      return;
    }

    const avatarLightbox = event.target.closest('[data-open-avatar-lightbox]');
    if (avatarLightbox && mediaState.profile.avatar) {
      openLightbox([{ src: mediaState.profile.avatar, caption: 'Arlindo B. Mayor Jr.' }], 0);
      return;
    }

    const lbTrigger = event.target.closest('[data-lightbox-group]');
    if (lbTrigger) {
      const group = lbTrigger.dataset.lightboxGroup;
      const idx = Number(lbTrigger.dataset.lightboxIndex) || 0;
      if (group === 'profile') {
        openLightbox(mediaState.profile.gallery, idx);
      } else if (group.startsWith('project:')) {
        const projId = group.slice('project:'.length);
        openLightbox(mediaState.projects[projId] || [], idx);
      }
      return;
    }

    const caseTrigger = event.target.closest('[data-open-case]');
    if (caseTrigger) {
      openCaseStudy(caseTrigger.dataset.openCase);
      return;
    }

    if (event.target === drawer) {
      closeCaseStudy();
      return;
    }

    if (event.target === mediaModal) {
      closeMediaManager();
      return;
    }

    if (event.target === lightbox) {
      closeLightbox();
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
    if (!lightbox?.hidden) {
      if (event.key === 'Escape') closeLightbox();
      else if (event.key === 'ArrowLeft') stepLightbox(-1);
      else if (event.key === 'ArrowRight') stepLightbox(1);
      return;
    }
    if (event.key === 'Escape') {
      if (!mediaModal?.hidden) closeMediaManager();
      else closeCaseStudy();
      closeThemeMenu();
    }
  });
});
