/* ==========================================================================
   Arlindo B. Mayor Jr. — Portfolio Interactions, Case Study Drawer & Lightbox
   ========================================================================== */

const ICON_ARROW_RIGHT = `
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6"></path>
  </svg>
`;

const ICON_ARROW_LEFT = `
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 18l-6-6 6-6"></path>
  </svg>
`;

const ICON_EXTERNAL = `
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8"></path>
  </svg>
`;

const ICON_CHEVRON_LEFT = `
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M15 18l-6-6 6-6"></path>
  </svg>
`;

const ICON_CHEVRON_RIGHT = `
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M9 18l6-6-6-6"></path>
  </svg>
`;

/* Canonical pinned-first project order shared by page list and Drawer Next: cycling */
const PROJECTS = [
  {
    id: 'aquagas',
    pinned: true,
    title: 'AquaGas Capstone',
    tagline: 'AI-IoT biogas monitor with methane yield prediction and collection routing.',
    category: 'Capstone · AI-IoT & QA',
    role: 'QA Tester & Supporting Programmer',
    roleTone: 'hybrid',
    filters: ['qa', 'iot', 'ai-web'],
    codeLabel: 'AI-IoT · 115 QA cases',
    repoUrl: 'https://github.com/cindigo-09/AquaGas-CAPSTONE',
    liveUrl: 'https://aquagas-web.vercel.app/',
    liveLabel: 'Live website',
    summary:
      'AquaGas tracks organic waste conversion and live biogas telemetry from ESP32 sensors. A Python FastAPI service predicts methane yield and calculates waste collection routes.',
    highlights: [
      'Ran and verified 115 documented unit, integration, and end-to-end test cases.',
      'Contributed bug fixes on the Flutter client and Node.js backend routes.',
      'Verified ESP32 telemetry, OTP login flows, admin valve controls, and emergency alarms.'
    ],
    architecture:
      'ESP32 sensors send gas and pressure readings to a Node.js and Express gateway over REST and WebSockets. The gateway connects to a Python FastAPI prediction model, Redis pub/sub, PostgreSQL with TimescaleDB, and the Flutter mobile app.',
    roleDetails:
      'I was the primary QA tester on this capstone. I verified telemetry pipelines, login and OTP flows, admin controls, and emergency alarms across 115 documented test cases, and I helped the team fix bugs in the Flutter client and Node.js routes.',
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
    ]
  },
  {
    id: 'safedegrees',
    pinned: false,
    title: 'SafeDegrees',
    tagline: 'ESP32 water temperature monitor and spoken voice alarm for users with dysesthesia (impaired heat/cold sensation).',
    category: 'IoT · Mobile & Cloud',
    role: 'Programmer',
    roleTone: 'programmer',
    filters: ['programmer', 'iot'],
    codeLabel: 'ESP32 · Flutter · Render',
    repoUrl: 'https://github.com/cindigo-09/SafeDegrees-ESP32_Project',
    liveUrl: 'https://safedegrees.onrender.com/',
    liveLabel: 'Live website',
    videoUrl: 'assets/projects/safedegrees/explainer-vid.mp4',
    videoLabel: 'Explainer video',
    summary:
      'SafeDegrees reads water temperature in real time with a waterproof DS18B20 thermal probe and an ESP32 microcontroller. It warns users with dysesthesia (impaired heat/cold sensation) through a Flutter mobile app, a cloud dashboard, and Bluetooth A2DP spoken voice alerts.',
    highlights: [
      'Plays spoken Bluetooth audio alerts ("It\'s hot!" / "It\'s cold!") alongside a live visual dial for users with impaired heat/cold sensation.',
      'Finds the ESP32 on local Wi-Fi via mDNS and UDP broadcast, and falls back to Render and Supabase cloud sync on mobile data.',
      'Ships an Android home-screen widget, PDF event history export, demo mode, and automated signed APK builds via GitHub Actions.'
    ],
    architecture:
      'The waterproof DS18B20 probe sends readings to ESP32 firmware hosting a captive Wi-Fi portal, HTTP API, and Bluetooth A2DP voice output. The Flutter mobile client and a Node.js + Supabase dashboard on Render display live readings and alert history.',
    roleDetails:
      'I programmed the ESP32 firmware, Flutter mobile app, local-to-cloud telemetry sync, Node.js ingestion API, PDF export, and GitHub Actions APK release builds.',
    stack: [
      'Flutter',
      'Dart',
      'ESP32',
      'C++',
      'DS18B20 Probe',
      'Node.js',
      'Supabase',
      'Bluetooth A2DP',
      'Render',
      'GitHub Actions'
    ]
  },
  {
    id: 'restocksense',
    pinned: false,
    title: 'RestockSense',
    tagline: 'ESP32 and HX711 load-cell scale that tracks facility soap dispenser levels in real time.',
    category: 'IoT · Web Service',
    role: 'Programmer',
    roleTone: 'programmer',
    filters: ['programmer', 'iot'],
    codeLabel: 'ESP32 · HX711 · 300ms Sync',
    repoUrl: 'https://github.com/cindigo-09/RestockSense-ESP32_Project',
    liveUrl: null,
    liveLabel: 'Live website',
    summary:
      'RestockSense weighs handsoap dispensers with an ESP32 DevKit and an HX711 24-bit load-cell amplifier. It streams noise-smoothed gram and fill-percentage telemetry to a web dashboard so facility staff know when to refill.',
    highlights: [
      'Hosts a zero-config captive Wi-Fi portal at restocksense.local and resets credentials via the physical BOOT button.',
      'Applies smoothing filters to eliminate sensor jitter while registering real dispense drops immediately.',
      'Pushes weight readings every 300 milliseconds to a Node.js dashboard hosted on Render.'
    ],
    architecture:
      'The HX711 24-bit amplifier reads the 5kg load cell and passes raw readings to the ESP32 firmware. The ESP32 manages captive Wi-Fi provisioning, mDNS discovery, and 300ms HTTP pushes to a Node.js web dashboard.',
    roleDetails:
      'I programmed the ESP32 and HX711 firmware, Wi-Fi provisioning portal, Node.js telemetry server, and browser dashboard.',
    stack: [
      'ESP32',
      'C++ / Arduino',
      'HX711 Load Cell',
      'Node.js',
      'HTML / CSS / JS',
      'mDNS',
      'Captive Portal',
      'Render'
    ]
  },
  {
    id: 'musika-ai',
    pinned: false,
    title: 'Musika.AI',
    tagline: 'AI-assisted web music player that matches natural-language mood prompts to playable tracks.',
    category: 'AI · Full-Stack Web',
    role: 'Programmer',
    roleTone: 'programmer',
    filters: ['programmer', 'ai-web'],
    codeLabel: 'React 19 · Express 5 · AI',
    repoUrl: 'https://github.com/cindigo-09/musika.ai',
    liveUrl: null,
    liveLabel: 'Live website',
    summary:
      'Musika.AI matches plain-text mood prompts to playable songs. It reads prompt intent via OpenRouter AI, streams audio through the Jamendo API, and charts listening history with Chart.js.',
    highlights: [
      'Parses free-text mood prompts via OpenRouter AI and queries Jamendo for instant streaming playlists.',
      'Pairs a React 19 + Vite frontend on Vercel with an Express 5 REST backend and Supabase storage.',
      'Generates listening analytics charts in Chart.js and exports playlists to PDF and CSV.'
    ],
    architecture:
      'The React 19 and Vite client communicates with a Node.js and Express 5 REST API hosted on Render. The server handles Supabase storage, OpenRouter AI prompt parsing, and Jamendo streaming.',
    roleDetails:
      'I programmed the React interface, Express and Supabase endpoints, AI mood matching, Chart.js analytics, PDF/CSV exports, and Vercel/Render deployments.',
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
    ]
  },
  {
    id: 'cramrumble',
    pinned: false,
    title: 'CramRumble',
    tagline: 'Multiplayer study quiz platform turning uploaded lecture notes into live room-code matches.',
    category: 'AI · Multiplayer & QA',
    role: 'QA Tester',
    roleTone: 'qa',
    filters: ['qa', 'ai-web'],
    codeLabel: 'Gemini AI · Socket.IO QA',
    repoUrl: 'https://github.com/antonialexis/cramrumble',
    liveUrl: 'https://cramrumble.antonialexis.workers.dev/',
    liveLabel: 'Live website',
    summary:
      'CramRumble converts uploaded PDF, DOCX, TXT, or pasted lecture notes into editable multiple-choice quizzes with Google Gemini Structured Outputs, playable in live 6-digit room-code sessions.',
    highlights: [
      'Tested all three game modes on the shared engine: Cram Mode (untimed study), Party Mode (streaks & power-ups), and Team Battle (2v2 to 4v4 relays).',
      'Verified the end-to-end flow from PDF/DOCX upload and Gemini quiz parsing through a 4-player 2v2 match and Weak Topics reports.',
      'Checked API and Socket.io test suites, live RoomManager state transitions, and player disconnect edge cases.'
    ],
    architecture:
      'A React, Vite, and Tailwind CSS frontend communicates via Socket.io and HTTP with a Node.js, Express, and MongoDB backend. The server parses uploads with Multer, pdf-parse, and mammoth, calls Google Gemini Structured Outputs, and tracks live match state with RoomManager.',
    roleDetails:
      'I worked as a QA tester on CramRumble. I verified the API and Socket.io test suites, room sync, multiplayer disconnect recovery, Gemini quiz parser output, and Weak Topics reports.',
    qaMatrix: [
      { label: 'Upload & AI parser', detail: 'PDF, DOCX & TXT → Gemini Structured MCQs', status: 'Verified' },
      { label: 'Game modes', detail: 'Cram, Party (streaks) & 2v2–4v4 Team Battle', status: 'Verified' },
      { label: 'Live room sync', detail: '6-digit room codes & RoomManager transitions', status: 'Verified' },
      { label: 'Failure & edge cases', detail: 'Mid-match disconnects, API & Socket.IO suites', status: 'Verified' }
    ],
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
    ]
  }
];

