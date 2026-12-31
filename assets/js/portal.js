/* ==========================================================================
   Storyhouse Portal Controller (index.html)
   ========================================================================== */
const PREFS_KEY = 'el_prefs_v1';
const INDEX_KEY = 'el_index_v1';
const CODEX_KEY = 'el_codex_unlocked_v1';
const ADMIN_KEY = 'el_admin_settings_v1';

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? Object.assign({}, fallback, JSON.parse(raw)) : Object.assign({}, fallback);
  } catch (e) {
    return Object.assign({}, fallback);
  }
}
function saveJSON(key, obj) {
  try { localStorage.setItem(key, JSON.stringify(obj)); } catch (e) {}
}

// Permanent monotonic Pokédex unlock store (survives unit refresh / reopen / replay / quiz reset!)
function loadCodexUnlocked() {
  try {
    const raw = localStorage.getItem(CODEX_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return (parsed && typeof parsed === 'object') ? parsed : {};
  } catch (e) {
    return {};
  }
}
function saveCodexUnlocked(map) {
  saveJSON(CODEX_KEY, map);
}
function isUnitUnlockedPersistent(unitKey, unitObj, qTotFallback) {
  const codex = loadCodexUnlocked();
  const rec = codex[unitKey];
  if (rec && rec.unlocked) return true;
  const u = unitObj !== undefined ? unitObj : (() => {
    try { const raw = localStorage.getItem(unitKey); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  })();
  const qTot = (u && u.quizTotal) || qTotFallback || 8;
  const qAns = (u && typeof u.quizAnswered === 'number') ? u.quizAnswered : (u && u.quizPicks ? Object.keys(u.quizPicks).length : 0);
  const earnedFromUnit = Boolean(u && (u.partnerUnlocked || (qTot > 0 && qAns >= qTot)));
  if (earnedFromUnit) {
    // Auto-migrate into permanent sticky store so future refreshes/replays NEVER lose this partner!
    codex[unitKey] = {
      unlocked: true,
      bestScore: Math.max((rec && rec.bestScore) || 0, (u && typeof u.quizScore === 'number') ? u.quizScore : qTot),
      quizTotal: qTot,
      unlockedAt: (rec && rec.unlockedAt) || Date.now()
    };
    saveCodexUnlocked(codex);
    return true;
  }
  return false;
}

// 1. Shared Theme Sync
const prefs = loadJSON(PREFS_KEY, {
  theme: document.documentElement.getAttribute('data-theme') || 'light'
});
const themeBtn = document.getElementById('themeToggleBtn');
function applyTheme(t, persist) {
  document.documentElement.setAttribute('data-theme', t);
  const mt = document.getElementById('metaThemeColor');
  if (mt) mt.setAttribute('content', t === 'dark' ? '#100e1c' : '#fdf9fc');
  const isDark = t === 'dark';
  themeBtn.textContent = isDark ? '☀️' : '🌙';
  const label = isDark ? '切換晴天模式' : '切換星空模式';
  themeBtn.title = label;
  themeBtn.setAttribute('aria-label', label);
  if (persist) {
    prefs.theme = t;
    saveJSON(PREFS_KEY, prefs);
  }
}
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next, true);
});
applyTheme(prefs.theme || 'light', false);

// 2. Subject Filter + "Only Unfinished" Toggle Persistence
const indexState = loadJSON(INDEX_KEY, { subject: 'all', onlyUnfinished: false });
const btns = document.querySelectorAll('.subj-btn');
const uncompletedBtn = document.getElementById('uncompletedBtn');
const allDoneBanner = document.getElementById('allDoneBanner');
const blocks = document.querySelectorAll('.subject-block[data-subj]:not([data-subj="other"])');
const emptyBlock = document.querySelector('.subject-block[data-subj="other"]');

