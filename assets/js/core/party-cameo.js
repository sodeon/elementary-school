/* ==========================================================================
   Storyhouse Core: Party Pokémon Cameo & Cheer System (Layer 1)
   Reads Xiaoyu's 6-slot Party (el_pokedex_party_v1) + permanent unlocks
   (el_codex_unlocked_v1) to bring her chosen squad into lessons:
     - Compact Squad Bar on Quiz Gate & Summary (no captain hierarchy)
     - 3 Comic Speech-Bubble Cameo Styles (viewport-clamped, zero overflow):
         Style 1: Card-Edge Peeker + hand-drawn SVG comic tail
         Style 2: Edge Peek-in Comic Strip (side gutter on wide desktop, slim comic strip on compact/mobile)
         Style 4: Duo Banter Relay (2 Party Pokémon trading lines on rare big moments!)
     - Surprise Pacing Engine: per-unit budget + cooldown + probability so
       every appearance feels genuinely surprising rather than predictable.
   100% offline file:// compatible, zero WebGL, silent when party is empty.
   ========================================================================== */
(function (global) {
  'use strict';

  const PARTY_KEY = 'el_pokedex_party_v1';
  const CODEX_KEY = 'el_codex_unlocked_v1';
  const ADMIN_KEY = 'el_admin_settings_v1';
  const MAX_PARTY = 6;

  // Lightweight self-contained roster metadata + authentic character lines
  const ROSTER = {
    arceus: {
      name: '阿爾宙斯', av: 'assets/avatar-arceus.jpg', col: '#d97706', unitKey: 'el_unit_math_fractions_v1',
      story: ['星光石板正在記錄你的發現，這段思路很清澈喔！'],
      streak: ['創世星光閃耀！這份思考像石板一樣清澈無瑕！', '節奏穩健又精準，制裁光礫為你喝采！'],
      adv: ['連進階難題都被你一眼看穿，不愧是星光小探險家！'],
      comeback: ['跌倒後再站起來的光芒最耀眼，做得太棒了！'],
      duo1: '這道進階考驗，小語一眼就看透了！',
      duo2: '沒錯，星光都在為這份專注力喝采 ✨'
    },
    mew: {
      name: '夢幻', av: 'assets/avatar-mew.jpg', col: '#ec4899', unitKey: 'el_unit_math_fraction_ops_v1',
      story: ['咪嗚～♪ 我剛偷偷飄過來看，你已經抓到關鍵囉！'],
      streak: ['咪嗚～♪ 你連對的樣子像在空中翻跟斗一樣輕盈！', '咪嗚！好聰明喔，我都要幫你轉圈圈拍手了！'],
      adv: ['哇～這麼難的進階關卡也被你瞬間解開啦！咪嗚！'],
      comeback: ['耶！換個題目立刻破解，我就知道小語一定行！'],
      duo1: '咪嗚～超厲害的啦，這題直接秒解！',
      duo2: '咪嗚！我也翻個跟斗幫你拍拍手 ✨'
    },
    rayquaza: {
      name: '烈空座', av: 'assets/avatar-rayquaza.jpg', col: '#10b981', unitKey: 'el_unit_math_fraction_ops_v1',
      story: ['從雲端俯瞰全局——小語，你把重點看得很透徹！'],
      streak: ['如畫龍點睛般俐落！天空之巔為你的連勝喝采！', '氣勢正旺！一路衝破雲霄吧，小語！'],
      adv: ['漂亮！這道進階挑戰在你的銳利眼光前毫無懸念！'],
      comeback: ['絕不退縮、當場逆轉——這才是真本事！'],
      duo1: '漂亮的一擊！天空之巔為你喝采！',
      duo2: '這股氣勢太帥了，一路衝破雲霄吧！'
    },
    lucario: {
      name: '路卡利歐', av: 'assets/avatar-lucario.jpg', col: '#2563eb', unitKey: 'el_unit_math_four_ops_v1',
      story: ['我感應到你的波導亮起來了——剛剛那個發現很關鍵！'],
      streak: ['我感應到你越來越清晰的波導了！這波連勝超帥！', '波導完全同步！思考節奏分毫不差！'],
      adv: ['直覺與邏輯完美合一，進階挑戰一擊必中！'],
      comeback: ['沉住氣重新檢視就立刻反超，你的波導更強了！'],
      duo1: '波導完全同步！這步判斷太俐落了！',
      duo2: '直覺跟細心都在線，超強的啦！'
    },
    gardevoir: {
      name: '沙奈朵', av: 'assets/avatar-gardevoir.jpg', col: '#ec4899', unitKey: 'el_unit_math_four_ops_v1',
      story: ['看你一步步把線索連起來，真的好優雅呢 ✨'],
      streak: ['好優雅的解法呢！溫柔的月亮之力為你加油喔 ✨', '每一步都細心又準確，看你解題真讓人安心！'],
      adv: ['這麼 tricky 的進階題也從容過關，太了不起了！'],
      comeback: ['沒放棄的你閃閃發光，我一直在旁邊守護你喔！'],
      duo1: '好從容的解法，看小語解題真讓人安心 ✨',
      duo2: '月亮之力滿滿祝福送給你喔！'
    },
    latias: {
      name: '拉帝亞斯', av: 'assets/avatar-latias.jpg', col: '#f43f5e', unitKey: 'el_unit_math_four_ops_v1',
      story: ['哇咿～我滑翔過來偷看一眼，小語學得超快的耶！'],
      streak: ['哇咿～你的答題速度比我超音速滑翔還快耶！', '好棒好棒！我的心靈感應收到滿滿自信囉！'],
      adv: ['太神啦！進階關卡也被你帥氣拿下！'],
      comeback: ['嘿嘿，重新出發立刻答對，給你一個大擁抱！'],
      duo1: '哇咿～比我超音速滑翔還俐落！',
      duo2: '心靈感應收到滿滿自信，太棒啦！'
    },
    togekiss: {
      name: '波克基斯', av: 'assets/avatar-togekiss.jpg', col: '#0284c7', unitKey: 'el_unit_math_four_ops_v1',
      story: ['送上一陣幸運微風 ✨ 小語剛才抓到超棒的靈感喔！'],
      streak: ['滿滿的幸運與祝福飛向你！繼續保持這個好手感 ✨', '天恩降臨！你已經抓到最關鍵的訣竅囉！'],
      adv: ['超漂亮！這題進階挑戰完全難不倒你呢！'],
      comeback: ['太好了！微笑再挑戰一次就成功逆轉囉！'],
      duo1: '天恩降臨！這題答得真漂亮 ✨',
      duo2: '滿滿幸運微風吹向小語，繼續保持！'
    },
    zygarde: {
      name: '超級基格爾德', av: 'assets/avatar-megazygarde.jpg', col: '#10b981', unitKey: 'el_unit_math_decimals_v1',
      story: ['核心細胞同步確認：這段規律你已經完全掌握了！'],
      streak: ['核心細胞 100% 同步！秩序與精準度無可挑剔！', '連勝達成，你的細心正守護著整座舞台的平衡！'],
      adv: ['進階關卡突破！展現出完全體等級的洞察力！'],
      comeback: ['修正誤差後立刻命中核心——這就是最強的進化！'],
      duo1: '核心細胞 100% 同步！完全體級的洞察力！',
      duo2: '秩序與精準度無可挑剔，太強了！'
    },
    miraidon: {
      name: '密勒頓', av: 'assets/avatar-miraidon.jpg', col: '#6366f1', unitKey: 'el_unit_math_decimals_v1',
      story: ['阿嘎斯 ⚡ 你的思考馬力全開了耶，好快！'],
      streak: ['強子引擎全速運轉！這波連勝比閃電猛衝還俐落 ⚡', '阿嘎斯！能量條瞬間充到 100% 啦！'],
      adv: ['極速破解進階挑戰！帕底亞未來之星就是你！'],
      comeback: ['重新點火、全速衝刺——完美逆轉得分！'],
      duo1: '強子引擎全開！比閃電猛衝還快 ⚡',
      duo2: '阿嘎斯！能量條直接衝到 100% 啦！'
    },
    ogerpon: {
      name: '厄鬼椪', av: 'assets/avatar-ogerpon.jpg', col: '#14b8a6', unitKey: 'el_unit_math_charts_v1',
      story: ['啵霓～！我戴著面具偷偷幫你加油喔，看懂的瞬間超酷！'],
      streak: ['啵霓～！換上面具幫你跳一段慶祝舞 🎭', '哇塞好厲害！小語解題的樣子超有精神！'],
      adv: ['啵霓！！連進階大關都被你一棒敲破啦！'],
      comeback: ['嘿咻！再試一次就成功，給你滿滿碧草好運！'],
      duo1: '啵霓！！連進階大關都被一棒敲破啦！',
      duo2: '我要跳一段慶祝舞幫小語歡呼 🎭'
    },
    kyogre: {
      name: '蓋歐卡', av: 'assets/avatar-kyogre.jpg', col: '#0284c7', unitKey: 'el_unit_math_charts_v1',
      story: ['深海星光為你湧起 🌊 這份洞察力很沉穩喔！'],
      streak: ['如深海巨浪般勢不可擋！漂亮拿下連勝 🌊', '這股專注力簡直像根源波動一樣震撼！'],
      adv: ['進階題也穩穩過關，整片海洋都在為你歡呼！'],
      comeback: ['風浪過後更顯從容，這記漂亮反擊太帥了！'],
      duo1: '如深海巨浪般勢不可擋 🌊',
      duo2: '整片海洋都在為小語這題歡呼！'
    },
    dragonite: {
      name: '快龍', av: 'assets/avatar-dragonite.jpg', col: '#f59e0b', unitKey: 'el_unit_math_charts_v1',
      story: ['嘿嘿～我剛飛過窗邊，看到小語表情亮起來就知道你懂囉！'],
      streak: ['耶～我繞地球飛一圈回來，你又連續答對啦！', '神速過關！溫柔又聰明的小語最棒了！'],
      adv: ['超讚！這道進階難題都被你穩穩接住了！'],
      comeback: ['太棒了！再接再厲馬上成功，我們擊掌！'],
      duo1: '耶～繞地球一圈回來你又神速答對啦！',
      duo2: '來擊個掌，溫柔又聰明的小語最棒！'
    },
    diancie: {
      name: '蒂安希', av: 'assets/avatar-diancie.jpg', col: '#db2777', unitKey: 'el_unit_triangles_v1',
      story: ['像打磨粉紅水晶一樣仔細呢 💎 這段看懂就超亮眼囉！'],
      streak: ['像鑽石風暴一樣閃閃發亮！這波連勝太美了 💎', '每一道題都被你雕琢得像粉紅水晶般完美！'],
      adv: ['魔法鏡折射出最耀眼的光芒——進階題完美過關！'],
      comeback: ['經過細心打磨後綻放光芒，這一次答得真漂亮！'],
      duo1: '像粉紅水晶般閃耀，完美過關 💎',
      duo2: '閃耀度 100 分，太令人驚豔啦 ✨'
    },
    metagross: {
      name: '巨金怪', av: 'assets/avatar-metagross.jpg', col: '#0284c7', unitKey: 'el_unit_triangles_v1',
      story: ['四顆超級大腦掃描確認：小語的推論完全命中核心！'],
      streak: ['四顆超級大腦驗算完畢：你的思考 100% 精準！', '計算流暢度突破極限，繼續推進下一關！'],
      adv: ['進階挑戰解析成功！邏輯結構完全無懈可擊！'],
      comeback: ['迅速修正參數、當場逆轉答對——效率滿分！'],
      duo1: '四顆大腦驗算完畢：100% 精準！',
      duo2: '邏輯完全無懈可擊，效率滿分！'
    },
    latios: {
      name: '拉帝歐斯', av: 'assets/avatar-latios.jpg', col: '#3b82f6', unitKey: 'el_unit_zh_rhetoric_v1',
      story: ['潔淨光芒一閃——你已經抓住這個段落最精妙的地方囉！'],
      streak: ['潔淨光芒般清澈的判斷！這波連勝帥呆了 ✨', '心靈感應確認：你已經完全抓到重點了！'],
      adv: ['連進階挑戰都能從容看穿，速度與精準兼備！'],
      comeback: ['冷靜調整方向就瞬間命中目標，幹得好！'],
      duo1: '潔淨光芒般清澈的判斷，帥呆了 ✨',
      duo2: '速度與精準兼備，完全抓到重點！'
    },
    gengar: {
      name: '耿鬼', av: 'assets/avatar-gengar.jpg', col: '#9333ea', unitKey: 'el_unit_zh_words_v1',
      story: ['嘻嘻嘻～原本以為會卡一下，結果小語一眼就識破啦 👻'],
      streak: ['嘻嘻嘻～原本想偷藏個陷阱，結果全被你識破啦 👻', '厲害耶小語！連我的影子球都追不上你的連勝！'],
      adv: ['哇哈哈！這麼狡猾的進階題也被你抓到破綻了！'],
      comeback: ['嘻嘻，第二次絕對不上當——漂亮的反殺！'],
      duo1: '嘻嘻嘻～完全騙不到小語耶 👻',
      duo2: '哇哈哈，這波反殺太精明啦！'
    },
    mewtwo: {
      name: '超夢', av: 'assets/avatar-mewtwo.jpg', col: '#6366f1', unitKey: 'el_unit_zh_sentences_v1',
      story: ['嗯……抓到規律的速度不慢。繼續保持這份專注。'],
      streak: ['這份思考精度，連我都認可。繼續保持。', '念力級的專注力——你的判斷十分俐落。'],
      adv: ['能在進階考驗中一眼看穿關鍵，實力不容小覷。'],
      comeback: ['從錯誤中瞬間校正並反擊，這才是真正的成長。'],
      duo1: '判斷十分俐落，連我都認可了。',
      duo2: '嗯，這份專注力的確不容小覷。'
    },
    celebi: {
      name: '時拉比', av: 'assets/avatar-celebi.jpg', col: '#16a34a', unitKey: 'el_unit_zh_reading_v1',
      story: ['吡咿～我從下一頁穿越回來偷偷告訴你：你懂超快的 🌿'],
      streak: ['吡咿～我穿越時間看過未來，你接下來也會超順利 🌿', '森林星光灑滿筆記本！小語的連勝太閃亮啦！'],
      adv: ['太厲害了！這道進階挑戰像魔法葉一樣百發百中！'],
      comeback: ['倒轉時間再試一次就成功啦！送你一朵櫻花星光 🌸'],
      duo1: '吡咿～森林星光送給你 🌿',
      duo2: '我偷看過未來，下一關也會百發百中喔！'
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

  // Inject self-contained GPU-composited comic cameo styles once
  let cssInjected = false;
  function ensureStyles() {
    if (cssInjected) return;
    cssInjected = true;
    const style = document.createElement('style');
    style.id = 'partyCameoStyles';
    style.textContent =
      /* Squad Bar (Gate & Summary — no captain hierarchy!) */
      '.party-cameo-strip{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 4px;padding:7px 11px;border-radius:14px;border:1.5px dashed var(--line);background:color-mix(in srgb,var(--primary-soft) 55%,var(--card));}' +
      '.party-cameo-label{font-size:0.78rem;font-weight:900;color:var(--ink);white-space:nowrap;}' +
      '.party-cameo-avs{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;}' +
      '.party-cameo-av{position:relative;width:30px;height:30px;border-radius:50%;padding:2px;background:linear-gradient(135deg,var(--pc-col,#ec4899),#fbbf24);flex:0 0 30px;overflow:hidden;box-sizing:border-box;transition:transform 0.16s ease;}' +
      '.party-cameo-av img{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:center 20%;display:block;background:#fff;}' +
      '.party-cameo-strip.celebrate .party-cameo-av{animation:cameoHop 0.72s cubic-bezier(0.22,1,0.36,1) calc(var(--i,0) * 0.08s) 2;}' +
      '@keyframes cameoHop{0%,100%{transform:translate3d(0,0,0);}45%{transform:translate3d(0,-7px,0) scale(1.08);}}' +

      /* Viewport-clamped Fixed Cameo Stage Layer (Zero overflow, Zero layout shift!) */
      '.pc-stage{position:fixed;inset:0;z-index:94;pointer-events:none;overflow:hidden;}' +
      '.pc-av-ring{box-sizing:border-box;border-radius:50%;padding:2.5px;background:linear-gradient(135deg,var(--pc-col,#10b981),#fde047);box-shadow:0 7px 18px rgba(15,23,42,0.22);overflow:hidden;flex-shrink:0;}' +
      '.pc-av-ring img{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:center 20%;display:block;background:#fff;}' +
      '.pc-who{font-size:0.71rem;font-weight:900;color:var(--pc-col,var(--primary));line-height:1.2;margin-bottom:2px;white-space:nowrap;}' +
      '.pc-msg{font-size:0.84rem;font-weight:900;line-height:1.36;color:var(--ink);word-break:break-word;}' +
      '.pc-sp-layer{position:absolute;inset:-10px;pointer-events:none;overflow:visible;}' +
      '.pc-sp{position:absolute;font-size:0.88rem;opacity:0;animation:pcSpPop 0.85s cubic-bezier(0.22,1,0.36,1) forwards;}' +
      '@keyframes pcSpPop{0%{opacity:0;transform:translate3d(0,6px,0) scale(0.4) rotate(-18deg);}38%{opacity:1;transform:translate3d(var(--dx,0px),var(--dy,-14px),0) scale(1.12) rotate(12deg);}100%{opacity:0;transform:translate3d(calc(var(--dx,0px) * 1.35),calc(var(--dy,-14px) * 1.45),0) scale(0.6) rotate(32deg);}}' +

      /* ---- STYLE 1: Card-Edge Peeker + SVG Comic Speech Tail ---- */
      '.pc-s1{position:fixed;display:flex;align-items:flex-end;gap:10px;pointer-events:none;}' +
      '.pc-s1.flip{flex-direction:row-reverse;}' +
      '.pc-s1-pkm{position:relative;width:54px;height:54px;flex:0 0 54px;pointer-events:auto;cursor:pointer;opacity:0;transform:translate3d(0,26px,0) rotate(-10deg) scale(0.84);transition:transform 0.4s cubic-bezier(0.34,1.56,0.64,1),opacity 0.2s ease;}' +
      '.pc-s1-pkm .pc-av-ring{width:54px;height:54px;}' +
      '.pc-s1.show .pc-s1-pkm{opacity:1;transform:translate3d(0,0,0) rotate(-5deg) scale(1);}' +
      '.pc-s1.flip.show .pc-s1-pkm{transform:translate3d(0,0,0) rotate(5deg) scale(1);}' +
      '.pc-s1-pkm.hop{transform:translate3d(0,-12px,0) rotate(4deg) scale(1.08) !important;}' +
      '.pc-s1-bubble{position:relative;max-width:min(340px,calc(100vw - 92px));padding:8px 13px;border-radius:18px;background:var(--card);border:2.5px solid var(--pc-col,#10b981);box-shadow:0 8px 22px rgba(15,23,42,0.18),3px 3px 0 color-mix(in srgb,var(--pc-col,#10b981) 34%,transparent);pointer-events:auto;cursor:pointer;opacity:0;transform:translate3d(-8px,10px,0) scale(0.78) rotate(-2deg);transform-origin:left bottom;transition:transform 0.34s cubic-bezier(0.34,1.56,0.64,1) 0.08s,opacity 0.2s ease 0.08s;}' +
      '.pc-s1.flip .pc-s1-bubble{transform-origin:right bottom;transform:translate3d(8px,10px,0) scale(0.78) rotate(2deg);}' +
      '.pc-s1.show .pc-s1-bubble{opacity:1;transform:translate3d(0,0,0) scale(1) rotate(-1.2deg);}' +
      '.pc-s1.flip.show .pc-s1-bubble{transform:translate3d(0,0,0) scale(1) rotate(1.2deg);}' +
      '.pc-tail-side{position:absolute;bottom:9px;left:-12px;width:14px;height:14px;overflow:visible;pointer-events:none;}' +
      '.pc-s1.flip .pc-tail-side{left:auto;right:-12px;transform:scaleX(-1);}' +

      /* ---- STYLE 2: Edge Peek-in Comic Strip ---- */
      '.pc-s2{position:fixed;display:flex;flex-direction:column;align-items:flex-end;gap:8px;width:176px;pointer-events:none;}' +
      '.pc-s2.right-side{align-items:flex-start;}' +
      '.pc-s2-pkm{position:relative;width:58px;height:58px;flex:0 0 58px;pointer-events:auto;cursor:pointer;opacity:0;transform:translate3d(28px,0,0) rotate(16deg) scale(0.82);transition:transform 0.4s cubic-bezier(0.34,1.56,0.64,1),opacity 0.2s ease;}' +
      '.pc-s2.right-side .pc-s2-pkm{transform:translate3d(-28px,0,0) rotate(-16deg) scale(0.82);}' +
      '.pc-s2-pkm .pc-av-ring{width:58px;height:58px;}' +
      '.pc-s2.show .pc-s2-pkm{opacity:1;transform:translate3d(0,0,0) rotate(-8deg) scale(1);}' +
      '.pc-s2.right-side.show .pc-s2-pkm{transform:translate3d(0,0,0) rotate(8deg) scale(1);}' +
      '.pc-s2-pkm.hop{transform:translate3d(0,-10px,0) rotate(0deg) scale(1.1) !important;}' +
      '.pc-s2-bubble{position:relative;padding:8px 11px;border-radius:15px;background:#fffbeb;color:#1e1b2e;border:2.5px solid #1e1b2e;box-shadow:4px 4px 0 var(--pc-col,#10b981);pointer-events:auto;cursor:pointer;opacity:0;transform:scale(0.74) rotate(-3deg);transform-origin:top right;transition:transform 0.34s cubic-bezier(0.34,1.56,0.64,1) 0.1s,opacity 0.2s ease 0.1s;}' +
      '[data-theme="dark"] .pc-s2-bubble{background:#1c213b;color:#f8fafc;border-color:var(--pc-col,#34d399);}' +
      '.pc-s2.right-side .pc-s2-bubble{transform-origin:top left;}' +
      '.pc-s2.show .pc-s2-bubble{opacity:1;transform:scale(1) rotate(-1.5deg);}' +
      '.pc-s2.right-side.show .pc-s2-bubble{transform:scale(1) rotate(1.5deg);}' +
      '.pc-s2-bubble .pc-msg{color:inherit;font-size:0.81rem;}' +
      '.pc-tail-top{position:absolute;top:-11px;right:18px;width:16px;height:13px;pointer-events:none;}' +
      '.pc-s2.right-side .pc-tail-top{right:auto;left:18px;transform:scaleX(-1);}' +
      /* Style 2 Compact/Mobile Horizontal Comic Strip (zero overflow!) */
      '.pc-s2.compact{width:auto;flex-direction:row;align-items:flex-end;gap:9px;}' +
      '.pc-s2.compact.right-side{flex-direction:row-reverse;}' +
      '.pc-s2.compact .pc-s2-pkm{width:48px;height:48px;flex:0 0 48px;transform:translate3d(-18px,10px,0) rotate(-12deg) scale(0.84);}' +
      '.pc-s2.compact.right-side .pc-s2-pkm{transform:translate3d(18px,10px,0) rotate(12deg) scale(0.84);}' +
      '.pc-s2.compact .pc-s2-pkm .pc-av-ring{width:48px;height:48px;}' +
      '.pc-s2.compact.show .pc-s2-pkm{transform:translate3d(0,0,0) rotate(-5deg) scale(1);}' +
      '.pc-s2.compact.right-side.show .pc-s2-pkm{transform:translate3d(0,0,0) rotate(5deg) scale(1);}' +
      '.pc-s2.compact .pc-s2-bubble{max-width:min(330px,calc(100vw - 84px));transform-origin:left bottom;}' +
      '.pc-s2.compact.right-side .pc-s2-bubble{transform-origin:right bottom;}' +
      '.pc-s2.compact .pc-tail-top{display:none;}' +
      '.pc-s2 .pc-tail-side{display:none;}' +
      '.pc-s2.compact .pc-tail-side{display:block;bottom:8px;left:-12px;width:14px;height:14px;position:absolute;overflow:visible;pointer-events:none;}' +
      '.pc-s2.compact.right-side .pc-tail-side{left:auto;right:-12px;transform:scaleX(-1);}' +

      /* ---- STYLE 4: Duo Banter Relay (2 Party Pokémon!) ---- */
      '.pc-s4{position:fixed;display:flex;align-items:flex-end;justify-content:space-between;gap:10px;pointer-events:none;}' +
      '.pc-s4-pair{display:flex;align-items:flex-end;gap:8px;max-width:48%;min-width:0;}' +
      '.pc-s4-pair.right{flex-direction:row-reverse;}' +
      '.pc-s4-pkm{position:relative;width:48px;height:48px;flex:0 0 48px;pointer-events:auto;cursor:pointer;opacity:0;transform:translate3d(0,24px,0) scale(0.82);transition:transform 0.38s cubic-bezier(0.34,1.56,0.64,1),opacity 0.2s ease;}' +
      '.pc-s4-pkm .pc-av-ring{width:48px;height:48px;}' +
      '.pc-s4-pair.show .pc-s4-pkm{opacity:1;transform:translate3d(0,0,0) rotate(-5deg) scale(1);}' +
      '.pc-s4-pair.right.show .pc-s4-pkm{transform:translate3d(0,0,0) rotate(5deg) scale(1);}' +
      '.pc-s4-pkm.hop{transform:translate3d(0,-10px,0) scale(1.1) !important;}' +
      '.pc-s4-bubble{position:relative;padding:7px 11px;border-radius:16px;background:var(--card);border:2.5px solid var(--pc-col,#10b981);box-shadow:0 7px 18px rgba(15,23,42,0.18),2px 2px 0 color-mix(in srgb,var(--pc-col,#10b981) 30%,transparent);pointer-events:auto;cursor:pointer;opacity:0;transform:scale(0.76) translateY(8px);transition:transform 0.34s cubic-bezier(0.34,1.56,0.64,1) 0.08s,opacity 0.2s ease 0.08s;}' +
      '.pc-s4-pair.show .pc-s4-bubble{opacity:1;transform:scale(1) translateY(0) rotate(-1.2deg);}' +
      '.pc-s4-pair.right.show .pc-s4-bubble{transform:scale(1) translateY(0) rotate(1.2deg);}' +
      '.pc-s4-bubble .pc-msg{font-size:0.79rem;}' +
      '.pc-s4-pair .pc-tail-side{position:absolute;bottom:8px;left:-11px;width:13px;height:13px;overflow:visible;pointer-events:none;}' +
      '.pc-s4-pair.right .pc-tail-side{left:auto;right:-11px;transform:scaleX(-1);}' +
      /* Style 4 Stacked Compact Mode (Short Desktop / Mobile: zero clipping!) */
      '.pc-s4.stacked{flex-direction:column;align-items:stretch;gap:6px;}' +
      '.pc-s4.stacked .pc-s4-pair{max-width:90%;}' +
      '.pc-s4.stacked .pc-s4-pair.right{align-self:flex-end;}' +
      '.pc-s4.stacked .pc-s4-pkm{width:42px;height:42px;flex:0 0 42px;}' +
      '.pc-s4.stacked .pc-s4-pkm .pc-av-ring{width:42px;height:42px;}' +

      '@media (max-width:759px){' +
        '.party-cameo-strip{padding:5px 8px;gap:6px;}' +
        '.party-cameo-av{width:26px;height:26px;flex:0 0 26px;}' +
        '.pc-s1-pkm{width:46px;height:46px;flex:0 0 46px;}' +
        '.pc-s1-pkm .pc-av-ring{width:46px;height:46px;}' +
        '.pc-s1-bubble{padding:7px 11px;}' +
        '.pc-msg{font-size:0.79rem;}' +
      '}' +
      '@media (prefers-reduced-motion:reduce){' +
        '.party-cameo-strip.celebrate .party-cameo-av,.pc-sp{animation:none !important;}' +
        '.pc-s1-pkm,.pc-s1-bubble,.pc-s2-pkm,.pc-s2-bubble,.pc-s4-pkm,.pc-s4-bubble{transition:opacity 0.12s ease !important;}' +
      '}';
    document.head.appendChild(style);
  }

  let stageEl = null;
  let hideTimer = 0;
  let duoTimer = 0;
  let resizeBound = false;

  // Surprise pacing session state (resets per page load / unit playthrough)
  const pacing = {
    shownCount: 0,
    maxPerUnit: 3,
    storyUsed: false,
    duoUsed: false,
    lastQuizIdx: -99,
    lastSoloStyle: 2,
    flipToggle: false,
    usedSpeakers: []
  };

  function ensureStage() {
    ensureStyles();
    if (!stageEl) {
      stageEl = document.createElement('div');
      stageEl.className = 'pc-stage';
      stageEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(stageEl);
    }
    if (!resizeBound) {
      resizeBound = true;
      global.addEventListener('resize', hideCameo, { passive: true });
    }
    return stageEl;
  }

  function hideCameo() {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = 0; }
    if (duoTimer) { clearTimeout(duoTimer); duoTimer = 0; }
    if (stageEl) stageEl.innerHTML = '';
  }

  function spawnSparkles(host) {
    if (!host) return;
    const old = host.querySelector('.pc-sp-layer');
    if (old) old.remove();
    const layer = document.createElement('div');
    layer.className = 'pc-sp-layer';
    const marks = ['✨', '⭐', '💫', '🌟'];
    const dirs = [
      { dx: -22, dy: -22, x: '15%', y: '18%' },
      { dx: 24,  dy: -20, x: '78%', y: '16%' },
      { dx: -16, dy: 14,  x: '10%', y: '72%' },
      { dx: 20,  dy: 16,  x: '82%', y: '68%' }
    ];
    dirs.forEach(function (d, i) {
      const sp = document.createElement('span');
      sp.className = 'pc-sp';
      sp.textContent = marks[i % marks.length];
      sp.style.left = d.x;
      sp.style.top = d.y;
      sp.style.setProperty('--dx', d.dx + 'px');
      sp.style.setProperty('--dy', d.dy + 'px');
      layer.appendChild(sp);
    });
    host.appendChild(layer);
    setTimeout(function () { if (layer.parentNode) layer.remove(); }, 900);
  }

  function sideTailSvg(strokeCol, fillVar) {
    return '<svg class="pc-tail-side" viewBox="0 0 14 14" aria-hidden="true">' +
      '<path d="M14,2 L2,10 L14,12 Z" fill="' + (fillVar || 'var(--card)') + '"/>' +
      '<path d="M14,2 L2,10 L14,12" fill="none" stroke="' + strokeCol + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    '</svg>';
  }

  function topTailSvg(fillHex, strokeCol) {
    return '<svg class="pc-tail-top" viewBox="0 0 16 13" aria-hidden="true">' +
      '<path d="M3,13 L9,2 L13,13 Z" fill="' + fillHex + '"/>' +
      '<path d="M3,13 L9,2 L13,13" fill="none" stroke="' + strokeCol + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    '</svg>';
  }

  function getActiveCardRect() {
    const selectors = [
      '#wizardCardView:not(.hidden) .wiz-panel',
      '#storyView:not(.hidden) .chat-card',
      '#storyView:not(.hidden) .beat-card',
      '#storyView:not(.hidden) .info-deck > :first-child',
      '.wiz-panel',
      '.chat-card'
    ];
    for (let i = 0; i < selectors.length; i++) {
      const el = document.querySelector(selectors[i]);
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.width > 120 && r.height > 60) return r;
      }
    }
    return null;
  }

  function getFooterClearance() {
    const foot = document.querySelector('.wiz-footer');
    if (foot) {
      const r = foot.getBoundingClientRect();
      if (r.height > 0 && r.top > global.innerHeight * 0.5) {
        return Math.max(54, Math.ceil(global.innerHeight - r.top) + 8);
      }
    }
    return 58;
  }

  function pickSpeakerIds(party, count) {
    if (!party.length) return [];
    // Prefer party members who haven't spoken yet this session for maximum surprise!
    const fresh = party.filter(function (id) { return !pacing.usedSpeakers.includes(id); });
    const pool = fresh.length >= count ? fresh.slice() : party.slice();
    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    const chosen = pool.slice(0, Math.min(count, pool.length));
    chosen.forEach(function (id) {
      if (!pacing.usedSpeakers.includes(id)) pacing.usedSpeakers.push(id);
    });
    if (pacing.usedSpeakers.length >= party.length) pacing.usedSpeakers = [];
    return chosen;
  }

  function bindInteractiveDismiss(rootEl, pkmNodes, autoMs) {
    const onTap = function () {
      pkmNodes.forEach(function (n) {
        if (!n) return;
        n.classList.add('hop');
        spawnSparkles(n);
        setTimeout(function () { if (n) n.classList.remove('hop'); }, 300);
      });
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(hideCameo, 920);
    };
    rootEl.querySelectorAll('.pc-s1-pkm,.pc-s1-bubble,.pc-s2-pkm,.pc-s2-bubble,.pc-s4-pkm,.pc-s4-bubble').forEach(function (el) {
      el.addEventListener('click', onTap);
    });
    hideTimer = setTimeout(hideCameo, autoMs);
  }

  function renderStyle1(info, line, tag) {
    const stage = ensureStage();
    hideCameo();
    const vw = global.innerWidth;
    const footerClear = getFooterClearance();
    const rect = getActiveCardRect();
    const flip = (pacing.flipToggle = !pacing.flipToggle);
    const isMobile = vw < 760;

    const wrap = document.createElement('div');
    wrap.className = 'pc-s1' + (flip ? ' flip' : '');
    wrap.style.setProperty('--pc-col', info.col);

    // Smart viewport-safe placement: perch on card top if >= 84px headroom, else bottom edge above footer!
    if (!isMobile && rect && rect.top >= 84) {
      const topPos = Math.max(10, Math.round(rect.top - 58));
      const leftBound = Math.max(12, Math.round(rect.left + 14));
      const rightBound = Math.max(12, Math.round(vw - rect.right + 14));
      wrap.style.top = topPos + 'px';
      wrap.style.left = leftBound + 'px';
      wrap.style.right = rightBound + 'px';
    } else {
      wrap.style.bottom = footerClear + 'px';
      wrap.style.left = isMobile ? '10px' : '18px';
      wrap.style.right = isMobile ? '10px' : '18px';
      wrap.style.justifyContent = flip ? 'flex-start' : 'flex-start';
    }

    wrap.innerHTML =
      '<div class="pc-s1-pkm" title="點我互動！">' +
        '<div class="pc-av-ring"><img src="' + info.av + '" alt="' + info.name + '" /></div>' +
      '</div>' +
      '<div class="pc-s1-bubble">' +
        sideTailSvg(info.col, 'var(--card)') +
        '<div class="pc-who">❤️ ' + info.name + (tag ? ' · ' + tag : '') + '</div>' +
        '<div class="pc-msg">「' + line + '」</div>' +
      '</div>';

    stage.appendChild(wrap);
    const pkm = wrap.querySelector('.pc-s1-pkm');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        wrap.classList.add('show');
        setTimeout(function () { spawnSparkles(pkm); }, 200);
      });
    });
    bindInteractiveDismiss(wrap, [pkm], 4400);
  }

  function renderStyle2(info, line, tag) {
    const stage = ensureStage();
    hideCameo();
    const vw = global.innerWidth;
    const vh = global.innerHeight;
    const footerClear = getFooterClearance();
    const rect = getActiveCardRect();
    const rightSide = (pacing.flipToggle = !pacing.flipToggle);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const bubbleFill = isDark ? '#1c213b' : '#fffbeb';
    const tailStroke = isDark ? info.col : '#1e1b2e';

    const leftGutter = rect ? rect.left : 0;
    const rightGutter = rect ? (vw - rect.right) : 0;
    const canSideDesktop = vw >= 1040 && rect && (rightSide ? rightGutter >= 196 : leftGutter >= 196);

    const wrap = document.createElement('div');
    wrap.className = 'pc-s2' + (rightSide ? ' right-side' : '') + (canSideDesktop ? '' : ' compact');
    wrap.style.setProperty('--pc-col', info.col);

    if (canSideDesktop) {
      const topPos = Math.max(66, Math.min(vh - 230, Math.round(rect.top + 22)));
      wrap.style.top = topPos + 'px';
      if (rightSide) {
        wrap.style.left = Math.min(vw - 188, Math.round(rect.right + 10)) + 'px';
      } else {
        wrap.style.left = Math.max(12, Math.round(rect.left - 186)) + 'px';
      }
    } else {
      wrap.style.bottom = footerClear + 'px';
      wrap.style.left = vw < 760 ? '10px' : '18px';
      wrap.style.right = vw < 760 ? '10px' : '18px';
    }

    wrap.innerHTML =
      '<div class="pc-s2-pkm" title="點我互動！">' +
        '<div class="pc-av-ring"><img src="' + info.av + '" alt="' + info.name + '" /></div>' +
      '</div>' +
      '<div class="pc-s2-bubble">' +
        topTailSvg(bubbleFill, tailStroke) +
        sideTailSvg(tailStroke, bubbleFill) +
        '<div class="pc-who">⚡ ' + info.name + (tag ? ' · ' + tag : '') + '</div>' +
        '<div class="pc-msg">「' + line + '」</div>' +
      '</div>';

    stage.appendChild(wrap);
    const pkm = wrap.querySelector('.pc-s2-pkm');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        wrap.classList.add('show');
        setTimeout(function () { spawnSparkles(pkm); }, 200);
      });
    });
    bindInteractiveDismiss(wrap, [pkm], 4400);
  }

  function renderStyle4(info1, info2) {
    const stage = ensureStage();
    hideCameo();
    const vw = global.innerWidth;
    const footerClear = getFooterClearance();
    const rect = getActiveCardRect();
    const canTopRow = vw >= 860 && rect && rect.top >= 84;

    const wrap = document.createElement('div');
    wrap.className = 'pc-s4' + (canTopRow ? '' : ' stacked');

    if (canTopRow) {
      wrap.style.top = Math.max(10, Math.round(rect.top - 56)) + 'px';
      wrap.style.left = Math.max(12, Math.round(rect.left + 4)) + 'px';
      wrap.style.width = Math.min(vw - 24, Math.round(rect.width - 8)) + 'px';
    } else {
      wrap.style.bottom = footerClear + 'px';
      wrap.style.left = vw < 760 ? '10px' : '18px';
      wrap.style.right = vw < 760 ? '10px' : '18px';
    }

    wrap.innerHTML =
      '<div class="pc-s4-pair left" style="--pc-col:' + info1.col + '">' +
        '<div class="pc-s4-pkm" title="點我互動！"><div class="pc-av-ring"><img src="' + info1.av + '" alt="' + info1.name + '" /></div></div>' +
        '<div class="pc-s4-bubble">' +
          sideTailSvg(info1.col, 'var(--card)') +
          '<div class="pc-who">⚡ ' + info1.name + '</div>' +
          '<div class="pc-msg">「' + info1.duo1 + '」</div>' +
        '</div>' +
      '</div>' +
      '<div class="pc-s4-pair right" style="--pc-col:' + info2.col + '">' +
        '<div class="pc-s4-pkm" title="點我互動！"><div class="pc-av-ring"><img src="' + info2.av + '" alt="' + info2.name + '" /></div></div>' +
        '<div class="pc-s4-bubble">' +
          sideTailSvg(info2.col, 'var(--card)') +
          '<div class="pc-who">✨ ' + info2.name + '</div>' +
          '<div class="pc-msg">「' + info2.duo2 + '」</div>' +
        '</div>' +
      '</div>';

    stage.appendChild(wrap);
    const pairL = wrap.querySelector('.pc-s4-pair.left');
    const pairR = wrap.querySelector('.pc-s4-pair.right');
    const pkmL = pairL.querySelector('.pc-s4-pkm');
    const pkmR = pairR.querySelector('.pc-s4-pkm');

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        pairL.classList.add('show');
        setTimeout(function () { spawnSparkles(pkmL); }, 180);
      });
    });
    duoTimer = setTimeout(function () {
      if (!pairR || !pairR.isConnected) return;
      pairR.classList.add('show');
      setTimeout(function () { spawnSparkles(pkmR); }, 180);
    }, 520);

    bindInteractiveDismiss(wrap, [pkmL, pkmR], 5400);
  }

  function pickSoloStyle() {
    const next = pacing.lastSoloStyle === 1 ? 2 : 1;
    pacing.lastSoloStyle = next;
    return next;
  }

  /**
   * Show a cameo immediately (or forced to a specific style 1 | 2 | 4).
   * @param {'story'|'streak'|'adv'|'comeback'} reason
   * @param {{force?: boolean, style?: 1|2|4}} [opts]
   */
  function cheer(reason, opts) {
    const party = getActiveParty();
    if (!party.length) return false;
    const requestedStyle = opts && opts.style;
    const useDuo = requestedStyle === 4 || (!requestedStyle && party.length >= 2 && !pacing.duoUsed && (reason === 'adv' || (reason === 'comeback' && Math.random() < 0.45)));

    if (useDuo && party.length >= 2) {
      const pairIds = pickSpeakerIds(party, 2);
      if (pairIds.length === 2) {
        pacing.duoUsed = true;
        pacing.shownCount++;
        renderStyle4(ROSTER[pairIds[0]], ROSTER[pairIds[1]]);
        return true;
      }
    }

    const ids = pickSpeakerIds(party, 1);
    if (!ids.length) return false;
    const info = ROSTER[ids[0]];
    if (!info) return false;

    const pool = info[reason] || info.streak;
    const line = pool[Math.floor(Math.random() * pool.length)];
    const tag = reason === 'comeback'
      ? '逆轉成功'
      : (reason === 'adv' ? '進階突破' : (reason === 'story' ? '悄悄探班' : '連勝應援'));

    const styleNum = (requestedStyle === 1 || requestedStyle === 2) ? requestedStyle : pickSoloStyle();
    pacing.shownCount++;
    if (styleNum === 2) {
      renderStyle2(info, line, tag);
    } else {
      renderStyle1(info, line, tag);
    }
    return true;
  }

  /**
   * Rare, organic surprise cameo during story beats (max 1× per unit, never on Scene 1).
   */
  function maybeStoryCheer(sceneIdx, beatIdx, beatCount) {
    if (pacing.storyUsed || pacing.shownCount >= pacing.maxPerUnit) return false;
    if (sceneIdx < 1 || beatIdx !== beatCount - 1) return false;
    const party = getActiveParty();
    if (!party.length) return false;
    // ~32% chance per eligible scene end -> genuine surprise!
    if (Math.random() > 0.32) return false;
    pacing.storyUsed = true;
    return cheer('story');
  }

  /**
   * Surprise-paced quiz cheer: cooldown >= 3 questions, probabilistic roll,
   * max 3 cameos per unit, with a late-quiz safety net if 0 cameos fired so far.
   */
  function maybeQuizCheer(reason, ctx) {
    const party = getActiveParty();
    if (!party.length) return false;
    const qIdx = (ctx && typeof ctx.qIdx === 'number') ? ctx.qIdx : 0;
    const total = (ctx && typeof ctx.total === 'number') ? ctx.total : 8;

    if (pacing.shownCount >= pacing.maxPerUnit) return false;
    if (qIdx - pacing.lastQuizIdx < 3) return false;

    const needSafetyNet = pacing.shownCount === 0 && qIdx >= Math.max(4, total - 3);
    const chance = reason === 'adv' ? 0.55 : (reason === 'comeback' ? 0.55 : 0.38);
    if (!needSafetyNet && Math.random() > chance) return false;

    pacing.lastQuizIdx = qIdx;
    return cheer(reason);
  }

  /**
   * Render compact Party Squad Bar HTML for Quiz Gate or Summary (no captain hierarchy).
   * Returns empty string when party is empty (graceful silence!).
   */
  function renderSquadStrip(mode) {
    const party = getActiveParty();
    if (!party.length) return '';
    ensureStyles();
    const label = mode === 'summary'
      ? '🎊 同行夥伴一起為你歡呼！'
      : '❤️ 同行夥伴陪你一起出征：';
    const avs = party.map(function (id, i) {
      const p = ROSTER[id];
      return '<span class="party-cameo-av" style="--pc-col:' + p.col + ';--i:' + i + '" title="' + p.name + '">' +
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
    maybeStoryCheer: maybeStoryCheer,
    maybeQuizCheer: maybeQuizCheer,
    hide: hideCameo,
    renderSquadStrip: renderSquadStrip
  };
})(window);
