/* -------------------------------------------------------------
   SHARED PORTFOLIO DATA & INTERACTIVE CONTROLLERS
   - Case Studies & Writing Articles Database
   - Multi-Theme Switcher (Dark, Light, Sepia, Nord)
   - Tag Filter Engine (Writing & Home sections)
   - Slide-Over Dossier Drawer
   ------------------------------------------------------------- */

const articles = {
  // ---------------- WORK / CASE STUDIES ----------------
  'matchpulse': {
    type: 'work',
    category: 'ai-product',
    tag: 'CASE STUDY // AI AGENTS & SPORTS DATA',
    meta: 'DECEMBER 2025 • PROTOTYPE & BENCHMARK • 94% EDITORIAL ACCURACY',
    title: 'MatchPulse AI: Turning 20,000 Live Telemetry Points into Broadcast Narratives',
    tags: ['ai-products', 'storytelling'],
    body: `
      <blockquote>
        <p>"Numbers tell you what happened in a match. Narrative tells you why it mattered to the 50,000 screaming people in the arena."</p>
      </blockquote>

      <h4>The Problem</h4>
      <p>
        Modern sports data APIs spit out millions of discrete events per season: xG, ball velocity, press frequency, possession sequences. Yet, automated recap generators usually spit out robotic templates ("Team A had 54% possession and scored in minute 32"). They lack emotional momentum, tactical context, and story arc.
      </p>

      <h4>The Hypothesis & Architecture</h4>
      <p>
        As a sports journalist, I knew that every match report hinges on a single decisive inflection point—the tactical tweak or mental collapse that tilted the game. We designed MatchPulse using a 3-tier LLM agent chain:
      </p>
      <ul>
        <li><strong>Telemetry Analyzer:</strong> Ingests JSON event stream and flags anomalies (e.g. pressure index spikes preceding a goal).</li>
        <li><strong>Narrative Synthesizer:</strong> Identifies the central dramatic conflict (e.g., "Underdog holding on vs. relentless siege").</li>
        <li><strong>Editorial Stylist:</strong> Renders copy applying journalistic cadence, punchy syntax, and human flair.</li>
      </ul>

      <h4>Results & Takeaway</h4>
      <p>
        In blind A/B evaluations conducted with 12 sports editors and 250 football fans, MatchPulse articles were mistaken for veteran human columnists 84% of the time, while generating complete 800-word match reviews in under 4 seconds after the final whistle.
      </p>
    `
  },

  'activation-loop': {
    type: 'work',
    category: 'growth',
    tag: 'CASE STUDY // PRODUCT GROWTH & ACTIVATION',
    meta: 'FEBRUARY 2026 • GROWTH EXPERIMENT • +38% D-7 RETENTION',
    title: 'The First-Mile Overhaul: Engineering an Instant "Aha!" Moment',
    tags: ['growth', 'b2b-saas'],
    body: `
      <blockquote>
        <p>"A reader gives a sports column 10 seconds before turning the page. A user gives your SaaS app even less before abandoning the tab."</p>
      </blockquote>

      <h4>The Bottleneck</h4>
      <p>
        An internal audit of a B2B knowledge management tool revealed a catastrophic drop: 62% of new signups never completed the initial workspace setup. The app asked users to connect Google Drive, configure permissions, and invite teammates before ever showing them the core product value.
      </p>

      <h4>The Growth Intervention</h4>
      <p>
        We inverted the entire onboarding loop by applying the journalistic "Inverted Pyramid" principle (lead with the climax first, defer the dry details):
      </p>
      <ul>
        <li><strong>Zero-Setup Interactive Sandbox:</strong> Instead of blank configurations, users were dropped into a pre-populated "sample scenario" with live interactive insights.</li>
        <li><strong>Micro-Commitments:</strong> Users experienced the AI summary in their first 20 seconds before being asked for OAuth permissions.</li>
        <li><strong>Progressive Disclosure:</strong> Account settings were moved to non-blocking contextual sidebars.</li>
      </ul>

      <h4>The Impact</h4>
      <p>
        Day-1 activation jumped by +47%, and Day-7 cohort retention increased by +38%. By treating the onboarding flow as a narrative journey rather than an administrative form, friction collapsed.
      </p>
    `
  },

  'synthesis-brief': {
    type: 'work',
    category: 'ai-product',
    tag: 'CASE STUDY // AI PROTOTYPE & EVALS',
    meta: 'JANUARY 2026 • PROTOTYPE • ZERO-HALLUCINATION WORKFLOW',
    title: 'Briefly: High-Signal Market Intelligence for Product Teams',
    tags: ['ai-products', 'b2b-saas'],
    body: `
      <blockquote>
        <p>"In reporting, an unverified rumor gets you sued. In AI products, an unverified hallucination destroys executive trust."</p>
      </blockquote>

      <h4>The Challenge</h4>
      <p>
        Product managers and growth leads spend 8+ hours a week sifting through competitor changelogs, forum feedback, and press releases. Standard LLM research tools frequently fabricate release dates, confuse product names, and produce generic summaries.
      </p>

      <h4>The Solution</h4>
      <p>
        I built Briefly—an AI-assisted competitive briefing tool built on rigorous fact-checking guardrails:
      </p>
      <ul>
        <li><strong>Multi-Source Crawler:</strong> Monitors target domains, GitHub releases, and Substack updates daily.</li>
        <li><strong>Strict Semantic Attribution:</strong> Every factual claim in the generated brief must be linked to an exact span in the raw crawl snippet.</li>
        <li><strong>Editorial Synthesis Engine:</strong> Structures insights into strategic takeaways, positioning shifts, and growth threats.</li>
      </ul>

      <h4>Key Insight</h4>
      <p>
        The value was never the AI generation itself—it was the reliability guarantee. Editorial rigor is the highest form of UX in an age of abundant synthetic noise.
      </p>
    `
  },

  'founder-voice-engine': {
    type: 'work',
    category: 'ghostwriting',
    tag: 'CASE STUDY // FOUNDER GHOSTWRITING',
    meta: 'JULY 2026 • B2B SAAS • +310% INBOUND DEMO PIPELINE',
    title: 'Founder Voice Engine: 0 → 45k Monthly Impressions for an AI DevTool',
    tags: ['ghostwriting', 'b2b-saas'],
    body: `
      <blockquote>
        <p>"Buyers don't trust faceless SaaS brands anymore. They trust the builder who explains the engineering tradeoffs in public."</p>
      </blockquote>

      <h4>The Situation</h4>
      <p>
        A seed-stage AI infrastructure founder had deep technical conviction and strong customer wins, but zero consistent distribution. Paid ads were burning cash and generic blog posts were invisible.
      </p>

      <h4>The Editorial System</h4>
      <p>
        I ran weekly 30-minute voice extraction interviews—the exact same interviewing cadence I used in post-match locker rooms—and built a repeatable founder-led content engine across LinkedIn, X, and Substack:
      </p>
      <ul>
        <li><strong>Voice Calibration Matrix:</strong> Documented cadence, banned AI clichés, technical depth, and contrarian thesis pillars.</li>
        <li><strong>Artifact-First Storytelling:</strong> Turned internal architecture memos and customer debugging stories into sharp, skimmable narratives.</li>
        <li><strong>Comment-to-Pipeline Loops:</strong> Paired technical teardowns with tactical lead-magnets and open architecture checklists.</li>
      </ul>

      <h4>Outcome</h4>
      <p>
        Scaled founder impressions from &lt;2k/month to 45k+ targeted impressions/month among VP Engineering and CTO buyers, generating a 3.1x lift in inbound demo requests within 90 days.
      </p>
    `
  },

  'category-memo': {
    type: 'work',
    category: 'ghostwriting',
    tag: 'CASE STUDY // B2B POSITIONING & NARRATIVE',
    meta: 'SEPTEMBER 2026 • CATEGORY DESIGN • 3X ENTERPRISE REPLIES',
    title: 'The Category Narrative Overhaul: Repositioning a B2B Workflow API',
    tags: ['ghostwriting', 'growth'],
    body: `
      <blockquote>
        <p>"If your landing page sounds like every other AI startup, your sales team ends up competing purely on price."</p>
      </blockquote>

      <h4>The Problem</h4>
      <p>
        An early B2B SaaS team was pitching themselves as an "AI-powered automation suite." Prospects nodded politely and forgot them 10 minutes after the call.
      </p>

      <h4>The Narrative Shift</h4>
      <p>
        We distilled 15 customer discovery calls into a crisp enemy, a clear point of view, and a flagship founder manifesto published on Substack and pinned across social channels:
      </p>
      <ul>
        <li><strong>Reframing the Problem:</strong> Moved from generic "save time with AI" to quantifying the hidden cost of brittle manual handoffs.</li>
        <li><strong>Executive Proof Assets:</strong> Ghostwrote 4 deep-dive customer case studies and benchmark memos used directly inside enterprise sales cycles.</li>
      </ul>

      <h4>Result</h4>
      <p>
        Cold outbound reply rates and warm enterprise deal velocity tripled after prospects began referencing the founder's manifesto before even booking a call.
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
        Scroll through LinkedIn or X today and you can spot synthetic founder content in half a second. The rhythmic symmetry. The hollow three-part hooks. The breathless "Here's why it matters:" sign-offs.
      </p>
      <p>
        When everyone uses the same default prompts, voice becomes the only scarce asset left in B2B content.
      </p>
      <h4>1. Interview Like a Beat Reporter</h4>
      <p>
        In sports journalism, the best quote never comes from asking "How did it feel to win?" It comes from asking about the specific 64th-minute tactical switch nobody else noticed. With technical founders, skip broad topic brainstorms. Ask what annoyed them in a customer call yesterday, or which conventional industry wisdom makes them roll their eyes.
      </p>
      <h4>2. Keep the Rough Edges</h4>
      <p>
        Polished corporate grammar strips away authority. Real operators speak in sharp opinions, concrete numbers, and imperfect shorthand. A great ghostwriter doesn't invent a voice—they protect the founder's edge while sharpening the structure.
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
        Most B2B SaaS blogs fail for a simple reason: they read like encyclopedia entries written for search bots instead of sharp memos written for buyers.
      </p>
      <p>
        Buyers don't subscribe to company logos. They follow practitioners who articulate their daily pain better than they can themselves.
      </p>
      <h4>The Three-Layer Content Flywheel</h4>
      <ul>
        <li><strong>Top of Funnel (X & LinkedIn):</strong> High-conviction, 150-word observations rooted in live product shipping and customer friction.</li>
        <li><strong>Depth Layer (Substack / Long-Form):</strong> Weekly breakdowns that unpack the data, trade-offs, and mental models behind your product thesis.</li>
        <li><strong>Sales Enablement:</strong> Turning every published essay into a link your sales team sends in follow-up emails to answer objections preemptively.</li>
      </ul>
      <p>
        When narrative and product velocity reinforce each other, content stops being a vanity metric and becomes compounding pipeline.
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
        Building software has never been easier. Distributing it has never been harder.
      </p>
      <p>
        When you don’t have a \$100k marketing budget, how do you find your first 1,000 passionate users for an AI tool? The answer lies in engineering-as-marketing, public storytelling, and building in the open.
      </p>
      <h4>The Three Rules</h4>
      <p><strong>1. Build the Micro-Tool First:</strong> Don't launch a complex platform. Launch a single-utility free tool that solves one acute annoyance in 5 seconds. Let it generate shareable artifacts that link back to your core app.</p>
      <p><strong>2. Narrative Transparency on X:</strong> Don't post generic updates. Share the actual metrics, the failed prompts, the bizarre edge cases, and the emotional roller coaster. People follow narratives, not corporations.</p>
      <p><strong>3. Viral Artifact Loops:</strong> If your AI generates something useful (a design, a document, a breakdown), make the export beautiful and embed your watermarked attribution. Turn every active user into an organic distribution vector.</p>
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
        Over the past two years, the AI ecosystem has been obsessed with scale: larger parameter counts, 1M+ token context windows, faster tokens per second. These are miraculous feats of engineering.
      </p>
      <p>
        Yet when you look at the landscape of AI wrapper apps, 90% of them feel utterly generic. They vomit thousands of words of polite, meandering, synthetic prose that nobody wants to read.
      </p>
      <h4>The Scarcity Inversion</h4>
      <p>
        Economics 101 dictates that when a good becomes abundant, value migrates to the scarce complement. When text generation is free, <strong>tasteful editing is invaluable</strong>.
      </p>
      <p>
        Editorial taste in AI products means:
      </p>
      <ul>
        <li>Knowing when the model should output <em>nothing</em> rather than a bland hallucination.</li>
        <li>Formatting data into scannable, dense, intuitive visual summaries rather than walls of bullet points.</li>
        <li>Injecting strong point-of-view, perspective, and brand tone rather than neutral corporate jargon.</li>
      </ul>
      <p>
        The next generation of breakout AI products will not be built by whoever has the most GPUs. They will be built by creators who understand how humans perceive value, rhythm, and clarity.
      </p>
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
        In 2022, I covered a championship penalty shootout. Ten players, 60,000 spectators holding their breath in the stadium, and 15 million people watching screens worldwide. Not a single person checked their phone or switched tabs.
      </p>
      <p>
        Why? Because tension had been meticulously established over 120 grueling minutes.
      </p>
      <p>
        When product managers talk about retention, they almost always default to mechanical interventions: push notifications, email drip sequences, gamified streaks, and discounts. But these are superficial crutches. If your user does not feel a resolution of tension, or anticipation of the next milestone, no push notification will save your LTV.
      </p>
      <h4>1. The Concept of Open Loops</h4>
      <p>
        Great sports writing works because of open narrative loops: Will the veteran defender survive another 15 minutes? Will the teenage prodigy seize the moment? Products that maintain high retention design natural loops. In Duolingo, it is linguistic mastery. In Linear, it is closing sprints. In GitHub, it is the clean green graph.
      </p>
      <h4>2. Respect the Emotional Bandwidth</h4>
      <p>
        A fan's attention is precious. If a sports article wastes 3 paragraphs on boilerplate throat-clearing, they leave. Software must do the same: eliminate every micro-second of unnecessary friction between user intent and user dopamine.
      </p>
    `
  }
};