function applyCardFilters() {
  const target = indexState.subject || 'all';
  const onlyUnfin = Boolean(indexState.onlyUnfinished);
  btns.forEach(b => b.classList.toggle('active', b.dataset.subj === target));
  if (uncompletedBtn) {
    uncompletedBtn.classList.toggle('active', onlyUnfin);
    uncompletedBtn.setAttribute('aria-pressed', onlyUnfin ? 'true' : 'false');
  }

  let visibleBlocks = 0;
  let visibleCards = 0;
  let matchedSubjectHasAnyCards = false;
  blocks.forEach(bl => {
    const subjectMatch = (target === 'all' || bl.dataset.subj === target);
    if (!subjectMatch) {
      bl.classList.add('hidden');
      return;
    }
    const cards = bl.querySelectorAll('.unit-card[data-unit-key]');
    if (cards.length > 0) matchedSubjectHasAnyCards = true;
    let blockVisibleCards = 0;
    cards.forEach(c => {
      const isDone = c.dataset.unitDone === '1';
      const showCard = !onlyUnfin || !isDone;
      c.classList.toggle('hidden', !showCard);
      if (showCard) blockVisibleCards++;
    });
    const showBlock = cards.length === 0 || blockVisibleCards > 0;
    bl.classList.toggle('hidden', !showBlock);
    if (showBlock) visibleBlocks++;
    visibleCards += blockVisibleCards;
  });
  emptyBlock.classList.toggle('hidden', (target !== 'all' && (visibleBlocks > 0 || matchedSubjectHasAnyCards)) || (onlyUnfin && matchedSubjectHasAnyCards));
  if (allDoneBanner) {
    allDoneBanner.classList.toggle('hidden', !(onlyUnfin && matchedSubjectHasAnyCards && visibleCards === 0));
  }
  if (typeof window.__syncCoverVideos === 'function') window.__syncCoverVideos();
}

function applySubject(target, persist) {
  indexState.subject = target;
  if (persist) saveJSON(INDEX_KEY, indexState);
  applyCardFilters();
}
btns.forEach(btn => btn.addEventListener('click', () => applySubject(btn.dataset.subj, true)));
if (uncompletedBtn) {
  uncompletedBtn.addEventListener('click', () => {
    indexState.onlyUnfinished = !indexState.onlyUnfinished;
    saveJSON(INDEX_KEY, indexState);
    applyCardFilters();
  });
}
applyCardFilters();

// 3b. Read-only Admin Flags (configured strictly via /admin — zero URL query hacks!)
function getAdminFlags() {
  try {
    const raw = localStorage.getItem(ADMIN_KEY);
    const cfg = raw ? JSON.parse(raw) : null;
    return {
      previewAllCodex: Boolean(cfg && cfg.previewAllCodex),
      showResumeStrip: Boolean(cfg && cfg.showResumeStrip)
    };
  } catch (e) {
    return { previewAllCodex: false, showResumeStrip: false };
  }
}
function isCodexPreviewEnabled() {
  return getAdminFlags().previewAllCodex;
}

// 3. Auto-read each unit's saved progress + permanent Pokédex unlocks + Resume Shortcut
function refreshUnitProgress() {
  const codexMap = loadCodexUnlocked();
  let resumeCandidate = null;

  document.querySelectorAll('[data-unit-key]').forEach((el, idx) => {
    const key = el.dataset.unitKey;
    const slot = el.querySelector('[data-progress-slot]');
    if (!key || !slot) return;
    let u = null;
    try {
      const raw = localStorage.getItem(key);
      if (raw) u = JSON.parse(raw);
    } catch (e) {}
    slot.classList.remove('done');
    const qTot = (u && u.quizTotal) || 8;
    const qAns = (u && typeof u.quizAnswered === 'number') ? u.quizAnswered : (u && u.quizPicks ? Object.keys(u.quizPicks).length : 0);
    const qScore = (u && typeof u.quizScore === 'number') ? u.quizScore : 0;
    const stickyUnlocked = isUnitUnlockedPersistent(key, u, qTot);
    el.dataset.unitDone = stickyUnlocked ? '1' : '0';

    if (stickyUnlocked) {
      const rec = codexMap[key] || loadCodexUnlocked()[key];
      const showScore = (qAns >= qTot && qTot > 0) ? qScore : (rec && typeof rec.bestScore === 'number' ? rec.bestScore : null);
      slot.textContent = (showScore !== null && showScore > 0)
        ? `🌟 已點亮夥伴 · 答對 ${showScore}/${qTot}`
        : '🌟 已點亮夥伴';
      slot.classList.add('done');
      return;
    }
    if (!u) {
      slot.textContent = '還沒翻過';
      return;
    }
    const seen = typeof u.storyScenesSeen === 'number' ? u.storyScenesSeen : 0;
    const sTotal = u.storyTotal || 4;
    const storyDone = Boolean(u.storyFinished) || (seen >= sTotal && sTotal > 0);
    const done = typeof u.stagesDone === 'number' ? u.stagesDone : (Array.isArray(u.stages) ? u.stages.filter(Boolean).length : 0);
    const total = u.stagesTotal || (Array.isArray(u.stages) ? u.stages.length : 3);

    let progLabel = '還沒翻過';
    let hasProgress = false;
    if (qAns > 0) {
      progLabel = `✏️ 題目完成 ${qAns}/${qTot}（答對 ${qScore}）`;
      hasProgress = true;
    } else if (storyDone || done >= total) {
      progLabel = `📖 故事看完 · 做完 ${qTot} 題收服夥伴`;
      hasProgress = true;
    } else if (seen > 0) {
      progLabel = `📖 翻到第 ${seen}/${sTotal} 幕`;
      hasProgress = true;
    } else if (done > 0) {
      progLabel = `✨ 玩到 ${done}/${total} · 做完 ${qTot} 題收服夥伴`;
      hasProgress = true;
    }
    slot.textContent = progLabel;

    if (hasProgress) {
      const ts = Number(u.updatedAt || u.lastSavedAt || 0);
      const cand = {
        href: el.getAttribute('href') || '#',
        title: (el.querySelector('h2') && el.querySelector('h2').textContent) || '',
        thumb: (el.querySelector('.unit-cover') && el.querySelector('.unit-cover').getAttribute('src')) || '',
        progLabel,
        ts,
        idx
      };
      if (!resumeCandidate || cand.ts > resumeCandidate.ts || (cand.ts === resumeCandidate.ts && cand.idx > resumeCandidate.idx)) {
        resumeCandidate = cand;
      }
    }
  });

  const resumeStrip = document.getElementById('resumeStrip');
  const allowResume = getAdminFlags().showResumeStrip;
  if (resumeStrip) {
    if (allowResume && resumeCandidate) {
      resumeStrip.href = resumeCandidate.href;
      const th = document.getElementById('resumeThumb');
      if (th) { th.src = resumeCandidate.thumb; th.alt = resumeCandidate.title; }
      const rk = document.getElementById('resumeKicker');
      if (rk) rk.textContent = `▶️ 接著上次繼續玩 · ${resumeCandidate.progLabel}`;
      const rt = document.getElementById('resumeTitle');
      if (rt) rt.textContent = resumeCandidate.title;
      resumeStrip.classList.remove('hidden');
    } else {
      resumeStrip.classList.add('hidden');
    }
  }

  applyCardFilters();
  renderHomePartyBar();
}

