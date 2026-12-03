/* -------------------------------------------------------------
   SHARED PORTFOLIO DATA & INTERACTIVE CONTROLLERS
   - Projects (EatUp, ReadAiNews, Wordverse, Writely + Ghostwriting Work)
   - Writing Essays Database
   - Dual Theme Switcher (Matte Dark & Light)
   - Tag Filter Engine (/writing/ only)
   - Slide-Over Dossier Drawer (with article tags inside)
   ------------------------------------------------------------- */

const articles = {
  // ---------------- WORK / PRODUCTS ----------------
  'eatup': {
    type: 'work',
    category: 'products',
    tag: 'PRODUCT // WINDOWS UTILITY',
    meta: 'ELECTRON + REACT • MICROSOFT STORE & VERCEL',
    title: 'EatUp — Fast Windows Disk Space Analyzer & Cleanup App',
    tags: ['b2b-saas', 'growth'],
    body: `
      <blockquote>
        <p>"Built as a modern, fast, standard-user alternative to legacy Windows tools like WinDirStat, WizTree, and TreeSize."</p>
      </blockquote>

      <h4>What It Is</h4>
      <p>
        EatUp scans cluttered Windows drives into interactive treemap and sunburst charts so users can spot what is eating storage in seconds, diagnose PC bottlenecks, and safely clean junk files through the Windows Recycle Bin—without needing admin UAC prompts.
      </p>

      <h4>Key Metrics &amp; Highlights</h4>
      <ul>
        <li><strong>Speed &amp; Efficiency:</strong> Multi-threaded scanner processes <strong>1,200,000+ files in seconds</strong> while staying under <strong>300 MB RAM</strong>.</li>
        <li><strong>Distribution &amp; Monetization:</strong> Shipped on the <strong>Microsoft Store</strong> and <strong>diskeatup.site</strong> with a free community tier and a <strong>$5.99 lifetime Pro license</strong>.</li>
        <li><strong>Organic SEO &amp; AI Discovery:</strong> Built dedicated comparison pages targeting WinDirStat, WizTree, and TreeSize alternatives plus <code>llms.txt</code> for AI search visibility.</li>
        <li><strong>Production Performance:</strong> Fast global edge delivery on Vercel (<strong>361ms</strong> response time) with automated webhook license fulfillment.</li>
      </ul>

      <div class="drawer-links">
        <a href="https://diskeatup.site" target="_blank" rel="noopener noreferrer" class="smooth-link">Visit diskeatup.site &rarr;</a>
        <a href="https://apps.microsoft.com/detail/9pg3x6tvz89q" target="_blank" rel="noopener noreferrer" class="smooth-link">Microsoft Store &rarr;</a>
        <a href="https://github.com/hiimanshu19x/eatup" target="_blank" rel="noopener noreferrer" class="smooth-link">GitHub Repo &rarr;</a>
      </div>
    `
  },

  'readainews': {
    type: 'work',
    category: 'products',
    tag: 'PRODUCT // AI NEWS BRIEFING ENGINE',
    meta: 'REACT + VERCEL SERVERLESS • LIVE PRODUCTION',
    title: 'ReadAiNews — Hourly AI & Tech News Without the Noise',
    tags: ['ai-products', 'storytelling'],
    body: `
      <blockquote>
        <p>"We read everything, so you don't have to. Curated AI breakthroughs in crisp 180–200 word briefings with direct source links."</p>
      </blockquote>

      <h4>What It Is</h4>
      <p>
        ReadAiNews filters out clickbait and hype by pulling live AI and tech stories from 15 trusted newsrooms—including Reuters, Bloomberg, Financial Times, TechCrunch, MIT Tech Review, WIRED, Nature, and Science—and turning them into clean hourly batches of 5 concise summaries.
      </p>

      <h4>Key Metrics &amp; Highlights</h4>
      <ul>
        <li><strong>Live Source Reliability:</strong> Serverless pipeline fetches from <strong>15 premier newsrooms</strong> with <strong>100% source health (15/15)</strong>.</li>
        <li><strong>Speed &amp; Freshness:</strong> Delivers <strong>40+ fresh daily stories</strong> (&lt;24h) in <strong>1.5s</strong> on Vercel, strictly trimmed to <strong>180–200 words</strong> per briefing.</li>
        <li><strong>Editorial Guardrails:</strong> Verified canonical source links, unique image matching, 90 curated fallback articles, and an interactive 26-term AI glossary.</li>
      </ul>

      <div class="drawer-links">
        <a href="https://readainews.vercel.app" target="_blank" rel="noopener noreferrer" class="smooth-link">Open readainews.vercel.app &rarr;</a>
        <a href="https://github.com/hiimanshu19x/readainews" target="_blank" rel="noopener noreferrer" class="smooth-link">GitHub Repo &rarr;</a>
      </div>
    `
  },

  'wordverse': {
    type: 'work',
    category: 'products',
    tag: 'PRODUCT // 3D WEBGL WORD GAME',
    meta: 'REACT 19 + THREE.JS + VERCEL • LIVE PRODUCTION',
    title: 'Wordverse — Wordle Reimagined Inside a 3D Universe',
    tags: ['ai-products', 'growth'],
    body: `
      <blockquote>
        <p>"Guess the word. Watch the 3D world react in real time."</p>
      </blockquote>

      <h4>What It Is</h4>
      <p>
        Wordverse turns the classic 5-letter daily word game into a living 3D diorama in the browser using Three.js and React Three Fiber. Typing words triggers weather, cosmic rays, lightning arcs, sakura rain, aurora borealis, and synthesized audio directly inside the scene.
      </p>

      <h4>Key Metrics &amp; Highlights</h4>
      <ul>
        <li><strong>Interactive 3D Engine:</strong> Built <strong>55 live 3D world reactions</strong> paired with a <strong>9,735-word dictionary</strong> and procedural Web Audio sound design.</li>
        <li><strong>Retention Mechanics:</strong> Timezone-aware daily puzzle rollovers, infinite practice mode, streak tracking, and a 3D galaxy archive of solved worlds.</li>
        <li><strong>Fast Web Delivery:</strong> Lightweight Three.js + React 19 production bundle loading in <strong>~669ms</strong> on Vercel across desktop and mobile.</li>
      </ul>

      <div class="drawer-links">
        <a href="https://playwordverse.vercel.app" target="_blank" rel="noopener noreferrer" class="smooth-link">Play playwordverse.vercel.app &rarr;</a>
        <a href="https://github.com/hiimanshu19x/wordverse" target="_blank" rel="noopener noreferrer" class="smooth-link">GitHub Repo &rarr;</a>
      </div>
    `
  },

  'writely': {
    type: 'work',
    category: 'products',
    tag: 'PRODUCT // MINIMAL NOTE TAKER',
    meta: 'NEXT.JS + TIPTAP + INDEXEDDB • OFFLINE PWA',
    title: 'Writely — Minimal, Local-First Workspace for Deep Writing',
    tags: ['ai-products', 'storytelling'],
    body: `
      <blockquote>
        <p>"A calm, distraction-free markdown workspace built for thinking and drafting—with zero accounts, zero cloud lock-in, and zero interface noise."</p>
      </blockquote>

      <h4>What Makes It Minimally Better</h4>
      <p>
        Most note-taking apps start simple and slowly turn into bloated team wikis behind logins, paywalls, and syncing delays. Writely strips all of that back to give writers a quiet, macOS-grade workspace right in the browser.
      </p>

      <h4>Core Features &amp; Craft</h4>
      <ul>
        <li><strong>True Local-First Privacy:</strong> Every folder, note, and keystroke writes directly into your browser's persistent <strong>IndexedDB</strong> (via Dexie.js). Nothing leaves your device, launch is instant, and closing tabs never loses work.</li>
        <li><strong>Offline PWA App:</strong> Installable directly as a standalone desktop or mobile app without browser chrome—works cleanly even with zero internet connection.</li>
        <li><strong>8 Tuned Themes &amp; 11 Fonts:</strong> Switch seamlessly between Light, Sepia, pure <code>#000000</code> OLED Black, Nord, Forest Pine, Midnight Blue, Dark, and Cyberpunk paired with SF Pro, Inter, DM Sans, Merriweather, Playfair Display, Lora, or JetBrains Mono.</li>
        <li><strong>Zero-Clutter Editorial Flow:</strong> Smooth sliding formatting bar, keyboard shortcuts, fading borderless scrollbars, and one-click export to <strong>Markdown (<code>.md</code>)</strong>, HTML, plain text, or full JSON backup.</li>
      </ul>

      <div class="drawer-links">
        <a href="https://usewritely.vercel.app" target="_blank" rel="noopener noreferrer" class="smooth-link">Open usewritely.vercel.app &rarr;</a>
        <a href="https://github.com/hiimanshu19x/writely" target="_blank" rel="noopener noreferrer" class="smooth-link">GitHub Repo &rarr;</a>
      </div>
    `
  },

  // ---------------- WRITING / ESSAYS ----------------
  'essay-founder-voice': {
    type: 'writing',
    slug: 'voice',
    date: '2026-08-14',
    readTime: '6 min read',
    tags: ['ghostwriting', 'b2b-saas'],
    tag: 'ESSAY // GHOSTWRITING & VOICE',
    meta: 'AUGUST 2026 • 6 MIN READ',
    title: 'Voice Extraction: How to Ghostwrite for AI Founders Without Sounding Like ChatGPT',
    body: `
      <p>
        Scroll through LinkedIn or X today and you can spot AI-generated founder posts in half a second. The stiff three-part hooks. The predictable rhythm. The hollow sign-offs.
      </p>
      <p>
        When everyone uses the same default prompts, sounding like an actual human becomes your biggest edge.
      </p>
      <h4>1. Interview Like a Beat Reporter</h4>
      <p>
        In sports writing, the best quote never comes from asking "How did it feel to win?" It comes from asking about the specific 64th-minute tactical switch nobody else noticed. With founders, skip broad topic brainstorms. Ask what annoyed them on a customer call yesterday, or which popular industry advice they think is completely wrong.
      </p>
      <h4>2. Keep the Rough Edges</h4>
      <p>
        Overly polished corporate language strips away trust. Real builders speak plainly, share specific numbers, and admit tradeoffs. Good ghostwriting keeps that edge intact while making the piece easy to read.
      </p>
    `
  },

  'essay-founder-distribution': {
    type: 'writing',
    slug: 'distribution',
    date: '2026-06-09',
    readTime: '7 min read',
    tags: ['ghostwriting', 'growth'],
    tag: 'ESSAY // FOUNDER-LED GROWTH',
    meta: 'JUNE 2026 • 7 MIN READ',
    title: 'Founder-Led Distribution: Turning Product Opinions into Inbound B2B Pipeline',
    body: `
      <p>
        Most B2B SaaS blogs fail for a simple reason: they read like textbook entries written for search engines instead of honest notes written for buyers.
      </p>
      <p>
        People don't follow company logos. They follow founders who explain their daily problems better than they can themselves.
      </p>
      <h4>A Simple Three-Part Rhythm</h4>
      <ul>
        <li><strong>Short Posts (X &amp; LinkedIn):</strong> Clear, 150-word takes pulled straight from building the product and talking to users.</li>
        <li><strong>Longer Breakdowns (Substack):</strong> Weekly essays walking through real trade-offs, lessons, and numbers.</li>
        <li><strong>Sales Follow-Ups:</strong> Sharing those essays directly in prospect emails to answer tough questions early.</li>
      </ul>
      <p>
        When your writing reflects real product work, every post quietly builds trust long before someone books a demo.
      </p>
    `
  },

  'essay-growth-playbook': {
    type: 'writing',
    slug: 'playbook',
    date: '2026-01-09',
    readTime: '5 min read',
    tags: ['growth', 'ai-products'],
    tag: 'ESSAY // ZERO-TO-ONE GROWTH',
    meta: 'JANUARY 2026 • 5 MIN READ',
    title: 'The Zero-to-One Growth Playbook for Solo AI Builders',
    body: `
      <p>
        Building software has never been faster. Getting people to care about it is still the hard part.
      </p>
      <p>
        When you don't have an ad budget, the best way to find your first 1,000 users is simple: build small useful tools, share real progress in public, and make the output worth sharing.
      </p>
      <h4>Three Practical Habits</h4>
      <p><strong>1. Start With One Small Problem:</strong> Ship a focused tool people can try in 5 seconds instead of hiding everything behind a 10-step signup flow.</p>
      <p><strong>2. Share Real Lessons on X:</strong> Skip vague hype. Share what broke, what actually worked, and why you built it that way.</p>
      <p><strong>3. Make Outputs Shareable:</strong> When someone creates something cool with your product, make it easy to screenshot or pass along to a friend.</p>
    `
  },

  'essay-editorial-taste': {
    type: 'writing',
    slug: 'taste',
    date: '2025-11-24',
    readTime: '8 min read',
    tags: ['ai-products', 'storytelling'],
    tag: 'ESSAY // AI PRODUCT STRATEGY',
    meta: 'NOVEMBER 2025 • 8 MIN READ',
    title: 'Why AI Products Need Editorial Taste, Not Just Bigger Context Windows',
    body: `
      <p>
        Over the past two years, AI teams have focused heavily on bigger models and longer context windows. Those engineering leaps are real.
      </p>
      <p>
        Yet most AI apps still feel identical: walls of polite, padded paragraphs that nobody wants to read from top to bottom.
      </p>
      <h4>When Words Are Free, Editing Matters More</h4>
      <p>
        When generating text costs almost nothing, <strong>knowing what to cut becomes the real product skill</strong>.
      </p>
      <ul>
        <li>Saying less when a short, clear answer beats five bloated paragraphs.</li>
        <li>Formatting outputs so busy readers can scan the main point in three seconds.</li>
        <li>Having a clear point of view instead of sounding like neutral corporate copy.</li>
      </ul>
    `
  },

  'essay-retention': {
    type: 'writing',
    slug: 'attention',
    date: '2025-10-18',
    readTime: '6 min read',
    tags: ['storytelling', 'b2b-saas'],
    tag: 'ESSAY // ATTENTION & RETENTION',
    meta: 'OCTOBER 2025 • 6 MIN READ',
    title: 'The Architecture of Attention: What 500+ Live Sports Matches Taught Me About User Retention',
    body: `
      <p>
        In 2022, I covered a championship penalty shootout. Ten players, 60,000 fans holding their breath in the stadium, and millions watching worldwide. Nobody checked their phone for a second.
      </p>
      <p>
        Why? Because the stakes had been built clearly over 120 minutes.
      </p>
      <p>
        In software, teams often chase retention with reminder emails, badges, and popups. None of that works if the product itself wastes the user's time.
      </p>
      <h4>Respect the Reader's Time</h4>
      <p>
        If a sports story wastes three paragraphs clearing its throat before getting to what happened, readers click away. Good products and good writing follow the same rule: get to the point fast and earn the next minute of attention.
      </p>
    `
  }
};

