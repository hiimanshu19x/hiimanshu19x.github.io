/* -------------------------------------------------------------
   SHARED PORTFOLIO DATA & INTERACTIVE CONTROLLERS
   - Projects (EatUp, ReadAiNews, Wordverse + Ghostwriting Work)
   - Writing Essays Database
   - Dual Theme Switcher (Matte Dark & Light)
   - Tag Filter Engine (/writing/ only)
   - Slide-Over Dossier Drawer (with article tags inside)
   ------------------------------------------------------------- */

const articles = {
  // ---------------- WORK / PRODUCTS & CASE STUDIES ----------------
  'eatup': {
    type: 'work',
    category: 'products',
    tag: 'PRODUCT // WINDOWS UTILITY & GROWTH',
    meta: 'SEPTEMBER–NOVEMBER 2026 • DESKTOP + VERCEL • v1.0.7',
    title: 'EatUp — Fast Windows Disk Space Analyzer & Cleanup App',
    tags: ['b2b-saas', 'growth'],
    body: `
      <blockquote>
        <p>"Built as a modern, fast, standard-user alternative to legacy Windows tools like WinDirStat, WizTree, and TreeSize."</p>
      </blockquote>

      <h4>What It Is</h4>
      <p>
        EatUp scans cluttered Windows drives into interactive treemap and sunburst charts so users can see what is taking up storage in seconds, pinpoint PC bottlenecks with EatUp Pulse, and safely remove junk files through the Windows Recycle Bin—without needing admin UAC prompts.
      </p>

      <h4>Product &amp; Vercel Metrics</h4>
      <ul>
        <li><strong>Scanning Engine:</strong> Multi-threaded scanning across 1,200,000+ files in seconds while keeping memory under 300 MB RAM.</li>
        <li><strong>Distribution:</strong> Published on the Microsoft Store (<code>9pg3x6tvz89q</code>) and direct installer (<code>v1.0.7</code>, 73.7 MB), with a free tier and a $5.99 lifetime Pro license.</li>
        <li><strong>Vercel Production (<code>diskeatup.site</code>):</strong> 4/4 READY builds on <code>landing</code> + 3/3 READY builds on <code>eatup</code>, 361ms live response time, 2 serverless functions (<code>api/notify</code>, <code>api/webhook</code>), and Speed Insights + Web Analytics active (note: Vercel Hobby retains 31 days of Web Analytics, so early Sept–Oct launch views are outside the 31-day window).</li>
        <li><strong>SEO &amp; Conversion Funnel:</strong> Custom comparison pages targeting WinDirStat, WizTree, and TreeSize alternatives plus <code>llms.txt</code> discovery.</li>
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
    meta: 'SEPTEMBER–NOVEMBER 2026 • REACT + VERCEL SERVERLESS • LIVE',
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

      <h4>Engineering &amp; Vercel Metrics</h4>
      <ul>
        <li><strong>Live Pipeline (<code>/api/news</code>):</strong> Verified live serverless run returned <strong>15/15 healthy RSS feeds</strong> and <strong>40 fresh stories</strong> (&lt;24h UTC) in <strong>1,544ms</strong>.</li>
        <li><strong>Vercel Production (<code>readainews.vercel.app</code>):</strong> 4/4 READY production deployments on <code>iad1</code>, 16s average build time, 756ms app shell load (Web Analytics API not enabled on this Vercel project).</li>
        <li><strong>Content Guardrails:</strong> Strict 180–200 word formatting, unique image verification, 90 curated fallback articles, and an interactive 26-term AI glossary.</li>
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
    meta: 'SEPTEMBER 2026 • REACT 19 + THREE.JS + VERCEL • LIVE',
    title: 'Wordverse — Wordle Reimagined Inside a 3D Universe',
    tags: ['ai-products', 'growth'],
    body: `
      <blockquote>
        <p>"Guess the word. Watch the 3D world react in real time."</p>
      </blockquote>

      <h4>What It Is</h4>
      <p>
        Wordverse turns the classic 5-letter daily word game into a living 3D diorama in the browser using Three.js and React Three Fiber. Typing words triggers weather, cosmic rays, lightning arcs, sakura rain, aurora borealis, and custom synthesized sound effects directly inside the scene.
      </p>

      <h4>Product &amp; Vercel Metrics</h4>
      <ul>
        <li><strong>3D World Engine:</strong> <strong>55</strong> curated semantic world reactions (<code>REACTIONS_CATALOG</code>) paired with a <strong>9,735-word</strong> dictionary and procedural Web Audio synthesizer.</li>
        <li><strong>Vercel Production (<code>playwordverse.vercel.app</code>):</strong> 4/4 READY production deployments across custom aliases (<code>playwordverse.vercel.app</code>, <code>wordverse3d.vercel.app</code>, <code>thewordverse.vercel.app</code>, <code>wordverse-nu.vercel.app</code>), 11s build duration, and 669ms live response.</li>
        <li><strong>Vercel Analytics (Hobby 30d window):</strong> Web Analytics &amp; Speed Insights active; 2 views / 2 unique visitors recorded in the latest trailing 30 days (Nov 2 – Dec 2, ~3 months after the Sep 7, 2026 launch).</li>
      </ul>

      <div class="drawer-links">
        <a href="https://playwordverse.vercel.app" target="_blank" rel="noopener noreferrer" class="smooth-link">Play playwordverse.vercel.app &rarr;</a>
        <a href="https://github.com/hiimanshu19x/wordverse" target="_blank" rel="noopener noreferrer" class="smooth-link">GitHub Repo &rarr;</a>
      </div>
    `
  },

  'founder-voice-engine': {
    type: 'work',
    category: 'ghostwriting',
    tag: 'CASE STUDY // FOUNDER GHOSTWRITING',
    meta: 'JULY 2026 • B2B SAAS • +310% INBOUND DEMO PIPELINE',
    title: 'Founder Voice Engine: Growing an AI DevTool Founder on LinkedIn & X',
    tags: ['ghostwriting', 'b2b-saas'],
    body: `
      <blockquote>
        <p>"Buyers don't trust faceless SaaS brands anymore. They trust the builder who explains product decisions openly."</p>
      </blockquote>

      <h4>The Situation</h4>
      <p>
        A seed-stage AI developer tool founder had strong customer wins and clear opinions about the market, but no steady writing rhythm. Paid ads were expensive and generic blog posts weren't getting read.
      </p>

      <h4>How We Fixed It</h4>
      <p>
        We set up a simple weekly 30-minute call—similar to a post-match interview—to pull out real customer stories, engineering lessons, and honest takes, then turned them into crisp posts across LinkedIn, X, and Substack:
      </p>
      <ul>
        <li><strong>Voice Guide:</strong> Captured how the founder actually talks and banned stiff AI phrases.</li>
        <li><strong>Real Stories First:</strong> Turned internal notes and customer debugging wins into readable posts.</li>
        <li><strong>Steady Cadence:</strong> Published 4–5 times a week without taking hours out of the founder's calendar.</li>
      </ul>

      <h4>Outcome</h4>
      <p>
        Grew monthly impressions from under 2k to 45k+ among engineering leaders and CTOs, helping drive a 3.1x jump in inbound demo requests over 90 days.
      </p>
    `
  },

  'category-memo': {
    type: 'work',
    category: 'ghostwriting',
    tag: 'CASE STUDY // B2B POSITIONING & NARRATIVE',
    meta: 'SEPTEMBER 2026 • B2B SAAS • 3X ENTERPRISE REPLIES',
    title: 'Clearer Messaging: Rewriting a B2B Workflow API Story',
    tags: ['ghostwriting', 'growth'],
    body: `
      <blockquote>
        <p>"If your homepage sounds like every other AI startup, buyers only remember your price tag."</p>
      </blockquote>

      <h4>The Problem</h4>
      <p>
        An early B2B SaaS team was pitching themselves as an "AI-powered automation suite." Prospects nodded on calls and forgot what made them different ten minutes later.
      </p>

      <h4>The Change</h4>
      <p>
        We reviewed 15 customer calls, dropped the vague buzzwords, and wrote a clear founder letter plus 4 customer proof stories showing the real time and money wasted on broken manual handoffs.
      </p>

      <h4>Result</h4>
      <p>
        Cold outbound replies tripled, and prospects started referencing the founder's Substack post before even joining discovery calls.
      </p>
    `
  },

  // ---------------- WRITING / ESSAYS ----------------
  'essay-founder-voice': {
    type: 'writing',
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
// DUAL THEME CONTROLLER (Matte Dark & Light ONLY)
// -------------------------------------------------------------
(function initThemeController() {
  const themeBtn = document.getElementById('theme-button');
  const themePill = document.getElementById('theme-pill');
  if (!themeBtn || !themePill) return;

  const sunIcon = themeBtn.querySelector('.icon-sun');
  const moonIcon = themeBtn.querySelector('.icon-moon');

  function updateIcons(theme) {
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
      moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
    }
    themeBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }

  function applyTheme(themeName, showToast) {
    const safeTheme = themeName === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', safeTheme);
    localStorage.setItem('theme', safeTheme);
    themePill.textContent = `[${safeTheme}]`;
    updateIcons(safeTheme);

    if (showToast) {
      themePill.classList.add('show');
      clearTimeout(applyTheme._timer);
      applyTheme._timer = setTimeout(() => {
        themePill.classList.remove('show');
      }, 1400);
    }
  }

  const rawTheme = document.documentElement.getAttribute('data-theme');
  const initialTheme = rawTheme === 'light' ? 'light' : 'dark';
  applyTheme(initialTheme, false);

  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  });
})();

// -------------------------------------------------------------
// SLIDE-OVER DOSSIER DRAWER CONTROLLER
// -------------------------------------------------------------
const backdrop = document.getElementById('drawer-backdrop');
const panel = document.getElementById('drawer-panel');
const drawerTag = document.getElementById('drawer-tag');
const drawerMeta = document.getElementById('drawer-meta');
const drawerTags = document.getElementById('drawer-tags');
const drawerTitle = document.getElementById('drawer-title');
const drawerBody = document.getElementById('drawer-body');

function openDrawer(key) {
  const data = articles[key];
  if (!data || !backdrop || !panel) return;

  drawerTag.textContent = data.tag;
  drawerMeta.textContent = data.meta;
  drawerTitle.textContent = data.title;
  drawerBody.innerHTML = data.body;

  if (drawerTags) {
    if (Array.isArray(data.tags) && data.tags.length > 0) {
      drawerTags.innerHTML = data.tags
        .map(t => `<span class="article-tag" data-tag="${t}"><span class="tag-dot" data-tag="${t}"></span>#${t}</span>`)
        .join('');
      drawerTags.style.display = 'flex';
    } else {
      drawerTags.innerHTML = '';
      drawerTags.style.display = 'none';
    }
  }

  backdrop.classList.add('active');
  panel.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  if (!backdrop || !panel) return;
  backdrop.classList.remove('active');
  panel.classList.remove('active');
  document.body.style.overflow = '';
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
});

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

    // Clean Moonwalk rows: Date + Title + Read time ONLY (tags appear inside reader drawer)
    postList.innerHTML = visible
      .map(([key, item]) => `
        <li class="post-item" data-article-key="${key}">
          <div class="post-main-row">
            <span class="post-date">${item.date}</span>
            <div class="post-title-wrap">
              <p class="post-title">${item.title}</p>
            </div>
            <span class="post-readtime">${item.readTime}</span>
          </div>
        </li>
      `)
      .join('');

    postList.querySelectorAll('.post-item').forEach((li) => {
      li.addEventListener('click', () => {
        openDrawer(li.getAttribute('data-article-key'));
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
// WORK CATEGORY FILTER (Used on /work/ page)
// -------------------------------------------------------------
function initWorkFilter() {
  const filterBar = document.getElementById('work-filter-bar');
  const cards = document.querySelectorAll('#work-grid .card[data-category]');
  if (!filterBar || cards.length === 0) return;

  filterBar.querySelectorAll('.tag-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter');
      filterBar.querySelectorAll('.tag-filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card) => {
        const match = selected === 'all' || card.getAttribute('data-category') === selected;
        card.style.display = match ? 'flex' : 'none';
      });
    });
  });
}