// Render Ultra-Compact 6-Slot Party Bar + Inline New-Catch Chips (0px extra row!)
function renderHomePartyBar() {
  const Catalog = window.PokedexCatalog;
  if (!Catalog) return;
  const total = Catalog.DEX_ORDER.length;
  const unlockedIds = Catalog.getUnlockedIds();
  const previewOn = Catalog.isPreviewAll();
  const party = Catalog.getDisplayParty();
  const unseenNew = Catalog.getUnseenNewIds();
  const unseenSet = new Set(unseenNew);

  const hallBtn = document.getElementById("openPokedexHallBtn");
  if (hallBtn) hallBtn.textContent = `⚡ 圖鑑大廳 (${total}) →`;

  const countEl = document.getElementById("codexCountPill");
  if (countEl) {
    countEl.textContent = previewOn
      ? `👁️ 預覽 ${total}/${total}`
      : (unlockedIds.length === total
          ? `🏆 ${total}/${total}`
          : `${unlockedIds.length}/${total}`);
  }

  const partySet = new Set(party);
  // Always surface up to 2 newest caught partners not already in the 6-slot team in the exact same row (0px extra height!)
  const recentExtra = typeof Catalog.getRecentCatches === "function"
    ? Catalog.getRecentCatches(party, 2)
    : unseenNew.filter(id => !partySet.has(id) && Catalog.DEX_DATA[id]).slice(0, 2);
  const hasNewSection = recentExtra.length > 0;

  const barTitleEl = document.getElementById("codexBarTitle");
  if (barTitleEl) {
    barTitleEl.innerHTML = hasNewSection
      ? '❤️ 同行夥伴<span class="codex-title-new-mob"> ｜ ✨ 新收錄</span>'
      : '❤️ 同行夥伴';
  }

  const grid = document.getElementById("codexPartyGrid");
  if (grid) {
    const slots = [];
    for (let i = 0; i < Catalog.MAX_PARTY; i++) {
      const id = party[i];
      if (id && Catalog.DEX_DATA[id]) {
        const d = Catalog.DEX_DATA[id];
        const col = (Catalog.TYPE_STYLE[d.types[0]] && Catalog.TYPE_STYLE[d.types[0]].bg) || "#ec4899";
        const isUnseen = unseenSet.has(id);
        slots.push(`
          <button type="button" class="party-chip filled${isUnseen ? " new-catch" : ""}" data-dex-id="${id}" data-name="${d.name}" style="--chip-col:${col}" title="${d.name}（${d.types.join(" / ")}）" aria-label="${d.name}">
            <span class="party-chip-av"><img src="${d.avatar}" alt="${d.name}" /></span>
            ${isUnseen ? '<span class="party-chip-new">NEW</span>' : ''}
          </button>
        `);
      } else {
        slots.push(`
          <a class="party-chip empty" href="pokedex.html" data-name="挑選夥伴" title="打開星光圖鑑大廳挑選同行夥伴" aria-label="挑選同行夥伴空位 ${i + 1}">
            <span class="party-chip-ball" aria-hidden="true">＋</span>
          </a>
        `);
      }
    }

    // Unified single row: latest caught partners sit right after the 6-slot team!
    if (recentExtra.length > 0) {
      slots.push('<span class="party-row-divider" aria-hidden="true"></span>');
      slots.push('<span class="codex-new-label">✨ 新收錄</span>');
      recentExtra.forEach(id => {
        const d = Catalog.DEX_DATA[id];
        const col = (Catalog.TYPE_STYLE[d.types[0]] && Catalog.TYPE_STYLE[d.types[0]].bg) || "#f59e0b";
        const isUnseen = unseenSet.has(id);
        slots.push(`
          <button type="button" class="party-chip filled new-catch" data-greet-id="${id}" data-name="${d.name}" style="--chip-col:${col}" title="新收錄！點我看看 ${d.name}" aria-label="新收錄 ${d.name}">
            <span class="party-chip-av"><img src="${d.avatar}" alt="${d.name}" /></span>
            ${isUnseen ? '<span class="party-chip-new">NEW</span>' : ''}
          </button>
        `);
      });
    }
    grid.classList.toggle("has-new", recentExtra.length > 0);
    grid.innerHTML = slots.join("");
  }
}
function syncExternalState() {
  const latestPrefs = loadJSON(PREFS_KEY, {});
  if (latestPrefs.theme === 'dark' || latestPrefs.theme === 'light') {
    applyTheme(latestPrefs.theme, false);
  }
  const latestIdx = loadJSON(INDEX_KEY, {});
  if (latestIdx.subject) applySubject(latestIdx.subject, false);
  refreshUnitProgress();
}
refreshUnitProgress();
window.addEventListener('pageshow', syncExternalState);
window.addEventListener('focus', syncExternalState);
window.addEventListener('storage', syncExternalState);