// -------------------------------------------------------------
// DUAL THEME CONTROLLER (Matte Dark & Light ONLY, smooth transition)
// -------------------------------------------------------------
(function initThemeController() {
  const themeBtn = document.getElementById('theme-button');
  if (!themeBtn) return;

  const sunIcon = themeBtn.querySelector('.icon-sun');
  const moonIcon = themeBtn.querySelector('.icon-moon');

  function updateIcons(theme) {
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
      moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
    }
    themeBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }

  function applyTheme(themeName) {
    const safeTheme = themeName === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', safeTheme);
    localStorage.setItem('theme', safeTheme);
    updateIcons(safeTheme);
  }

  const rawTheme = document.documentElement.getAttribute('data-theme');
  const initialTheme = rawTheme === 'light' ? 'light' : 'dark';
  applyTheme(initialTheme);

  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.add('theme-transitioning');
    applyTheme(next);
    clearTimeout(initThemeController._timer);
    initThemeController._timer = setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, 280);
  });
})();

// Shared Clipboard Helper
function bindCopyButton(btn, url) {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const tmp = document.createElement('input');
      tmp.value = url;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
    }
    const label = btn.querySelector('.copy-label');
    const prev = label ? label.textContent : btn.textContent;
    btn.classList.add('copied');
    if (label) label.textContent = 'copied!';
    else btn.textContent = 'copied!';
    setTimeout(() => {
      btn.classList.remove('copied');
      if (label) label.textContent = prev;
      else btn.textContent = prev;
    }, 1800);
  });
}