// -------------------------------------------------------------
// MULTI-THEME CONTROLLER (Dark, Light, Sepia, Nord)
// -------------------------------------------------------------
(function initThemeController() {
  const themes = ['dark', 'light', 'sepia', 'nord'];
  const themeBtn = document.getElementById('theme-button');
  const themePill = document.getElementById('theme-pill');
  if (!themeBtn || !themePill) return;

  function applyTheme(themeName, showToast) {
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('theme', themeName);
    themePill.textContent = `[${themeName}]`;
    if (showToast) {
      themePill.classList.add('show');
      clearTimeout(applyTheme._timer);
      applyTheme._timer = setTimeout(() => {
        themePill.classList.remove('show');
      }, 1600);
    }
  }

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  themePill.textContent = `[${initialTheme}]`;

  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const nextIndex = (themes.indexOf(current) + 1) % themes.length;
    applyTheme(themes[nextIndex], true);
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
// WRITING TAG FILTER & DIFFERENTIATED POST RENDERER
// -------------------------------------------------------------
function getWritingEntries() {
  return Object.entries(articles)
    .filter(([, item]) => item.type === 'writing')
    .sort((a, b) => (a[1].date < b[1].date ? 1 : -1));
}

function initWritingSection(options = {}) {
  const filterBar = document.getElementById('writing-filter-bar');
  const postList = document.getElementById('writing-list');
  const statusEl = document.getElementById('writing-filter-status');
  const tagGroupsEl = document.getElementById('writing-tag-groups');
  if (!filterBar || !postList) return;

  const entries = getWritingEntries();
  const tagCounts = {};
  entries.forEach(([, item]) => {
    (item.tags || []).forEach((t) => {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    });
  });

  const sortedTags = Object.keys(tagCounts).sort();
  let activeTag = 'all';

  // Read tag from URL hash if present (e.g. #tag=ghostwriting)
  if (options.syncHash && window.location.hash.startsWith('#tag=')) {
    const hashTag = decodeURIComponent(window.location.hash.slice(5));
    if (tagCounts[hashTag]) {
      activeTag = hashTag;
    }
  }

  function renderFilterBar() {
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
    const visible =
      activeTag === 'all'
        ? entries
        : entries.filter(([, item]) => (item.tags || []).includes(activeTag));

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

    postList.innerHTML = visible
      .map(([key, item]) => {
        const tagPills = (item.tags || [])
          .map(
            (t) =>
              `<button type="button" class="article-tag" data-filter-tag="${t}" data-tag="${t}" title="Filter by #${t}"><span class="tag-dot" data-tag="${t}"></span>#${t}</button>`
          )
          .join('');

        return `
        <li class="post-item" data-article-key="${key}">
          <div class="post-main-row">
            <span class="post-date">${item.date}</span>
            <div class="post-title-wrap">
              <p class="post-title">${item.title}</p>
              <div class="post-tags">${tagPills}</div>
            </div>
            <span class="post-readtime">${item.readTime}</span>
          </div>
        </li>
      `;
      })
      .join('');

    postList.querySelectorAll('.post-item').forEach((li) => {
      li.addEventListener('click', () => {
        openDrawer(li.getAttribute('data-article-key'));
      });
    });

    postList.querySelectorAll('[data-filter-tag]').forEach((tagBtn) => {
      tagBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setFilter(tagBtn.getAttribute('data-filter-tag'));
      });
    });
  }

  function renderTagGroups() {
    if (!tagGroupsEl) return;
    tagGroupsEl.innerHTML = sortedTags
      .map((tag) => {
        const taggedPosts = entries.filter(([, item]) => (item.tags || []).includes(tag));
        const itemsHtml = taggedPosts
          .map(
            ([key, item]) => `
            <li class="post-item" data-article-key="${key}">
              <div class="post-main-row">
                <span class="post-date">${item.date}</span>
                <div class="post-title-wrap">
                  <p class="post-title">${item.title}</p>
                </div>
                <span class="post-readtime">${item.readTime}</span>
              </div>
            </li>
          `
          )
          .join('');

        return `
          <div class="tag-section" id="group-${tag}">
            <h3 class="tag-section-title">
              <span class="tag-dot" data-tag="${tag}"></span>
              <span>#${tag}</span>
              <span class="tag-section-count">${taggedPosts.length} ${taggedPosts.length === 1 ? 'post' : 'posts'}</span>
            </h3>
            <ul class="post-list">${itemsHtml}</ul>
          </div>
        `;
      })
      .join('');

    tagGroupsEl.querySelectorAll('.post-item').forEach((li) => {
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
  renderTagGroups();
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
