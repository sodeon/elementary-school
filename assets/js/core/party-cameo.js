/* ==========================================================================
   Storyhouse Core: Party Pokémon Cameo & Cheer System (Layer 1)
   Reads Xiaoyu's 6-slot Party (el_pokedex_party_v1) + permanent unlocks
   (el_codex_unlocked_v1) to bring her chosen squad into lessons:
     1. Compact Squad Bar on Quiz Gate (出征) & Summary (歡呼歡迎新夥伴)
     2. Zero-layout-shift floating Cheer Toast on Streaks, Advanced Clears,
        and Comeback Retries (click to hop & sparkle; 60fps GPU transform!)
   100% offline file:// compatible, zero WebGL, silent when party is empty.
   ========================================================================== */
(function (global) {
  'use strict';

  const PARTY_KEY = 'el_pokedex_party_v1';
  const CODEX_KEY = 'el_codex_unlocked_v1';
  const ADMIN_KEY = 'el_admin_settings_v1';
  const MAX_PARTY = 6;

  // Lightweight self-contained roster metadata + authentic character cheer lines
  const ROSTER = {
    arceus: {
      name: '阿爾宙斯', av: 'assets/avatar-arceus.jpg', col: '#d97706', unitKey: 'el_unit_math_fractions_v1',
      streak: ['創世星光閃耀！這份思考像石板一樣清澈無瑕！', '節奏穩健又精準，制裁光礫為你喝采！'],
      adv: ['連進階難題都被你一眼看穿，不愧是星光小探險家！'],
      comeback: ['跌倒後再站起來的光芒最耀眼，做得太棒了！']
    },
    mew: {
      name: '夢幻', av: 'assets/avatar-mew.jpg', col: '#ec4899', unitKey: 'el_unit_math_fraction_ops_v1',
      streak: ['咪嗚～♪ 你連對的樣子像在空中翻跟斗一樣輕盈！', '咪嗚！好聰明喔，我都要幫你轉圈圈拍手了！'],
      adv: ['哇～這麼難的進階關卡也被你瞬間解開啦！咪嗚！'],
      comeback: ['耶！換個題目立刻破解，我就知道小語一定行！']
    },
    rayquaza: {
      name: '烈空座', av: 'assets/avatar-rayquaza.jpg', col: '#10b981', unitKey: 'el_unit_math_fraction_ops_v1',
      streak: ['如畫龍點睛般俐落！天空之巔為你的連勝喝采！', '氣勢正旺！一路衝破雲霄吧，小語！'],
      adv: ['漂亮！這道進階挑戰在你的銳利眼光前毫無懸念！'],
      comeback: ['絕不退縮、當場逆轉——這才是王者的風範！']
    },
    lucario: {
      name: '路卡利歐', av: 'assets/avatar-lucario.jpg', col: '#2563eb', unitKey: 'el_unit_math_four_ops_v1',
      streak: ['我感應到你越來越清晰的波導了！這波連勝超帥！', '波導完全同步！思考節奏分毫不差！'],
      adv: ['直覺與邏輯完美合一，進階挑戰一擊必中！'],
      comeback: ['沉住氣重新檢視就立刻反超，你的波導更強了！']
    },
    gardevoir: {
      name: '沙奈朵', av: 'assets/avatar-gardevoir.jpg', col: '#ec4899', unitKey: 'el_unit_math_four_ops_v1',
      streak: ['好優雅的解法呢！溫柔的月亮之力為你加油喔 ✨', '每一步都細心又準確，看你解題真讓人安心！'],
      adv: ['這麼 tricky 的進階題也從容過關，太了不起了！'],
      comeback: ['沒放棄的你閃閃發光，我一直在旁邊守護你喔！']
    },
    latias: {
      name: '拉帝亞斯', av: 'assets/avatar-latias.jpg', col: '#f43f5e', unitKey: 'el_unit_math_four_ops_v1',
      streak: ['哇咿～你的答題速度比我超音速滑翔還快耶！', '好棒好棒！我的心靈感應收到滿滿自信囉！'],
      adv: ['太神啦！進階關卡也被你帥氣拿下！'],
      comeback: ['嘿嘿，重新出發立刻答對，給你一個大擁抱！']
    },
    togekiss: {
      name: '波克基斯', av: 'assets/avatar-togekiss.jpg', col: '#38bdf8', unitKey: 'el_unit_math_four_ops_v1',
      streak: ['滿滿的幸運與祝福飛向你！繼續保持這個好手感 ✨', '天恩降臨！你已經抓到最關鍵的訣竅囉！'],
      adv: ['超漂亮！這題進階挑戰完全難不倒你呢！'],
      comeback: ['太好了！微笑再挑戰一次就成功逆轉囉！']
    },
    zygarde: {
      name: '超級基格爾德', av: 'assets/avatar-megazygarde.jpg', col: '#10b981', unitKey: 'el_unit_math_decimals_v1',
      streak: ['核心細胞 100% 同步！秩序與精準度無可挑剔！', '連勝達成，你的細心正守護著整座舞台的平衡！'],
      adv: ['進階關卡突破！展現出完全體等級的洞察力！'],
      comeback: ['修正誤差後立刻命中核心——這就是最強的進化！']
    },
    miraidon: {
      name: '密勒頓', av: 'assets/avatar-miraidon.jpg', col: '#6366f1', unitKey: 'el_unit_math_decimals_v1',
      streak: ['強子引擎全速運轉！這波連勝比閃電猛衝還俐落 ⚡', '阿嘎斯！能量條瞬間充到 100% 啦！'],
      adv: ['極速破解進階挑戰！帕底亞未來之星就是你！'],
      comeback: ['重新點火、全速衝刺——完美逆轉得分！']
    },
    ogerpon: {
      name: '厄鬼椪', av: 'assets/avatar-ogerpon.jpg', col: '#14b8a6', unitKey: 'el_unit_math_charts_v1',
      streak: ['啵霓～！換上面具幫你跳一段慶祝舞 🎭', '哇塞好厲害！小語解題的樣子超有精神！'],
      adv: ['啵霓！！連進階大關都被你一棒敲破啦！'],
      comeback: ['嘿咻！再試一次就成功，給你滿滿碧草好運！']
    },
    kyogre: {
      name: '蓋歐卡', av: 'assets/avatar-kyogre.jpg', col: '#0284c7', unitKey: 'el_unit_math_charts_v1',
      streak: ['如深海巨浪般勢不可擋！漂亮拿下連勝 🌊', '這股專注力簡直像根源波動一樣震撼！'],
      adv: ['進階題也穩穩過關，整片海洋都在為你歡呼！'],
      comeback: ['風浪過後更顯從容，這記漂亮反擊太帥了！']
    },
    dragonite: {
      name: '快龍', av: 'assets/avatar-dragonite.jpg', col: '#f59e0b', unitKey: 'el_unit_math_charts_v1',
      streak: ['耶～我繞地球飛一圈回來，你又連續答對啦！', '神速過關！溫柔又聰明的小語最棒了！'],
      adv: ['超讚！這道進階難題都被你穩穩接住了！'],
      comeback: ['太棒了！再接再厲馬上成功，我們擊掌！']
    },
    diancie: {
      name: '蒂安希', av: 'assets/avatar-diancie.jpg', col: '#ec4899', unitKey: 'el_unit_triangles_v1',
      streak: ['像鑽石風暴一樣閃閃發亮！這波連勝太美了 💎', '每一道題都被你雕琢得像粉紅水晶般完美！'],
      adv: ['魔法鏡折射出最耀眼的光芒——進階題完美過關！'],
      comeback: ['經過細心打磨後綻放光芒，這一次答得真漂亮！']
    },
    metagross: {
      name: '巨金怪', av: 'assets/avatar-metagross.jpg', col: '#0284c7', unitKey: 'el_unit_triangles_v1',
      streak: ['四顆超級大腦驗算完畢：你的思考 100% 精準！', '計算流暢度突破極限，繼續推進下一關！'],
      adv: ['進階挑戰解析成功！邏輯結構完全無懈可擊！'],
      comeback: ['迅速修正參數、當場逆轉答對——效率滿分！']
    },
    latios: {
      name: '拉帝歐斯', av: 'assets/avatar-latios.jpg', col: '#3b82f6', unitKey: 'el_unit_zh_rhetoric_v1',
      streak: ['潔淨光芒般清澈的判斷！這波連勝帥呆了 ✨', '心靈感應確認：你已經完全抓到重點了！'],
      adv: ['連進階挑戰都能從容看穿，速度與精準兼備！'],
      comeback: ['冷靜調整方向就瞬間命中目標，幹得好！']
    },
    gengar: {
      name: '耿鬼', av: 'assets/avatar-gengar.jpg', col: '#9333ea', unitKey: 'el_unit_zh_words_v1',
      streak: ['嘻嘻嘻～原本想偷藏個陷阱，結果全被你識破啦 👻', '厲害耶小語！連我的影子球都追不上你的連勝！'],
      adv: ['哇哈哈！這麼狡猾的進階題也被你抓到破綻了！'],
      comeback: ['嘻嘻，第二次絕對不上當——漂亮的反殺！']
    },
    mewtwo: {
      name: '超夢', av: 'assets/avatar-mewtwo.jpg', col: '#6366f1', unitKey: 'el_unit_zh_sentences_v1',
      streak: ['這份思考精度，連我都認可。繼續保持。', '念力級的專注力——你的判斷十分俐落。'],
      adv: ['能在進階考驗中一眼看穿關鍵，實力不容小覷。'],
      comeback: ['從錯誤中瞬間校正並反擊，這才是真正的成長。']
    },
    celebi: {
      name: '時拉比', av: 'assets/avatar-celebi.jpg', col: '#16a34a', unitKey: 'el_unit_zh_reading_v1',
      streak: ['吡咿～我穿越時間看過未來，你接下來也會超順利 🌿', '森林星光灑滿筆記本！小語的連勝太閃亮啦！'],
      adv: ['太厲害了！這道進階挑戰像魔法葉一樣百發百中！'],
      comeback: ['倒轉時間再試一次就成功啦！送你一朵櫻花星光 🌸']
    }
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function isPreviewAll() {
    const cfg = loadJSON(ADMIN_KEY, null);
    return Boolean(cfg && cfg.previewAllCodex);
  }

  function getEarnedIds() {
    const codex = loadJSON(CODEX_KEY, {});
    return Object.keys(ROSTER).filter(function (id) {
      const uk = ROSTER[id].unitKey;
      return Boolean(codex && codex[uk] && codex[uk].unlocked);
    });
  }

  function getActiveParty() {
    if (global.PokedexCatalog && typeof global.PokedexCatalog.getDisplayParty === 'function') {
      return global.PokedexCatalog.getDisplayParty().filter(function (id) { return Boolean(ROSTER[id]); });
    }
    const preview = isPreviewAll();
    const earned = getEarnedIds();
    const earnedSet = new Set(earned);
    const saved = loadJSON(PARTY_KEY, null);
    if (Array.isArray(saved)) {
      const valid = [];
      saved.forEach(function (id) {
        if (ROSTER[id] && !valid.includes(id) && valid.length < MAX_PARTY) {
          if (preview || earnedSet.has(id)) valid.push(id);
        }
      });
      return valid;
    }
    if (earned.length > 0) return earned.slice(-MAX_PARTY).reverse();
    if (preview) return ['rayquaza', 'arceus', 'mewtwo', 'celebi', 'diancie', 'gengar'];
    return [];
  }

  // Inject self-contained lightweight GPU-composited CSS once
  let cssInjected = false;
  function ensureStyles() {
    if (cssInjected) return;
    cssInjected = true;
    const style = document.createElement('style');
    style.id = 'partyCameoStyles';
    style.textContent =
      '.party-cameo-strip{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 4px;padding:7px 11px;border-radius:14px;border:1.5px dashed var(--line);background:color-mix(in srgb,var(--primary-soft) 55%,var(--card));}' +
      '.party-cameo-label{font-size:0.78rem;font-weight:900;color:var(--ink);white-space:nowrap;}' +
      '.party-cameo-avs{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}' +
      '.party-cameo-av{position:relative;width:32px;height:32px;border-radius:50%;padding:2px;background:linear-gradient(135deg,var(--pc-col,#ec4899),#fbbf24);flex-shrink:0;transition:transform 0.16s ease;}' +
      '.party-cameo-av.is-leader{box-shadow:0 0 0 2px #f59e0b;}' +
      '.party-cameo-av img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:#fff;}' +
      '.party-cameo-crown{position:absolute;top:-7px;left:50%;transform:translateX(-50%);font-size:0.62rem;line-height:1;pointer-events:none;}' +
      '.party-cameo-strip.celebrate .party-cameo-av{animation:cameoHop 0.72s cubic-bezier(0.22,1,0.36,1) calc(var(--i,0) * 0.08s) 2;}' +
      '@keyframes cameoHop{0%,100%{transform:translate3d(0,0,0);}45%{transform:translate3d(0,-7px,0) scale(1.08);}}' +
      '.party-cameo-toast{position:fixed;right:14px;bottom:58px;z-index:92;max-width:min(360px,calc(100vw - 24px));display:flex;align-items:center;gap:10px;padding:9px 13px 9px 10px;border-radius:18px;border:2px solid var(--pc-col,#ec4899);background:var(--card);color:var(--ink);box-shadow:0 14px 32px rgba(15,23,42,0.28);cursor:pointer;opacity:0;transform:translate3d(0,18px,0) scale(0.95);pointer-events:none;transition:opacity 0.24s ease,transform 0.28s cubic-bezier(0.22,1,0.36,1);}' +
      '.party-cameo-toast.show{opacity:1;transform:translate3d(0,0,0) scale(1);pointer-events:auto;}' +
      '.party-cameo-toast.hop{transform:translate3d(0,-6px,0) scale(1.03);}' +
      '.party-cameo-toast-av{position:relative;width:44px;height:44px;border-radius:50%;padding:2px;background:linear-gradient(135deg,var(--pc-col,#ec4899),#fbbf24);flex-shrink:0;}' +
      '.party-cameo-toast-av img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:#fff;}' +
      '.party-cameo-toast-body{min-width:0;flex:1;}' +
      '.party-cameo-toast-who{font-size:0.74rem;font-weight:900;color:var(--pc-col,var(--primary));display:flex;align-items:center;gap:4px;margin-bottom:2px;}' +
      '.party-cameo-toast-msg{font-size:0.84rem;font-weight:800;line-height:1.38;color:var(--ink);}' +
      '@media (max-width:759px){.party-cameo-toast{left:10px;right:10px;bottom:calc(56px + env(safe-area-inset-bottom,0px));max-width:none;padding:7px 11px 7px 8px;}.party-cameo-toast-av{width:38px;height:38px;}.party-cameo-toast-msg{font-size:0.80rem;}.party-cameo-strip{padding:5px 8px;gap:6px;}.party-cameo-av{width:28px;height:28px;}}' +
      '@media (prefers-reduced-motion:reduce){.party-cameo-strip.celebrate .party-cameo-av{animation:none !important;}.party-cameo-toast{transition:opacity 0.12s ease;}}';
    document.head.appendChild(style);
  }

  let toastEl = null;
  let hideTimer = 0;
  let rotateCursor = 0;

  function ensureToast() {
    ensureStyles();
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'party-cameo-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.addEventListener('click', function () {
        toastEl.classList.add('hop');
        setTimeout(function () {
          if (toastEl) toastEl.classList.remove('hop');
        }, 260);
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(hideToast, 900);
      });
      document.body.appendChild(toastEl);
    }
    return toastEl;
  }

  function hideToast() {
    if (toastEl) toastEl.classList.remove('show');
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = 0; }
  }

  function pickSpeaker(party, preferLeader) {
    if (!party.length) return null;
    if (preferLeader) return { id: party[0], isLeader: true };
    const idx = rotateCursor % party.length;
    rotateCursor++;
    return { id: party[idx], isLeader: idx === 0 };
  }

  /**
   * Show a floating cheer cameo from Xiaoyu's active 6-Pokémon Party.
   * @param {'streak'|'adv'|'comeback'} reason
   */
  function cheer(reason) {
    const party = getActiveParty();
    if (!party.length) return false;
    const speaker = pickSpeaker(party, reason === 'adv');
    if (!speaker) return false;
    const info = ROSTER[speaker.id];
    if (!info) return false;

    const pool = info[reason] || info.streak;
    const line = pool[Math.floor(Math.random() * pool.length)];
    const tag = reason === 'comeback'
      ? '🔄 逆轉應援'
      : (reason === 'adv' ? '⚡ 進階喝采' : '✨ 連勝應援');

    const el = ensureToast();
    el.style.setProperty('--pc-col', info.col);
    el.innerHTML =
      '<div class="party-cameo-toast-av"><img src="' + info.av + '" alt="' + info.name + '" /></div>' +
      '<div class="party-cameo-toast-body">' +
        '<div class="party-cameo-toast-who">' + (speaker.isLeader ? '👑 隊長 ' : '❤️ ') + info.name + ' · ' + tag + '</div>' +
        '<div class="party-cameo-toast-msg">「' + line + '」</div>' +
      '</div>';

    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(hideToast, 3400);
    return true;
  }

  /**
   * Render compact Party Squad Bar HTML for Quiz Gate (出征) or Summary (慶功).
   * Returns empty string when party is empty (graceful silence!).
   */
  function renderSquadStrip(mode) {
    const party = getActiveParty();
    if (!party.length) return '';
    ensureStyles();
    const leader = ROSTER[party[0]];
    const label = mode === 'summary'
      ? '🎊 ' + leader.name + ' 與同行夥伴一起為你歡呼！'
      : '❤️ ' + leader.name + ' 率領同行小隊陪你出征：';
    const avs = party.map(function (id, i) {
      const p = ROSTER[id];
      return '<span class="party-cameo-av' + (i === 0 ? ' is-leader' : '') + '" style="--pc-col:' + p.col + ';--i:' + i + '" title="' + (i === 0 ? '👑 隊長 ' : '') + p.name + '">' +
        (i === 0 ? '<span class="party-cameo-crown" aria-hidden="true">👑</span>' : '') +
        '<img src="' + p.av + '" alt="' + p.name + '" />' +
      '</span>';
    }).join('');
    return '<div class="party-cameo-strip' + (mode === 'summary' ? ' celebrate' : '') + '">' +
      '<span class="party-cameo-label">' + label + '</span>' +
      '<span class="party-cameo-avs">' + avs + '</span>' +
    '</div>';
  }

  global.StoryhousePartyCameo = {
    getActiveParty: getActiveParty,
    cheer: cheer,
    hide: hideToast,
    renderSquadStrip: renderSquadStrip
  };
})(window);