// -------------------------------------------------------------
// SLIDE-OVER DOSSIER DRAWER CONTROLLER (Blurred Backdrop + Shareable URL)
// -------------------------------------------------------------
const backdrop = document.getElementById('drawer-backdrop');
const panel = document.getElementById('drawer-panel');
const drawerTag = document.getElementById('drawer-tag');
const drawerMeta = document.getElementById('drawer-meta');
const drawerActionsRow = document.getElementById('drawer-actions-row');
const drawerTags = document.getElementById('drawer-tags');
const drawerShareActions = document.getElementById('drawer-share-actions');
const drawerTitle = document.getElementById('drawer-title');
const drawerBody = document.getElementById('drawer-body');
const drawerContent = panel ? panel.querySelector('.drawer-content') : null;
let activeDrawerReturnUrl = null;

function openDrawer(key, options = {}) {
  const data = articles[key];
  if (!data || !backdrop || !panel) return;

  if (options.instant) {
    backdrop.classList.add('no-transition');
    panel.classList.add('no-transition');
  }

  drawerTag.textContent = data.tag;
  drawerMeta.textContent = data.meta;
  drawerTitle.textContent = data.title;
  drawerBody.innerHTML = data.body;
  if (drawerContent) drawerContent.scrollTop = 0;

  let hasTags = false;
  if (drawerTags) {
    if (Array.isArray(data.tags) && data.tags.length > 0) {
      hasTags = true;
      drawerTags.innerHTML = data.tags
        .map(t => `<span class="article-tag" data-tag="${t}"><span class="tag-dot" data-tag="${t}"></span>#${t}</span>`)
        .join('');
      drawerTags.style.display = 'flex';
    } else {
      drawerTags.innerHTML = '';
      drawerTags.style.display = 'none';
    }
  }

  let hasShare = false;
  if (drawerShareActions) {
    if (data.slug) {
      hasShare = true;
      const shareUrl = `https://hiimanshu19x.github.io/${data.slug}`;
      const intent = `https://x.com/intent/tweet?text=${encodeURIComponent(data.title)}&url=${encodeURIComponent(shareUrl)}`;
      drawerShareActions.innerHTML = `
        <button type="button" class="share-btn" data-drawer-copy>
          <span class="copy-label">copy link</span>
        </button>
        <a href="${intent}" target="_blank" rel="noopener noreferrer" class="share-btn">
          <span>share on x</span>
        </a>
      `;
      drawerShareActions.style.display = 'flex';
      const copyBtn = drawerShareActions.querySelector('[data-drawer-copy]');
      if (copyBtn) bindCopyButton(copyBtn, shareUrl);
    } else {
      drawerShareActions.innerHTML = '';
      drawerShareActions.style.display = 'none';
    }
  }

  if (drawerActionsRow) {
    drawerActionsRow.style.display = hasTags || hasShare ? 'flex' : 'none';
  }

  if (options.returnUrl) {
    activeDrawerReturnUrl = options.returnUrl;
  } else if (options.pushUrl && data.slug && window.location.protocol !== 'file:') {
    if (!activeDrawerReturnUrl) {
      activeDrawerReturnUrl = window.location.href;
    }
    const cleanPath = options.href
      ? new URL(options.href, window.location.href).pathname.replace(/\/$/, '') || '/'
      : `/${data.slug}`;
    history.pushState({ drawerKey: key }, '', cleanPath);
  }

  backdrop.classList.add('active');
  panel.classList.add('active');
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';

  if (options.instant) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        backdrop.classList.remove('no-transition');
        panel.classList.remove('no-transition');
      });
    });
  }
}

