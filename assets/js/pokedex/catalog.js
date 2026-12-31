/* ==========================================================================
   Starlight Pokédex Catalog & Persistent Store (Offline file:// Native)
   Single source of truth shared by index.html, pokedex.html, and viewer.js
   ========================================================================== */
(function (global) {
  "use strict";

  const CODEX_KEY = "el_codex_unlocked_v1";
  const ADMIN_KEY = "el_admin_settings_v1";
  const PARTY_KEY = "el_pokedex_party_v1";
  const SEEN_KEY = "el_pokedex_seen_v1";
  const MAX_PARTY = 6;

  const TYPE_STYLE = {
    "一般":   { bg: "#94a3b8", icon: "⚪" },
    "火":     { bg: "#f97316", icon: "🔥" },
    "水":     { bg: "#0ea5e9", icon: "💧" },
    "草":     { bg: "#22c55e", icon: "🌿" },
    "電":     { bg: "#eab308", icon: "⚡" },
    "冰":     { bg: "#06b6d4", icon: "❄️" },
    "格鬥":   { bg: "#dc2626", icon: "🥊" },
    "毒":     { bg: "#9333ea", icon: "🟣" },
    "地面":   { bg: "#d97706", icon: "🏜️" },
    "飛行":   { bg: "#6366f1", icon: "🪽" },
    "超能力": { bg: "#ec4899", icon: "🔮" },
    "蟲":     { bg: "#84cc16", icon: "🐞" },
    "岩石":   { bg: "#a16207", icon: "🪨" },
    "幽靈":   { bg: "#6d28d9", icon: "👻" },
    "龍":     { bg: "#4f46e5", icon: "🐉" },
    "惡":     { bg: "#475569", icon: "🌙" },
    "鋼":     { bg: "#64748b", icon: "⚙️" },
    "妖精":   { bg: "#f472b6", icon: "✨" }
  };

  const LEGEND_IDS = new Set([
    "arceus", "mew", "rayquaza", "latias", "latios", "zygarde",
    "miraidon", "ogerpon", "kyogre", "diancie", "mewtwo", "celebi"
  ]);

  const DEX_DATA = {
    arceus: {
      no: 'No.0493', name: '阿爾宙斯', en: 'Arceus', cat: '創造寶可夢',
      ep: 1, epUrl: 'math-fractions.html', epName: '第 1 話・草莓蛋糕與阿爾宙斯',
      unitKey: 'el_unit_math_fractions_v1', quizTotal: 8,
      avatar: 'assets/avatar-arceus.jpg',
      glow: '#fef08a', bg: '#b48a3e', glowDark: '#594218',
      types: ['一般'],
      weak: [{ t: '格鬥', m: '2×' }],
      resist: [{ t: '幽靈', m: '0× 無效' }],
      ability: '多屬性（帶 18 塊石板換屬性！）',
      move: '制裁光礫',
      size: '3.2 m ／ 320.0 kg',
      formTip: '✨ 只要攜帶 18 種屬性的石板（如火球石板、龍之石板、妖精石板），屬性與「制裁光礫」都會瞬間跟著變換！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 1 話在創世神殿陪你對折 1 公尺星光緞帶，把等值分數和小數的秘密一次串起來！',
      forms: [
        { id: 'arceus', label: '✨ 創世原貌' }
      ]
    },
    mew: {
      no: 'No.0151', name: '夢幻', en: 'Mew', cat: '新種寶可夢',
      ep: 2, epUrl: 'math-fraction-ops.html', epName: '第 2 話・夢幻與烈空座',
      unitKey: 'el_unit_math_fraction_ops_v1', quizTotal: 8,
      avatar: 'assets/avatar-mew.jpg',
      glow: '#fbcfe8', bg: '#a34887', glowDark: '#4c1d3e',
      types: ['超能力'],
      weak: [{ t: '蟲', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '惡', m: '2×' }],
      resist: [{ t: '格鬥', m: '0.5×' }, { t: '超能力', m: '0.5×' }],
      ability: '同步',
      move: '變身 ／ 精神強念（全招式學習器！）',
      size: '0.4 m ／ 4.0 kg',
      formTip: '✨ 傳說體內擁有所有寶可夢的基因，幾乎能學會全部招式學習器！點「異色水藍」可以看到超稀有的藍色夢幻喔！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 2 話在派對木桌旁飄來飄去，陪你和小晴一起把整盤披薩借 1 拆成 4 片！',
      forms: [
        { id: 'mew', label: '🩷 粉紅原貌' },
        { id: 'mew-shiny', label: '✨ 異色水藍' }
      ]
    },
    rayquaza: {
      no: 'No.0384', name: '烈空座', en: 'Rayquaza', cat: '天空寶可夢',
      ep: 2, epUrl: 'math-fraction-ops.html', epName: '第 2 話・夢幻與烈空座',
      unitKey: 'el_unit_math_fraction_ops_v1', quizTotal: 8,
      avatar: 'assets/avatar-rayquaza.jpg',
      glow: '#a7f3d0', bg: '#1e765f', glowDark: '#124636',
      types: ['龍', '飛行'],
      weak: [{ t: '冰', m: '4×' }, { t: '岩石', m: '2×' }, { t: '龍', m: '2×' }, { t: '妖精', m: '2×' }],
      resist: [{ t: '地面', m: '0× 無效' }, { t: '草', m: '0.25×' }, { t: '火', m: '0.5×' }, { t: '水', m: '0.5×' }, { t: '格鬥', m: '0.5×' }, { t: '蟲', m: '0.5×' }],
      ability: '氣閘（超級進化：德爾塔氣流）',
      move: '畫龍點睛',
      size: '7.0 m ／ 206.5 kg',
      formTip: '🔥 切換「超級烈空座」時，專屬特性「德爾塔氣流」會吹散飛行屬性弱點，讓冰降回 2×、岩石變 1×！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 2 話降臨晴空鬆餅露臺陪你數格子鬆餅，只要學會畫龍點睛就能不拿超進化石直接超級進化！',
      forms: [
        { id: 'rayquaza', label: '🐉 天空原貌' },
        { id: 'rayquaza-shiny', label: '✨ 異色黑龍' },
        { id: 'rayquaza-mega', label: '🔥 超級烈空座', size: '10.8 m ／ 392.0 kg' },
        { id: 'rayquaza-mega-shiny', label: '✨ 異色黑龍超級進化', size: '10.8 m ／ 392.0 kg' }
      ]
    },
    lucario: {
      no: 'No.0448', name: '路卡利歐', en: 'Lucario', cat: '波導寶可夢',
      ep: 3, epUrl: 'math-four-ops.html', epName: '第 3 話・動物醫院大點名',
      unitKey: 'el_unit_math_four_ops_v1', quizTotal: 8,
      avatar: 'assets/avatar-lucario.jpg',
      glow: '#bae6fd', bg: '#325ea8', glowDark: '#1d316b',
      types: ['格鬥', '鋼'],
      weak: [{ t: '火', m: '2×' }, { t: '格鬥', m: '2×' }, { t: '地面', m: '2×' }],
      resist: [{ t: '毒', m: '0× 無效' }, { t: '岩石', m: '0.25×' }, { t: '蟲', m: '0.25×' }, { t: '鋼', m: '0.5×' }, { t: '龍', m: '0.5×' }, { t: '冰', m: '0.5×' }, { t: '草', m: '0.5×' }, { t: '惡', m: '0.5×' }, { t: '一般', m: '0.5×' }],
      ability: '精神力（超級進化：適應力）',
      move: '波導彈',
      size: '1.2 m ／ 54.0 kg',
      formTip: '⚡ 全部形態都能自由切換 6 種《傳說 Z-A》原版遊戲招式姿態！超級進化後「適應力」會讓本系招式威力變成 2 倍！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 3 話陽光動物醫院早班搭檔！用波導一秒發現小柴犬肚子餓了，陪你照順序分骨頭餅乾。',
      forms: [
        { id: 'lucario-za', label: '⚡ 超級路卡利歐 Z', size: '1.3 m ／ 49.4 kg' },
        { id: 'lucario', label: '💙 原貌' },
        { id: 'lucario-mega', label: '🔥 超級路卡利歐', size: '1.3 m ／ 57.5 kg' },
        { id: 'lucario-shiny', label: '✨ 異色金黃' }
      ]
    },
    gardevoir: {
      no: 'No.0282', name: '沙奈朵', en: 'Gardevoir', cat: '包容寶可夢',
      ep: 3, epUrl: 'math-four-ops.html', epName: '第 3 話・動物醫院大點名',
      unitKey: 'el_unit_math_four_ops_v1', quizTotal: 8,
      avatar: 'assets/avatar-gardevoir.jpg',
      glow: '#bbf7d0', bg: '#2c805d', glowDark: '#184730',
      types: ['超能力', '妖精'],
      weak: [{ t: '毒', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '鋼', m: '2×' }],
      resist: [{ t: '龍', m: '0× 無效' }, { t: '格鬥', m: '0.25×' }, { t: '超能力', m: '0.5×' }],
      ability: '同步（超級進化：妖精皮膚）',
      move: '月亮之力 ／ 精神強念',
      size: '1.6 m ／ 48.4 kg',
      formTip: '✨ 擁有妖精屬性，所以龍屬性招式完全打不到她！點「異色黑禮服超級進化」超夢幻！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 3 話在陽光草地穩穩護住垂耳兔的兩籃小蘋果，陪你發現為什麼「先乘除、後加減」最合理！',
      forms: [
        { id: 'gardevoir', label: '🌿 優雅原貌' },
        { id: 'gardevoir-mega', label: '🤍 超級沙奈朵' },
        { id: 'gardevoir-mega-shiny', label: '✨ 異色黑禮服超級進化' }
      ]
    },
    latias: {
      no: 'No.0380', name: '拉帝亞斯', en: 'Latias', cat: '無限寶可夢',
      ep: 3, epUrl: 'math-four-ops.html', epName: '第 3 話・動物醫院大點名',
      unitKey: 'el_unit_math_four_ops_v1', quizTotal: 8,
      avatar: 'assets/avatar-latias.jpg',
      glow: '#fecdd3', bg: '#a33c5a', glowDark: '#52182b',
      types: ['龍', '超能力'],
      weak: [{ t: '冰', m: '2×' }, { t: '蟲', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '龍', m: '2×' }, { t: '惡', m: '2×' }, { t: '妖精', m: '2×' }],
      resist: [{ t: '地面', m: '0× 飄浮' }, { t: '火', m: '0.5×' }, { t: '水', m: '0.5×' }, { t: '電', m: '0.5×' }, { t: '草', m: '0.5×' }, { t: '格鬥', m: '0.5×' }, { t: '超能力', m: '0.5×' }],
      ability: '飄浮（地面招式無效！）',
      move: '薄霧球',
      size: '1.4 m ／ 40.0 kg',
      formTip: '❤️ 攜帶專屬道具「心之水滴」能同時強化她的龍與超能力屬性招式 20% 喔！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 3 話在海邊保育站浮空穩穩端起兩盤小魚餅乾給小水獺，提醒你乘除一樣大要從左算到右！',
      forms: [
        { id: 'latias', label: '❤️ 紅翼原貌' },
        { id: 'latias-shiny', label: '✨ 異色金黃' },
        { id: 'latias-mega', label: '💜 超級拉帝亞斯', size: '1.8 m ／ 52.0 kg' }
      ]
    },
    togekiss: {
      no: 'No.0468', name: '波克基斯', en: 'Togekiss', cat: '祝福寶可夢',
      ep: 3, epUrl: 'math-four-ops.html', epName: '第 3 話・動物醫院大點名',
      unitKey: 'el_unit_math_four_ops_v1', quizTotal: 8,
      avatar: 'assets/avatar-togekiss.jpg',
      glow: '#bfdbfe', bg: '#3b72ba', glowDark: '#1e3a57',
      types: ['妖精', '飛行'],
      weak: [{ t: '電', m: '2×' }, { t: '冰', m: '2×' }, { t: '毒', m: '2×' }, { t: '岩石', m: '2×' }, { t: '鋼', m: '2×' }],
      resist: [{ t: '地面', m: '0× 無效' }, { t: '龍', m: '0× 無效' }, { t: '格鬥', m: '0.25×' }, { t: '蟲', m: '0.25×' }, { t: '草', m: '0.5×' }, { t: '惡', m: '0.5×' }],
      ability: '天恩（追加效果機率變 2 倍！）',
      move: '空氣斬 ／ 波導彈',
      size: '1.5 m ／ 38.0 kg',
      formTip: '✨ 「天恩」讓空氣斬原本 30% 的畏縮機率直接翻倍成 60%，而且同時免疫地面與龍兩種屬性！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 3 話在溫馨照護室陪你用括號把紅蘿蔔分進兔兔和天竺鼠的點心碗，把好運分給每隻小動物！',
      forms: [
        { id: 'togekiss', label: '🕊️ 祝福原貌' }
      ]
    },
    zygarde: {
      no: 'No.0718', name: '超級基格爾德', en: 'Zygarde', cat: '秩序寶可夢',
      ep: 4, epUrl: 'math-decimals.html', epName: '第 4 話・喚醒超級基格爾德',
      unitKey: 'el_unit_math_decimals_v1', quizTotal: 8,
      avatar: 'assets/avatar-megazygarde.jpg',
      glow: '#99f6e4', bg: '#1d6f5d', glowDark: '#104030',
      types: ['龍', '地面'],
      weak: [{ t: '冰', m: '4×' }, { t: '龍', m: '2×' }, { t: '妖精', m: '2×' }],
      resist: [{ t: '電', m: '0× 無效' }, { t: '火', m: '0.5×' }, { t: '毒', m: '0.5×' }, { t: '岩石', m: '0.5×' }],
      ability: '群聚變形 ／ 氣場破壞',
      move: '核心懲罰 ／ 千箭齊發',
      size: '4.5 m ／ 610.0 kg',
      formTip: '💎 4 種形態全來自《傳說 Z-A》且都附 6 種招式姿態！點點看「10% ➔ 50% ➔ 100% 完全體 ➔ 超級基格爾德」自由變身！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 4 話在密阿雷市從 10% 一路收集能量長條與小細胞進化成超級基格爾德，讓整座城市重新開滿花！',
      forms: [
        { id: 'zygarde-mega', label: '✨ 超級基格爾德', size: '7.7 m ／ 610.0 kg' },
        { id: 'zygarde-10', label: '🐕 10% 形態', size: '1.2 m ／ 33.5 kg' },
        { id: 'zygarde-50', label: '🐍 50% 形態', size: '5.0 m ／ 305.0 kg' },
        { id: 'zygarde-100', label: '🛡️ 100% 完全體', size: '4.5 m ／ 610.0 kg' }
      ]
    },
    miraidon: {
      no: 'No.1008', name: '密勒頓', en: 'Miraidon', cat: '悖謬寶可夢',
      ep: 4, epUrl: 'math-decimals.html', epName: '第 4 話・喚醒超級基格爾德',
      unitKey: 'el_unit_math_decimals_v1', quizTotal: 8,
      avatar: 'assets/avatar-miraidon.jpg',
      glow: '#c7d2fe', bg: '#48409e', glowDark: '#272363',
      types: ['電', '龍'],
      weak: [{ t: '冰', m: '2×' }, { t: '地面', m: '2×' }, { t: '龍', m: '2×' }, { t: '妖精', m: '2×' }],
      resist: [{ t: '電', m: '0.25×' }, { t: '火', m: '0.5×' }, { t: '水', m: '0.5×' }, { t: '草', m: '0.5×' }, { t: '飛行', m: '0.5×' }, { t: '鋼', m: '0.5×' }],
      ability: '強子引擎（展開電氣場地＋特攻 ×1.33）',
      move: '閃電猛衝',
      size: '3.5 m ／ 240.0 kg',
      formTip: '⚡ 專屬招式「閃電猛衝」打中弱點時威力還會再乘 1.33 倍！點「異色銀白」可以欣賞超帥的銀白金屬版密勒頓！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 4 話開著強子引擎載你衝上帕底亞雲海補給台，陪你親眼把 1 整塊能量板拆成 10 條！',
      forms: [
        { id: 'miraidon', label: '⚡ 紫電原貌' },
        { id: 'miraidon-shiny', label: '✨ 異色銀白' }
      ]
    },
    ogerpon: {
      no: 'No.1017', name: '厄鬼椪', en: 'Ogerpon', cat: '面具寶可夢',
      ep: 5, epUrl: 'math-charts.html', epName: '第 5 話・藍莓海洋觀測站',
      unitKey: 'el_unit_math_charts_v1', quizTotal: 8,
      avatar: 'assets/avatar-ogerpon.jpg',
      glow: '#99f6e4', bg: '#0f766e', glowDark: '#0b3d3a',
      types: ['草'],
      weak: [{ t: '火', m: '2×' }, { t: '冰', m: '2×' }, { t: '毒', m: '2×' }, { t: '飛行', m: '2×' }, { t: '蟲', m: '2×' }],
      resist: [{ t: '水', m: '0.5×' }, { t: '電', m: '0.5×' }, { t: '草', m: '0.5×' }, { t: '地面', m: '0.5×' }],
      ability: '不服輸（太晶化：面影輝映 速度＋1）',
      move: '棘藤棒（隨面具變屬性！）',
      size: '1.2 m ／ 39.8 kg',
      formTip: '🍃 切換下方 4 種面具，看看厄鬼椪的配色、屬性、弱點和太晶化「面影輝映」能力怎麼瞬間變化，還能點動作看她揮舞棘藤棒！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 5 話從北上鄉來藍莓海濱當你最活潑的小夥伴！還會換上水井面具跟你一起破解省略符號陷阱！',
      forms: [
        {
          id: 'ogerpon-teal', label: '🍃 碧草面具',
          glow: '#99f6e4', bg: '#0f766e', glowDark: '#0b3d3a',
          types: ['草'],
          weak: [{ t: '火', m: '2×' }, { t: '冰', m: '2×' }, { t: '毒', m: '2×' }, { t: '飛行', m: '2×' }, { t: '蟲', m: '2×' }],
          resist: [{ t: '水', m: '0.5×' }, { t: '電', m: '0.5×' }, { t: '草', m: '0.5×' }, { t: '地面', m: '0.5×' }],
          ability: '不服輸（太晶化：面影輝映 速度＋1）',
          formTip: '🍃 碧草面具：純草屬性，太晶化發動「面影輝映」時直接提升速度 1 階！'
        },
        {
          id: 'ogerpon-wellspring', label: '💧 水井面具',
          glow: '#7dd3fc', bg: '#0369a1', glowDark: '#0c3554',
          types: ['草', '水'],
          weak: [{ t: '毒', m: '2×' }, { t: '飛行', m: '2×' }, { t: '蟲', m: '2×' }],
          resist: [{ t: '水', m: '0× 儲水' }, { t: '地面', m: '0.5×' }, { t: '鋼', m: '0.5×' }],
          ability: '儲水（太晶化：面影輝映 特防＋1）',
          formTip: '💧 水井面具：棘藤棒變水屬性＋特性儲水免疫水招！太晶化時提升特防 1 階！'
        },
        {
          id: 'ogerpon-hearthflame', label: '🔥 火灶面具',
          glow: '#fdba74', bg: '#c2410c', glowDark: '#591c08',
          types: ['草', '火'],
          weak: [{ t: '毒', m: '2×' }, { t: '飛行', m: '2×' }, { t: '岩石', m: '2×' }],
          resist: [{ t: '草', m: '0.25×' }, { t: '電', m: '0.5×' }, { t: '鋼', m: '0.5×' }, { t: '妖精', m: '0.5×' }],
          ability: '破格（太晶化：面影輝映 攻擊＋1）',
          formTip: '🔥 火灶面具：棘藤棒變火屬性＋破格無視對手防禦特性，太晶化攻擊＋1 超猛！'
        },
        {
          id: 'ogerpon-cornerstone', label: '🪨 礎石面具',
          glow: '#cbd5e1', bg: '#475569', glowDark: '#1e293b',
          types: ['草', '岩石'],
          weak: [{ t: '冰', m: '2×' }, { t: '格鬥', m: '2×' }, { t: '蟲', m: '2×' }, { t: '鋼', m: '2×' }],
          resist: [{ t: '一般', m: '0.5×' }, { t: '電', m: '0.5×' }],
          ability: '結實（太晶化：面影輝映 防禦＋1）',
          formTip: '🪨 礎石面具：棘藤棒變岩石屬性＋結實一擊倒不了，太晶化提升防禦 1 階！'
        }
      ]
    },
    kyogre: {
      no: 'No.0382', name: '蓋歐卡', en: 'Kyogre', cat: '海底寶可夢',
      ep: 5, epUrl: 'math-charts.html', epName: '第 5 話・藍莓海洋觀測站',
      unitKey: 'el_unit_math_charts_v1', quizTotal: 8,
      avatar: 'assets/avatar-kyogre.jpg',
      glow: '#7dd3fc', bg: '#075985', glowDark: '#0b2545',
      types: ['水'],
      weak: [{ t: '草', m: '2×' }, { t: '電', m: '2×' }],
      resist: [{ t: '火', m: '0.5×' }, { t: '水', m: '0.5×' }, { t: '冰', m: '0.5×' }, { t: '鋼', m: '0.5×' }],
      ability: '降雨（原始回歸：始源之海）',
      move: '根源波動 ／ 噴水',
      size: '4.5 m ／ 352.0 kg',
      formTip: '🌊 切換「原始蓋歐卡」與異色型態，再試試 6 種原版遊戲招式動作！專屬特性「始源之海」降下大雨，讓火屬性攻擊招式完全失效喔！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 5 話在藍莓淺海灣躍出海面提醒你展開省略符號，也守護著小海龜回游的洋流！',
      forms: [
        {
          id: 'kyogre', label: '🌊 海洋原貌',
          glow: '#7dd3fc', bg: '#075985', glowDark: '#0b2545',
          size: '4.5 m ／ 352.0 kg',
          resist: [{ t: '火', m: '0.5×' }, { t: '水', m: '0.5×' }, { t: '冰', m: '0.5×' }, { t: '鋼', m: '0.5×' }],
          ability: '降雨（一登場自動下雨！）',
          formTip: '🌊 登場就發動「降雨」讓水屬性招式威力變 1.5 倍，配「噴水」與「打雷必中」超帥氣！'
        },
        {
          id: 'kyogre-shiny', label: '✨ 異色粉紫',
          glow: '#f9a8d4', bg: '#9d174d', glowDark: '#3f0c27',
          size: '4.5 m ／ 352.0 kg',
          resist: [{ t: '火', m: '0.5×' }, { t: '水', m: '0.5×' }, { t: '冰', m: '0.5×' }, { t: '鋼', m: '0.5×' }],
          ability: '降雨（一登場自動下雨！）',
          formTip: '✨ 超稀有的粉紫異色蓋歐卡！在深海中閃著霓虹般的夢幻光澤！'
        },
        {
          id: 'kyogre-primal', label: '✨ 原始蓋歐卡',
          glow: '#38bdf8', bg: '#0c4a6e', glowDark: '#061a33',
          size: '9.8 m ／ 430.0 kg',
          resist: [{ t: '火', m: '0× 始源之海' }, { t: '水', m: '0.5×' }, { t: '冰', m: '0.5×' }, { t: '鋼', m: '0.5×' }],
          ability: '始源之海（大雨澆熄火招！）',
          formTip: '✨ 攜帶靛藍色寶珠原始回歸後體長飆升到 9.8 公尺，「始源之海」讓對手的火屬性攻擊招式完全失效！'
        },
        {
          id: 'kyogre-primal-shiny', label: '🌑 異色黑曜原始蓋歐卡',
          glow: '#fde047', bg: '#1e293b', glowDark: '#090d16',
          size: '9.8 m ／ 430.0 kg',
          resist: [{ t: '火', m: '0× 始源之海' }, { t: '水', m: '0.5×' }, { t: '冰', m: '0.5×' }, { t: '鋼', m: '0.5×' }],
          ability: '始源之海（大雨澆熄火招！）',
          formTip: '🌑 原始回歸後的異色蓋歐卡化身帥氣黑曜海皇，全身紋路閃耀金色海洋能量！'
        }
      ]
    },
    dragonite: {
      no: 'No.0149', name: '快龍', en: 'Dragonite', cat: '龍寶可夢',
      ep: 5, epUrl: 'math-charts.html', epName: '第 5 話・藍莓海洋觀測站',
      unitKey: 'el_unit_math_charts_v1', quizTotal: 8,
      avatar: 'assets/avatar-dragonite.jpg',
      glow: '#fed7aa', bg: '#c2410c', glowDark: '#4f1e08',
      types: ['龍', '飛行'],
      weak: [{ t: '冰', m: '4×' }, { t: '岩石', m: '2×' }, { t: '龍', m: '2×' }, { t: '妖精', m: '2×' }],
      resist: [{ t: '地面', m: '0× 無效' }, { t: '草', m: '0.25×' }, { t: '火', m: '0.5×' }, { t: '水', m: '0.5×' }, { t: '格鬥', m: '0.5×' }, { t: '蟲', m: '0.5×' }],
      ability: '多重鱗片（滿血受傷減半！）／ 精神力',
      move: '神速 ／ 暴風',
      size: '2.2 m ／ 210.0 kg',
      formTip: '🧡 溫柔善良的海洋郵差，還能切換《傳說 Z-A》最新登場的「超級快龍」與異色型態，點下方看 6 種原版遊戲動作喔！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 5 話背著郵差包幫海濱診療室送小魚乾，還提醒你看清楚兩張折線圖的縱軸刻度！',
      forms: [
        {
          id: 'dragonite', label: '🧡 海洋郵差原貌',
          glow: '#fed7aa', bg: '#c2410c', glowDark: '#4f1e08',
          size: '2.2 m ／ 210.0 kg'
        },
        {
          id: 'dragonite-shiny', label: '✨ 異色翠綠',
          glow: '#86efac', bg: '#15803d', glowDark: '#0c3b20',
          size: '2.2 m ／ 210.0 kg',
          formTip: '✨ 異色快龍換上一身復古翠綠龍鱗配上深紫羽翼，在天空飛翔超有辨識度！'
        },
        {
          id: 'dragonite-mega', label: '🪽 超級快龍',
          glow: '#fde68a', bg: '#b45309', glowDark: '#451a03',
          size: '2.2 m ／ 290.0 kg',
          formTip: '🪽 《傳說 Z-A》全新登場的超級快龍！頭上展開像哈克龍般的優雅白翼、尾巴點亮水晶寶珠，飛行速度與守護力全面爆發！'
        },
        {
          id: 'dragonite-mega-shiny', label: '✨ 異色超級快龍',
          glow: '#93c5fd', bg: '#1d4ed8', glowDark: '#172554',
          size: '2.2 m ／ 290.0 kg',
          formTip: '✨ 異色超級快龍宛如天空藍寶石般耀眼，展開白翼飛越雲海超夢幻！'
        }
      ]
    },
    diancie: {
      no: 'No.0719', name: '蒂安希', en: 'Diancie', cat: '寶石寶可夢',
      ep: 6, epUrl: 'math-triangles.html', epName: '第 6 話・星光水晶屋頂',
      unitKey: 'el_unit_triangles_v1', quizTotal: 8,
      avatar: 'assets/avatar-diancie.jpg',
      glow: '#fbcfe8', bg: '#be185d', glowDark: '#4a1230',
      types: ['岩石', '妖精'],
      weak: [{ t: '鋼', m: '4×' }, { t: '水', m: '2×' }, { t: '草', m: '2×' }, { t: '地面', m: '2×' }],
      resist: [{ t: '龍', m: '0× 無效' }, { t: '一般', m: '0.5×' }, { t: '火', m: '0.5×' }, { t: '飛行', m: '0.5×' }, { t: '蟲', m: '0.5×' }, { t: '惡', m: '0.5×' }],
      ability: '恆淨之軀（超級進化：魔法鏡！）',
      move: '鑽石風暴 ／ 月亮之力',
      size: '0.7 m ／ 8.8 kg',
      formTip: '💎 全部形態都支援 6 種原版遊戲動作！專屬招式「鑽石風暴」除了傷害高，還有高機率大幅提升自身防禦；超級進化後的「魔法鏡」能反彈對手變化招式喔！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 6 話在陽光水晶露臺陪你用直角三角板比對最大角，還一起打造閃亮全等星光徽章！',
      forms: [
        {
          id: 'diancie', label: '💎 粉鑽公主原貌',
          glow: '#fbcfe8', bg: '#be185d', glowDark: '#4a1230',
          size: '0.7 m ／ 8.8 kg',
          ability: '恆淨之軀（能力不會被對手降低）'
        },
        {
          id: 'diancie-shiny', label: '✨ 異色星夜粉鑽',
          glow: '#f9a8d4', bg: '#831843', glowDark: '#2e0819',
          size: '0.7 m ／ 8.8 kg',
          ability: '恆淨之軀（能力不會被對手降低）',
          formTip: '✨ 異色蒂安希換上深邃的星夜禮服與濃郁玫瑰粉鑽，宛如夜空裡最閃耀的寶石！'
        },
        {
          id: 'diancie-mega', label: '👑 超級蒂安希',
          glow: '#fda4af', bg: '#e11d48', glowDark: '#4c0519',
          size: '1.1 m ／ 27.8 kg',
          ability: '魔法鏡（把對手的變化招式原封不動反彈回去！）',
          formTip: '👑 超級進化後展開晶瑩粉鑽長裙與雙條水晶彩帶，速度與特攻同步大爆發，被稱為「皇室粉紅公主」！'
        },
        {
          id: 'diancie-mega-shiny', label: '✨ 異色超級蒂安希',
          glow: '#f472b6', bg: '#701a75', glowDark: '#2e0a36',
          size: '1.1 m ／ 27.8 kg',
          ability: '魔法鏡（把對手的變化招式原封不動反彈回去！）',
          formTip: '✨ 異色超級蒂安希披上夢幻黑紫禮服與透亮粉紅鑽石，施展鑽石風暴美得像星光秀！'
        }
      ]
    },
    metagross: {
      no: 'No.0376', name: '巨金怪', en: 'Metagross', cat: '鐵足寶可夢',
      ep: 6, epUrl: 'math-triangles.html', epName: '第 6 話・星光水晶屋頂',
      unitKey: 'el_unit_triangles_v1', quizTotal: 8,
      avatar: 'assets/avatar-metagross.jpg',
      glow: '#bae6fd', bg: '#0369a1', glowDark: '#0c2745',
      types: ['鋼', '超能力'],
      weak: [{ t: '火', m: '2×' }, { t: '地面', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '惡', m: '2×' }],
      resist: [{ t: '毒', m: '0× 無效' }, { t: '超能力', m: '0.25×' }, { t: '一般', m: '0.5×' }, { t: '草', m: '0.5×' }, { t: '冰', m: '0.5×' }, { t: '飛行', m: '0.5×' }, { t: '岩石', m: '0.5×' }, { t: '龍', m: '0.5×' }, { t: '鋼', m: '0.5×' }, { t: '妖精', m: '0.5×' }],
      ability: '恆淨之軀（超級進化：硬爪！）',
      move: '彗星拳 ／ 子彈拳',
      size: '1.6 m ／ 550.0 kg',
      formTip: '🤖 全部形態都支援 6 種原版遊戲動作！擁有 4 顆超越超級電腦的大腦，異色還是超帥的「銀白×黃金 X」配色喔！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>第 6 話在屋頂花園和藍莓木工坊幫你測量斜放等腰三角形、實證兩個直角合不起來，還用超能力翻轉重疊全等徽章！',
      forms: [
        {
          id: 'metagross', label: '🤖 鋼鐵四腦原貌',
          glow: '#bae6fd', bg: '#0369a1', glowDark: '#0c2745',
          size: '1.6 m ／ 550.0 kg',
          ability: '恆淨之軀（能力不會被對手降低）'
        },
        {
          id: 'metagross-shiny', label: '✨ 異色銀白黃金',
          glow: '#fde68a', bg: '#b45309', glowDark: '#3f2206',
          size: '1.6 m ／ 550.0 kg',
          ability: '恆淨之軀（能力不會被對手降低）',
          formTip: '✨ 超高人氣的冠軍大吾招牌異色巨金怪！閃亮銀白裝甲配上耀眼黃金 X 標誌，帥度爆表！'
        },
        {
          id: 'metagross-mega', label: '⚡ 超級巨金怪',
          glow: '#7dd3fc', bg: '#1d4ed8', glowDark: '#101f4d',
          size: '2.5 m ／ 942.9 kg',
          ability: '硬爪（接觸類招式威力大幅提升 1.3 倍！）',
          formTip: '⚡ 超級進化後由 1 隻巨金怪＋1 隻金屬怪＋2 隻鐵啞鈴合體，高速懸浮空中揮出硬爪加持的彗星拳！'
        },
        {
          id: 'metagross-mega-shiny', label: '✨ 異色超級巨金怪',
          glow: '#fef08a', bg: '#a16207', glowDark: '#362105',
          size: '2.5 m ／ 942.9 kg',
          ability: '硬爪（接觸類招式威力大幅提升 1.3 倍！）',
          formTip: '✨ 銀白裝甲與黃金爪尖在空中閃閃發光，四腦全開計算速度無人能敵！'
        }
      ]
    },
    latios: {
      no: 'No.0381', name: '拉帝歐斯', en: 'Latios', cat: '無限寶可夢',
      ep: '國語1', epUrl: 'chinese-rhetoric.html', epName: '國語第 1 話・森林動物觀察日記',
      unitKey: 'el_unit_zh_rhetoric_v1', quizTotal: 8,
      avatar: 'assets/avatar-latios.jpg',
      glow: '#bfdbfe', bg: '#1d4ed8', glowDark: '#172554',
      types: ['龍', '超能力'],
      weak: [{ t: '冰', m: '2×' }, { t: '蟲', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '龍', m: '2×' }, { t: '惡', m: '2×' }, { t: '妖精', m: '2×' }],
      resist: [{ t: '地面', m: '0× 飄浮' }, { t: '火', m: '0.5×' }, { t: '水', m: '0.5×' }, { t: '電', m: '0.5×' }, { t: '草', m: '0.5×' }, { t: '格鬥', m: '0.5×' }, { t: '超能力', m: '0.5×' }],
      ability: '飄浮（地面招式無效！）',
      move: '潔淨光芒 ／ 流星群',
      size: '2.0 m ／ 60.0 kg',
      formTip: '💙 全部形態都支援 6 種原版遊戲招式動作！專屬招式「潔淨光芒」有 50% 機率降低對手特防；攜帶「心之水滴」還能強化超能力與龍屬性招式 1.2 倍喔！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>在北上鄉森林與月牙湖畔用心靈感應分享眼前畫面，陪你把平淡日記升級成五感、擬人、譬喻與排比佳句！',
      forms: [
        {
          id: 'latios', label: '💙 藍翼原貌',
          glow: '#bfdbfe', bg: '#1d4ed8', glowDark: '#172554',
          size: '2.0 m ／ 60.0 kg'
        },
        {
          id: 'latios-shiny', label: '✨ 異色翡翠綠',
          glow: '#6ee7b7', bg: '#047857', glowDark: '#063327',
          size: '2.0 m ／ 60.0 kg',
          formTip: '✨ 異色拉帝歐斯換上一身清爽的翡翠薄荷綠與金色雙眼，像森林裡的風之精靈！'
        },
        {
          id: 'latios-mega', label: '💜 超級拉帝歐斯',
          glow: '#ddd6fe', bg: '#6d28d9', glowDark: '#2e1065',
          size: '2.3 m ／ 70.0 kg',
          formTip: '💜 超級進化後流線雙翼大幅展開，飛行速度甚至能超越噴射機喔！'
        },
        {
          id: 'latios-mega-shiny', label: '✨ 異色超級拉帝歐斯',
          glow: '#6ee7b7', bg: '#0f766e', glowDark: '#08332f',
          size: '2.3 m ／ 70.0 kg',
          formTip: '✨ 異色超級拉帝歐斯以碧綠機翼劃破長空，發出潔淨光芒與流星群超帥氣！'
        }
      ]
    },
    gengar: {
      no: 'No.0094', name: '耿鬼', en: 'Gengar', cat: '影子寶可夢',
      ep: '國語2', epUrl: 'chinese-words.html', epName: '國語第 2 話・動物醫院病歷偵探',
      unitKey: 'el_unit_zh_words_v1', quizTotal: 8,
      avatar: 'assets/avatar-gengar.jpg',
      glow: '#ddd6fe', bg: '#6d28d9', glowDark: '#26114d',
      types: ['幽靈', '毒'],
      weak: [{ t: '地面', m: '2×' }, { t: '超能力', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '惡', m: '2×' }],
      resist: [{ t: '一般', m: '0× 無效' }, { t: '格鬥', m: '0× 無效' }, { t: '毒', m: '0.25×' }, { t: '蟲', m: '0.25×' }, { t: '草', m: '0.5×' }, { t: '妖精', m: '0.5×' }],
      ability: '詛咒之軀（超級進化：踩影！）',
      move: '暗影球 ／ 污泥炸彈',
      size: '1.5 m ／ 40.5 kg',
      formTip: '👻 全部形態都支援 6 種原版遊戲動作！一定要切換看看超高人氣的「✨ 異色超級耿鬼」——會從紫色大變身成雪白夢幻公主配色喔！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>國語第 2 話在動物醫院檔案室裡調皮考你形近字、同音字、多音字與成語，全都被小語偵探抓包啦！',
      forms: [
        {
          id: 'gengar', label: '👻 調皮紫影原貌',
          glow: '#ddd6fe', bg: '#6d28d9', glowDark: '#26114d',
          size: '1.5 m ／ 40.5 kg',
          ability: '詛咒之軀（被擊中時有機會封鎖對手招式）'
        },
        {
          id: 'gengar-shiny', label: '✨ 異色霧紫',
          glow: '#e9d5ff', bg: '#581c87', glowDark: '#210d38',
          size: '1.5 m ／ 40.5 kg',
          ability: '詛咒之軀（被擊中時有機會封鎖對手招式）',
          formTip: '✨ 異色耿鬼帶著低調的冷灰霧紫，但千萬別小看它——按右邊「異色超級耿鬼」會出現驚天大變身！'
        },
        {
          id: 'gengar-mega', label: '🔮 超級耿鬼',
          glow: '#f5d0fe', bg: '#86198f', glowDark: '#360a3b',
          size: '1.4 m ／ 40.5 kg',
          ability: '踩影（讓非幽靈屬性的對手無法替換退場！）',
          formTip: '🔮 下半身潛入次元影子、額頭睜開第三隻金色眼睛，特攻飆升到極致的超級耿鬼！'
        },
        {
          id: 'gengar-mega-shiny', label: '🤍 異色雪白超級耿鬼',
          glow: '#fbcfe8', bg: '#db2777', glowDark: '#4a1230',
          size: '1.4 m ／ 40.5 kg',
          ability: '踩影（讓非幽靈屬性的對手無法替換退場！）',
          formTip: '🤍 全寶可夢界人氣數一數二的異色超級進化！潔白如雪的身軀搭上淡粉紅漸層，超夢幻超可愛！'
        }
      ]
    },
    mewtwo: {
      no: 'No.0150', name: '超夢', en: 'Mewtwo', cat: '基因寶可夢',
      ep: '國語3', epUrl: 'chinese-sentences.html', epName: '國語第 3 話・雲端廣播飛艇',
      unitKey: 'el_unit_zh_sentences_v1', quizTotal: 8,
      avatar: 'assets/avatar-mewtwo.jpg',
      glow: '#c7d2fe', bg: '#4f46e5', glowDark: '#1b1d52',
      types: ['超能力'],
      weak: [{ t: '蟲', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '惡', m: '2×' }],
      resist: [{ t: '格鬥', m: '0.5×' }, { t: '超能力', m: '0.5×' }],
      ability: '壓迫感（超級 X：不屈之心 ／ 超級 Y：不眠！）',
      move: '精神擊破 ／ 波導彈',
      size: '2.0 m ／ 122.0 kg',
      formTip: '🔮 超罕見擁有「超級超夢 X」與「超級超夢 Y」雙重超級進化，而且全 6 種形態都支援 6 種原版遊戲動作與翡翠綠異色喔！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>國語第 3 話在帕底亞雲端廣播飛艇陪你審核廣播稿，修好複句邏輯、抓出病句冗詞，還點亮了分號與對話標點！',
      forms: [
        {
          id: 'mewtwo', label: '🔮 傳說原貌',
          glow: '#c7d2fe', bg: '#4f46e5', glowDark: '#1b1d52',
          size: '2.0 m ／ 122.0 kg',
          types: ['超能力'],
          weak: [{ t: '蟲', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '惡', m: '2×' }],
          resist: [{ t: '格鬥', m: '0.5×' }, { t: '超能力', m: '0.5×' }],
          ability: '壓迫感（讓對手消耗雙倍招式 PP）'
        },
        {
          id: 'mewtwo-shiny', label: '💚 異色翡翠尾',
          glow: '#86efac', bg: '#15803d', glowDark: '#0b381e',
          size: '2.0 m ／ 122.0 kg',
          types: ['超能力'],
          weak: [{ t: '蟲', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '惡', m: '2×' }],
          resist: [{ t: '格鬥', m: '0.5×' }, { t: '超能力', m: '0.5×' }],
          ability: '壓迫感（讓對手消耗雙倍招式 PP）',
          formTip: '💚 異色超夢換上清亮翡翠綠尾巴與明亮雙眼，散發超獨特的清爽能量！'
        },
        {
          id: 'mewtwo-mega-x', label: '🥊 超級超夢 X',
          glow: '#a5b4fc', bg: '#3730a3', glowDark: '#17154a',
          size: '2.3 m ／ 127.0 kg',
          types: ['超能力', '格鬥'],
          weak: [{ t: '飛行', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '妖精', m: '2×' }],
          resist: [{ t: '格鬥', m: '0.5×' }, { t: '岩石', m: '0.5×' }],
          ability: '不屈之心（畏縮時速度提升！）',
          formTip: '🥊 新增「格鬥」屬性！強壯雙肩與近戰氣場讓物理攻擊力飆上寶可夢界巔峰！'
        },
        {
          id: 'mewtwo-mega-x-shiny', label: '✨ 異色超級 X',
          glow: '#6ee7b7', bg: '#047857', glowDark: '#063327',
          size: '2.3 m ／ 127.0 kg',
          types: ['超能力', '格鬥'],
          weak: [{ t: '飛行', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '妖精', m: '2×' }],
          resist: [{ t: '格鬥', m: '0.5×' }, { t: '岩石', m: '0.5×' }],
          ability: '不屈之心（畏縮時速度提升！）'
        },
        {
          id: 'mewtwo-mega-y', label: '⚡ 超級超夢 Y',
          glow: '#f0abfc', bg: '#7e22ce', glowDark: '#2e0b4f',
          size: '1.5 m ／ 33.0 kg',
          types: ['超能力'],
          weak: [{ t: '蟲', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '惡', m: '2×' }],
          resist: [{ t: '格鬥', m: '0.5×' }, { t: '超能力', m: '0.5×' }],
          ability: '不眠（完全不會陷入睡眠狀態！）',
          formTip: '⚡ 尾巴移到頭頂化為超流線浮游型態，體重變得輕盈無比、精神擊破的念力威力直衝雲霄！'
        },
        {
          id: 'mewtwo-mega-y-shiny', label: '✨ 異色超級 Y',
          glow: '#86efac', bg: '#0f766e', glowDark: '#08332f',
          size: '1.5 m ／ 33.0 kg',
          types: ['超能力'],
          weak: [{ t: '蟲', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '惡', m: '2×' }],
          resist: [{ t: '格鬥', m: '0.5×' }, { t: '超能力', m: '0.5×' }],
          ability: '不眠（完全不會陷入睡眠狀態！）'
        }
      ]
    },
    celebi: {
      no: 'No.0251', name: '時拉比', en: 'Celebi', cat: '時空穿越寶可夢',
      ep: '國語4', epUrl: 'chinese-reading.html', epName: '國語第 4 話・藍莓動物圖書館',
      unitKey: 'el_unit_zh_reading_v1', quizTotal: 8,
      avatar: 'assets/avatar-celebi.jpg',
      glow: '#bbf7d0', bg: '#15803d', glowDark: '#0b381e',
      types: ['超能力', '草'],
      weak: [{ t: '蟲', m: '4×' }, { t: '火', m: '2×' }, { t: '冰', m: '2×' }, { t: '毒', m: '2×' }, { t: '飛行', m: '2×' }, { t: '幽靈', m: '2×' }, { t: '惡', m: '2×' }],
      resist: [{ t: '水', m: '0.5×' }, { t: '草', m: '0.5×' }, { t: '電', m: '0.5×' }, { t: '格鬥', m: '0.5×' }, { t: '地面', m: '0.5×' }, { t: '超能力', m: '0.5×' }],
      ability: '自然回復（退場立刻解除所有異常狀態！）',
      move: '魔法葉 ／ 治癒之願',
      size: '0.6 m ／ 5.0 kg',
      formTip: '🌿 森林之神時拉比！切換「🌸 異色櫻花粉」就能欣賞超夢幻的粉紅花瓣時拉比，點下方還能看牠施展時空穿梭、魔法葉與治癒之願喔！',
      story: '🌟 <strong>小語的旅團紀錄：</strong>國語第 4 話在藍莓動物圖書館帶著你穿梭順敘與倒敘時間軸，學會交叉查表、抓主旨與言行推論！',
      forms: [
        {
          id: 'celebi', label: '🌿 嫩葉森林原貌',
          glow: '#bbf7d0', bg: '#15803d', glowDark: '#0b381e',
          size: '0.6 m ／ 5.0 kg'
        },
        {
          id: 'celebi-shiny', label: '🌸 異色櫻花粉',
          glow: '#fbcfe8', bg: '#db2777', glowDark: '#4a1230',
          size: '0.6 m ／ 5.0 kg',
          formTip: '🌸 宛如春天櫻花精靈般甜美夢幻的異色時拉比！拍動透亮小羽翼在花雨裡飛舞超可愛！'
        }
      ]
    }
  };


  const DEX_ORDER = Object.keys(DEX_DATA);

  // Pre-compute playground metadata for every Pokémon (height, national #, forms, tags)
  const DEX_META = {};
  DEX_ORDER.forEach((id, orderIdx) => {
    const d = DEX_DATA[id];
    const noMatch = String(d.no || "").match(/(\d+)/);
    const noNum = noMatch ? parseInt(noMatch[1], 10) : 9999;
    const hMatch = String(d.size || "").match(/([\d.]+)\s*m/i);
    const wMatch = String(d.size || "").match(/([\d.]+)\s*kg/i);
    const forms = Array.isArray(d.forms) ? d.forms : [];
    const hasMega = forms.some(f => /mega|primal/i.test(f.id || "") || /超級|原始/.test(f.label || ""));
    const hasShiny = forms.some(f => /shiny/i.test(f.id || "") || /異色/.test(f.label || ""));
    const allTypesSet = new Set(d.types || []);
    forms.forEach(f => { (f.types || []).forEach(t => allTypesSet.add(t)); });
    DEX_META[id] = {
      id,
      orderIdx,
      noNum,
      heightM: hMatch ? parseFloat(hMatch[1]) : 1.0,
      weightKg: wMatch ? parseFloat(wMatch[1]) : 20.0,
      formCount: forms.length,
      hasMega,
      hasShiny,
      isLegend: LEGEND_IDS.has(id),
      allTypes: Array.from(allTypesSet)
    };
  });

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function loadCodexUnlocked() {
    const parsed = loadJSON(CODEX_KEY, {});
    return (parsed && typeof parsed === "object" && !Array.isArray(parsed)) ? parsed : {};
  }

  function isPreviewAll() {
    const cfg = loadJSON(ADMIN_KEY, null);
    return Boolean(cfg && cfg.previewAllCodex);
  }

  function isUnitUnlockedPersistent(unitKey, unitObj, qTotFallback) {
    const codex = loadCodexUnlocked();
    const rec = codex[unitKey];
    if (rec && rec.unlocked) return true;
    const u = unitObj !== undefined ? unitObj : loadJSON(unitKey, null);
    const qTot = (u && u.quizTotal) || qTotFallback || 8;
    const qAns = (u && typeof u.quizAnswered === "number")
      ? u.quizAnswered
      : (u && u.quizPicks ? Object.keys(u.quizPicks).length : 0);
    const earnedFromUnit = Boolean(u && (u.partnerUnlocked || (qTot > 0 && qAns >= qTot)));
    if (earnedFromUnit) {
      codex[unitKey] = {
        unlocked: true,
        bestScore: Math.max((rec && rec.bestScore) || 0, (u && typeof u.quizScore === "number") ? u.quizScore : qTot),
        quizTotal: qTot,
        unlockedAt: (rec && rec.unlockedAt) || Date.now()
      };
      saveJSON(CODEX_KEY, codex);
      return true;
    }
    return false;
  }

  function getUnlockStatus(dexId) {
    const d = DEX_DATA[dexId];
    if (!d) return { unlocked: false, earned: false, preview: false, qAns: 0, qTot: 8 };
    const u = loadJSON(d.unitKey, null);
    const qTot = (u && u.quizTotal) || d.quizTotal || 8;
    const qAns = (u && typeof u.quizAnswered === "number")
      ? u.quizAnswered
      : (u && u.quizPicks ? Object.keys(u.quizPicks).length : 0);
    const earned = isUnitUnlockedPersistent(d.unitKey, u, qTot);
    const preview = isPreviewAll();
    return { unlocked: preview || earned, earned, preview, qAns, qTot };
  }

  function getUnlockedIds() {
    return DEX_ORDER.filter(id => getUnlockStatus(id).unlocked);
  }

  function getEarnedIds() {
    return DEX_ORDER.filter(id => getUnlockStatus(id).earned);
  }

  function getUnlockTimestamp(dexId) {
    const d = DEX_DATA[dexId];
    if (!d) return 0;
    const codex = loadCodexUnlocked();
    const rec = codex[d.unitKey];
    return (rec && rec.unlocked && typeof rec.unlockedAt === "number") ? rec.unlockedAt : 0;
  }

  function loadSeenMap() {
    const raw = loadJSON(SEEN_KEY, {});
    return (raw && typeof raw === "object" && !Array.isArray(raw)) ? raw : {};
  }

  function markPartnerSeen(dexId) {
    if (!DEX_DATA[dexId]) return;
    const seen = loadSeenMap();
    if (!seen[dexId]) {
      seen[dexId] = Date.now();
      saveJSON(SEEN_KEY, seen);
    }
  }

  function markAllNewSeen() {
    const seen = loadSeenMap();
    let changed = false;
    getEarnedIds().forEach(id => {
      if (!seen[id]) {
        seen[id] = Date.now();
        changed = true;
      }
    });
    if (changed) saveJSON(SEEN_KEY, seen);
  }

  function getUnseenNewIds() {
    const seen = loadSeenMap();
    const earned = getEarnedIds();
    // In preview-only mode (0 real unlocks), only highlight the 2 newest preview catches not in default party
    const source = earned.length > 0
      ? earned
      : (isPreviewAll() ? getRecentCatches(["rayquaza", "arceus", "mewtwo", "celebi", "diancie", "gengar"], 2) : []);
    const unseen = source.filter(id => !seen[id]);
    // Sort newest unlocked first; tie-break by reverse DEX_ORDER
    unseen.sort((a, b) => {
      const diff = getUnlockTimestamp(b) - getUnlockTimestamp(a);
      return diff !== 0 ? diff : (DEX_META[b].orderIdx - DEX_META[a].orderIdx);
    });
    return unseen;
  }

  // Latest unlocked Pokémon not already sitting in the 6-slot party (always available for quick access!)
  function getRecentCatches(excludeIds, maxCount) {
    const cap = typeof maxCount === "number" ? maxCount : 2;
    const excludeSet = new Set(Array.isArray(excludeIds) ? excludeIds : []);
    const earned = getEarnedIds();
    const pool = earned.length > 0 ? earned.slice() : (isPreviewAll() ? getUnlockedIds() : []);
    if (!pool.length) return [];
    pool.sort((a, b) => {
      const diff = getUnlockTimestamp(b) - getUnlockTimestamp(a);
      return diff !== 0 ? diff : (DEX_META[b].orderIdx - DEX_META[a].orderIdx);
    });
    return pool.filter(id => !excludeSet.has(id) && DEX_DATA[id]).slice(0, cap);
  }

  // Party of up to 6 chosen favorite Pokémon!
  function getSavedParty() {
    const raw = loadJSON(PARTY_KEY, null);
    if (!Array.isArray(raw)) return null;
    const valid = [];
    raw.forEach(id => {
      if (DEX_DATA[id] && !valid.includes(id) && valid.length < MAX_PARTY) {
        if (getUnlockStatus(id).unlocked) valid.push(id);
      }
    });
    return valid;
  }

  // Auto-invite newly earned partners ONLY if party still has empty slots (never kicks existing 6!)
  function syncAutoRecruitNew() {
    const unseen = getUnseenNewIds();
    if (!unseen.length) return;
    const saved = getSavedParty();
    if (saved === null) return; // default mode already surfaces latest unlocked!
    if (saved.length >= MAX_PARTY) return; // never evict Xiaoyu's full 6-Pokémon squad!
    let changed = false;
    unseen.forEach(id => {
      if (saved.length < MAX_PARTY && !saved.includes(id)) {
        saved.unshift(id); // put brand-new catch right up front while slots are free!
        changed = true;
      }
    });
    if (changed) saveJSON(PARTY_KEY, saved);
  }

  function getDisplayParty() {
    syncAutoRecruitNew();
    const saved = getSavedParty();
    if (saved !== null) return saved;
    // Smart default before Xiaoyu customizes her dream team:
    // Show up to 6 most recently earned partners (newest first!), or 6 iconic starters in preview mode!
    const earned = getEarnedIds();
    if (earned.length > 0) {
      const sortedEarned = earned.slice().sort((a, b) => {
        const diff = getUnlockTimestamp(b) - getUnlockTimestamp(a);
        return diff !== 0 ? diff : (DEX_META[b].orderIdx - DEX_META[a].orderIdx);
      });
      return sortedEarned.slice(0, MAX_PARTY);
    }
    if (isPreviewAll()) {
      const iconic = ["rayquaza", "arceus", "mewtwo", "celebi", "diancie", "gengar"];
      return iconic.filter(id => DEX_DATA[id]).slice(0, MAX_PARTY);
    }
    return [];
  }

  function isInParty(dexId) {
    return getDisplayParty().includes(dexId);
  }

  function toggleParty(dexId) {
    if (!DEX_DATA[dexId]) return { ok: false, reason: "invalid", party: getDisplayParty() };
    if (!getUnlockStatus(dexId).unlocked) return { ok: false, reason: "locked", party: getDisplayParty() };
    let party = getSavedParty();
    if (party === null) party = getDisplayParty().slice();
    const idx = party.indexOf(dexId);
    if (idx >= 0) {
      party.splice(idx, 1);
      saveJSON(PARTY_KEY, party);
      return { ok: true, action: "removed", party };
    }
    if (party.length >= MAX_PARTY) {
      return { ok: false, reason: "full", max: MAX_PARTY, party };
    }
    party.push(dexId);
    saveJSON(PARTY_KEY, party);
    return { ok: true, action: "added", party };
  }

  function removeFromParty(dexId) {
    let party = getSavedParty();
    if (party === null) party = getDisplayParty().slice();
    const idx = party.indexOf(dexId);
    if (idx >= 0) {
      party.splice(idx, 1);
      saveJSON(PARTY_KEY, party);
      return { ok: true, party };
    }
    return { ok: false, party };
  }

  function moveParty(fromIdx, toIdx) {
    let party = getSavedParty();
    if (party === null) party = getDisplayParty().slice();
    if (fromIdx < 0 || fromIdx >= party.length || toIdx < 0 || toIdx >= party.length || fromIdx === toIdx) {
      return { ok: false, party };
    }
    const [moved] = party.splice(fromIdx, 1);
    party.splice(toIdx, 0, moved);
    saveJSON(PARTY_KEY, party);
    return { ok: true, party, movedId: moved };
  }

  function getAllPresentTypes() {
    const typeOrder = Object.keys(TYPE_STYLE);
    const present = new Set();
    DEX_ORDER.forEach(id => {
      (DEX_DATA[id].types || []).forEach(t => present.add(t));
    });
    return typeOrder.filter(t => present.has(t));
  }

  global.PokedexCatalog = {
    CODEX_KEY,
    ADMIN_KEY,
    PARTY_KEY,
    SEEN_KEY,
    MAX_PARTY,
    TYPE_STYLE,
    DEX_DATA,
    DEX_ORDER,
    DEX_META,
    loadCodexUnlocked,
    isUnitUnlockedPersistent,
    isPreviewAll,
    getUnlockStatus,
    getUnlockTimestamp,
    getUnlockedIds,
    getEarnedIds,
    getUnseenNewIds,
    getRecentCatches,
    markPartnerSeen,
    markAllNewSeen,
    getSavedParty,
    getDisplayParty,
    isInParty,
    toggleParty,
    removeFromParty,
    moveParty,
    getAllPresentTypes
  };
})(window);