// 4b. Ambient Unit Cover Animations (viewport-gated, zero-flash fade-in, auto-paused when modal/tab hidden)
const setCoverVideosPaused = (function initCoverAnimations() {
  const vids = Array.from(document.querySelectorAll('.unit-cover-vid[data-src]'));
  if (!vids.length) return () => {};
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return () => {};

  const visibleSet = new Set();
  let modalPaused = false;

  const revealWhenPainted = (v) => {
    if (v.classList.contains('ready')) return;
    if (typeof v.requestVideoFrameCallback === 'function') {
      v.requestVideoFrameCallback(() => v.classList.add('ready'));
    } else {
      v.classList.add('ready');
    }
  };

  const startVid = (v) => {
    if (!v.getAttribute('src')) {
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.src = v.dataset.src;
      v.addEventListener('playing', () => revealWhenPainted(v), { once: true });
      v.addEventListener('error', () => { v.classList.remove('ready'); }, { once: true });
    }
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  };

  const syncPlayback = () => {
    const blocked = modalPaused || document.hidden;
    vids.forEach(v => {
      const cardHidden = Boolean(v.closest('.hidden'));
      if (!blocked && !cardHidden && visibleSet.has(v)) {
        startVid(v);
      } else if (!v.paused) {
        v.pause();
      }
    });
  };

  if (typeof IntersectionObserver !== 'undefined') {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(ent => {
        if (ent.isIntersecting) visibleSet.add(ent.target);
        else visibleSet.delete(ent.target);
      });
      syncPlayback();
    }, { threshold: 0.12 });
    vids.forEach(v => io.observe(v));
  } else {
    vids.forEach(v => visibleSet.add(v));
    syncPlayback();
  }

  document.addEventListener('visibilitychange', syncPlayback);
  window.__syncCoverVideos = syncPlayback;
  return (paused) => {
    modalPaused = Boolean(paused);
    syncPlayback();
  };
})();

// 5. Shared Interactive Starlight Pokédex Viewer (click any Party slot to open!)
const dexViewer = window.PokedexViewer && window.PokedexViewer.init({
  onOpen: () => setCoverVideosPaused(true),
  onClose: () => setCoverVideosPaused(false),
  onPartyChange: () => renderHomePartyBar()
});
const partyGridEl = document.getElementById("codexPartyGrid");
if (partyGridEl && dexViewer) {
  partyGridEl.addEventListener("click", (e) => {
    const greet = e.target.closest("[data-greet-id]");
    if (greet) {
      e.preventDefault();
      dexViewer.open(greet.dataset.greetId, { autoCheer: true });
      return;
    }
    const btn = e.target.closest("[data-dex-id]");
    if (!btn) return;
    e.preventDefault();
    dexViewer.open(btn.dataset.dexId);
  });
}
