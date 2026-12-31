/* ==========================================================================
   Storyhouse Core: Storage, Theme & Permanent Codex Persistence (Layer 1)
   Subject-agnostic infrastructure. Zero subject conditionals.
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

  const KEYS = {
    PREFS: 'el_prefs_v1',
    CODEX: 'el_codex_unlocked_v1',
    INDEX: 'el_index_v1',
    ADMIN: 'el_admin_settings_v1'
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadJSON(key, fallback) {
    const base = deepClone(fallback || {});
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object')
        ? Object.assign(base, parsed)
        : base;
    } catch (e) {
      return base;
    }
  }

  function saveJSON(key, obj) {
    try {
      global.localStorage.setItem(key, JSON.stringify(obj));
    } catch (e) {}
  }

  function removeKey(key) {
    try {
      global.localStorage.removeItem(key);
    } catch (e) {}
  }

  function createUnitStore(unitKey, defaults, quizTotal) {
    const baseDefaults = deepClone(defaults);
    const expectedSchema = (baseDefaults && typeof baseDefaults.schemaVer === 'number' && baseDefaults.schemaVer > 0)
      ? baseDefaults.schemaVer
      : 0;
    let wasInvalidated = false;
    let state = deepClone(baseDefaults);
    try {
      const raw = global.localStorage.getItem(unitKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') {
          wasInvalidated = true;
        } else if (expectedSchema > 0 && parsed.schemaVer !== expectedSchema) {
          wasInvalidated = true;
        } else {
          state = Object.assign(deepClone(baseDefaults), parsed);
        }
      }
    } catch (e) {
      wasInvalidated = true;
    }

    // Bidirectional sync with permanent monotonic Pokédex store (preserved across schema invalidation!)
    try {
      const codexMap = loadJSON(KEYS.CODEX, {});
      if (codexMap[unitKey] && codexMap[unitKey].unlocked) {
        state.partnerUnlocked = true;
      }
    } catch (e) {}

    if (wasInvalidated) {
      saveJSON(unitKey, state);
    }

    function syncPermanentCodex(ansCount, score) {
      if (quizTotal > 0 && ansCount >= quizTotal) {
        state.partnerUnlocked = true;
        const codexMap = loadJSON(KEYS.CODEX, {});
        const prev = codexMap[unitKey] || {};
        codexMap[unitKey] = {
          unlocked: true,
          bestScore: Math.max(prev.bestScore || 0, score),
          quizTotal: quizTotal,
          unlockedAt: prev.unlockedAt || new Date().toISOString()
        };
        saveJSON(KEYS.CODEX, codexMap);
      }
    }

    function save() {
      saveJSON(unitKey, state);
    }

    function resetPreservingCodex() {
      const keepUnlocked = Boolean(state.partnerUnlocked);
      removeKey(unitKey);
      Object.keys(state).forEach(k => delete state[k]);
      Object.assign(state, deepClone(baseDefaults));
      state.partnerUnlocked = keepUnlocked;
      if (keepUnlocked) save();
      return state;
    }

    return {
      state: state,
      wasInvalidated: wasInvalidated,
      save: save,
      syncPermanentCodex: syncPermanentCodex,
      resetPreservingCodex: resetPreservingCodex
    };
  }

  function initThemeSync(themeBtn, metaColors) {
    const reducedMotionDefault = Boolean(
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    const prefs = loadJSON(KEYS.PREFS, {
      theme: document.documentElement.getAttribute('data-theme') || 'light',
      liveAnim: !reducedMotionDefault
    });

    function isDark() {
      return document.documentElement.getAttribute('data-theme') === 'dark';
    }

    function applyTheme(t, persist) {
      document.documentElement.setAttribute('data-theme', t);
      const mt = document.getElementById('metaThemeColor');
      if (mt && metaColors) {
        mt.setAttribute('content', t === 'dark' ? metaColors.dark : metaColors.light);
      }
      if (themeBtn) {
        themeBtn.textContent = t === 'dark' ? '☀️ 晴天' : '🌙 星空';
      }
      if (persist) {
        prefs.theme = t;
        saveJSON(KEYS.PREFS, prefs);
      }
    }

    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(isDark() ? 'light' : 'dark', true);
        themeBtn.blur();
      });
    }

    applyTheme(prefs.theme || 'light', false);
    return {
      prefs: prefs,
      isDark: isDark,
      applyTheme: applyTheme,
      savePrefs: function () { saveJSON(KEYS.PREFS, prefs); }
    };
  }

  SH.storage = {
    KEYS: KEYS,
    loadJSON: loadJSON,
    saveJSON: saveJSON,
    removeKey: removeKey,
    createUnitStore: createUnitStore,
    initThemeSync: initThemeSync
  };
})(window);
