/* ==========================================================================
   Starlight Rotom Pokédex Playground Controller (pokedex.html)
   Depends on: assets/js/pokedex/catalog.js, assets/js/pokedex/viewer.js
   ========================================================================== */
(function () {
  'use strict';

  const PREFS_KEY = 'el_prefs_v1';
  const Catalog = window.PokedexCatalog;
  const DEX_DATA = Catalog.DEX_DATA;
  const DEX_ORDER = Catalog.DEX_ORDER;
  const DEX_META = Catalog.DEX_META;
  const TYPE_STYLE = Catalog.TYPE_STYLE;

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
  function savePrefs(obj) {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(obj)); } catch (e) {}
  }

  // 1. Theme Sync
  const themeBtn = document.getElementById('themeToggleBtn');
  function applyTheme(t, persist) {
    document.documentElement.setAttribute('data-theme', t);
    const mt = document.getElementById('metaThemeColor');
    if (mt) mt.setAttribute('content', t === 'dark' ? '#0c1020' : '#f6f4fb');
    const isDark = t === 'dark';
    themeBtn.textContent = isDark ? '☀️' : '🌙';
    const label = isDark ? '切換晴天模式' : '切換星空模式';
    themeBtn.title = label;
    themeBtn.setAttribute('aria-label', label);
    if (persist) {
      const p = loadPrefs();
      p.theme = t;
      savePrefs(p);
    }
  }
  const initPrefs = loadPrefs();
  applyTheme(initPrefs.theme === 'dark' ? 'dark' : 'light', false);
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  });

  // 2. Playground Filter & Party Edit State
  const state = {
    mode: 'grid', // 'grid' | 'height'
    search: '',
    sort: 'order', // 'order' | 'recent' | 'no' | 'height'
    feat: 'all',   // 'all' | 'unlocked' | 'party' | 'legend' | 'mega' | 'shiny'
    type: 'all',
    partyEditing: false
  };

  const hallCountBadge = document.getElementById('hallCountBadge');
  const hallSubText = document.getElementById('hallSubText');
  const partyDockEl = document.getElementById('partyDock');
  const partyCountPill = document.getElementById('partyCountPill');
  const partySlotsEl = document.getElementById('partySlots');
  const partyEditBtn = document.getElementById('partyEditBtn');
  const typeFilterRow = document.getElementById('typeFilterRow');
  const featFilterRow = document.getElementById('featFilterRow');
  const searchInput = document.getElementById('dexSearchInput');
  const searchClear = document.getElementById('dexSearchClear');
  const sortSelect = document.getElementById('dexSortSelect');
  const resultSummary = document.getElementById('resultSummary');
  const resetFilterBtn = document.getElementById('resetFilterBtn');
  const dexGrid = document.getElementById('dexGrid');
  const heightArena = document.getElementById('heightArena');
  const heightRows = document.getElementById('heightRows');
  const surpriseBtn = document.getElementById('surpriseBtn');

  // 3. Init Shared Interactive Viewer
  const viewer = window.PokedexViewer.init({
    onPartyChange: () => {
      renderPartyDock();
      renderView();
    }
  });

  // 4. Build Official Pokémon Type Filter Pills dynamically
  function renderTypeFilters() {
    const types = Catalog.getAllPresentTypes();
    const chips = [
      `<span class="filter-label">🏷️ 屬性：</span>`,
      `<button type="button" class="type-pill${state.type === 'all' ? ' active' : ''}" data-type="all" style="--t-bg:#7c3aed">全部屬性</button>`
    ];
    types.forEach(t => {
      const st = TYPE_STYLE[t] || { bg: '#64748b', icon: '✦' };
      const act = state.type === t ? ' active' : '';
      chips.push(
        `<button type="button" class="type-pill${act}" data-type="${t}" style="--t-bg:${st.bg}">${st.icon} ${t}</button>`
      );
    });
    typeFilterRow.innerHTML = chips.join('');
  }

  function syncPartyEditUI() {
    if (partyDockEl) partyDockEl.classList.toggle('editing', state.partyEditing);
    if (partyEditBtn) {
      partyEditBtn.classList.toggle('active', state.partyEditing);
      partyEditBtn.setAttribute('aria-pressed', state.partyEditing ? 'true' : 'false');
      partyEditBtn.textContent = state.partyEditing ? '✓ 完成' : '⇅ 調整';
    }
  }

  // 5. Render Compact 6-Slot Trainer Party Dock (Drag-and-Drop + Hover/Edit ◀/▶ & ✕)
  function renderPartyDock() {
    const party = Catalog.getDisplayParty();
    partyCountPill.textContent = `${party.length} / ${Catalog.MAX_PARTY}`;
    if (!party.length && state.partyEditing) {
      state.partyEditing = false;
    }
    syncPartyEditUI();
    if (partyEditBtn) partyEditBtn.hidden = party.length === 0;

    const html = [];
    for (let i = 0; i < Catalog.MAX_PARTY; i++) {
      const id = party[i];
      if (id && DEX_DATA[id]) {
        const d = DEX_DATA[id];
        const mainType = d.types[0];
        const col = (TYPE_STYLE[mainType] && TYPE_STYLE[mainType].bg) || '#ec4899';
        html.push(`
          <div class="party-slot filled" draggable="true" role="button" tabindex="0" data-open-id="${id}" data-party-idx="${i}" style="--slot-col:${col}" title="${d.name}（點開欣賞・可拖曳調整順序）">
            <div class="party-av"><img src="${d.avatar}" alt="${d.name}" /></div>
            <span class="party-name">${d.name}</span>
            <div class="party-slot-actions">
              <button type="button" class="party-mv" data-move-from="${i}" data-move-to="${i - 1}" ${i === 0 ? 'disabled' : ''} title="往前移" aria-label="把 ${d.name} 往前移">◀</button>
              <button type="button" class="party-mv" data-move-from="${i}" data-move-to="${i + 1}" ${i === party.length - 1 ? 'disabled' : ''} title="往後移" aria-label="把 ${d.name} 往後移">▶</button>
            </div>
            <button type="button" class="party-rm" data-rm-party="${id}" title="移出同行隊伍" aria-label="移出 ${d.name}">✕</button>
          </div>
        `);
      } else {
        html.push(`
          <div class="party-slot empty" title="點下方卡片右上角 ♡ 加入同行隊伍">
            <div class="party-empty-ball" aria-hidden="true">＋</div>
            <span class="party-name">空位</span>
          </div>
        `);
      }
    }
    partySlotsEl.innerHTML = html.join('');
  }

  // 6. Filter + Sort Pipeline
  function getFilteredIds() {
    const q = state.search.trim().toLowerCase();
    const partySet = new Set(Catalog.getDisplayParty());
    const list = DEX_ORDER.filter(id => {
      const d = DEX_DATA[id];
      const m = DEX_META[id];
      const st = Catalog.getUnlockStatus(id);

      if (state.feat === 'unlocked' && !st.unlocked) return false;
      if (state.feat === 'party' && !partySet.has(id)) return false;
      if (state.feat === 'legend' && !m.isLegend) return false;
      if (state.feat === 'mega' && !m.hasMega) return false;
      if (state.feat === 'shiny' && !m.hasShiny) return false;

      if (state.type !== 'all' && !m.allTypes.includes(state.type)) return false;

      if (q) {
        const hay = `${d.name} ${d.en} ${d.no} ${d.cat} ${d.types.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === 'no') {
      list.sort((a, b) => DEX_META[a].noNum - DEX_META[b].noNum);
    } else if (state.sort === 'height') {
      list.sort((a, b) => DEX_META[b].heightM - DEX_META[a].heightM);
    } else if (state.sort === 'recent') {
      list.sort((a, b) => {
        const ta = Catalog.getUnlockTimestamp(a);
        const tb = Catalog.getUnlockTimestamp(b);
        if (ta !== tb) return tb - ta;
        const ua = Catalog.getUnlockStatus(a).unlocked ? 1 : 0;
        const ub = Catalog.getUnlockStatus(b).unlocked ? 1 : 0;
        if (ua !== ub) return ub - ua;
        return DEX_META[b].orderIdx - DEX_META[a].orderIdx;
      });
    } else {
      list.sort((a, b) => DEX_META[a].orderIdx - DEX_META[b].orderIdx);
    }
    return list;
  }

  // 7. Render Header Stats + Grid / Height Arena
  function renderHeaderStats() {
    const unlockedCount = Catalog.getUnlockedIds().length;
    const total = DEX_ORDER.length;
    const preview = Catalog.isPreviewAll();
    hallCountBadge.textContent = preview
      ? `👁️ 預覽開放 ${total} / ${total}`
      : `⭐ 已收服 ${unlockedCount} / ${total}`;
    hallSubText.textContent = preview
      ? '目前全圖鑑夥伴都已開放欣賞！點開轉動看招式、切異色與超級進化，也能挑 6 隻組隊同行喔！'
      : (unlockedCount === total
          ? '太厲害了！全部星光夥伴都已到齊，快來幫牠們換形態、比身高、挑選你的夢幻 6 隻隊伍吧！'
          : '點開已收服的夥伴就能自由轉動、換形態、放招式，還能挑選 6 隻最愛組隊同行喔！');
  }

  function renderView() {
    renderHeaderStats();
    const ids = getFilteredIds();
    viewer.setNavOrder(ids.length ? ids : DEX_ORDER);

    const isFiltered = Boolean(state.search.trim() || state.feat !== 'all' || state.type !== 'all');
    resetFilterBtn.classList.toggle('hidden', !isFiltered);
    resultSummary.textContent = isFiltered
      ? `找到 ${ids.length} / ${DEX_ORDER.length} 隻符合條件的寶可夢`
      : `星光樂園共有 ${DEX_ORDER.length} 隻寶可夢夥伴`;

    dexGrid.classList.toggle('hidden', state.mode !== 'grid');
    heightArena.classList.toggle('hidden', state.mode !== 'height');

    if (state.mode === 'grid') {
      renderGrid(ids);
    } else {
      renderHeightArena(ids);
    }
  }

  function renderGrid(ids) {
    if (!ids.length) {
      dexGrid.innerHTML = `
        <div class="dex-empty">
          <div style="font-size:2rem;">🔎</div>
          <p>沒有找到符合這些條件的寶可夢喔～試試看換個屬性或清掉搜尋字！</p>
          <button type="button" class="reset-filter-btn" id="emptyResetBtn">↺ 顯示全部寶可夢</button>
        </div>
      `;
      const btn = document.getElementById('emptyResetBtn');
      if (btn) btn.addEventListener('click', resetFilters);
      return;
    }

    const partySet = new Set(Catalog.getDisplayParty());
    const unseenNewSet = new Set(Catalog.getUnseenNewIds());
    dexGrid.innerHTML = ids.map(id => {
      const d = DEX_DATA[id];
      const m = DEX_META[id];
      const st = Catalog.getUnlockStatus(id);
      const mainType = d.types[0];
      const col = (TYPE_STYLE[mainType] && TYPE_STYLE[mainType].bg) || '#8b5cf6';
      const inParty = partySet.has(id);

      const typeHtml = d.types.map(t => {
        const ts = TYPE_STYLE[t] || { bg: '#64748b', icon: '' };
        return `<span class="pkm-type-chip" style="background:${ts.bg}">${ts.icon} ${t}</span>`;
      }).join('');

      const tags = [];
      if (st.unlocked) {
        if (unseenNewSet.has(id)) tags.push(`<span class="pkm-mini-tag new-catch">🆕 新夥伴</span>`);
        if (m.hasMega) tags.push(`<span class="pkm-mini-tag mega">⚡ 超級進化</span>`);
        if (m.hasShiny) tags.push(`<span class="pkm-mini-tag shiny">🌸 異色</span>`);
        if (m.formCount > 1 && !m.hasMega && !m.hasShiny) tags.push(`<span class="pkm-mini-tag">${m.formCount} 形態</span>`);
        if (m.isLegend) tags.push(`<span class="pkm-mini-tag legend">👑 傳說</span>`);
      } else {
        tags.push(`<span class="pkm-mini-tag">🔒 尚未遇見</span>`);
      }

      return `
        <article class="pkm-card ${st.unlocked ? 'unlocked' : 'locked'}" role="button" tabindex="0" data-open-id="${id}" style="--p-col:${col}">
          <div class="pkm-card-top">
            <span class="pkm-no">${d.no}</span>
            ${st.unlocked
              ? `<button type="button" class="pkm-heart${inParty ? ' active' : ''}" data-heart-id="${id}" title="${inParty ? '移出同行隊伍' : '加入同行隊伍'}" aria-label="${inParty ? '移出同行隊伍' : '加入同行隊伍'}">${inParty ? '❤️' : '♡'}</button>`
              : `<span class="pkm-heart locked-mark" aria-hidden="true">🔒</span>`}
          </div>
          <div class="pkm-portrait-wrap">
            <img src="${d.avatar}" alt="${st.unlocked ? d.name : '神秘寶可夢'}" loading="lazy" />
            ${st.unlocked ? '' : '<span class="pkm-sil-q" aria-hidden="true">？</span>'}
          </div>
          <h3 class="pkm-name">${st.unlocked ? d.name : '？？？'}</h3>
          <div class="pkm-en">${st.unlocked ? d.en : '點擊查看遇見線索'}</div>
          <div class="pkm-types">${typeHtml}</div>
          <div class="pkm-badges">${tags.join('')}</div>
        </article>
      `;
    }).join('');
  }

  function renderHeightArena(ids) {
    if (!ids.length) {
      heightRows.innerHTML = `<div class="dex-empty"><p>目前篩選沒有寶可夢可以排排站，點上方「重設篩選」看看全部夥伴吧！</p></div>`;
      return;
    }
    const sorted = ids.slice().sort((a, b) => DEX_META[b].heightM - DEX_META[a].heightM);
    const XIAOYU_H = 1.4;
    const maxH = Math.max(XIAOYU_H, ...sorted.map(id => DEX_META[id].heightM));
    const xiaoyuPct = (XIAOYU_H / maxH) * 100;

    const items = [];
    let insertedRef = false;
    sorted.forEach(id => {
      const h = DEX_META[id].heightM;
      if (!insertedRef && h < XIAOYU_H) {
        items.push({ isRef: true, h: XIAOYU_H });
        insertedRef = true;
      }
      items.push({ isRef: false, id, h });
    });
    if (!insertedRef) items.push({ isRef: true, h: XIAOYU_H });

    heightRows.innerHTML = items.map(it => {
      if (it.isRef) {
        return `
          <div class="height-row xiaoyu-ref">
            <div class="height-who">
              <img src="assets/avatar-xiaomei.jpg" alt="小語" />
              <span class="height-who-name">👧 小語（你！）</span>
            </div>
            <div class="height-track">
              <div class="height-bar" style="width:${xiaoyuPct.toFixed(1)}%"></div>
            </div>
            <div class="height-val">1.4 m</div>
          </div>
        `;
      }
      const d = DEX_DATA[it.id];
      const st = Catalog.getUnlockStatus(it.id);
      const col = (TYPE_STYLE[d.types[0]] && TYPE_STYLE[d.types[0]].bg) || '#8b5cf6';
      const pct = Math.max(4, (it.h / maxH) * 100);
      return `
        <div class="height-row" role="button" tabindex="0" data-open-id="${it.id}" style="--p-col:${col}">
          <div class="height-who${st.unlocked ? '' : ' locked'}">
            <img src="${d.avatar}" alt="${st.unlocked ? d.name : '神秘寶可夢'}" loading="lazy" />
            <span class="height-who-name">${st.unlocked ? d.name : '？？？'}</span>
          </div>
          <div class="height-track">
            <div class="height-bar" style="width:${pct.toFixed(1)}%"></div>
            <div class="height-xiaoyu-line" style="left:${xiaoyuPct.toFixed(1)}%" title="小語的身高 1.4 m"></div>
          </div>
          <div class="height-val">${it.h.toFixed(1)} m</div>
        </div>
      `;
    }).join('');
  }

  function resetFilters() {
    state.search = '';
    state.feat = 'all';
    state.type = 'all';
    searchInput.value = '';
    searchClear.classList.remove('show');
    featFilterRow.querySelectorAll('.feat-pill').forEach(b => b.classList.toggle('active', b.dataset.feat === 'all'));
    renderTypeFilters();
    renderView();
  }

  // 8. Wire Events
  if (partyEditBtn) {
    partyEditBtn.addEventListener('click', () => {
      state.partyEditing = !state.partyEditing;
      syncPartyEditUI();
      partyEditBtn.blur();
    });
  }

  document.querySelectorAll('.mode-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.mode = tab.dataset.mode;
      document.querySelectorAll('.mode-tab').forEach(t => {
        const act = t === tab;
        t.classList.toggle('active', act);
        t.setAttribute('aria-selected', act ? 'true' : 'false');
      });
      renderView();
    });
  });

  searchInput.addEventListener('input', () => {
    state.search = searchInput.value;
    searchClear.classList.toggle('show', state.search.length > 0);
    renderView();
  });
  searchClear.addEventListener('click', () => {
    state.search = '';
    searchInput.value = '';
    searchClear.classList.remove('show');
    searchInput.focus();
    renderView();
  });

  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderView();
  });

  featFilterRow.addEventListener('click', (e) => {
    const btn = e.target.closest('.feat-pill');
    if (!btn) return;
    state.feat = btn.dataset.feat;
    featFilterRow.querySelectorAll('.feat-pill').forEach(b => b.classList.toggle('active', b === btn));
    renderView();
  });

  typeFilterRow.addEventListener('click', (e) => {
    const btn = e.target.closest('.type-pill');
    if (!btn) return;
    state.type = btn.dataset.type;
    typeFilterRow.querySelectorAll('.type-pill').forEach(b => b.classList.toggle('active', b === btn));
    renderView();
  });

  resetFilterBtn.addEventListener('click', resetFilters);

  // Party Dock clicks (move ◀/▶, remove ✕, or open partner) + Drag-and-Drop Reorder
  function applyPartyMove(fromIdx, toIdx) {
    const res = Catalog.moveParty(fromIdx, toIdx);
    if (!res.ok) return;
    renderPartyDock();
    renderView();
    const moved = DEX_DATA[res.movedId];
    if (moved) {
      viewer.showToast(`已將 ${moved.name} 調整到同行第 ${toIdx + 1} 位！`);
    }
  }

  partySlotsEl.addEventListener('click', (e) => {
    const mv = e.target.closest('[data-move-from]');
    if (mv) {
      e.stopPropagation();
      applyPartyMove(Number(mv.dataset.moveFrom), Number(mv.dataset.moveTo));
      return;
    }
    const rm = e.target.closest('[data-rm-party]');
    if (rm) {
      e.stopPropagation();
      const id = rm.dataset.rmParty;
      const d = DEX_DATA[id];
      Catalog.removeFromParty(id);
      renderPartyDock();
      renderView();
      if (d) viewer.showToast(`已將 ${d.name} 放回星光牧場`);
      return;
    }
    const slot = e.target.closest('[data-open-id]');
    if (slot) viewer.open(slot.dataset.openId);
  });

  let dragFromIdx = -1;
  partySlotsEl.addEventListener('dragstart', (e) => {
    const slot = e.target.closest('.party-slot.filled');
    if (!slot) return;
    dragFromIdx = Number(slot.dataset.partyIdx);
    slot.classList.add('dragging');
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', String(dragFromIdx));
    }
  });
  partySlotsEl.addEventListener('dragover', (e) => {
    const slot = e.target.closest('.party-slot.filled');
    if (!slot || dragFromIdx < 0) return;
    e.preventDefault();
    partySlotsEl.querySelectorAll('.party-slot.drag-over').forEach(el => {
      if (el !== slot) el.classList.remove('drag-over');
    });
    if (Number(slot.dataset.partyIdx) !== dragFromIdx) slot.classList.add('drag-over');
  });
  partySlotsEl.addEventListener('dragleave', (e) => {
    const slot = e.target.closest('.party-slot.filled');
    if (slot && !slot.contains(e.relatedTarget)) slot.classList.remove('drag-over');
  });
  partySlotsEl.addEventListener('drop', (e) => {
    const slot = e.target.closest('.party-slot.filled');
    partySlotsEl.querySelectorAll('.party-slot.drag-over, .party-slot.dragging').forEach(el => {
      el.classList.remove('drag-over', 'dragging');
    });
    if (!slot || dragFromIdx < 0) return;
    e.preventDefault();
    const toIdx = Number(slot.dataset.partyIdx);
    const from = dragFromIdx;
    dragFromIdx = -1;
    if (from !== toIdx) applyPartyMove(from, toIdx);
  });
  partySlotsEl.addEventListener('dragend', () => {
    dragFromIdx = -1;
    partySlotsEl.querySelectorAll('.party-slot.drag-over, .party-slot.dragging').forEach(el => {
      el.classList.remove('drag-over', 'dragging');
    });
  });

  // Card Grid clicks (heart toggle or open viewer)
  dexGrid.addEventListener('click', (e) => {
    const heart = e.target.closest('[data-heart-id]');
    if (heart) {
      e.stopPropagation();
      const id = heart.dataset.heartId;
      const d = DEX_DATA[id];
      const res = Catalog.toggleParty(id);
      if (res.ok) {
        renderPartyDock();
        renderView();
        viewer.showToast(res.action === 'added'
          ? `❤️ ${d.name} 加入同行隊伍！（${res.party.length}/${Catalog.MAX_PARTY}）`
          : `已將 ${d.name} 放回星光牧場（${res.party.length}/${Catalog.MAX_PARTY}）`);
      } else if (res.reason === 'full') {
        viewer.showToast(`同行隊伍已滿 ${Catalog.MAX_PARTY} 隻！先點上方「⇅ 調整」移出一隻再加入喔～`);
      }
      return;
    }
    const card = e.target.closest('[data-open-id]');
    if (card) viewer.open(card.dataset.openId);
  });

  // Height Arena clicks
  heightRows.addEventListener('click', (e) => {
    const row = e.target.closest('[data-open-id]');
    if (row) viewer.open(row.dataset.openId);
  });

  // Keyboard Enter / Space accessibility on cards & party slots
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = e.target.closest('[data-open-id]');
    if (!target || e.target.closest('button')) return;
    e.preventDefault();
    viewer.open(target.dataset.openId);
  });

  // 🎲 Surprise Encounter!
  let lastSurpriseId = '';
  surpriseBtn.addEventListener('click', () => {
    const unlocked = Catalog.getUnlockedIds();
    if (!unlocked.length) {
      viewer.showToast('先去故事屋完成任何一話的 8 題挑戰，就能召喚第一位夥伴囉！');
      return;
    }
    surpriseBtn.classList.remove('shaking');
    void surpriseBtn.offsetWidth;
    surpriseBtn.classList.add('shaking');
    let pool = unlocked.length > 1 ? unlocked.filter(id => id !== lastSurpriseId) : unlocked;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    lastSurpriseId = pick;
    setTimeout(() => {
      viewer.open(pick, { autoCheer: true });
    }, 260);
  });

  // Cross-tab / bfcache live sync
  function syncAll() {
    const p = loadPrefs();
    if (p.theme === 'dark' || p.theme === 'light') applyTheme(p.theme, false);
    renderPartyDock();
    renderView();
  }
  window.addEventListener('pageshow', syncAll);
  window.addEventListener('focus', syncAll);
  window.addEventListener('storage', syncAll);

  // Initial render
  renderTypeFilters();
  renderPartyDock();
  renderView();

  // Support optional deep-link #pokemonId (e.g., pokedex.html#celebi)
  const hashId = (window.location.hash || '').replace(/^#/, '');
  if (hashId && DEX_DATA[hashId]) {
    setTimeout(() => viewer.open(hashId), 80);
  }
})();