function closeDrawer(fromPopState = false) {
  if (!backdrop || !panel) return;
  backdrop.classList.remove('no-transition', 'active');
  panel.classList.remove('no-transition', 'active');
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';

  if (activeDrawerReturnUrl) {
    const returnTo = activeDrawerReturnUrl;
    activeDrawerReturnUrl = null;
    if (!fromPopState && window.location.protocol !== 'file:') {
      history.replaceState(null, '', returnTo);
    }
  }
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer(false);
});

window.addEventListener('popstate', () => {
  if (panel && panel.classList.contains('active')) {
    closeDrawer(true);
  }
});

// Swipe-right gesture on mobile to close the Dossier Drawer naturally
(function initDrawerSwipe() {
  if (!panel) return;
  let startX = 0;
  let startY = 0;
  let tracking = false;

  panel.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });

  panel.addEventListener('touchend', (e) => {
    if (!tracking || e.changedTouches.length !== 1) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (dx > 75 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      closeDrawer(false);
    }
  }, { passive: true });
})();

// Mobile-friendly tap toggle for the Links dropdown
(function initDropdownTouch() {
  const dropdowns = document.querySelectorAll('.dropdown');
  if (!dropdowns.length) return;

  dropdowns.forEach((dd) => {
    const trigger = dd.querySelector('.dropdown-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dd.classList.contains('open');
      dropdowns.forEach((other) => other.classList.remove('open'));
      if (!isOpen) dd.classList.add('open');
    });
  });

  document.addEventListener('click', (e) => {
    dropdowns.forEach((dd) => {
      if (!dd.contains(e.target)) dd.classList.remove('open');
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdowns.forEach((dd) => dd.classList.remove('open'));
    }
  });
})();