function getProjectPhotos(projectId) {
  const map = window.PORTFOLIO_MEDIA && window.PORTFOLIO_MEDIA.projects;
  return Array.isArray(map?.[projectId]) ? map[projectId] : [];
}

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
   Shared Modal Focus Trap & Background Inert Management
   ========================================================================== */

const PAGE_LANDMARKS = ['siteHeader', 'mainContent', 'siteFooter'];

function getFocusableElements(container) {
  if (!container) return [];
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',');
  return Array.from(container.querySelectorAll(selector)).filter((el) => {
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden' && !el.closest('[hidden]');
  });
}

function syncBackgroundInert() {
  const drawerEl = document.getElementById('caseDrawer');
  const lightboxEl = document.getElementById('lightbox');
  const letterEl = document.getElementById('letterModal');
  const guideFabEl = document.getElementById('guideFab');
  const guidePanelEl = document.getElementById('guidePanel');
  const anyOpen =
    (drawerEl && !drawerEl.hidden) ||
    (lightboxEl && !lightboxEl.hidden) ||
    (letterEl && !letterEl.hidden);

  PAGE_LANDMARKS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.inert = Boolean(anyOpen);
  });

  if (anyOpen) {
    if (guidePanelEl && !guidePanelEl.hidden) {
      guidePanelEl.hidden = true;
      if (guideFabEl) guideFabEl.setAttribute('aria-expanded', 'false');
    }
    if (guideFabEl) {
      guideFabEl.inert = true;
      guideFabEl.classList.add('is-hidden-behind');
    }
  } else if (guideFabEl) {
    guideFabEl.inert = false;
    guideFabEl.classList.remove('is-hidden-behind');
  }

  if (drawerEl && !drawerEl.hidden) {
    drawerEl.inert = Boolean(lightboxEl && !lightboxEl.hidden);
  } else if (drawerEl) {
    drawerEl.inert = false;
  }

  document.documentElement.style.overflow = anyOpen ? 'hidden' : '';
  document.body.style.overflow = anyOpen ? 'hidden' : '';
}

function trapFocusInDialog(event, dialogEl) {
  if (event.key !== 'Tab' || !dialogEl || dialogEl.hidden) return;
  const focusables = getFocusableElements(dialogEl);
  if (!focusables.length) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey) {
    if (document.activeElement === first || !dialogEl.contains(document.activeElement)) {
      event.preventDefault();
      last.focus();
    }
  } else if (document.activeElement === last || !dialogEl.contains(document.activeElement)) {
    event.preventDefault();
    first.focus();
  }
}

/* ==========================================================================
   Selected Work — Pinned Capstone & Project Cards (In-Place Media Controls)
   ========================================================================== */

let currentFilter = 'all';
let capstoneSlideIdx = 0;
const projectSelectedThumb = {};

function goToCapstoneSlide(targetIndex) {
  const photos = getProjectPhotos('aquagas');
  if (!photos.length) return;

  capstoneSlideIdx = ((targetIndex % photos.length) + photos.length) % photos.length;

  const track = document.getElementById('capstoneCarouselTrack');
  const captionEl = document.getElementById('capstoneCarouselCaption');
  const counterEl = document.getElementById('capstoneCarouselCounter');

  if (track) {
    track.style.transform = `translateX(-${capstoneSlideIdx * 100}%)`;
  }
  if (captionEl) {
    captionEl.textContent = photos[capstoneSlideIdx].caption || `AquaGas photo ${capstoneSlideIdx + 1}`;
  }
  if (counterEl) {
    counterEl.textContent = `${capstoneSlideIdx + 1} / ${photos.length}`;
  }

  document.querySelectorAll('[data-carousel-goto]').forEach((btn) => {
    const active = Number(btn.dataset.carouselGoto) === capstoneSlideIdx;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-current', active ? 'true' : 'false');
  });
}

