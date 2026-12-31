/* ==========================================================================
   Declarative Unit Manifest (Layer 3):
   數學四上・第 4 單元（二位小數位值、小數點對齊加減、整數減小數與借位、小數乘整數）
   《喚醒超級基格爾德！密阿雷市小數天空冒險》
   Pure data manifest — zero DOM manipulation or runtime control flow!
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

  SH.units = SH.units || {};
  SH.units.mathDecimals = {
    meta: {
      unitKey: 'el_unit_math_decimals_v1',
      schemaVer: 2,
      quizVer: 2,
      epChip: '🌟 星光獸醫旅團・第 4 話',
      title: '💎 喚醒超級基格爾德',
      subtitle: '密阿雷市・帕底亞雲海・超級基格爾德',
      quizTitle: '🌟 密阿雷市修復任務',
      quizNavLabel: '🌟 修復任務',
      retryWord: '換個數字',
      themeColor: { light: '#f5fdf9', dark: '#0a1716' },
      partners: [
        { name: '超級基格爾德', avatar: 'assets/avatar-megazygarde.jpg' },
        { name: '密勒頓', avatar: 'assets/avatar-miraidon.jpg' }
      ]
    },

    avatars: {
      mei: {
        name: '💜 小語', img: 'assets/avatar-xiaomei.jpg', align: 'left',
        ring: '#ec4899', tagBg: '#fce7f3', tagInk: '#9d174d', bubbleBg: '#fff5fa', bubbleBorder: '#f9a8d4'
      },
      z10: {
        name: '🌿 基格爾德 10%', img: 'assets/avatar-zygarde10.jpg', align: 'right',
        ring: '#059669', tagBg: '#d1fae5', tagInk: '#065f46', bubbleBg: '#ecfdf5', bubbleBorder: '#6ee7b7'
      },
      z50: {
        name: '🐉 基格爾德 50%', img: 'assets/avatar-zygarde50.jpg', align: 'right',
        ring: '#059669', tagBg: '#d1fae5', tagInk: '#065f46', bubbleBg: '#ecfdf5', bubbleBorder: '#6ee7b7'
      },
      miraidon: {
        name: '⚡ 密勒頓', img: 'assets/avatar-miraidon.jpg', align: 'right',
        ring: '#7c3aed', tagBg: '#ede9fe', tagInk: '#5b21b6', bubbleBg: '#f5f3ff', bubbleBorder: '#c4b5fd'
      },
      z100: {
        name: '🛡️ 完全體 100%', img: 'assets/avatar-zygarde100.jpg', align: 'right',
        ring: '#0284c7', tagBg: '#e0f2fe', tagInk: '#075985', bubbleBg: '#f0f9ff', bubbleBorder: '#7dd3fc'
      },
      zmega: {
        name: '✨ 超級基格爾德', img: 'assets/avatar-megazygarde.jpg', align: 'right',
        ring: '#d97706', tagBg: '#fef3c7', tagInk: '#92400e', bubbleBg: '#fffbeb', bubbleBorder: '#fcd34d'
      }
    },

    compVidMap: {
      'assets/dec-story-1-place.jpg': 'assets/anim/dec-s1-loop.mp4',
      'assets/dec-story-2-before.jpg': 'assets/anim/dec-s2-before-loop.mp4',
      'assets/dec-story-2-after.jpg': 'assets/anim/dec-s2-after-loop.mp4',
      'assets/dec-story-3-before.jpg': 'assets/anim/dec-s3-before-loop.mp4',
      'assets/dec-story-3-after.jpg': 'assets/anim/dec-s3-after-loop.mp4',
      'assets/dec-story-4-before.jpg': 'assets/anim/dec-s4-before-loop.mp4',
      'assets/dec-story-4-after.jpg': 'assets/anim/dec-s4-after-loop.mp4',
      'assets/dec-story-5-mega.jpg': 'assets/anim/dec-s5-loop.mp4'
    },

    scenes: [
      {
        navLabel: '🌿 1. 野生特區：10% 形態',
        title: '第 1 站・野生特區：基格爾德 10% 形態（0.1 和 0.01 差十倍！）',
        img: 'assets/dec-story-1-place.jpg',
        vidBeforeLoop: 'assets/anim/dec-s1-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「基格爾德！剛在旅團動物醫院收到密阿雷市樹葉枯黃的求救信，我就趕來找你了！石桌上左盤有 <span class="hl-a">3 條長長的能量條</span>，右盤有 <span class="hl-b">3 顆小小單獨的細胞</span>！」' },
              { who: 'z10', text: '「汪嗚！10 顆小細胞湊成 1 條長條、10 條（共 100 顆）才湊成 1 整塊能量板！這兩盤雖然都是 3 個，但長條和小細胞合起來一共是多少能量呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把盤子裡的能量照成小數算式',
            headChip: '第 4 話・第 1 / 5 站',
            nextLabel: '③ 算一算＋看回大圖 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '左盤：<span class="hl-a">3 條長條</span>（10 條湊成 1 整塊）', math: '0.3' },
              { who: 'z10', tone: 'tone-b', life: '右盤：<span class="hl-b">3 顆小細胞</span>（100 顆湊成 1 整塊）', math: '0.03' },
              { who: 'mei', tone: 'tone-c', life: '想知道兩盤合起來一共是多少？', math: '0.3 ＋ 0.03 ＝ ？' }
            ],
            why: '💡 <strong>為什麼長條寫 0.3、小細胞寫 0.03？</strong>1 整塊分 10 條、每條是 0.1（站十分位）；分 100 顆、每顆是 0.01（站百分位），位子站清楚才不會搞混！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 能量變化完成！對照上方畫面看算式怎麼算',
            headChip: '第 4 話・第 1 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '左盤：<span class="hl-a">3 條長條</span>（10 條湊成 1 整塊）', math: '0.3' },
              { who: 'z10', tone: 'tone-b', life: '右盤：<span class="hl-b">3 顆小細胞</span>（100 顆湊成 1 整塊）', math: '0.03' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看回大圖：<strong>3 條長條</strong>加 <strong>3 顆小細胞</strong>，共 <strong>0.33</strong>', math: '0.3 ＋ 0.03 ＝ <strong style="color:var(--ok);font-size:1.12rem;">0.33</strong>（塊）' }
            ],
            aha: '「喔～雖然都是 3，但長條站在十分位（0.3）、小細胞站在百分位（0.03），大小差了十倍，合起來就是 0.33！」'
          }
        ]
      },
      {
        navLabel: '🏙️ 2. 屋頂花園：50% 形態',
        title: '第 2 站・屋頂花園：50% 形態現身（為什麼小數點要對齊？）',
        img: 'assets/dec-story-2-before.jpg',
        imgAfter: 'assets/dec-story-2-after.jpg',
        vidBeforeLoop: 'assets/anim/dec-s2-before-loop.mp4',
        vidTrans: 'assets/anim/dec-s2-trans.mp4',
        vidAfterLoop: 'assets/anim/dec-s2-after-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「哇，細胞越聚越多——全長 5 公尺的 <strong>基格爾德 50% 形態</strong> 現身在屋頂花園後面了！左盤現在有 <span class="hl-a">1 整塊和 2 條長條</span>，右盤有 <span class="hl-b">3 條長條和 4 顆小細胞</span>！」' },
              { who: 'z50', text: '「幹得好，小語！等一下把右盤全部併進左盤，我們就能離群聚變形更近一步——併完後，左盤一共會有多少能量呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把盤子裡的能量照成小數算式',
            headChip: '第 4 話・第 2 / 5 站',
            nextLabel: '③ 算一算＋看能量合體 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '左盤原有：<span class="hl-a">1 整塊和 2 條長條</span>（0 顆小細胞）', math: '1.2' },
              { who: 'z50', tone: 'tone-b', life: '右盤將併進：<span class="hl-b">3 條長條和 4 顆小細胞</span>', math: '0.34' },
              { who: 'mei', tone: 'tone-c', life: '把兩盤全部合起來一共會有多少？', math: '1.2 ＋ 0.34 ＝ ？' }
            ],
            why: '💡 <strong>為什麼小數加法要「小數點對齊」？</strong>對齊小數點就是「長條對長條、小細胞對小細胞」；要是靠右把 2 和 4 對一起，等於拿長條硬加小細胞，就不對囉！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 能量變化完成！對照上方畫面看算式怎麼算',
            headChip: '第 4 話・第 2 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '左盤原有：<span class="hl-a">1 整塊和 2 條長條</span>（0 顆小細胞）', math: '1.2' },
              { who: 'z50', tone: 'tone-b', life: '右盤將併進：<span class="hl-b">3 條長條和 4 顆小細胞</span>', math: '0.34' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 合體完成！左盤排著 <strong>1 整塊</strong>、<strong>5 條長條</strong>和 <strong>4 顆小細胞</strong>', math: '1.2 ＋ 0.34 ＝ 1.20 ＋ 0.34 ＝ <strong style="color:var(--ok);font-size:1.12rem;">1.54</strong>（塊）' }
            ],
            aha: '「秒懂！1.2 就是 1.20，只要把小數點上下對齊，長條跟長條合變 5 條、小細胞還是 4 顆，一眼就是 1.54！」'
          }
        ]
      },
      {
        navLabel: '☁️ 3. 帕底亞雲海：密勒頓',
        title: '第 3 站・帕底亞雲海：密勒頓支援（整數減小數怎麼拆？）',
        img: 'assets/dec-story-3-before.jpg',
        imgAfter: 'assets/dec-story-3-after.jpg',
        vidBeforeLoop: 'assets/anim/dec-s3-before-loop.mp4',
        vidTrans: 'assets/anim/dec-s3-trans.mp4',
        vidAfterLoop: 'assets/anim/dec-s3-after-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「為了收集備用能量，密勒頓載我們飛上帕底亞的雲海補給台！左盤有 <span class="hl-a">2 整塊完整的能量板</span>，等一下要分 <span class="hl-b">4 條長條</span>放進你前面的空水晶槽！」' },
              { who: 'miraidon', text: '「阿嘎斯！我開了『強子引擎』展開電氣場地，雲海風再大也穩得很！不過那 2 整塊都還沒拆開，分我這 4 條長條後，左盤還會剩多少呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把盤子裡的能量照成小數算式',
            headChip: '第 4 話・第 3 / 5 站',
            nextLabel: '③ 算一算＋看能量拆開 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '左盤原有：<span class="hl-a">2 整塊完整能量板</span>', math: '2' },
              { who: 'miraidon', tone: 'tone-b', life: '等一下要分給密勒頓：<span class="hl-b">4 條長條</span>', math: '0.4' },
              { who: 'mei', tone: 'tone-c', life: '分走後，左盤還會剩下多少能量？', math: '2 − 0.4 ＝ ？' }
            ],
            why: '💡 <strong>兩整塊都沒零散長條可拿！</strong>把其中 1 整塊拆成 10 條長條（把 2 想成 2.0，也就是 1 和 10 條），馬上就夠拿走 4 條囉！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 能量變化完成！對照上方畫面看算式怎麼算',
            headChip: '第 4 話・第 3 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '左盤原有：<span class="hl-a">2 整塊完整能量板</span>', math: '2' },
              { who: 'miraidon', tone: 'tone-b', life: '等一下要分給密勒頓：<span class="hl-b">4 條長條</span>', math: '0.4' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 拆開飛過去了！密勒頓槽裡 <strong>4 條</strong>，左盤剩 <strong>1 整塊和 6 條</strong>', math: '2 − 0.4 ＝ 2.0 − 0.4 ＝ <strong style="color:var(--ok);font-size:1.12rem;">1.6</strong>（塊）' }
            ],
            aha: '「太直覺了！親眼看到 1 整塊拆成 10 條、飛走 4 條剩 6 條，合起來是 1.6——跟 0.4 加起來還是 2！」'
          }
        ]
      },
      {
        navLabel: '🛡️ 4. 棱鏡塔：完全體 100%',
        title: '第 4 站・棱鏡塔廣場：完全體 100% 降臨（小數減法借 1！）',
        img: 'assets/dec-story-4-before.jpg',
        imgAfter: 'assets/dec-story-4-after.jpg',
        vidBeforeLoop: 'assets/anim/dec-s4-before-loop.mp4',
        vidTrans: 'assets/anim/dec-s4-trans.mp4',
        vidAfterLoop: 'assets/anim/dec-s4-after-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「群聚變形成功了！4.5 公尺高的 <strong>完全體基格爾德</strong> 降臨棱鏡塔廣場，胸口五色六角核心好帥！左盤有 <span class="hl-a">1 整塊和 3 條長條</span>，等一下要送 <span class="hl-b">5 條長條</span>進金色接收盤！」' },
              { who: 'z100', text: '「一路辛苦你了，小語！可是左盤只有 3 條長條、不夠拿 5 條——如果把那 1 整塊拆成 10 條來補，送走這 5 條長條後左盤會剩多少呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把盤子裡的能量照成小數算式',
            headChip: '第 4 話・第 4 / 5 站',
            nextLabel: '③ 算一算＋看拆塊借位 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '左盤原有：<span class="hl-a">1 整塊和 3 條長條</span>', math: '1.3' },
              { who: 'z100', tone: 'tone-b', life: '等一下要送進金色接收盤：<span class="hl-b">5 條長條</span>', math: '0.5' },
              { who: 'mei', tone: 'tone-c', life: '送走後，左盤還會剩多少能量？', math: '1.3 − 0.5 ＝ ？' }
            ],
            why: '💡 <strong>3 條不夠拿 5 條（千萬別倒著算 5 − 3！）</strong>把 1 整塊拆成 10 條長條，和原本 3 條合起來有 13 條，就能一口氣送出 5 條囉！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 能量變化完成！對照上方畫面看算式怎麼算',
            headChip: '第 4 話・第 4 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '左盤原有：<span class="hl-a">1 整塊和 3 條長條</span>', math: '1.3' },
              { who: 'z100', tone: 'tone-b', life: '等一下要送進金色接收盤：<span class="hl-b">5 條長條</span>', math: '0.5' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 借位成功！金色接收盤有 <strong>5 條</strong>，左盤剛好剩 <strong>8 條</strong>', math: '1.3 − 0.5 ＝ <strong style="color:var(--ok);font-size:1.12rem;">0.8</strong>（塊）' }
            ],
            aha: '「喔～把 1.3 拆成 13 條長條，送走 5 條剛好剩 8 條（0.8）！原來小數不夠減跟第 2 話分披薩一樣，都是拆 1 整個！」'
          }
        ]
      },
      {
        navLabel: '✨ 5. 終章：超級基格爾德',
        title: '終章・棱鏡塔晴空：超級基格爾德（為什麼 0.4 × 3 ＝ 1.2？）',
        img: 'assets/dec-story-5-mega.jpg',
        vidBeforeLoop: 'assets/anim/dec-s5-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「最終章！鑰石閃耀——雲端上的 <strong>超級基格爾德</strong> 超級進化登場，連我肩膀上的另一隻小核心夥伴（小軟）也在歡呼！觀景台準備好 <span class="hl-b">3 盤</span>一樣的能量，每盤有 <span class="hl-a">4 條長條</span>！」' },
              { who: 'zmega', text: '「小語，準備施展終極淨化，讓密阿雷市的花園重現翠綠！每盤 4 條長條、一共 3 盤，全部合起來一共充進多少能量呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把盤子裡的能量照成小數算式',
            headChip: '第 4 話・第 5 / 5 站',
            nextLabel: '③ 算一算＋看回大圖 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '每 1 盤放了：<span class="hl-a">4 條長能量條</span>', math: '0.4' },
              { who: 'zmega', tone: 'tone-b', life: '一模一樣準備了 <span class="hl-b">3 盤</span>', math: '× 3' },
              { who: 'mei', tone: 'tone-c', life: '3 盤合起來一共充進多少能量？', math: '0.4 × 3 ＝ ？' }
            ],
            why: '💡 <strong>為什麼要寫成 0.4 × 3？</strong>3 盤一模一樣都是 4 條長條，用乘法一次算最快——等一下算出來若超過 10 條，每 10 條就會進位湊成 1 整塊喔！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 能量變化完成！對照上方畫面看算式怎麼算',
            headChip: '第 4 話・第 5 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '每 1 盤放了：<span class="hl-a">4 條長能量條</span>', math: '0.4' },
              { who: 'zmega', tone: 'tone-b', life: '一模一樣準備了 <span class="hl-b">3 盤</span>', math: '× 3' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看回大圖：3 盤共 <strong>12 條</strong>，滿 1 整塊多 2 條', math: '0.4 × 3 ＝ <strong style="color:var(--ok);font-size:1.12rem;">1.2</strong>（塊）' }
            ],
            aha: '「大成功！每盤 4 條、3 盤一共 12 個 0.1，滿 10 條進位成 1 整塊就是 1.2（絕不是 0.12！）——密阿雷市的花園全開滿花囉！」'
          }
        ]
      }
    ],

    warmups: [
      {
        kicker: '🌿 小暖身 1 / 3：十分位 vs 百分位（不計分）',
        q: '在密阿雷市野生特區，小語找到 <strong>7 顆單獨發光的小細胞</strong>（每顆是 <strong>0.01</strong>，旁邊沒有長條）。寫成小數是多少？',
        center: true,
        hideLetters: true,
        opts: ['0.7', '0.07'],
        ans: 1,
        tryHints: {
          0: '💭 小提醒：0.7 是 7 條長條喔！小細胞每顆是 0.01，7 顆單獨的小細胞沒有長條，要在十分位寫 0 佔位，再試一次～'
        },
        okExp: '🎉 答對了！0 條長條、7 顆小細胞，寫成 0.07！按 → 繼續下一題～',
        comp: {
          who: '🌿 基格爾德 10%',
          ep: '野生特區・小暖身陪練中',
          vid: 'assets/anim/dec-s1-loop.mp4',
          poster: 'assets/dec-story-1-place.jpg',
          ask: '「汪嗚！剛剛石桌上那 3 顆你已經會了——如果我們在草地新找到 7 顆單獨的小細胞、旁邊沒有長條，要怎麼寫呢？」',
          ok: '「汪嗚～太準了！十分位寫 0 佔位就是 0.07，我的六角圍巾都開心飛起來啦！」',
          try: '「汪？0.7 是 7 條長條喔！草地新找到的 7 顆是單獨小細胞，再看一眼～」'
        }
      },
      {
        kicker: '🐾 小暖身 2 / 3：小數點對齊（不計分）',
        q: '小語在動物醫院幫小狗量體重：剛來時重 <strong>2.4 公斤</strong>，吃得頭好壯壯又長大了 <strong>0.35 公斤</strong>。現在重幾公斤？',
        hint: '列式是 2.4 ＋ 0.35！把 2.4 想成 2.40，小數點上下對齊再加喔！',
        cols: 3,
        center: true,
        hideLetters: true,
        opts: ['2.39 公斤', '2.75 公斤', '5.9 公斤'],
        ans: 1,
        tryHints: {
          0: '💭 哎呀！如果靠右對齊把 4 和 5 加起來，等於拿長條加小細胞囉！記得把 2.4 想成 2.40，小數點對齊再加！',
          2: '💭 再對齊小數點檢查看看：整數部分是 2 ＋ 0 ＝ 2，不會變成 5 喔！'
        },
        okExp: '🎉 太厲害了！把 2.4 看成 2.40，小數點對齊算 2.40 ＋ 0.35 ＝ 2.75（公斤）！按 → 繼續～',
        comp: {
          who: '🐉 基格爾德 50%',
          ep: '屋頂花園・小暖身陪練中',
          vid: 'assets/anim/dec-s2-after-loop.mp4',
          poster: 'assets/dec-story-2-after.jpg',
          ask: '「幫小狗量體重跟排能量盤一模一樣——先把小數點上下對齊，長條對長條！」',
          ok: '「幹得好，小語獸醫！2.40 ＋ 0.35 ＝ 2.75（公斤），小狗長得超健康！」',
          try: '「小心別靠右對齊囉！把 2.4 想成 2.40 再加一次看看～」'
        }
      },
      {
        kicker: '✨ 小暖身 3 / 3：分兩步幫超級基格爾德充能！',
        q: '這次幫超級基格爾德準備 <strong>4 盤</strong>能量，每盤有 <strong>0.6</strong>（也就是 <strong>6 條長條</strong>）。<br /><strong>第 ① 小步</strong>：4 盤合起來一共有幾條長條（幾個 <strong>0.1</strong>）？',
        cols: 3,
        center: true,
        hideLetters: true,
        opts: ['10 條', '24 條', '18 條'],
        ans: 1,
        tryHints: {
          0: '💭 小心喔！不是 6 ＋ 4 ＝ 10，是每盤有 6 條、共有 4 盤，要用乘法 6 × 4！',
          2: '💭 6 × 3 ＝ 18，但我們這次準備了 4 盤喔，再算算 6 × 4！'
        },
        okExp: '🎉 完全正確！6 × 4 ＝ 24，一共有 24 條長條！來完成第 ② 小步吧！',
        substep: {
          q: '<strong>第 ② 小步（最後一步！）</strong>：<strong>24 個 0.1</strong>（也就是 <strong>0.6 × 4</strong>）寫成小數是多少？（每 10 條換 1 整塊喔！）',
          center: true,
          hideLetters: true,
          opts: ['2.4', '0.24'],
          ans: 0,
          tryHints: {
            1: '💭 24 個 0.1 已經滿兩個 10 條（2 整塊）又多 4 條囉，比 1 整塊大很多，不會縮小成 0.24 喔！'
          },
          okExp: '🏆 大成功！24 條滿 20 條換 2 整塊、多 4 條 ➔ 0.6 × 4 ＝ 2.4！超級基格爾德能量爆滿！',
          compAsk: '「沒錯，一共 24 條長條！每 10 條換 1 整塊，24 條會變成多少呢？」'
        },
        helperBtn: { modal: 'journalModal', tab: 'log', label: '📖 翻開冒險手札與寶可夢秘密任務' },
        comp: {
          who: '✨ 超級基格爾德',
          ep: '棱鏡塔晴空・小暖身陪練中',
          vid: 'assets/anim/dec-s5-loop.mp4',
          poster: 'assets/dec-story-5-mega.jpg',
          ask: '「剛剛觀景台 3 盤充能超順利！如果這次改成準備 4 盤、每盤 6 條長條，先算一共有幾條吧！」',
          ok: '「光輝充能完畢！0.6 × 4 ＝ 2.4，密阿雷市上空的彩虹亮起來了！」',
          try: '「每盤 6 條、共有 4 盤，用乘法 6 × 4 算算看喔！」'
        }
      }
    ],

    gate: {
      kicker: '🎉 喚醒超級基格爾德大成功！',
      title: '密阿雷市亮起來了！小數的祕密全都看懂囉！',
      prompt: '接下來是 <strong>5 關基礎修復 ＋ 3 關 ⚡ 進階挑戰</strong>（共 8 關，卡住可按小提示，答錯也能換個數字再挑戰！）。準備出發了嗎？',
      startLabel: '🌟 出發！開始 8 關修復任務 (→) ▶',
      nextLabel: '開始 8 關修復任務 (→) ▶',
      comp: {
        who: '✨ 超級基格爾德',
        ep: '密阿雷市晴空・準備巡邏',
        vid: 'assets/anim/dec-s5-loop.mp4',
        poster: 'assets/dec-story-5-mega.jpg',
        line: '「密阿雷市的花園已經甦醒！接下來有 5 關基礎修復 ＋ 3 關 ⚡ 進階挑戰（共 8 關），一起出發巡視吧！」'
      }
    },

    quiz: [
      {
        id: 'q1',
        tier: 'core',
        comp: {
          who: '🌿 基格爾德 10%',
          ep: '野生特區・第 1 關',
          vid: 'assets/anim/dec-s1-loop.mp4',
          poster: 'assets/dec-story-1-place.jpg',
          ask: '「汪嗚！我們在草地新找到幾塊完整能量板和單獨小細胞，中間沒有長條時要怎麼寫呢？」',
          ok: '「汪嗚～太準了！沒有長條時記得在十分位寫 0 佔位，一顆小細胞都沒算錯！」',
          try: '「汪嗚，別灰心！沒有長條代表十分位是 0，要把 0 寫出來佔住十分位喔！」'
        },
        q: '1. 【野生特區清點】淨化後，小語和基格爾德 10% 在草地找到 2 整塊完整能量板和 6 顆單獨小細胞（每顆是 0.01）。合起來記成小數是多少？',
        hint: '整塊（個位）有 2、長條（十分位）是 0 條、小細胞（百分位）有 6 顆！中間沒有長條時，十分位要記得寫 0 佔位！',
        opts: ['2.6', '2.06', '2.60', '0.26'],
        ans: 1,
        exp: '長條（十分位）是 0 條要寫 0 佔位，小細胞（百分位）是 6 顆 ➔ 2.06！只要記得把 0 寫進十分位，就絕對不會漏掉囉！',
        variants: [
          {
            q: '1. 【野生特區清點・換數字挑戰】小語和基格爾德 10% 又在花叢找到 3 整塊完整能量板和 4 顆單獨小細胞（每顆是 0.01）。合起來記成小數是多少？',
            hint: '個位是 3、十分位（長條）是 0、百分位（小細胞）是 4！別忘了寫 0 佔位喔！',
            opts: ['3.4', '0.34', '3.04', '3.40'],
            ans: 2,
            exp: '個位 3、十分位補 0、百分位 4 ➔ 3.04！'
          },
          {
            q: '1. 【野生特區清點・換數字挑戰】在公園石階旁找到 1 整塊完整能量板和 9 顆單獨小細胞（每顆是 0.01），合起來記成小數是多少？',
            hint: '1 整塊在個位，沒有長條所以十分位寫 0，9 顆小細胞在百分位！',
            opts: ['1.09', '1.9', '1.90', '0.19'],
            ans: 0,
            exp: '沒有長條要在十分位寫 0 佔位，合起來是 1.09！'
          }
        ]
      },
      {
        id: 'q2',
        tier: 'core',
        comp: {
          who: '🐉 基格爾德 50%',
          ep: '動物醫院連線・第 2 關',
          vid: 'assets/anim/dec-s2-before-loop.mp4',
          poster: 'assets/dec-story-2-before.jpg',
          ask: '「小語獸醫請準備！幫動物醫院的毛小孩記錄這一個月長大的體重，記得對齊小數點再加喔～」',
          ok: '「太穩了！小數點對齊＋十分位滿 10 進位全對，毛小孩在你照顧下超健康！」',
          try: '「差一點點！先把一位小數後面補 0 對齊小數點，十分位滿 10 記得要進 1 到個位喔！」'
        },
        q: '2. 【🐾 小小獸醫・幫兔兔量體重】回到密阿雷市動物醫院，小語幫垂耳兔量體重：原本重 1.8 公斤，這一個月健康長大了 0.45 公斤，現在重幾公斤？',
        hint: '列式：1.8 ＋ 0.45。把 1.8 想成 1.80，小數點上下對齊再加，注意十分位 8 ＋ 4 ＝ 12 要進 1 到個位喔！',
        opts: ['1.25 公斤', '1.845 公斤', '2.15 公斤', '2.25 公斤'],
        ans: 3,
        exp: '列式：1.8 ＋ 0.45 ＝ 1.80 ＋ 0.45。十分位 8＋4＝12 進 1 寫 2，百分位 0＋5＝5 ➔ 2.25（公斤）！',
        variants: [
          {
            q: '2. 【🐾 小小獸醫・換數字挑戰】小語幫三花小貓量體重：原本重 1.7 公斤，這一個月長大了 0.55 公斤，現在重幾公斤？',
            hint: '列式：1.7 ＋ 0.55。把 1.7 看成 1.70，小數點對齊，十分位 7 ＋ 5 ＝ 12 記得進 1！',
            opts: ['2.25 公斤', '1.755 公斤', '2.15 公斤', '1.25 公斤'],
            ans: 0,
            exp: '列式：1.70 ＋ 0.55 ＝ 2.25（公斤）！'
          },
          {
            q: '2. 【🐾 小小獸醫・換數字挑戰】小語幫小柴犬量體重：原本重 2.6 公斤，頭好壯壯又長大了 0.65 公斤，現在重幾公斤？',
            hint: '列式：2.6 ＋ 0.65。把 2.6 看成 2.60，小數點上下對齊再加，十分位滿 10 記得進 1 到個位喔！',
            opts: ['2.665 公斤', '3.25 公斤', '3.15 公斤', '2.25 公斤'],
            ans: 1,
            exp: '列式：2.60 ＋ 0.65 ＝ 3.25（公斤）！'
          }
        ]
      },
      {
        id: 'q3',
        tier: 'core',
        comp: {
          who: '🛡️ 完全體 100%',
          ep: '棱鏡塔廣場・第 3 關',
          vid: 'assets/anim/dec-s4-after-loop.mp4',
          poster: 'assets/dec-story-4-after.jpg',
          ask: '「北上鄉的厄鬼椪寄來漂亮彩帶祝賀密阿雷市復活！剪下一段後還剩多長？小心連續借位喔！」',
          ok: '「漂亮！連續兩次借位都超清楚，剪好的彩帶作品真好看！」',
          try: '「這題有連續借位小機關！先把一位小數後面補 0，十分位借給百分位後記得要少 1 喔！」'
        },
        q: '3. 【🍃 北上鄉厄鬼椪彩帶】北上鄉的厄鬼椪寄來一條 2.1 公尺的翠綠彩帶！小語剪下 0.75 公尺幫小柴犬打領結，彩帶還剩幾公尺？',
        hint: '列式：2.1 − 0.75。先把 2.1 看成 2.10 對齊小數點，十分位借 1 給百分位後會少 1，不夠減再向個位借喔！',
        opts: ['1.45 公尺', '2.65 公尺', '1.35 公尺', '1.25 公尺'],
        ans: 2,
        exp: '列式：2.10 − 0.75 ＝ 1.35（公尺）！直式中十分位的 1 借給百分位後剩 0，再向個位借變 10 − 7 ＝ 3，小心別誤算成 1.45 喔！小語笑說：「厄鬼椪換 4 種面具就能變屬性，彩帶也超百變！」',
        variants: [
          {
            q: '3. 【🍃 北上鄉厄鬼椪彩帶・換數字挑戰】厄鬼椪又寄來一條 3.2 公尺的淡藍彩帶，小語剪下 0.85 公尺綁禮物，彩帶還剩幾公尺？',
            hint: '列式：3.2 − 0.85。先把 3.2 看成 3.20，十分位借 1 給百分位後會少 1，不夠減記得再向個位借！',
            opts: ['2.45 公尺', '2.25 公尺', '3.65 公尺', '2.35 公尺'],
            ans: 3,
            exp: '列式：3.20 − 0.85 ＝ 2.35（公尺）！也可以想成 320 − 85 ＝ 235 個 0.01 ➔ 2.35 公尺！'
          },
          {
            q: '3. 【🍃 北上鄉厄鬼椪彩帶・換數字挑戰】一條 4.1 公尺的緞帶，小語剪下 1.65 公尺幫兔兔佈置小窩，還剩幾公尺？',
            hint: '列式：4.1 − 1.65。看成 4.10 − 1.65（410 − 165 個 0.01），小心十分位借走 1 後剩 0！',
            opts: ['2.45 公尺', '2.55 公尺', '3.55 公尺', '2.35 公尺'],
            ans: 0,
            exp: '列式：4.10 − 1.65 ＝ 2.45（公尺）！'
          }
        ]
      },
      {
        id: 'q4',
        tier: 'core',
        comp: {
          who: '⚡ 密勒頓',
          ep: '藍莓學園暖身・第 4 關',
          vid: 'assets/anim/dec-s3-before-loop.mp4',
          poster: 'assets/dec-story-3-before.jpg',
          ask: '「下一話我們就要飛去藍莓學園生態巨蛋囉！算算看這幾天一共要幫小海龜準備幾公斤海藻吧！」',
          ok: '「阿嘎斯！把小數想成幾個 0.1 再乘起來，小數點最後的 0 省略掉超俐落！」',
          try: '「想想看：每天準備幾個 0.1，乘上天數後每 10 個 0.1 就能換成 1 公斤喔！」'
        },
        q: '4. 【🐢 藍莓學園生態巨蛋】小語受邀到藍莓學園生態巨蛋當小小獸醫志工，每天幫小海龜準備 0.8 公斤的海藻點心，連續準備 5 天一共需要幾公斤？',
        hint: '列式：0.8 × 5。把 0.8 想成 8 個 0.1，先算 5 天一共是幾個 0.1，再想每 10 個 0.1 會換成 1 公斤！',
        opts: ['4 公斤', '0.4 公斤', '40 公斤', '3.5 公斤'],
        ans: 0,
        exp: '列式：0.8 × 5。8 × 5 ＝ 40 個 0.1，就是 4.0 ＝ 4（公斤），小數點最後的 0 可以省略！連路過的星晶太樂巴戈斯都閃著星光幫你鼓掌！',
        variants: [
          {
            q: '4. 【🐢 藍莓學園生態巨蛋・換數字挑戰】小語每天幫小海龜準備 0.6 公斤的海藻點心，連續準備 5 天一共需要幾公斤？',
            hint: '列式：0.6 × 5。把 0.6 想成 6 個 0.1，先算出 5 天共有幾個 0.1，再換成整數公斤！',
            opts: ['0.3 公斤', '3 公斤', '30 公斤', '2.5 公斤'],
            ans: 1,
            exp: '列式：0.6 × 5 ＝ 3.0 ＝ 3（公斤）！30 個 0.1 剛好滿 3 整公斤！'
          },
          {
            q: '4. 【🐢 藍莓學園生態巨蛋・換數字挑戰】小語每天幫大海龜準備 1.5 公斤的新鮮海草，連續準備 4 天一共需要幾公斤？',
            hint: '列式：1.5 × 4。把 1.5 想成 15 個 0.1（或拆成 1 和 0.5 分開乘 4），算完記得滿 10 個 0.1 換 1 公斤！',
            opts: ['0.6 公斤', '4.5 公斤', '6 公斤', '60 公斤'],
            ans: 2,
            exp: '列式：1.5 × 4 ＝ 6.0 ＝ 6（公斤）！'
          }
        ]
      },
      {
        id: 'q5',
        tier: 'core',
        comp: {
          who: '✨ 超級基格爾德',
          ep: '棱鏡塔晴空・第 5 關',
          vid: 'assets/anim/dec-s5-loop.mp4',
          poster: 'assets/dec-story-5-mega.jpg',
          ask: '「超級基格爾德啟動花海復原！這題是二位小數乘以整數，算算看一共點亮了幾公里的花海吧！」',
          ok: '「光輝滿點！二位小數乘以整數對你來說已經完全沒問題囉！」',
          try: '「別怕二位小數！可以拆成整數和小數分開乘再合起來，也可以先想成幾個 0.01 再乘喔！」'
        },
        q: '5. 【✨ 超級基格爾德・花海復原】超級基格爾德在棱鏡塔上空啟動花海復原！每組六角水晶能恢復 1.25 公里的花海，一共啟動 4 組，總共能恢復幾公里的花海？',
        hint: '列式：1.25 × 4。可以把 1.25 想成 125 個 0.01 再乘 4，也可以拆成 4 個 1 加上 4 個 0.25 喔！',
        opts: ['4.25 公里', '4.8 公里', '50 公里', '5 公里'],
        ans: 3,
        exp: '列式：1.25 × 4 ＝ 5.00 ＝ 5（公里）！125 × 4 ＝ 500 個 0.01，每 100 個 0.01 是 1，剛好是 5 公里！',
        variants: [
          {
            q: '5. 【✨ 超級基格爾德・換數字挑戰】每組六角水晶能恢復 0.75 公里的花海，超級基格爾德一共啟動 4 組，總共能恢復幾公里的花海？',
            hint: '列式：0.75 × 4。把 0.75 想成 75 個 0.01，先算 75 × 4 共有幾個 0.01，每 100 個 0.01 就是 1 公里！',
            opts: ['3 公里', '30 公里', '2.8 公里', '3.5 公里'],
            ans: 0,
            exp: '列式：0.75 × 4 ＝ 3.00 ＝ 3（公里）！75 × 4 ＝ 300 個 0.01 剛好湊滿 3 公里！'
          },
          {
            q: '5. 【✨ 超級基格爾德・換數字挑戰】每組六角水晶能恢復 1.25 公里的花海，這次一共啟動 8 組，總共能恢復幾公里的花海？',
            hint: '列式：1.25 × 8。把 1.25 想成 125 個 0.01 再乘 8，或拆成 8 個 1 加上 8 個 0.25，再算一共是幾公里！',
            opts: ['8.25 公里', '10 公里', '100 公里', '9.6 公里'],
            ans: 1,
            exp: '列式：1.25 × 8 ＝ 10.00 ＝ 10（公里）！'
          }
        ]
      },
      {
        id: 'q6',
        tier: 'adv',
        advIdx: 1,
        comp: {
          who: '⚡ 密勒頓',
          ep: '雲海兩步補給',
          vid: 'assets/anim/dec-s3-after-loop.mp4',
          poster: 'assets/dec-story-3-after.jpg',
          ask: '「阿嘎斯！進階挑戰來了！我帶了一大桶露水飛過帕底亞雲海，沿路分給 3 隻口渴的飛行夥伴，算算我還剩多少露水吧！」',
          ok: '「阿嘎斯！先乘算出分掉多少，再用整數補 .00 去減，我們全速衝過彩虹雲！」',
          try: '「這題有兩步喔！先用乘法算出 3 隻飛行夥伴一共分掉多少公升，再從原本帶的露水減掉！」'
        },
        q: '6. 【帕底亞雲海補給】密勒頓帶了 5 公升純淨露水飛過帕底亞雲海，沿路遇到 3 隻口渴的音波龍，每隻分給牠 1.35 公升露水，分完後密勒頓還剩幾公升露水？',
        hint: '兩步驟思考：先算 3 隻音波龍一共分掉幾公升（1.35 × 3），再把原本的 5 公升想成 5.00 去減掉分掉的露水！',
        opts: ['1.05 公升', '0.95 公升', '1.95 公升', '4.05 公升'],
        ans: 1,
        exp: '第 1 步分掉：1.35 × 3 ＝ 4.05（公升）。第 2 步剩下：5.00 − 4.05 ＝ 0.95（公升）！小心題目問的是「還剩幾公升」，不是分掉的 4.05 公升喔！',
        variants: [
          {
            q: '6. 【換數字挑戰】密勒頓帶了 6 公升純淨露水，沿路分給 3 隻烈箭鷹，每隻分到 1.45 公升，分完後密勒頓還剩幾公升露水？',
            hint: '兩步驟思考：先用乘法算 3 隻一共分掉幾公升（1.45 × 3），再把 6 公升看成 6.00 減掉它！',
            opts: ['1.75 公升', '4.35 公升', '1.65 公升', '2.65 公升'],
            ans: 2,
            exp: '先算分掉：1.45 × 3 ＝ 4.35（公升），再算剩下：6.00 − 4.35 ＝ 1.65（公升）！'
          },
          {
            q: '6. 【換數字挑戰】密勒頓帶了 4 公升純淨露水，沿路分給 3 隻鋼鎧鴉，每隻分到 1.15 公升，分完後密勒頓還剩幾公升露水？',
            hint: '兩步驟思考：先算 3 隻一共分掉幾公升（1.15 × 3），再從 4.00 公升減掉它！',
            opts: ['0.65 公升', '3.45 公升', '1.55 公升', '0.55 公升'],
            ans: 3,
            exp: '先算分掉：1.15 × 3 ＝ 3.45（公升），再算剩下：4.00 − 3.45 ＝ 0.55（公升）！'
          }
        ]
      },
      {
        id: 'q7',
        tier: 'adv',
        advIdx: 2,
        comp: {
          who: '🌿 基格爾德 10%',
          ep: '小數點偵探',
          vid: 'assets/anim/dec-s1-loop.mp4',
          poster: 'assets/dec-story-1-place.jpg',
          ask: '「汪嗚！動物醫院發生『看錯小數點』事件！不用知道原本幾公斤，也能算出多加了多少喔，動動腦！」',
          ok: '「汪嗚～太聰明了！直接拿多加的數減掉本來該加的數，一眼破案！」',
          try: '「想想看：本來只該加小數，卻不小心加了大 10 倍的數，兩個相減就是多算了多少喔！」'
        },
        q: '7. 【看錯小數點偵探】小晴幫小柴犬記錄體重增加時，原本應該加上 0.35 公斤，卻不小心把小數點看錯、加成了 3.5 公斤！請問小晴算出的結果比正確答案「多算了」幾公斤？',
        hint: '不需要知道小柴犬原本多重！直接比較「不小心加的 3.5」和「原本該加的 0.35」相差多少（列式：3.5 − 0.35）！',
        opts: ['多算了 3.15 公斤', '多算了 3.25 公斤', '多算了 2.15 公斤', '多算了 3.85 公斤'],
        ans: 0,
        exp: '列式：3.5 − 0.35 ＝ 3.50 − 0.35 ＝ 3.15（公斤）！把 3.5 看成 3.50 對齊小數點一減就破案囉！',
        variants: [
          {
            q: '7. 【換數字挑戰】小晴幫垂耳兔記錄體重增加時，原本應該加上 0.45 公斤，卻把小數點看錯、加成了 4.5 公斤！她算出的結果比正確答案「多算了」幾公斤？',
            hint: '拿「看錯加的 4.5」減掉「本來該加的 0.45」：把 4.5 看成 4.50 再減 0.45！',
            opts: ['多算了 4.15 公斤', '多算了 4.05 公斤', '多算了 3.95 公斤', '多算了 4.95 公斤'],
            ans: 1,
            exp: '列式：4.50 − 0.45 ＝ 4.05（公斤）！'
          },
          {
            q: '7. 【換數字挑戰】小晴幫小倉鼠記錄飼料庫存時，原本應該加上 0.25 公斤，卻把小數點看錯、加成了 2.5 公斤！她比正確答案「多算了」幾公斤？',
            hint: '直接算 2.5 − 0.25，把 2.5 寫成 2.50 對齊小數點再相減！',
            opts: ['多算了 2.35 公斤', '多算了 2.75 公斤', '多算了 2.25 公斤', '多算了 1.25 公斤'],
            ans: 2,
            exp: '列式：2.50 − 0.25 ＝ 2.25（公斤）！'
          }
        ]
      },
      {
        id: 'q8',
        tier: 'adv',
        advIdx: 3,
        comp: {
          who: '✨ 超級基格爾德',
          ep: '壓軸能量接力',
          vid: 'assets/anim/dec-s5-loop.mp4',
          poster: 'assets/dec-story-5-mega.jpg',
          ask: '「壓軸大挑戰！要把兩條亮晶晶能量緞帶綁成一條，但中間打結會重疊變短一點點，算算最後有多長吧！」',
          ok: '「太神了小語！先對齊相加再扣掉重疊、還能漂亮把尾數 0 省掉，密阿雷市以你為榮！」',
          try: '「兩條接起來時，中間重疊打結的部分會讓總長度縮短，記得先加起來再減掉重疊長度喔！」'
        },
        q: '8. 【壓軸緞帶接力】小語有兩條亮晶晶能量緞帶，一條長 1.65 公尺、另一條長 1.8 公尺。把兩條接起來時，中間打結重疊用掉了 0.25 公尺，接完後整條緞帶有多長？',
        hint: '分兩步驟：先把兩條緞帶接起來相加（1.65 ＋ 1.80），再把中間重疊用掉的 0.25 公尺減掉！',
        opts: ['3.45 公尺', '3.7 公尺', '3.2 公尺', '3.15 公尺'],
        ans: 2,
        exp: '第 1 步先相加：1.65 ＋ 1.80 ＝ 3.45（公尺）。第 2 步扣掉重疊：3.45 − 0.25 ＝ 3.20 ＝ 3.2（公尺）！',
        variants: [
          {
            q: '8. 【換數字挑戰】小語有兩條能量緞帶，一條長 1.45 公尺、另一條長 1.9 公尺。中間打結重疊用掉 0.35 公尺，接完後整條緞帶有多長？',
            hint: '兩步驟：先把兩條緞帶接起來相加（1.45 ＋ 1.90），再減掉中間重疊用掉的 0.35 公尺！',
            opts: ['3.35 公尺', '3.7 公尺', '2.9 公尺', '3 公尺'],
            ans: 3,
            exp: '先相加：1.45 ＋ 1.90 ＝ 3.35（公尺），再扣掉重疊：3.35 − 0.35 ＝ 3.00 ＝ 3（公尺）！'
          },
          {
            q: '8. 【換數字挑戰】小語有兩條能量緞帶，一條長 2.35 公尺、另一條長 1.4 公尺。中間打結重疊用掉 0.15 公尺，接完後整條緞帶有多長？',
            hint: '兩步驟：先把兩條緞帶相加（2.35 ＋ 1.40），再扣掉中間重疊用掉的 0.15 公尺！',
            opts: ['3.6 公尺', '3.75 公尺', '3.9 公尺', '3.5 公尺'],
            ans: 0,
            exp: '先相加：2.35 ＋ 1.40 ＝ 3.75（公尺），再扣掉重疊：3.75 − 0.15 ＝ 3.60 ＝ 3.6（公尺）！'
          }
        ]
      }
    ],

    summary: {
      doneKicker: '🎊 第 4 話・密阿雷市天空冒險完成！',
      doneEp: '星光獸醫旅團・第 4 話完食',
      doneLine: '「小語，謝謝你完成全部 8 關守護了密阿雷市！我們的徽章已經加進你的星光寶可夢圖鑑囉！」',
      remainLine: function (remain) {
        return '「小語加油！把剩下的 ' + remain + ' 關修復任務也完成，我們就能正式加入你的星光寶可夢圖鑑囉！」';
      },
      nextTeaser: '🎬 <strong>下集預告・第 5 話：</strong>《厄鬼椪、蓋歐卡與藍莓海洋觀測站》——下一站小語飛往藍莓學園海濱生態巨蛋，和厄鬼椪、蓋歐卡與快龍一起破解長條圖與折線圖的祕密！',
      comp: {
        who: '✨ 超級基格爾德 ＆ 密勒頓',
        vid: 'assets/anim/dec-s5-loop.mp4',
        poster: 'assets/dec-story-5-mega.jpg'
      }
    },

    journal: {
      title: '📖 小語的密阿雷冒險手札',
      shortLabel: '冒險手札與秘密任務',
      logTabLabel: '🗺️ 冒險手札（4 大發現）',
      loreTabLabel: '⚡ 寶可夢秘密任務（3 題互動）',
      entries: [
        {
          tag: '第 1 站・野生特區',
          title: '🌿 長條（0.1）和小細胞（0.01）差十倍！',
          body: '今天跟 10% 基格爾德發現：10 顆小細胞才湊成 1 條長條，100 顆（10 條）才湊成 1 整塊，所以 <strong>0.3</strong> 和 <strong>0.03</strong> 差超大，合起來是 <strong>0.33</strong>！'
        },
        {
          tag: '第 2 站・屋頂花園',
          title: '🏙️ 對齊小數點，同大小站在一起！',
          body: '在全長 5 公尺的 50% 基格爾德旁邊算 <strong>1.2 ＋ 0.34</strong> 時懂了：對齊小數點就是整塊對整塊、長條對長條、小細胞對小細胞，<strong>1.2</strong> 就是 <strong>1.20</strong>！'
        },
        {
          tag: '第 3～4 站・帕底亞雲海＆棱鏡塔',
          title: '☁️ 不夠拿？把 1 整塊拆成 10 條！',
          body: '不管是密勒頓的 <strong>2 − 0.4</strong> 還是完全體的 <strong>1.3 − 0.5</strong>，只要不夠拿就把 1 整塊拆成 10 條長條（<strong>1 ＝ 1.0</strong>），減起來超清楚！'
        },
        {
          tag: '終章・棱鏡塔晴空',
          title: '✨ 滿 10 條就升級成 1 整塊！',
          body: '幫超級基格爾德充能 <strong>0.4 × 3</strong> 時，3 盤共有 12 條長條——滿 10 條已經湊成 1 整塊再多 2 條，所以答案是 <strong>1.2</strong>，絕不是 0.12！'
        }
      ],
      lore: [
        {
          who: '基格爾德完全體',
          avatar: 'assets/avatar-zygarde100.jpg',
          q: '<strong>完全體基格爾德考考你：</strong>「我們 10% 或 50% 形態要發動特性『群聚變形』合體成 100% 完全體，對戰中 HP 要降到多少以下？」',
          opts: ['HP 降到一半（50%）以下', 'HP 只要扣到一點點就會變', '要等全部隊友倒下才發動'],
          ans: 0,
          okReply: '🛡️ 完全體基格爾德點點頭：「沒錯！HP 降到一半以下時，散落各地的細胞就會響應『群聚變形』合體成 100% 完全體，連最大 HP 都會直接飆高喔！」',
          tryReply: '🌿 基格爾德 10% 搖搖頭：「再想想看～平常滿血或只扣一點點還不會合體，要等到危機時刻（HP 降到一半以下）才會觸發群聚變形喔！」'
        },
        {
          who: '密勒頓',
          avatar: 'assets/avatar-miraidon.jpg',
          q: '<strong>密勒頓笑著出題：</strong>「我一登場發動『強子引擎』展開電氣場地時，除了免疫睡眠和強化電招，我自己的哪一項能力會額外提升約 <strong>1.33 倍</strong>？」',
          opts: ['防禦力', '特攻', '閃避率'],
          ans: 1,
          okReply: '⚡ 密勒頓開心閃電：「阿嘎斯！答對啦～在電氣場地上我的『特攻』會提升約 1.33 倍（剛好就是二位小數！），配閃電猛衝超威風！」',
          tryReply: '⚡ 密勒頓歪頭笑：「不是那項喔～我是靠高速特殊攻擊橫掃帕底亞雲海的，猜猜看哪一項攻擊能力會變強約 1.33 倍？」'
        },
        {
          who: '超級基格爾德',
          avatar: 'assets/avatar-megazygarde.jpg',
          q: '<strong>超級基格爾德壓軸考題：</strong>「我的招牌龍招『核心懲罰』藏著特別效果——如果對手這回合已經先出過招，被我打中會發生什麼事？」',
          opts: ['會把天氣變成大晴天', '對手一定會陷入麻痺', '對手的特性會被當場消除！'],
          ans: 2,
          okReply: '✨ 超級基格爾德讚嘆：「太專業了小語！只要對手這回合先動過，『核心懲罰』命中就會立刻消除對方特性——連多鱗或飄浮都擋不住呢！」',
          tryReply: '✨ 超級基格爾德笑著提示：「再猜一次～這招專門用來『懲罰』這回合已經先行動的對手，會把對方身上一個超重要的被動效果消掉喔！」'
        }
      ]
    },

    scopeNote: {
      title: '😌 放輕鬆！這 3 種現在還不用急著學',
      cards: [
        {
          title: '以後再學：小數乘以小數',
          body: '像 <strong>0.4 × 0.3</strong> 或 <strong>1.25 × 2.4</strong> 這種兩個都是小數相乘，等<strong>五年級</strong>再慢慢玩就好。',
          note: '✅ 現在看懂：二位小數加減，還有小數乘以整數！'
        },
        {
          title: '以後再學：小數除以小數',
          body: '像 <strong>3.6 ÷ 0.4</strong> 這種要移動小數點的除法，以後高年級再來破關。',
          note: '✅ 現在先把十分位（0.1）和百分位（0.01）的感覺打超穩！'
        },
        {
          title: '以後再學：三位以上超長小數',
          body: '像 <strong>0.005</strong>（千分位）或寫成百分率 <strong>%</strong> 的換算計算，等高年級再慢慢學。',
          note: '✅ 現在看懂 0.1、0.01、對齊小數點與滿 10 進位就超厲害！'
        }
      ]
    },

    gemini: {
      persona: '請扮演非常溫柔、有耐心的台灣國小四年級家教老師，正在陪「小語」（小四女生，超喜歡真實小動物、夢想以後當獸醫，也非常懂寶可夢，喜歡基格爾德完全體／超級基格爾德、密勒頓、厄鬼椪、太樂巴戈斯等）從零慢慢理解小數。',
      guidelines: '嚴格遵守台灣 108 課綱國小四年級小數範圍（二位小數十分位與百分位、小數點對齊加減、小數減法借位、小數乘以整數），不用五年級小數乘小數或小數除以小數。請用「整塊＝1、長條＝0.1、小細胞＝0.01」或小小獸醫幫動物量體重的故事來引導。',
      unitLabel: '小四數學・二位小數與小數乘整數（第 4 話：喚醒超級基格爾德！密阿雷市小數天空冒險）',
      defaultQuestion: '請用基格爾德的能量長條和小細胞，一步一步再帶我理解一次小數點對齊和小數乘以整數！',
      quickPrompts: [
        { label: '💎 為什麼對齊小數點', prompt: '我還是有點不懂為什麼小數加法一定要對齊小數點，可以用基格爾德的能量長條和小細胞再講一次嗎？' },
        { label: '✨ 為什麼 0.4 × 3 不是 0.12', prompt: '我還是有點容易把 0.4 × 3 算成 0.12，可以用超級基格爾德的能量條再慢慢帶我算一次嗎？' },
        { label: '📝 出 1 題讓我試試看', prompt: '請用密阿雷市基格爾德或小小獸醫幫動物量體重，出 1 題小四二位小數題目讓我試試看，先不要公布答案！' }
      ]
    }
  };
})(window);