// -------------------------------------------------------------
// WRITING CATALOGUE & TAG SELECTOR RENDERER
// - Home page: max 4 posts, NO filter bar, NO inline tags
// - Writing page: full catalogue + tag selector bar, NO inline tags
// - Tags show ONLY inside the article drawer when clicked to read
// -------------------------------------------------------------
function getWritingEntries() {
  return Object.entries(articles)
    .filter(([, item]) => item.type === 'writing')
    .sort((a, b) => (a[1].date < b[1].date ? 1 : -1));
}

function initWritingSection(options = {}) {
  const postList = document.getElementById('writing-list');
  if (!postList) return;

  const filterBar = options.showFilterBar ? document.getElementById('writing-filter-bar') : null;
  const statusEl = document.getElementById('writing-filter-status');
  const limit = typeof options.limit === 'number' ? options.limit : null;

  const entries = getWritingEntries();
  const tagCounts = {};
  entries.forEach(([, item]) => {
    (item.tags || []).forEach((t) => {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    });
  });

  const sortedTags = Object.keys(tagCounts).sort();
  let activeTag = 'all';

  if (options.syncHash && window.location.hash.startsWith('#tag=')) {
    const hashTag = decodeURIComponent(window.location.hash.slice(5));
    if (tagCounts[hashTag]) {
      activeTag = hashTag;
    }
  }

  function renderFilterBar() {
    if (!filterBar) return;

    const allBtn = `
      <button type="button" class="tag-filter-btn ${activeTag === 'all' ? 'active' : ''}" data-filter="all">
        <span>all</span>
        <span class="tag-count">${entries.length}</span>
      </button>
    `;
    const tagBtns = sortedTags
      .map(
        (tag) => `
      <button type="button" class="tag-filter-btn ${activeTag === tag ? 'active' : ''}" data-filter="${tag}">
        <span class="tag-dot" data-tag="${tag}"></span>
        <span>#${tag}</span>
        <span class="tag-count">${tagCounts[tag]}</span>
      </button>
    `
      )
      .join('');

    filterBar.innerHTML = allBtn + tagBtns;

    filterBar.querySelectorAll('.tag-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setFilter(btn.getAttribute('data-filter'));
      });
    });
  }

  function renderPosts() {
    let visible =
      activeTag === 'all'
        ? entries
        : entries.filter(([, item]) => (item.tags || []).includes(activeTag));

    if (limit !== null) {
      visible = visible.slice(0, limit);
    }

    if (statusEl) {
      statusEl.textContent =
        activeTag === 'all'
          ? `${visible.length} essays`
          : `${visible.length} ${visible.length === 1 ? 'essay' : 'essays'} tagged #${activeTag}`;
    }

    if (visible.length === 0) {
      postList.innerHTML = `<li class="empty-filter-msg">No essays found under #${activeTag}.</li>`;
      return;
    }

    // Clean Moonwalk rows: Date + Title + Read time ONLY
    // Opens blurred Dossier Drawer while pushing clean /<slug> shareable URL
    const basePath = typeof options.basePath === 'string' ? options.basePath : '';
    postList.innerHTML = visible
      .map(([key, item]) => `
        <li class="post-item">
          <a href="${basePath}${item.slug}/" class="post-row-link" data-article-key="${key}">
            <div class="post-main-row">
              <span class="post-date">${item.date}</span>
              <div class="post-title-wrap">
                <p class="post-title">${item.title}</p>
              </div>
              <span class="post-readtime">${item.readTime}</span>
            </div>
          </a>
        </li>
      `)
      .join('');

    postList.querySelectorAll('.post-row-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        openDrawer(link.getAttribute('data-article-key'), {
          pushUrl: true,
          href: link.getAttribute('href')
        });
      });
    });
  }

  function setFilter(nextTag) {
    activeTag = nextTag || 'all';
    if (options.syncHash) {
      if (activeTag === 'all') {
        history.replaceState(null, '', window.location.pathname);
      } else {
        history.replaceState(null, '', `#tag=${encodeURIComponent(activeTag)}`);
      }
    }
    renderFilterBar();
    renderPosts();
  }

  renderFilterBar();
  renderPosts();
}