function renderPinnedCapstone(filter = currentFilter) {
  const wrap = document.getElementById('pinnedCapstone');
  if (!wrap) return;

  const capstone = PROJECTS.find((p) => p.pinned);
  if (!capstone || (filter !== 'all' && !capstone.filters.includes(filter))) {
    wrap.innerHTML = '';
    return;
  }

  const photos = getProjectPhotos(capstone.id);
  if (capstoneSlideIdx >= photos.length) capstoneSlideIdx = 0;
  const activePhoto = photos[capstoneSlideIdx];
  const hasMultiple = photos.length > 1;

  const mediaHtml = photos.length
    ? `
      <div class="carousel-stage" id="capstoneViewport">
        <div class="carousel-track" id="capstoneCarouselTrack" style="transform: translateX(-${capstoneSlideIdx * 100}%)">
          ${photos
            .map(
              (photo, idx) => `
                <div class="carousel-slide">
                  <button
                    class="carousel-slide-btn"
                    type="button"
                    data-lightbox-project="${capstone.id}"
                    data-lightbox-index="${idx}"
                    aria-label="Inspect full-size photo: ${escapeHtml(photo.caption || `AquaGas photo ${idx + 1}`)}"
                  >
                    <img
                      src="${escapeHtml(photo.src)}"
                      alt="${escapeHtml(photo.caption || `AquaGas Capstone photo ${idx + 1}`)}"
                    />
                  </button>
                </div>
              `
            )
            .join('')}
        </div>

        ${
          hasMultiple
            ? `
              <button class="carousel-arrow is-prev" type="button" data-carousel-step="-1" aria-label="Previous AquaGas photo">
                ${ICON_CHEVRON_LEFT}
              </button>
              <button class="carousel-arrow is-next" type="button" data-carousel-step="1" aria-label="Next AquaGas photo">
                ${ICON_CHEVRON_RIGHT}
              </button>
            `
            : ''
        }
      </div>

      <div class="carousel-caption-row">
        <span id="capstoneCarouselCaption">${escapeHtml(activePhoto.caption || `AquaGas photo ${capstoneSlideIdx + 1}`)}</span>
        <span class="carousel-counter" id="capstoneCarouselCounter">${capstoneSlideIdx + 1} / ${photos.length}</span>
      </div>

      ${
        hasMultiple
          ? `
            <div class="thumb-strip" role="group" aria-label="Select AquaGas photo">
              ${photos
                .map(
                  (photo, idx) => `
                    <button
                      class="thumb-btn${idx === capstoneSlideIdx ? ' is-active' : ''}"
                      type="button"
                      data-carousel-goto="${idx}"
                      aria-label="Show AquaGas photo ${idx + 1}"
                      aria-current="${idx === capstoneSlideIdx ? 'true' : 'false'}"
                    >
                      <img src="${escapeHtml(photo.src)}" alt="" />
                    </button>
                  `
                )
                .join('')}
            </div>
          `
          : ''
      }
    `
    : '';

  wrap.innerHTML = `
    <article class="capstone-card" id="project-${capstone.id}">
      <div class="capstone-top-bar">
        <span class="capstone-flag">Featured Capstone</span>
        <div class="capstone-meta-pair">
          <span class="meta-spec">${escapeHtml(capstone.codeLabel)}</span>
          <span class="${roleBadgeClass(capstone.roleTone)}">${escapeHtml(capstone.role)}</span>
        </div>
      </div>

      <div class="capstone-grid">
        <div class="capstone-media-col">
          ${mediaHtml}
        </div>

        <div class="capstone-body-col">
          <h3>${escapeHtml(capstone.title)}</h3>
          <span class="project-category">${escapeHtml(capstone.category)}</span>
          <p class="capstone-tagline">${escapeHtml(capstone.tagline)}</p>
          <p class="project-summary">${escapeHtml(capstone.summary)}</p>

          <ul class="capstone-highlights">
            ${capstone.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>

          <ul class="tag-list" aria-label="AquaGas technologies">
            ${capstone.stack.slice(0, 6).map((tech) => `<li>${escapeHtml(tech)}</li>`).join('')}
            ${capstone.stack.length > 6 ? `<li>+${capstone.stack.length - 6} more</li>` : ''}
          </ul>

          <div class="project-actions">
            <button class="btn btn-sm btn-primary" type="button" data-open-case="${capstone.id}">
              <span>Read case study</span>
              ${ICON_ARROW_RIGHT}
            </button>
            ${
              capstone.liveUrl
                ? `<a class="btn btn-sm btn-secondary" href="${capstone.liveUrl}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(capstone.liveLabel || 'Live website')}</span>
              ${ICON_EXTERNAL}
            </a>`
                : ''
            }
            <a class="btn btn-sm btn-secondary" href="${capstone.repoUrl}" target="_blank" rel="noopener noreferrer">
              <span>GitHub</span>
              ${ICON_EXTERNAL}
            </a>
          </div>
        </div>
      </div>
    </article>
  `;

  // Touch swipe on capstone carousel
  const viewport = document.getElementById('capstoneViewport');
  if (viewport && hasMultiple) {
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
}

function renderQaMatrixMarkup(project) {
  const rows = project.qaMatrix || [];
  return `
    <button class="qa-matrix-btn" type="button" data-open-case="${project.id}" aria-label="Open ${escapeHtml(project.title)} QA verification case study">
      <div class="qa-matrix-head">
        <span class="qa-matrix-title">QA Verification Scope</span>
        <span class="qa-matrix-tag">Test Matrix</span>
      </div>
      <ul class="qa-matrix-rows">
        ${rows
          .map(
            (row) => `
              <li>
                <span><strong>${escapeHtml(row.label)}:</strong> ${escapeHtml(row.detail)}</span>
                <span class="qa-check">${escapeHtml(row.status)}</span>
              </li>
            `
          )
          .join('')}
      </ul>
      <span class="qa-matrix-foot">Click to inspect full QA role &amp; architecture breakdown</span>
    </button>
  `;
}

function renderProjects(filter = currentFilter, announce = false) {
  currentFilter = filter;
  renderPinnedCapstone(filter);

  const container = document.getElementById('projectsList');
  if (!container) return;

  const nonPinned = PROJECTS.filter((p) => !p.pinned);
  const visibleNonPinned =
    filter === 'all' ? nonPinned : nonPinned.filter((p) => p.filters.includes(filter));

  container.innerHTML = visibleNonPinned
    .map((project, idx) => {
      const reversedClass = idx % 2 === 1 ? ' is-reversed' : '';
      const photos = getProjectPhotos(project.id);
      const activeIdx = Math.min(projectSelectedThumb[project.id] || 0, Math.max(0, photos.length - 1));
      const activePhoto = photos[activeIdx];

      const visualHtml = photos.length
        ? `
          <button
            class="project-cover-btn"
            type="button"
            data-cover-for="${project.id}"
            data-lightbox-project="${project.id}"
            data-lightbox-index="${activeIdx}"
            aria-label="Zoom ${escapeHtml(project.title)} photo: ${escapeHtml(activePhoto.caption || project.title)}"
          >
            <img
              src="${escapeHtml(activePhoto.src)}"
              alt="${escapeHtml(activePhoto.caption || project.title)}"
            />
            <span class="photo-count-pill" data-badge-for="${project.id}">${activeIdx + 1} / ${photos.length}</span>
          </button>
          ${
            photos.length > 1
              ? `
                <div class="thumb-strip" role="group" aria-label="Select ${escapeHtml(project.title)} photo">
                  ${photos
                    .map(
                      (shot, sIdx) => `
                        <button
                          class="thumb-btn${sIdx === activeIdx ? ' is-active' : ''}"
                          type="button"
                          data-select-thumb="${project.id}:${sIdx}"
                          aria-label="Preview ${escapeHtml(project.title)} photo ${sIdx + 1}"
                          aria-current="${sIdx === activeIdx ? 'true' : 'false'}"
                        >
                          <img src="${escapeHtml(shot.src)}" alt="" />
                        </button>
                      `
                    )
                    .join('')}
                </div>
              `
              : ''
          }
        `
        : renderQaMatrixMarkup(project);

      const videoAction = project.videoUrl
        ? `
          <button class="btn btn-sm btn-secondary" type="button" data-open-case="${project.id}">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z"></path>
            </svg>
            <span>${escapeHtml(project.videoLabel || 'Explainer video')}</span>
          </button>
        `
        : '';

      const liveAction = project.liveUrl
        ? `
          <a class="btn btn-sm btn-secondary" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(project.liveLabel)}</span>
            ${ICON_EXTERNAL}
          </a>
        `
        : '';

      const repoAction = project.repoUrl
        ? `
          <a class="btn btn-sm btn-ghost" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">
            <span>GitHub</span>
            ${ICON_EXTERNAL}
          </a>
        `
        : '';

      return `
        <article class="project-card${reversedClass}" id="project-${project.id}">
          <div class="project-media">
            <div class="project-media-head">
              <span class="meta-spec">${escapeHtml(project.codeLabel)}</span>
              <span class="${roleBadgeClass(project.roleTone)}">${escapeHtml(project.role)}</span>
            </div>
            ${visualHtml}
          </div>

          <div class="project-body">
            <h3>${escapeHtml(project.title)}</h3>
            <span class="project-category">${escapeHtml(project.category)}</span>
            <p class="project-summary">${escapeHtml(project.summary)}</p>

            <ul class="tag-list" aria-label="${escapeHtml(project.title)} technologies">
              ${project.stack.slice(0, 6).map((tech) => `<li>${escapeHtml(tech)}</li>`).join('')}
              ${project.stack.length > 6 ? `<li>+${project.stack.length - 6} more</li>` : ''}
            </ul>

            <div class="project-actions">
              <button class="btn btn-sm btn-primary" type="button" data-open-case="${project.id}">
                <span>Read case study</span>
                ${ICON_ARROW_RIGHT}
              </button>
              ${videoAction}
              ${liveAction}
              ${repoAction}
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  if (announce) {
    const statusEl = document.getElementById('projectsStatus');
    if (statusEl) {
      const capstone = PROJECTS.find((p) => p.pinned);
      const capstoneShown = capstone && (filter === 'all' || capstone.filters.includes(filter)) ? 1 : 0;
      const totalShown = visibleNonPinned.length + capstoneShown;
      const labelMap = {
        all: 'all',
        programmer: 'Programmer',
        qa: 'QA and Testing',
        iot: 'IoT / ESP32',
        'ai-web': 'AI and Web'
      };
      statusEl.textContent = `Showing ${totalShown} ${labelMap[filter] || filter} ${totalShown === 1 ? 'project' : 'projects'}.`;
    }
  }
}

function updateProjectThumbInPlace(projectId, nextIdx) {
  const photos = getProjectPhotos(projectId);
  if (!photos.length || nextIdx < 0 || nextIdx >= photos.length) return;

  projectSelectedThumb[projectId] = nextIdx;
  const activePhoto = photos[nextIdx];

  const coverBtn = document.querySelector(`[data-cover-for="${projectId}"]`);
  if (coverBtn) {
    coverBtn.dataset.lightboxIndex = String(nextIdx);
    const project = PROJECTS.find((p) => p.id === projectId);
    const title = project ? project.title : projectId;
    coverBtn.setAttribute('aria-label', `Zoom ${title} photo: ${activePhoto.caption || title}`);
    const img = coverBtn.querySelector('img');
    if (img) {
      img.src = activePhoto.src;
      img.alt = activePhoto.caption || title;
    }
  }

  const badge = document.querySelector(`[data-badge-for="${projectId}"]`);
  if (badge) {
    badge.textContent = `${nextIdx + 1} / ${photos.length}`;
  }

  document.querySelectorAll(`[data-select-thumb^="${projectId}:"]`).forEach((btn) => {
    const idx = Number(btn.dataset.selectThumb.split(':')[1]);
    const isActive = idx === nextIdx;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-current', isActive ? 'true' : 'false');
  });
}

/* ==========================================================================
   Slide-Over Case Study Drawer (pushState + popstate + Focus Trap)
   ========================================================================== */

const drawer = document.getElementById('caseDrawer');
const drawerCode = document.getElementById('drawerCode');
const drawerRole = document.getElementById('drawerRole');
const drawerBody = document.getElementById('drawerBody');
const drawerFoot = document.getElementById('drawerFoot');
const drawerClose = document.getElementById('drawerClose');

let drawerOpener = null;
let drawerPushedHistory = false;

function openCaseStudy(projectId, historyMode = 'push') {
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  if (index === -1 || !drawer) {
    if (window.location.hash.startsWith('#case-study/')) {
      history.replaceState(null, '', '#projects');
      showToast('Project not found. Showing all projects.');
    }
    return;
  }

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];
  const photos = getProjectPhotos(project.id);
  const wasHidden = drawer.hidden;

  if (wasHidden) {
    drawerOpener = document.activeElement;
  }

  drawerCode.textContent = project.codeLabel;
  drawerRole.className = roleBadgeClass(project.roleTone);
  drawerRole.textContent = project.role;

  const videoBlock = project.videoUrl
    ? `
      <div class="drawer-block">
        <h4>${escapeHtml(project.videoLabel || 'Explainer video')}</h4>
        <div class="drawer-video-wrap">
          <video class="drawer-video" controls playsinline preload="metadata">
            <source src="${escapeHtml(project.videoUrl)}" type="video/mp4" />
          </video>
        </div>
      </div>
    `
    : '';

  const galleryBlock = photos.length
    ? `
      <div class="drawer-block">
        <h4>Project photographs &amp; UI captures (${photos.length})</h4>
        <div class="drawer-gallery-grid">
          ${photos
            .map(
              (shot, i) => `
                <button
                  class="drawer-gallery-item"
                  type="button"
                  data-lightbox-project="${project.id}"
                  data-lightbox-index="${i}"
                >
                  <img
                    src="${escapeHtml(shot.src)}"
                    alt="${escapeHtml(shot.caption || `${project.title} screenshot ${i + 1}`)}"
                    loading="lazy"
                    decoding="async"
                  />
                  ${shot.caption ? `<span class="drawer-gallery-cap">${escapeHtml(shot.caption)}</span>` : ''}
                </button>
              `
            )
            .join('')}
        </div>
      </div>
    `
    : `
      <div class="drawer-block">
        <h4>QA verification scope</h4>
        <ul class="drawer-list">
          ${(project.qaMatrix || [])
            .map((row) => `<li><strong>${escapeHtml(row.label)}:</strong> ${escapeHtml(row.detail)} (${escapeHtml(row.status)})</li>`)
            .join('')}
        </ul>
      </div>
    `;

  drawerBody.innerHTML = `
    <div>
      <h3 class="drawer-title" id="drawerTitle">${escapeHtml(project.title)}</h3>
      <p class="drawer-tagline">${escapeHtml(project.tagline)}</p>
    </div>

    ${videoBlock}

    ${galleryBlock}

    <div class="drawer-block">
      <h4>Overview</h4>
      <p>${escapeHtml(project.summary)}</p>
    </div>

    <div class="drawer-block">
      <h4>My role &amp; contribution</h4>
      <p>${escapeHtml(project.roleDetails)}</p>
    </div>

    <div class="drawer-block">
      <h4>Key highlights</h4>
      <ul class="drawer-list">
        ${project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>
    </div>

    <div class="drawer-block">
      <h4>System architecture</h4>
      <p>${escapeHtml(project.architecture)}</p>
    </div>

    <div class="drawer-block">
      <h4>Tech stack</h4>
      <ul class="tag-list">
        ${project.stack.map((tech) => `<li>${escapeHtml(tech)}</li>`).join('')}
      </ul>
    </div>
  `;

  const links = [];
  if (project.liveUrl) {
    links.push(
      `<a class="btn btn-sm btn-primary" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(project.liveLabel)}</span>${ICON_EXTERNAL}</a>`
    );
  }
  if (project.repoUrl) {
    links.push(
      `<a class="btn btn-sm btn-secondary" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer"><span>GitHub</span>${ICON_EXTERNAL}</a>`
    );
  }

  drawerFoot.innerHTML = `
    <div class="drawer-foot-links">${links.join('')}</div>
    <div class="drawer-foot-nav">
      <button class="btn btn-sm btn-ghost" type="button" data-open-case="${prevProject.id}" data-case-cycle="true" aria-label="Previous project: ${escapeHtml(prevProject.title)}" title="Previous: ${escapeHtml(prevProject.title)}">
        ${ICON_ARROW_LEFT}
        <span>Prev</span>
      </button>
      <button class="btn btn-sm btn-ghost" type="button" data-open-case="${nextProject.id}" data-case-cycle="true" aria-label="Next project: ${escapeHtml(nextProject.title)}" title="Next: ${escapeHtml(nextProject.title)}">
        <span>Next</span>
        ${ICON_ARROW_RIGHT}
      </button>
    </div>
  `;

  drawer.hidden = false;
  syncBackgroundInert();
  drawerBody.scrollTop = 0;
  drawerClose?.focus();

  const targetHash = `#case-study/${project.id}`;
  if (historyMode === 'push' && wasHidden) {
    history.pushState({ caseStudy: project.id }, '', targetHash);
    drawerPushedHistory = true;
  } else if (historyMode !== 'none' && window.location.hash !== targetHash) {
    history.replaceState({ caseStudy: project.id }, '', targetHash);
  }
}

function closeCaseStudy(fromHistory = false) {
  if (!drawer || drawer.hidden) return;
  drawer.hidden = true;
  syncBackgroundInert();

  if (!fromHistory && window.location.hash.startsWith('#case-study/')) {
    if (drawerPushedHistory) {
      drawerPushedHistory = false;
      history.back();
    } else {
      history.replaceState(null, '', '#projects');
    }
  } else {
    drawerPushedHistory = false;
  }

  if (drawerOpener && typeof drawerOpener.focus === 'function') {
    drawerOpener.focus();
  }
  drawerOpener = null;
}

/* ==========================================================================
   Fullscreen Image Lightbox (Dynamic Img + Focus Trap + Opener Restore)
   ========================================================================== */

const lightbox = document.getElementById('lightbox');
const lightboxImgSlot = document.getElementById('lightboxImgSlot');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let lightboxItems = [];
let lightboxIdx = 0;
let lightboxOpener = null;

function renderLightbox() {
  if (!lightbox || !lightboxItems.length) return;
  const item = lightboxItems[lightboxIdx];
  if (lightboxImgSlot) {
    lightboxImgSlot.innerHTML = '';
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.caption || 'Project photograph';
    lightboxImgSlot.appendChild(img);
  }
  if (lightboxCaption) lightboxCaption.textContent = item.caption || '';
  if (lightboxCounter) lightboxCounter.textContent = `${lightboxIdx + 1} / ${lightboxItems.length}`;
  const multi = lightboxItems.length > 1;
  if (lightboxPrev) lightboxPrev.hidden = !multi;
  if (lightboxNext) lightboxNext.hidden = !multi;
}

function openLightbox(items, startIndex = 0) {
  if (!lightbox || !items.length) return;
  lightboxOpener = document.activeElement;
  lightboxItems = items;
  lightboxIdx = Math.max(0, Math.min(startIndex, items.length - 1));
  renderLightbox();
  lightbox.hidden = false;
  syncBackgroundInert();
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  if (lightboxImgSlot) lightboxImgSlot.innerHTML = '';
  syncBackgroundInert();

  if (lightboxOpener && typeof lightboxOpener.focus === 'function') {
    lightboxOpener.focus();
  }
  lightboxOpener = null;
}

function stepLightbox(delta) {
  if (!lightboxItems.length) return;
  lightboxIdx = (lightboxIdx + delta + lightboxItems.length) % lightboxItems.length;
  renderLightbox();
}

/* ==========================================================================
   Theme Toggle, Scroll-Spy, Capabilities Filter & Events
   ========================================================================== */

function applyTheme(theme, announce = false) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', next === 'light' ? '#f8f5ee' : '#111524');

  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    const isLight = next === 'light';
    toggle.setAttribute('aria-pressed', String(isLight));
    toggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  }

  if (announce) {
    showToast(`Switched to ${next === 'light' ? 'Light' : 'Dark'} theme`);
  }
}

function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll('main section[id]')).filter((s) =>
    ['projects', 'capabilities', 'about', 'contact'].includes(s.id)
  );
  const navLinks = Array.from(document.querySelectorAll('.nav-links a, .mobile-menu a'));
  if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const match = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', match);
      if (match) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length) {
        setActive(visible[0].target.id);
      }
    },
    { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function syncFromHash() {
  if (window.location.hash.startsWith('#case-study/')) {
    const id = window.location.hash.slice('#case-study/'.length);
    openCaseStudy(id, 'none');
  } else if (drawer && !drawer.hidden) {
    closeCaseStudy(true);
  }
}

function initProfilePortrait() {
  const slot = document.getElementById('profilePortraitSlot');
  const avatarSrc =
    (window.PORTFOLIO_MEDIA && window.PORTFOLIO_MEDIA.profile && window.PORTFOLIO_MEDIA.profile.avatar) ||
    slot?.querySelector('img')?.getAttribute('src');
  if (!slot || !avatarSrc) return;

  const existingBtn = slot.querySelector('.portrait-zoom-btn');
  const existingImg = slot.querySelector('img');
  if (existingBtn && existingImg) {
    if (existingImg.getAttribute('src') !== avatarSrc) {
      existingImg.src = avatarSrc;
    }
    existingBtn.addEventListener('click', () => {
      openLightbox([{ src: avatarSrc, caption: 'Arlindo B. Mayor Jr.' }], 0);
    });
    return;
  }

  const probe = new Image();
  probe.onload = () => {
    slot.innerHTML = '';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'portrait-zoom-btn';
    btn.setAttribute('aria-label', 'View full-size portrait of Arlindo B. Mayor Jr.');

    const img = document.createElement('img');
    img.src = avatarSrc;
    img.alt = 'Arlindo B. Mayor Jr. 2x2 portrait';
    btn.appendChild(img);
    slot.appendChild(btn);
    slot.classList.add('has-photo');

    btn.addEventListener('click', () => {
      openLightbox([{ src: avatarSrc, caption: 'Arlindo B. Mayor Jr.' }], 0);
    });
  };
  probe.src = avatarSrc;
}

function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const sync = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  sync();
  window.addEventListener('scroll', sync, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects('all', false);
  initProfilePortrait();
  initHeaderScroll();
  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark', false);
  initScrollSpy();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Handle initial deep link
  if (window.location.hash.startsWith('#case-study/')) {
    const id = window.location.hash.slice('#case-study/'.length);
    openCaseStudy(id, 'none');
  }

  window.addEventListener('popstate', syncFromHash);
  window.addEventListener('hashchange', syncFromHash);

  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(current === 'light' ? 'dark' : 'light', true);
  });

  // Mobile menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeMobileMenu = (restoreFocus = false) => {
    if (!mobileMenu || mobileMenu.hidden) return;
    mobileMenu.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open menu');
    if (restoreFocus) menuToggle?.focus();
  };

  menuToggle?.addEventListener('click', () => {
    if (!mobileMenu) return;
    const isOpen = !mobileMenu.hidden;
    mobileMenu.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  });

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMobileMenu(false));
  });

  // Project role/focus filters
  const projectFilterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  projectFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      projectFilterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      renderProjects(btn.dataset.filter || 'all', true);
    });
  });

  // Capabilities filter
  const capFilterBtns = document.querySelectorAll('.filter-btn[data-cap-filter]');
  const capGroups = document.querySelectorAll('[data-cap-group]');
  capFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.capFilter || 'all';
      capFilterBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');

      capGroups.forEach((group) => {
        group.hidden = target !== 'all' && group.dataset.capGroup !== target;
      });
    });
  });

  // Lightbox controls
  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => stepLightbox(-1));
  lightboxNext?.addEventListener('click', () => stepLightbox(1));

  // Drawer close
  drawerClose?.addEventListener('click', () => closeCaseStudy(false));

  // Delegated click handlers
  document.addEventListener('click', async (event) => {
    // Close mobile menu on outside click
    if (
      mobileMenu &&
      !mobileMenu.hidden &&
      !mobileMenu.contains(event.target) &&
      !menuToggle?.contains(event.target)
    ) {
      closeMobileMenu(false);
    }

    // Copy email buttons
    const copyBtn = event.target.closest('[data-copy-email]');
    if (copyBtn) {
      const email = copyBtn.dataset.copyEmail || 'arlindo.mayoruc@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied: ' + email);
      } catch {
        showToast('Email: ' + email);
      }
      return;
    }

    // In-place project thumbnail switcher (preserves DOM & keyboard focus)
    const thumbBtn = event.target.closest('[data-select-thumb]');
    if (thumbBtn) {
      const [projId, rawIdx] = thumbBtn.dataset.selectThumb.split(':');
      updateProjectThumbInPlace(projId, Number(rawIdx) || 0);
      return;
    }

    // Capstone carousel arrows & thumbnails
    const carouselStep = event.target.closest('[data-carousel-step]');
    if (carouselStep) {
      goToCapstoneSlide(capstoneSlideIdx + Number(carouselStep.dataset.carouselStep));
      return;
    }

    const carouselGoto = event.target.closest('[data-carousel-goto]');
    if (carouselGoto) {
      goToCapstoneSlide(Number(carouselGoto.dataset.carouselGoto) || 0);
      return;
    }

    // Lightbox trigger
    const lbTrigger = event.target.closest('[data-lightbox-project]');
    if (lbTrigger) {
      const projId = lbTrigger.dataset.lightboxProject;
      const idx = Number(lbTrigger.dataset.lightboxIndex) || 0;
      openLightbox(getProjectPhotos(projId), idx);
      return;
    }

    // Case study drawer trigger
    const caseTrigger = event.target.closest('[data-open-case]');
    if (caseTrigger) {
      const isCycle = caseTrigger.dataset.caseCycle === 'true';
      openCaseStudy(caseTrigger.dataset.openCase, isCycle ? 'replace' : 'push');
      return;
    }

    // Backdrop dismiss
    if (event.target === drawer) {
      closeCaseStudy(false);
      return;
    }

    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard handling (Escape, Arrows, Focus Trap)
  document.addEventListener('keydown', (event) => {
    if (lightbox && !lightbox.hidden) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        stepLightbox(1);
      } else if (event.key === 'Tab') {
        trapFocusInDialog(event, lightbox);
      }
      return;
    }

    if (drawer && !drawer.hidden) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeCaseStudy(false);
      } else if (event.key === 'Tab') {
        trapFocusInDialog(event, drawer);
      }
      return;
    }

    if (event.key === 'Escape' && mobileMenu && !mobileMenu.hidden) {
      event.preventDefault();
      closeMobileMenu(true);
    }
  });

  // Frieren-inspired AI Portfolio Guide Chatbot
  const guideFab = document.getElementById('guideFab');
  const guidePanel = document.getElementById('guidePanel');
  const guideClose = document.getElementById('guideClose');
  const guideClear = document.getElementById('guideClear');
  const guideMessages = document.getElementById('guideMessages');
  const guideChips = document.getElementById('guideChips');
  const guideForm = document.getElementById('guideForm');
  const guideInput = document.getElementById('guideInput');
  const guideSend = document.getElementById('guideSend');
  const guideIntroOverlay = document.getElementById('guideIntroOverlay');
  const guideIntroGif = document.getElementById('guideIntroGif');
  const guideIntroSkip = document.getElementById('guideIntroSkip');
  const letterModal = document.getElementById('letterModal');
  const envelopeStage = document.getElementById('envelopeStage');
  const letterGifStage = document.getElementById('letterGifStage');
  const letterGifImg = document.getElementById('letterGifImg');
  const tavernPosterStage = document.getElementById('tavernPosterStage');
  const festiveFrameOverlay = document.getElementById('festiveFrameOverlay');
  const tavernBgmAudio = document.getElementById('tavernBgmAudio');
  const tavernBannerText = document.getElementById('tavernBannerText');
  const tavernPosterBody = document.getElementById('tavernPosterBody');
  const tavernContinueBtn = document.getElementById('tavernContinueBtn');
  const letterRevealLayout = document.getElementById('letterRevealLayout');
  const letterPlaylistPanel = document.getElementById('letterPlaylistPanel');
  const playlistCardCover = document.getElementById('playlistCardCover');
  const playlistCardTitle = document.getElementById('playlistCardTitle');
  const playlistCardDesc = document.getElementById('playlistCardDesc');
  const playlistCardLink = document.getElementById('playlistCardLink');
  const letterBgmAudio = document.getElementById('letterBgmAudio');
  const bgmDisc = document.getElementById('bgmDisc');
  const bgmStatus = document.getElementById('bgmStatus');
  const bgmPlayBtn = document.getElementById('bgmPlayBtn');
  const bgmIconPlay = bgmPlayBtn ? bgmPlayBtn.querySelector('.bgm-icon-play') : null;
  const bgmIconPause = bgmPlayBtn ? bgmPlayBtn.querySelector('.bgm-icon-pause') : null;
  const bgmSeek = document.getElementById('bgmSeek');
  const bgmCurrent = document.getElementById('bgmCurrent');
  const bgmDuration = document.getElementById('bgmDuration');
  const bgmMuteBtn = document.getElementById('bgmMuteBtn');
  const bgmVolOn = bgmMuteBtn ? bgmMuteBtn.querySelector('.bgm-vol-on') : null;
  const bgmVolOff = bgmMuteBtn ? bgmMuteBtn.querySelector('.bgm-vol-off') : null;
  const bgmVolume = document.getElementById('bgmVolume');
  const letterCard = document.getElementById('letterCard');
  const letterKicker = document.getElementById('letterKicker');
  const letterTitle = document.getElementById('letterTitle');
  const letterBody = document.getElementById('letterBody');
  const letterClose = document.getElementById('letterClose');
  const letterCloseBtn = document.getElementById('letterCloseBtn');
  const pinkPulseOverlay = document.getElementById('pinkPulseOverlay');
  let letterTimers = [];

  const triggerPinkPulse = () => {
    if (!pinkPulseOverlay) return;
    pinkPulseOverlay.hidden = false;
    pinkPulseOverlay.classList.remove('is-pulsing');
    void pinkPulseOverlay.offsetWidth;
    pinkPulseOverlay.classList.add('is-pulsing');
    letterTimers.push(
      setTimeout(() => {
        pinkPulseOverlay.hidden = true;
        pinkPulseOverlay.classList.remove('is-pulsing');
      }, 1250)
    );
  };

  const formatAudioTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const syncBgmUi = () => {
    if (!letterBgmAudio) return;
    const playing = !letterBgmAudio.paused && !letterBgmAudio.ended;
    if (bgmDisc) bgmDisc.classList.toggle('is-playing', playing);
    if (bgmStatus) bgmStatus.textContent = playing ? 'Playing' : 'Paused';
    if (bgmIconPlay) bgmIconPlay.hidden = !playing;
    if (bgmIconPause) bgmIconPause.hidden = playing;
    if (bgmPlayBtn) bgmPlayBtn.setAttribute('aria-label', playing ? 'Pause background music' : 'Resume background music');
    const muted = letterBgmAudio.muted || letterBgmAudio.volume === 0;
    if (bgmVolOn) bgmVolOn.hidden = muted;
    if (bgmVolOff) bgmVolOff.hidden = !muted;
    if (bgmVolume) {
      const volPct = muted ? 0 : Math.round(letterBgmAudio.volume * 100);
      bgmVolume.style.setProperty('--fill', `${volPct}%`);
      bgmVolume.classList.toggle('is-muted', muted);
    }
    if (bgmSeek && letterBgmAudio.duration > 0) {
      const pct = (letterBgmAudio.currentTime / letterBgmAudio.duration) * 100;
      bgmSeek.value = String(pct);
      bgmSeek.style.setProperty('--fill', `${pct}%`);
    }
  };

  const updateBgmTimeUi = () => {
    if (!letterBgmAudio) return;
    const dur = letterBgmAudio.duration;
    const cur = letterBgmAudio.currentTime || 0;
    if (bgmCurrent) bgmCurrent.textContent = formatAudioTime(cur);
    if (Number.isFinite(dur) && dur > 0) {
      const remaining = Math.max(0, dur - cur);
      if (bgmDuration) bgmDuration.textContent = `-${formatAudioTime(remaining)}`;
      if (bgmSeek) {
        const pct = (cur / dur) * 100;
        bgmSeek.value = String(pct);
        bgmSeek.style.setProperty('--fill', `${pct}%`);
      }
    }
  };

  if (letterBgmAudio) {
    letterBgmAudio.volume = bgmVolume ? Number(bgmVolume.value) : 0.6;
    letterBgmAudio.addEventListener('play', syncBgmUi);
    letterBgmAudio.addEventListener('pause', syncBgmUi);
    letterBgmAudio.addEventListener('loadedmetadata', updateBgmTimeUi);
    letterBgmAudio.addEventListener('durationchange', updateBgmTimeUi);
    letterBgmAudio.addEventListener('canplay', updateBgmTimeUi);
    letterBgmAudio.addEventListener('timeupdate', updateBgmTimeUi);
    if (letterBgmAudio.readyState >= 1) updateBgmTimeUi();
  }

  if (bgmPlayBtn && letterBgmAudio) {
    bgmPlayBtn.addEventListener('click', () => {
      if (letterBgmAudio.paused) {
        letterBgmAudio.play().catch(() => {});
      } else {
        letterBgmAudio.pause();
      }
    });
  }

  if (bgmSeek && letterBgmAudio) {
    bgmSeek.addEventListener('input', () => {
      if (letterBgmAudio.duration > 0) {
        letterBgmAudio.currentTime = (Number(bgmSeek.value) / 100) * letterBgmAudio.duration;
      }
    });
  }

  if (bgmVolume && letterBgmAudio) {
    bgmVolume.addEventListener('input', () => {
      letterBgmAudio.volume = Number(bgmVolume.value);
      letterBgmAudio.muted = letterBgmAudio.volume === 0;
      syncBgmUi();
    });
  }

  if (bgmMuteBtn && letterBgmAudio) {
    bgmMuteBtn.addEventListener('click', () => {
      letterBgmAudio.muted = !letterBgmAudio.muted;
      syncBgmUi();
    });
  }

  const clearLetterTimers = () => {
    letterTimers.forEach((id) => clearTimeout(id));
    letterTimers = [];
  };

  const renderSecretNote = (note) => {
    if (!note || !letterBody) return;
    if (tavernBannerText && tavernPosterBody) {
      const cp = note.christmasPoster;
      if (cp) {
        tavernBannerText.textContent = cp.banner || '';
        const paragraphsHtml = (Array.isArray(cp.paragraphs) ? cp.paragraphs : [])
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join('');
        const signoffLines = Array.isArray(cp.signoff) ? cp.signoff : [];
        const signoffHtml = signoffLines.length
          ? `<p class="tavern-signoff">${signoffLines
              .map((line, i, arr) =>
                i === arr.length - 1 ? `<strong>${escapeHtml(line)}</strong>` : escapeHtml(line)
              )
              .join('<br />')}</p>`
          : '';
        tavernPosterBody.innerHTML = [
          cp.salutation ? `<p class="tavern-salutation">${escapeHtml(cp.salutation)}</p>` : '',
          cp.headline ? `<p class="tavern-headline">${escapeHtml(cp.headline)}</p>` : '',
          paragraphsHtml,
          signoffHtml
        ].join('');
      } else {
        tavernPosterBody.innerHTML = '';
      }
    }
    if (letterKicker) letterKicker.textContent = note.kicker || '';
    if (letterTitle) letterTitle.textContent = note.title || '';
    const formatNoteLine = (text) =>
      escapeHtml(text).replace(
        /(https?:\/\/[^\s<)]+)/g,
        '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
      );
    const stanzaHtml = (lines, boldLast = 0) =>
      `<div class="letter-stanza">${(Array.isArray(lines) ? lines : [])
        .map((line, i, arr) =>
          boldLast > 0 && i >= arr.length - boldLast
            ? `<p><strong>${escapeHtml(line)}</strong></p>`
            : `<p>${escapeHtml(line)}</p>`
        )
        .join('')}</div>`;
    const closingHtml = (Array.isArray(note.closing) ? note.closing : [])
      .map((line) => escapeHtml(line))
      .join('<br />');
    letterBody.innerHTML = [
      note.salutation ? `<p class="letter-salutation">${escapeHtml(note.salutation)}</p>` : '',
      note.p1 ? `<p class="letter-prose">${formatNoteLine(note.p1)}</p>` : '',
      note.leadin ? `<p class="letter-leadin"><strong>${escapeHtml(note.leadin)}</strong></p>` : '',
      Array.isArray(note.stanza1) ? stanzaHtml(note.stanza1, 2) : '',
      note.bridge ? `<p>${formatNoteLine(note.bridge)}</p>` : '',
      Array.isArray(note.stanza2) ? stanzaHtml(note.stanza2, 0) : '',
      note.p2 ? `<p class="letter-prose">${formatNoteLine(note.p2)}</p>` : '',
      note.p3 ? `<p class="letter-prose">${formatNoteLine(note.p3)}</p>` : '',
      note.p4 ? `<p class="letter-prose">${formatNoteLine(note.p4)}</p>` : '',
      note.playlistUrl
        ? `<p class="letter-playlist"><a href="${escapeHtml(note.playlistUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(note.playlistLabel || 'Listen to the playlist')}</a></p>`
        : '',
      note.p5 ? `<p class="letter-prose">${formatNoteLine(note.p5)}</p>` : '',
      note.p6 ? `<p class="letter-prose">${formatNoteLine(note.p6)}</p>` : '',
      closingHtml ? `<p class="letter-closing">${closingHtml}</p>` : ''
    ].join('');

    if (letterPlaylistPanel) {
      if (note.playlistUrl) {
        if (playlistCardDesc) playlistCardDesc.textContent = note.playlistDescription || '';
        if (playlistCardLink) playlistCardLink.href = note.playlistUrl;
        letterPlaylistPanel.hidden = false;

        // Fetch real playlist cover & title via Spotify's public oEmbed endpoint (no spoilers in repo)
        fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(note.playlistUrl)}`)
          .then((res) => (res.ok ? res.json() : null))
          .then((meta) => {
            if (!meta) return;
            if (meta.title && playlistCardTitle) {
              playlistCardTitle.textContent = meta.title;
            }
            if (meta.thumbnail_url && playlistCardCover) {
              const img = document.createElement('img');
              img.src = meta.thumbnail_url;
              img.alt = meta.title || 'Spotify playlist cover';
              img.loading = 'lazy';
              playlistCardCover.innerHTML = '';
              playlistCardCover.appendChild(img);
            }
          })
          .catch(() => {});
      } else {
        letterPlaylistPanel.hidden = true;
      }
    }
  };

  const stopTavernBgm = () => {
    if (!tavernBgmAudio) return;
    tavernBgmAudio.pause();
    try {
      tavernBgmAudio.currentTime = 0;
    } catch {}
  };

  const openLetterModal = (note) => {
    if (!letterModal) return;
    clearLetterTimers();
    stopTavernBgm();
    renderSecretNote(note);

    if (letterRevealLayout) letterRevealLayout.hidden = true;
    if (letterGifStage) {
      letterGifStage.hidden = true;
      letterGifStage.classList.remove('is-visible', 'is-fading');
    }
    if (envelopeStage) {
      envelopeStage.hidden = true;
      envelopeStage.disabled = false;
      envelopeStage.classList.remove('is-opening', 'is-leaving');
    }

    // Show Tavern Banner & Christmas Poster FIRST (before the envelope)
    const hasPoster = tavernPosterStage && tavernPosterBody && tavernPosterBody.innerHTML.trim().length > 0;
    if (festiveFrameOverlay) {
      festiveFrameOverlay.hidden = false;
      festiveFrameOverlay.classList.remove('is-fading');
    }
    if (hasPoster) {
      tavernPosterStage.hidden = false;
      tavernPosterStage.classList.remove('is-leaving');
      if (tavernContinueBtn) tavernContinueBtn.disabled = false;
      letterModal.hidden = false;
      syncBackgroundInert();
      if (tavernBgmAudio) {
        tavernBgmAudio.volume = 0.55;
        try {
          tavernBgmAudio.currentTime = 0;
        } catch {}
        tavernBgmAudio.play().catch(() => {});
      }
      if (tavernContinueBtn) tavernContinueBtn.focus();
    } else {
      if (festiveFrameOverlay) {
      festiveFrameOverlay.hidden = true;
      festiveFrameOverlay.classList.remove('is-fading');
    }
    if (tavernPosterStage) tavernPosterStage.hidden = true;
      if (envelopeStage) envelopeStage.hidden = false;
      letterModal.hidden = false;
      syncBackgroundInert();
      if (envelopeStage) envelopeStage.focus();
    }
  };

  if (tavernContinueBtn) {
    tavernContinueBtn.addEventListener('click', () => {
      if (!tavernPosterStage || tavernContinueBtn.disabled) return;
      tavernContinueBtn.disabled = true;
      stopTavernBgm();
      tavernPosterStage.classList.add('is-leaving');
      letterTimers.push(
        setTimeout(() => {
          tavernPosterStage.hidden = true;
          tavernPosterStage.classList.remove('is-leaving');
          tavernContinueBtn.disabled = false;
          if (envelopeStage) {
            envelopeStage.hidden = false;
            envelopeStage.disabled = false;
            envelopeStage.classList.remove('is-opening', 'is-leaving');
            envelopeStage.focus();
          }
        }, 580)
      );
    });
  }

  const revealEnvelopeSequence = () => {
    if (!envelopeStage || envelopeStage.disabled) return;
    envelopeStage.disabled = true;
    clearLetterTimers();
    envelopeStage.classList.add('is-opening');

    // Unlock audio element inside the user tap so iOS Safari/mobile allows delayed auto-play
    if (letterBgmAudio) {
      const targetVol = bgmVolume ? Number(bgmVolume.value) : 0.6;
      letterBgmAudio.muted = true;
      letterBgmAudio
        .play()
        .then(() => {
          letterBgmAudio.pause();
          letterBgmAudio.currentTime = 0;
          letterBgmAudio.muted = false;
          letterBgmAudio.volume = targetVol;
        })
        .catch(() => {
          letterBgmAudio.muted = false;
          letterBgmAudio.volume = targetVol;
        });
    }

    // After flap opens, fade out envelope and show frieren-blow-kiss.gif
    letterTimers.push(
      setTimeout(() => {
        envelopeStage.classList.add('is-leaving');
      }, 650)
    );

    letterTimers.push(
      setTimeout(() => {
        envelopeStage.hidden = true;
        envelopeStage.classList.remove('is-opening', 'is-leaving');
        if (letterGifStage && letterGifImg) {
          letterGifImg.src = `assets/frieren-blow-kiss.gif?t=${Date.now()}`;
          letterGifStage.hidden = false;
          letterGifStage.classList.remove('is-fading');
          letterGifStage.classList.add('is-visible');
        }
      }, 1050)
    );

    // Pulse the site pink as the GIF heart finishes and fade out festive lights/garlands
    letterTimers.push(
      setTimeout(() => {
        triggerPinkPulse();
        if (festiveFrameOverlay) {
          festiveFrameOverlay.classList.add('is-fading');
        }
        if (letterGifStage) {
          letterGifStage.classList.remove('is-visible');
          letterGifStage.classList.add('is-fading');
        }
      }, 3350)
    );

    // Reveal the Playlist Card + Main Letter + BGM Player and start music
    letterTimers.push(
      setTimeout(() => {
        if (festiveFrameOverlay) {
          festiveFrameOverlay.hidden = true;
          festiveFrameOverlay.classList.remove('is-fading');
        }
        if (letterGifStage) {
          letterGifStage.hidden = true;
          letterGifStage.classList.remove('is-fading');
        }
        if (letterRevealLayout) letterRevealLayout.hidden = false;
        if (letterBgmAudio) {
          try {
            letterBgmAudio.currentTime = 0;
          } catch {}
          letterBgmAudio.play().catch(() => syncBgmUi());
          syncBgmUi();
        }
        if (letterClose) letterClose.focus();
      }, 3850)
    );
  };

  const closeLetterModal = () => {
    if (!letterModal || letterModal.hidden) return;
    clearLetterTimers();
    stopTavernBgm();
    if (letterBgmAudio) {
      letterBgmAudio.pause();
      try {
        letterBgmAudio.currentTime = 0;
      } catch {}
      if (bgmSeek) {
        bgmSeek.value = '0';
        bgmSeek.style.setProperty('--fill', '0%');
      }
      if (bgmCurrent) bgmCurrent.textContent = '0:00';
      if (bgmDuration && Number.isFinite(letterBgmAudio.duration) && letterBgmAudio.duration > 0) {
        bgmDuration.textContent = `-${formatAudioTime(letterBgmAudio.duration)}`;
      }
      syncBgmUi();
    }
    letterModal.hidden = true;
    if (envelopeStage) {
      envelopeStage.hidden = false;
      envelopeStage.disabled = false;
      envelopeStage.classList.remove('is-opening', 'is-leaving');
    }
    if (letterGifStage) {
      letterGifStage.hidden = true;
      letterGifStage.classList.remove('is-visible', 'is-fading');
    }
    if (festiveFrameOverlay) {
      festiveFrameOverlay.hidden = true;
      festiveFrameOverlay.classList.remove('is-fading');
    }
    if (tavernPosterStage) tavernPosterStage.hidden = true;
    if (letterRevealLayout) letterRevealLayout.hidden = true;
    if (letterPlaylistPanel) letterPlaylistPanel.hidden = true;
    syncBackgroundInert();
    if (guideFab) guideFab.focus();
  };

  if (envelopeStage) envelopeStage.addEventListener('click', revealEnvelopeSequence);

  if (letterClose) letterClose.addEventListener('click', closeLetterModal);
  if (letterCloseBtn) letterCloseBtn.addEventListener('click', closeLetterModal);

  if (guideFab && guidePanel && guideMessages && guideForm && guideInput && guideSend) {
    const guideHistory = [];
    let guideBusy = false;

    const formatGuideInline = (raw) => {
      let safe = escapeHtml(raw);
      safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      safe = safe.replace(
        /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
        '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
      );
      safe = safe.replace(
        /(^|[\s(])(https?:\/\/[^\s<)]+)/g,
        '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>'
      );
      return safe;
    };

    const formatGuideHtml = (raw) => {
      const lines = String(raw || '').split(/\r?\n/);
      const out = [];
      let inList = false;

      const closeList = () => {
        if (inList) {
          out.push('</ul>');
          inList = false;
        }
      };

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) {
          continue;
        }
        const bulletMatch = /^[-*•]\s+(.*)$/.exec(trimmed);
        if (bulletMatch) {
          if (!inList) {
            out.push('<ul class="guide-list">');
            inList = true;
          }
          out.push(`<li>${formatGuideInline(bulletMatch[1])}</li>`);
        } else {
          closeList();
          out.push(`<p>${formatGuideInline(trimmed)}</p>`);
        }
      }
      closeList();
      return out.join('');
    };

    const appendGuideMsg = (role, text) => {
      const bubble = document.createElement('div');
      bubble.className = `guide-msg ${role === 'user' ? 'guide-msg-user' : 'guide-msg-bot'}`;
      if (role === 'user') {
        const p = document.createElement('p');
        p.textContent = text;
        bubble.appendChild(p);
      } else {
        bubble.innerHTML = formatGuideHtml(text);
      }
      guideMessages.appendChild(bubble);
      guideMessages.scrollTop = guideMessages.scrollHeight;
      return bubble;
    };

    let introFadeTimer = null;
    let introHoldTimer = null;

    const finishGuideIntro = () => {
      if (!guideIntroOverlay || guideIntroOverlay.hidden) return;
      clearTimeout(introHoldTimer);
      guideIntroOverlay.classList.remove('is-visible');
      guideIntroOverlay.classList.add('is-fading');
      clearTimeout(introFadeTimer);
      introFadeTimer = setTimeout(() => {
        guideIntroOverlay.hidden = true;
        guideIntroOverlay.classList.remove('is-fading');
        if (!guidePanel.hidden) guideInput.focus();
      }, 820);
    };

    const playGuideIntro = () => {
      if (!guideIntroOverlay || !guideIntroGif) {
        guideInput.focus();
        return;
      }
      clearTimeout(introFadeTimer);
      clearTimeout(introHoldTimer);
      guideIntroOverlay.classList.remove('is-fading', 'is-visible');
      guideIntroOverlay.hidden = false;
      // Restart GIF playback cleanly each time the panel opens
      guideIntroGif.src = `assets/frieren.gif?t=${Date.now()}`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          guideIntroOverlay.classList.add('is-visible');
        });
      });
      introHoldTimer = setTimeout(finishGuideIntro, 2600);
    };

    if (guideIntroGif) {
      guideIntroGif.addEventListener('error', finishGuideIntro);
    }

    if (guideIntroSkip) {
      guideIntroSkip.addEventListener('click', finishGuideIntro);
    }

    const setGuideOpen = (open) => {
      guidePanel.hidden = !open;
      guideFab.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        playGuideIntro();
      } else {
        clearTimeout(introHoldTimer);
        clearTimeout(introFadeTimer);
        if (guideIntroOverlay) {
          guideIntroOverlay.hidden = true;
          guideIntroOverlay.classList.remove('is-fading', 'is-visible');
        }
      }
    };

    const clearGuideHistory = () => {
      guideHistory.length = 0;
      guideInput.value = '';
      guideMessages.innerHTML =
        '<div class="guide-msg guide-msg-bot"><p>Good day to you. I can tell you about Arlindo&rsquo;s projects, roles, skills, or how to reach him &mdash; no confidential secrets, of course.</p></div>';
      guideInput.focus();
    };

    const sendGuideQuestion = async (rawText) => {
      const text = String(rawText || '').trim();
      if (!text || guideBusy) return;

      if (text.toLowerCase() === '/clear') {
        clearGuideHistory();
        return;
      }

      guideBusy = true;
      guideSend.disabled = true;
      guideInput.value = '';
      appendGuideMsg('user', text);

      const typingEl = document.createElement('div');
      typingEl.className = 'guide-msg guide-msg-bot guide-typing';
      typingEl.setAttribute('aria-label', 'Thinking');
      typingEl.innerHTML = '<span></span><span></span><span></span>';
      guideMessages.appendChild(typingEl);
      guideMessages.scrollTop = guideMessages.scrollHeight;

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, history: guideHistory.slice(-6) })
        });
        typingEl.remove();

        if (res.status === 404) {
          appendGuideMsg(
            'model',
            'The AI endpoint (/api/chat) only runs once deployed on Vercel (or locally via `npx vercel dev`). In the meantime, feel free to explore the projects or email arlindo.mayoruc@gmail.com!'
          );
          return;
        }

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          appendGuideMsg('model', data?.error || 'Sorry, the grimoire hit a snag. Please try again in a moment.');
          return;
        }

        const reply = data?.reply || 'I could not find an answer for that.';
        appendGuideMsg('model', reply);
        guideHistory.push({ role: 'user', text });
        guideHistory.push({ role: 'model', text: reply });
        if (data?.openNote) {
          setTimeout(() => openLetterModal(data.openNote), 450);
        }
      } catch {
        typingEl.remove();
        appendGuideMsg('model', 'Could not reach the AI guide right now. Please try again or email arlindo.mayoruc@gmail.com.');
      } finally {
        guideBusy = false;
        guideSend.disabled = false;
        guideInput.focus();
      }
    };

    guideFab.addEventListener('click', () => {
      setGuideOpen(guidePanel.hidden);
    });

    if (guideClose) {
      guideClose.addEventListener('click', () => setGuideOpen(false));
    }

    if (guideClear) {
      guideClear.addEventListener('click', clearGuideHistory);
    }

    if (guideChips) {
      guideChips.addEventListener('click', (event) => {
        const chip = event.target.closest('[data-guide-prompt]');
        if (!chip) return;
        sendGuideQuestion(chip.getAttribute('data-guide-prompt'));
      });
    }

    guideForm.addEventListener('submit', (event) => {
      event.preventDefault();
      sendGuideQuestion(guideInput.value);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !guidePanel.hidden) {
        setGuideOpen(false);
        guideFab.focus();
      }
    });
  }
});