// -------------------------------------------------------------
// DEDICATED ESSAY PERMALINK LOADER (Opens blurred Dossier Drawer)
// -------------------------------------------------------------
function initEssayDossier(key) {
  openDrawer(key, {
    instant: true,
    returnUrl: '../writing/'
  });
}

// -------------------------------------------------------------
// DEDICATED ESSAY PAGE RENDERER & SHARE CONTROLS
// -------------------------------------------------------------
function initEssayPage(key) {
  const entries = getWritingEntries();
  const idx = entries.findIndex(([k]) => k === key);
  if (idx === -1) return;

  const [, data] = entries[idx];
  const shareUrl = `https://hiimanshu19x.github.io/${data.slug}`;

  const titleEl = document.getElementById('essay-title');
  const metaEl = document.getElementById('essay-meta');
  const tagsEl = document.getElementById('essay-tags');
  const bodyEl = document.getElementById('essay-body');
  const shareUrlEl = document.getElementById('essay-share-url');
  const navEl = document.getElementById('essay-nav');

  if (titleEl) titleEl.textContent = data.title;
  if (metaEl) metaEl.textContent = `${data.date} • ${data.readTime}`;
  if (bodyEl) bodyEl.innerHTML = data.body;
  if (shareUrlEl) shareUrlEl.textContent = `hiimanshu19x.github.io/${data.slug}`;

  if (tagsEl && Array.isArray(data.tags)) {
    tagsEl.innerHTML = data.tags
      .map(
        (t) =>
          `<a href="../writing/#tag=${encodeURIComponent(t)}" class="article-tag" data-tag="${t}"><span class="tag-dot" data-tag="${t}"></span>#${t}</a>`
      )
      .join('');
  }

  // Wire Copy Link buttons (header & footer)
  document.querySelectorAll('[data-copy-essay-link]').forEach((btn) => {
    bindCopyButton(btn, shareUrl);
  });

  // Wire Share on X links
  document.querySelectorAll('[data-share-x]').forEach((link) => {
    const intent = `https://x.com/intent/tweet?text=${encodeURIComponent(data.title)}&url=${encodeURIComponent(shareUrl)}`;
    link.setAttribute('href', intent);
  });

  // Render Previous / Next navigation
  if (navEl) {
    const newer = idx > 0 ? entries[idx - 1][1] : null;
    const older = idx < entries.length - 1 ? entries[idx + 1][1] : null;
    let html = '';
    if (older) {
      html += `<a href="../${older.slug}/" class="post-nav-prev smooth-link"><span class="post-nav-label">&larr; older</span>${older.title}</a>`;
    }
    if (newer) {
      html += `<a href="../${newer.slug}/" class="post-nav-next smooth-link"><span class="post-nav-label">newer &rarr;</span>${newer.title}</a>`;
    }
    navEl.innerHTML = html;
  }
}
