/* ==========================================================================
   Declarative Unit Manifest (Layer 3):
   數學四上・第 3 單元（整數四則運算：由左而右、先乘除後加減、括號併式）
   《路卡利歐、沙奈朵與動物醫院大點名》
   Pure data manifest — zero DOM manipulation or runtime control flow!
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

  SH.units = SH.units || {};
  SH.units.mathFourOps = {
    meta: {
      unitKey: 'el_unit_math_four_ops_v1',
      schemaVer: 2,
      quizVer: 2,
      epChip: '🌟 星光獸醫旅團・第 3 話',
      title: '🩺 動物醫院大點名',
      subtitle: '陽光醫院・海邊保育站・點心巡診',
      quizTitle: '🌟 陽光醫院巡診任務',
      quizNavLabel: '🌟 巡診任務',
      retryWord: '換個數字',
      themeColor: { light: '#f8fcff', dark: '#0e1322' },
      partners: [
        { name: '路卡利歐', avatar: 'assets/avatar-lucario.jpg' },
        { name: '沙奈朵', avatar: 'assets/avatar-gardevoir.jpg' },
        { name: '拉帝亞斯', avatar: 'assets/avatar-latias.jpg' },
        { name: '波克基斯', avatar: 'assets/avatar-togekiss.jpg' }
      ]
    },

    avatars: {
      mei: {
        name: '💜 小語', img: 'assets/avatar-xiaomei.jpg', align: 'left',
        ring: '#ec4899', tagBg: '#fce7f3', tagInk: '#9d174d', bubbleBg: '#fff5fa', bubbleBorder: '#f9a8d4'
      },
      qing: {
        name: '💚 小晴', img: 'assets/avatar-xiaoqing.jpg', align: 'right',
        ring: '#10b981', tagBg: '#dcfce7', tagInk: '#166534', bubbleBg: '#f0fdf4', bubbleBorder: '#86efac'
      },
      lucario: {
        name: '💙 路卡利歐', img: 'assets/avatar-lucario.jpg', align: 'right',
        ring: '#0284c7', tagBg: '#e0f2fe', tagInk: '#075985', bubbleBg: '#f0f9ff', bubbleBorder: '#7dd3fc'
      },
      gardevoir: {
        name: '🌿 沙奈朵', img: 'assets/avatar-gardevoir.jpg', align: 'right',
        ring: '#059669', tagBg: '#d1fae5', tagInk: '#065f46', bubbleBg: '#ecfdf5', bubbleBorder: '#6ee7b7'
      },
      latias: {
        name: '❤️ 拉帝亞斯', img: 'assets/avatar-latias.jpg', align: 'right',
        ring: '#e11d48', tagBg: '#ffe4e6', tagInk: '#9f1239', bubbleBg: '#fff1f2', bubbleBorder: '#fda4af'
      },
      togekiss: {
        name: '✨ 波克基斯', img: 'assets/avatar-togekiss.jpg', align: 'right',
        ring: '#7c3aed', tagBg: '#f3e8ff', tagInk: '#5b21b6', bubbleBg: '#faf5ff', bubbleBorder: '#d8b4fe'
      }
    },

    compVidMap: {
      'assets/four-story-1-before.jpg': 'assets/anim/four-s1-before-loop.mp4',
      'assets/four-story-1-after.jpg': 'assets/anim/four-s1-after-loop.mp4',
      'assets/four-story-2-apples.jpg': 'assets/anim/four-s2-loop.mp4',
      'assets/four-story-3-boxes.jpg': 'assets/anim/four-s3-loop.mp4',
      'assets/four-story-4-before.jpg': 'assets/anim/four-s4-before-loop.mp4',
      'assets/four-story-4-after.jpg': 'assets/anim/four-s4-after-loop.mp4',
      'assets/four-story-5-before.jpg': 'assets/anim/four-s5-before-loop.mp4',
      'assets/four-story-5-after.jpg': 'assets/anim/four-s5-after-loop.mp4'
    },

    scenes: [
      {
        navLabel: '🐾 1. 陽光診間：路卡利歐',
        title: '第 1 站・陽光診間：路卡利歐分餅乾（加減混合由左而右）',
        img: 'assets/four-story-1-before.jpg',
        imgAfter: 'assets/four-story-1-after.jpg',
        vidBeforeLoop: 'assets/anim/four-s1-before-loop.mp4',
        vidTrans: 'assets/anim/four-s1-trans.mp4',
        vidAfterLoop: 'assets/anim/four-s1-after-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「路卡利歐，早安！從晴空鬆餅露臺回來開啟動物醫院早班巡診，你就用波導感應到小柴犬肚子餓了對不對？木盤上有 <span class="hl-a">9 塊</span>骨頭餅乾，我先分 <span class="hl-b">3 塊</span>進牠的空碗！」' },
              { who: 'lucario', text: '「沒錯！牠看醫生都沒發抖，跟我『精神力』特性一樣不會畏縮呢！你分完 3 塊後，我再把藍籃子這 <span class="hl-c">2 塊</span>補進木盤裡，那木盤最後會有幾塊？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把點心任務照成四則算式',
            headChip: '第 3 話・第 1 / 5 站',
            nextLabel: '③ 算一算＋看餅乾分配 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '原本木盤 <span class="hl-a">9 塊</span>，先分給小柴犬 <span class="hl-b">3 塊</span>', math: '9 − 3' },
              { who: 'lucario', tone: 'tone-b', life: '路卡利歐再從籃子補進 <span class="hl-c">2 塊</span>', math: '＋ 2' },
              { who: 'mei', tone: 'tone-c', life: '把兩件事併成一個算式，最後木盤上有幾塊？', math: '9 − 3 ＋ 2 ＝ ？' }
            ],
            why: '💡 <strong>為什麼把兩步併在一起？</strong>順著事情發生的先後「由左往右」寫成一個算式，一眼就看懂先分出 3 塊、再補進 2 塊！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 點心分配完成！對照上方畫面看算式怎麼算',
            headChip: '第 3 話・第 1 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '原本木盤 <span class="hl-a">9 塊</span>，先分給小柴犬 <span class="hl-b">3 塊</span>', math: '9 − 3' },
              { who: 'lucario', tone: 'tone-b', life: '路卡利歐再從籃子補進 <span class="hl-c">2 塊</span>', math: '＋ 2' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看上方畫面：先分 <strong>3 塊</strong>再補 <strong>2 塊</strong>，木盤剩 <strong>8 塊</strong>', math: '9 − 3 ＋ 2 ＝ 6 ＋ 2 ＝ <strong style="color:var(--ok);font-size:1.12rem;">8</strong>（塊）' }
            ],
            aha: '「喔～只有加和減的時候就要照順序從左算到右！先剩 6 塊再補 2 塊變 8 塊；要是偷先算 3 ＋ 2 變 9 − 5 ＝ 4 就對不起來囉！」'
          }
        ]
      },
      {
        navLabel: '🍎 2. 草地野餐：沙奈朵',
        title: '第 2 站・陽光草地：沙奈朵數蘋果（為什麼要先乘後加？）',
        img: 'assets/four-story-2-apples.jpg',
        vidBeforeLoop: 'assets/anim/four-s2-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「沙奈朵，小柴犬吃飽囉！第 2 站輪到戶外草地的垂耳兔點心時間——白盤子上單獨放了 <span class="hl-a">3 顆</span>小蘋果，旁邊還有 <span class="hl-b">2 個小竹籃，每籃都裝 4 顆</span>！」' },
              { who: 'gardevoir', text: '「放心，這 2 籃小蘋果放得超穩——就算上一話的烈空座飛過來，我的妖精屬性連牠的龍招都無效呢！對了，盤子和竹籃裡一共有幾顆小蘋果？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把點心任務照成四則算式',
            headChip: '第 3 話・第 2 / 5 站',
            nextLabel: '③ 算一算＋看回大圖 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '白盤上單獨放著：<span class="hl-a">3 顆</span>小蘋果', math: '3' },
              { who: 'gardevoir', tone: 'tone-b', life: '2 個小竹籃，每籃裝 <span class="hl-b">4 顆</span>', math: '4 × 2' },
              { who: 'mei', tone: 'tone-c', life: '想知道全部合起來一共幾顆？', math: '3 ＋ 4 × 2 ＝ ？' }
            ],
            why: '💡 <strong>為什麼要先算 4 × 2？</strong>因為「每籃 4 顆、共 2 籃」本來就是一組！若偷先算 3 ＋ 4 再 × 2，等於把白盤上只有 3 顆的蘋果也變兩倍，就怪怪的囉！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 點心分配完成！對照上方畫面看算式怎麼算',
            headChip: '第 3 話・第 2 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '白盤上單獨放著：<span class="hl-a">3 顆</span>小蘋果', math: '3' },
              { who: 'gardevoir', tone: 'tone-b', life: '2 個小竹籃，每籃裝 <span class="hl-b">4 顆</span>', math: '4 × 2' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看回大圖：白盤 <strong>3 顆</strong>加兩籃 <strong>8 顆</strong>，一共 <strong>11 顆</strong>', math: '3 ＋ 4 × 2 ＝ 3 ＋ 8 ＝ <strong style="color:var(--ok);font-size:1.12rem;">11</strong>（顆）' }
            ],
            aha: '「原來『先乘除、後加減』超有道理！先把成組的 2 籃（4 × 2 ＝ 8）算清楚，再加白盤那 3 顆，才不會把單獨的也多算！」'
          }
        ]
      },
      {
        navLabel: '🐱 3. 烘焙廚房：粉紅禮盒',
        title: '第 3 站・烘焙小廚房：粉紅禮盒加括號（為什麼要有括號？）',
        img: 'assets/four-story-3-boxes.jpg',
        vidBeforeLoop: 'assets/anim/four-s3-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「小晴，草地的兔兔剛照顧完，烘焙廚房就迎來新住院的三花小貓！我在<strong>每個粉紅禮盒</strong>裡都先裝進 <span class="hl-a">2 塊星星餅乾</span>和 <span class="hl-b">3 塊圓圓餅乾</span>。」' },
              { who: 'qing', text: '「哇，小貓搖著尾巴超期待！我們一模一樣裝了 <span class="hl-c">3 盒</span>，那這 3 盒全部合起來一共有幾塊餅乾呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把點心任務照成四則算式',
            headChip: '第 3 話・第 3 / 5 站',
            nextLabel: '③ 算一算＋看回大圖 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '每 1 盒先裝進 <span class="hl-a">2 塊星星</span>和 <span class="hl-b">3 塊圓圓</span>', math: '(2 ＋ 3)' },
              { who: 'qing', tone: 'tone-b', life: '一模一樣準備了 <span class="hl-c">3 盒</span>', math: '× 3' },
              { who: 'mei', tone: 'tone-c', life: '3 盒全部合起來一共有幾塊餅乾？', math: '(2 ＋ 3) × 3 ＝ ？' }
            ],
            why: '💡 <strong>為什麼一定要加括號 ( )？</strong>沒加括號寫成 2 ＋ 3 × 3 會變成「先乘後加」只算 3 盒圓圓餅；加上 ( ) 就像把同一盒綁在一起先算！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 點心分配完成！對照上方畫面看算式怎麼算',
            headChip: '第 3 話・第 3 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '每 1 盒先裝進 <span class="hl-a">2 塊星星</span>和 <span class="hl-b">3 塊圓圓</span>', math: '(2 ＋ 3)' },
              { who: 'qing', tone: 'tone-b', life: '一模一樣準備了 <span class="hl-c">3 盒</span>', math: '× 3' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看回大圖：每盒有 <strong>5 塊</strong>，3 盒合起來剛剛好 <strong>15 塊</strong>', math: '(2 ＋ 3) × 3 ＝ 5 × 3 ＝ <strong style="color:var(--ok);font-size:1.12rem;">15</strong>（塊）' }
            ],
            aha: '「懂了！括號 ( ) 就像把同一盒的餅乾先框成一組，不管裡面是加還是減，只要被括號包起來就要最先算！」'
          }
        ]
      },
      {
        navLabel: '🦦 4. 海邊保育站：拉帝亞斯',
        title: '第 4 站・海邊保育站：拉帝亞斯端小魚餅（乘除混合也是由左而右！）',
        img: 'assets/four-story-4-before.jpg',
        imgAfter: 'assets/four-story-4-after.jpg',
        vidBeforeLoop: 'assets/anim/four-s4-before-loop.mp4',
        vidTrans: 'assets/anim/four-s4-trans.mp4',
        vidAfterLoop: 'assets/anim/four-s4-after-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「拉帝亞斯，下午巡診來到海邊保育站囉！大木板上有 <span class="hl-a">6 塊</span>小魚餅乾，等一下先平分裝到 <span class="hl-b">3 個空盤子</span>裡，再請你端走其中 <span class="hl-c">2 盤</span>給小水獺！」' },
              { who: 'latias', text: '「包在我身上！我天生有『飄浮』特性，連地面屬性招式都打不到我，浮空端盤子超穩！那我這趟一共會端走幾塊小魚餅乾呀？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把點心任務照成四則算式',
            headChip: '第 3 話・第 4 / 5 站',
            nextLabel: '③ 算一算＋看分盤起飛 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '<span class="hl-a">6 塊</span>先平分到 <span class="hl-b">3 個盤子</span>（算出 1 盤幾塊）', math: '6 ÷ 3' },
              { who: 'latias', tone: 'tone-b', life: '拉帝亞斯等一下要端走其中 <span class="hl-c">2 盤</span>', math: '× 2' },
              { who: 'mei', tone: 'tone-c', life: '想知道拉帝亞斯一共端走幾塊？', math: '6 ÷ 3 × 2 ＝ ？' }
            ],
            why: '💡 <strong>大陷阱提醒！</strong>乘和除一樣大，遇到 6 ÷ 3 × 2 要照故事順序「由左而右」先分盤再端 2 盤；千萬別誤以為「先乘後除」把 3 × 2 先乘起來喔！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 點心分配完成！對照上方畫面看算式怎麼算',
            headChip: '第 3 話・第 4 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '<span class="hl-a">6 塊</span>先平分到 <span class="hl-b">3 個盤子</span>（算出 1 盤幾塊）', math: '6 ÷ 3' },
              { who: 'latias', tone: 'tone-b', life: '拉帝亞斯等一下要端走其中 <span class="hl-c">2 盤</span>', math: '× 2' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看上方畫面：每盤 <strong>2 塊</strong>，浮空端起 <strong>2 盤</strong>共 <strong>4 塊</strong>', math: '6 ÷ 3 × 2 ＝ 2 × 2 ＝ <strong style="color:var(--ok);font-size:1.12rem;">4</strong>（塊）' }
            ],
            aha: '「喔～原來『先乘除』不是先乘再除！乘和除一樣大，只有乘除時就照順序從左算到右，先分好 1 盤 2 塊、端起 2 盤就是 4 塊！」'
          }
        ]
      },
      {
        navLabel: '🥕 5. 溫馨照護室：波克基斯',
        title: '第 5 站・溫馨照護室：波克基斯分蘿蔔（一起扣掉要加括號！）',
        img: 'assets/four-story-5-before.jpg',
        imgAfter: 'assets/four-story-5-after.jpg',
        vidBeforeLoop: 'assets/anim/four-s5-before-loop.mp4',
        vidTrans: 'assets/anim/four-s5-trans.mp4',
        vidAfterLoop: 'assets/anim/four-s5-after-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「波克基斯，巡診最後一站回到溫馨照護室啦！木盤裡有 <span class="hl-a">10 根</span>迷你紅蘿蔔，等一下要分 <span class="hl-b">3 根</span>進兔兔的粉紅碗，再分 <span class="hl-c">2 根</span>進天竺鼠的黃色碗。」' },
              { who: 'togekiss', text: '「波克～靠我的『天恩』特性讓好運機率翻倍，祝福牠們吃飽飽！先把牠們倆<strong>合起來要吃的</strong>算好，再從木盤裡減掉，木盤最後會剩幾根呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把點心任務照成四則算式',
            headChip: '第 3 話・第 5 / 5 站',
            nextLabel: '③ 算一算＋看蘿蔔分碗 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '木盤裡原本放了 <span class="hl-a">10 根</span>迷你紅蘿蔔', math: '10' },
              { who: 'togekiss', tone: 'tone-b', life: '兔兔 <span class="hl-b">3 根</span>和天竺鼠 <span class="hl-c">2 根</span>「合起來」要拿走', math: '(3 ＋ 2)' },
              { who: 'mei', tone: 'tone-c', life: '一起拿走後，木盤裡還會剩幾根？', math: '10 − (3 ＋ 2) ＝ ？' }
            ],
            why: '💡 <strong>為什麼這題要加括號？</strong>如果漏掉括號寫成 10 − 3 ＋ 2，就會變成第 1 站「扣 3 又加 2」；加上 ( ) 才代表「把 3 根和 2 根一起扣掉」！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 點心分配完成！對照上方畫面看算式怎麼算',
            headChip: '第 3 話・第 5 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '木盤裡原本放了 <span class="hl-a">10 根</span>迷你紅蘿蔔', math: '10' },
              { who: 'togekiss', tone: 'tone-b', life: '兔兔 <span class="hl-b">3 根</span>和天竺鼠 <span class="hl-c">2 根</span>「合起來」要拿走', math: '(3 ＋ 2)' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看上方畫面：一起拿走 <strong>5 根</strong>分進兩碗，木盤剩 <strong>5 根</strong>', math: '10 − (3 ＋ 2) ＝ 10 − 5 ＝ <strong style="color:var(--ok);font-size:1.12rem;">5</strong>（根）' }
            ],
            aha: '「超清楚！用 10 − (3 ＋ 2) 先把分出去的 5 根合起來減，跟一個一個連減 10 − 3 − 2 都是剩 5 根——記得千萬別漏掉括號喔！」'
          }
        ]
      }
    ],

    warmups: [
      {
        kicker: '✨ 小暖身 1 / 3：先乘後加（不計分）',
        q: '小語在動物醫院幫小狗買 <strong>1 個 50 元的小項圈</strong>，和 <strong>3 包每包 20 元的潔牙棒</strong>。一共要付多少元？',
        hint: '列式是 50 ＋ 20 × 3！記得先算出 3 包成組的潔牙棒（20 × 3），再加 1 個項圈 50 元喔！',
        center: true,
        hideLetters: true,
        opts: ['210 元', '110 元'],
        ans: 1,
        tryHints: {
          0: '💭 小提醒：小語只買了 1 個 50 元項圈，如果先算 50 ＋ 20 再 × 3，等於把項圈也算了 3 次喔！先算 3 包潔牙棒 20 × 3 再加 50 試試看～'
        },
        okExp: '🎉 答對了！先把 3 包潔牙棒算出來（20 × 3 ＝ 60），再加上 1 個項圈 50 元 ➔ 50 ＋ 60 ＝ 110（元）！按 → 繼續下一題～',
        comp: {
          who: '🌿 沙奈朵 ＆ 垂耳兔',
          ep: '陽光草地・小暖身陪練中',
          vid: 'assets/anim/four-s2-loop.mp4',
          poster: 'assets/four-story-2-apples.jpg',
          ask: '「剛剛白盤蘋果跟 2 個小竹籃你已經會了——幫小狗買 1 個項圈加 3 包潔牙棒也是一樣的道理喔！」',
          ok: '「太棒了！先把成組的 3 包潔牙棒 20 × 3 ＝ 60 算清楚，再加 50 元項圈就是 110 元！」',
          try: '「別把單獨 1 個的項圈也乘了 3 倍喔～先算 20 × 3 再加 50 試試看！」'
        }
      },
      {
        kicker: '🦦 小暖身 2 / 3：乘除由左而右（不計分）',
        q: '海邊保育站有 <strong>24 塊</strong>小魚餅乾，平分成 <strong>4 盤</strong>，拉帝亞斯幫小水獺端走其中 <strong>3 盤</strong>。一共端走幾塊？',
        hint: '列式是 24 ÷ 4 × 3！乘和除一樣大，要由左往右先平分（24 ÷ 4），再乘以 3 盤喔！',
        cols: 3,
        center: true,
        hideLetters: true,
        opts: ['2 塊', '18 塊', '9 塊'],
        ans: 1,
        tryHints: {
          0: '💭 踩到「先乘後除」大陷阱啦！乘和除一樣大，遇到 24 ÷ 4 × 3 要由左往右先算 24 ÷ 4 ＝ 6，再 × 3 喔！',
          2: '💭 再檢查一次九九乘法：24 ÷ 4 ＝ 6，接著 6 × 3 ＝ ？再試一次～'
        },
        okExp: '🎉 太厲害了！乘除一樣大照順序由左而右：24 ÷ 4 ＝ 6（每盤 6 塊），6 × 3 ＝ 18（塊）！完全沒中陷阱！按 → 繼續～',
        comp: {
          who: '❤️ 拉帝亞斯 ＆ 小水獺',
          ep: '海邊保育站・小暖身陪練中',
          vid: 'assets/anim/four-s4-after-loop.mp4',
          poster: 'assets/four-story-4-after.jpg',
          ask: '「這次木板上有 24 塊小魚餅乾，先平分到 4 盤、我再端走 3 盤，照順序算算看吧！」',
          ok: '「咻～穩穩送達！24 ÷ 4 ＝ 6、6 × 3 ＝ 18（塊），小水獺開心地拍拍肚子啦！」',
          try: '「記得我剛剛怎麼端盤子嗎？先平分裝盤（24 ÷ 4），再端走 3 盤（× 3）喔！」'
        }
      },
      {
        kicker: '🐱 小暖身 3 / 3：分兩步練習括號併式！',
        q: '幫小狗準備禮物組：每組裡有 <strong>1 罐 45 元肉泥</strong>和 <strong>1 條 25 元點心棒</strong>，一共買 <strong>3 組</strong>。<br /><strong>第 ① 小步</strong>：哪一個算式能正確算出 3 組一共多少元？',
        cols: 3,
        center: true,
        hideLetters: true,
        opts: ['45 ＋ 25 × 3', '(45 ＋ 25) × 3', '45 × 3 ＋ 25'],
        ans: 1,
        tryHints: {
          0: '💭 小心喔！45 ＋ 25 × 3 會先算乘法，等於只買了 1 罐肉泥和 3 條點心棒；要把「1 罐和 1 條」先綁成一組，記得戴上括號 ( )！',
          2: '💭 45 × 3 ＋ 25 只把肉泥買了 3 罐，點心棒忘記乘 3 囉！把兩樣先裝進括號 ( ) 裡再一起 × 3！'
        },
        okExp: '🎉 完全正確！先用括號把每組的 (45 ＋ 25) 綁起來，再一起 × 3！來完成第 ② 小步吧！',
        substep: {
          q: '<strong>第 ② 小步（最後一步！）</strong>：算算看 <strong>(45 ＋ 25) × 3</strong> 等於多少元？',
          center: true,
          hideLetters: true,
          opts: ['210 元', '120 元'],
          ans: 0,
          tryHints: {
            1: '💭 有括號要先算裡面喔！先算 45 ＋ 25 ＝ 70，再算 70 × 3 ＝ ？'
          },
          okExp: '🏆 大成功！先算括號裡面 45 ＋ 25 ＝ 70，再算 70 × 3 ＝ 210（元）！括號併式完全學會啦！',
          compAsk: '「列式 100 分！接著先算括號裡面的 45 ＋ 25，再乘以 3 組是多少元呢？」'
        },
        helperBtn: { modal: 'journalModal', tab: 'log', label: '📖 翻開巡診手札與寶可夢秘密任務' },
        comp: {
          who: '💚 小晴 ＆ 三花小貓',
          ep: '烘焙小廚房・小暖身陪練中',
          vid: 'assets/anim/four-s3-loop.mp4',
          poster: 'assets/four-story-3-boxes.jpg',
          ask: '「像剛剛裝粉紅禮盒一樣，想想看要怎麼寫，才能先算完 1 組再一起乘 3？」',
          ok: '「大成功！(45 ＋ 25) × 3 ＝ 70 × 3 ＝ 210（元），三花小貓也在椅子上喵喵叫幫你拍手！」',
          try: '「把 1 組裡的肉泥和點心棒放進括號裡先加，再一起乘 3 喔！」'
        }
      }
    ],

    gate: {
      kicker: '🎉 故事與暖身大破關！',
      title: '太棒了！動物醫院的四則計算祕密全看懂囉！',
      prompt: '接下來是 <strong>5 關基礎任務 ＋ 3 關 ⚡ 進階挑戰</strong>（共 8 關，卡住可按小提示，答錯也能換個數字再挑戰！）。準備出發了嗎？',
      startLabel: '🌟 出發！開始 8 關巡診任務 (→) ▶',
      nextLabel: '開始 8 關巡診任務 (→) ▶',
      comp: {
        who: '💙 路卡利歐 ＆ 陽光醫院小隊',
        ep: '陽光動物醫院・準備巡診',
        vid: 'assets/anim/four-s1-after-loop.mp4',
        poster: 'assets/four-story-1-after.jpg',
        line: '「早班點心都分好囉！接下來有 5 關基礎巡診 ＋ 3 關 ⚡ 進階挑戰（共 8 關），完成全部 8 關就能把我們 4 位夥伴收進旅團圖鑑！」'
      }
    },

    quiz: [
      {
        id: 'q1',
        tier: 'core',
        comp: {
          who: '💙 路卡利歐 ＆ 小柴犬',
          ep: '陽光診間・第 1 關',
          vid: 'assets/anim/four-s1-after-loop.mp4',
          poster: 'assets/four-story-1-after.jpg',
          ask: '「小語獸醫，診間點心櫃剛分出去一批又補貨囉！想一想先後順序，算算看現在有幾塊吧！」',
          ok: '「波導完全命中！順著由左而右的順序算就對了，小柴犬開心地搖尾巴啦！」',
          try: '「別急～只有加減時要由左往右，先算分完剩幾塊，再加上補貨的數量喔！」'
        },
        q: '1. 【路卡利歐點心庫存】動物醫院原有 120 塊小狗肉乾，上午分給狗狗們 45 塊，下午路卡利歐又幫忙補貨 30 塊。現在庫存有幾塊？',
        hint: '可以併成一個算式：120 − 45 ＋ 30。只有加減的時候，照發生的順序「由左而右」先減再加！',
        opts: ['45 塊', '95 塊', '105 塊', '135 塊'],
        ans: 2,
        exp: '列式：120 − 45 ＋ 30。只有加減要由左而右：先算 120 − 45 ＝ 75，再加補貨 30 ➔ 75 ＋ 30 ＝ 105（塊）！就像路卡利歐必中的「波導彈」一樣準！',
        variants: [
          {
            q: '1. 【路卡利歐點心庫存・換數字挑戰】動物醫院原有 150 塊小狗肉乾，上午分給狗狗們 65 塊，下午路卡利歐又補貨 40 塊。現在庫存有幾塊？',
            hint: '列式：150 − 65 ＋ 40。只有加減要由左而右，先算 150 − 65，再加上 40！',
            opts: ['125 塊', '45 塊', '115 塊', '135 塊'],
            ans: 0,
            exp: '列式：150 − 65 ＋ 40 ＝ 85 ＋ 40 ＝ 125（塊）！照順序先減再加就不會出錯囉！'
          },
          {
            q: '1. 【路卡利歐點心庫存・換數字挑戰】動物醫院原有 200 塊潔牙餅乾，上午發出去 85 塊，下午又補貨 35 塊。現在庫存有幾塊？',
            hint: '列式：200 − 85 ＋ 35。由左而右先算 200 − 85，再加上下午補貨的 35 塊！',
            opts: ['80 塊', '150 塊', '140 塊', '160 塊'],
            ans: 1,
            exp: '列式：200 − 85 ＋ 35 ＝ 115 ＋ 35 ＝ 150（塊）！'
          }
        ]
      },
      {
        id: 'q2',
        tier: 'core',
        comp: {
          who: '🌿 沙奈朵 ＆ 垂耳兔',
          ep: '陽光草地・第 2 關',
          vid: 'assets/anim/four-s2-loop.mp4',
          poster: 'assets/four-story-2-apples.jpg',
          ask: '「幫動物醫院採買用品囉！先想想哪一部分是成組要一起算的，再算出老闆要找回多少元～」',
          ok: '「太優雅了！先乘後減完全正確，動物醫院的帳目一塊錢都不差！」',
          try: '「小心別拿付出去的錢直接去減 1 包的價錢喔！先把買的幾包乘起來，再從付的錢減掉～」'
        },
        q: '2. 【沙奈朵動物醫院結帳】小語拿 500 元跟超級沙奈朵一起買 4 包貓砂，每包 85 元，老闆要找回多少元？',
        hint: '列式：500 − 85 × 4。有乘有減要「先乘後減」：先算 4 包貓砂一共多少元（85 × 4），再從 500 元扣掉！',
        opts: ['160 元', '180 元', '260 元', '340 元'],
        ans: 0,
        exp: '列式：500 − 85 × 4。先算 4 包貓砂 85 × 4 ＝ 340，再算 500 − 340 ＝ 160（元）！小彩蛋：超級沙奈朵的特性「妖精皮膚」會把一般屬性招式轉成妖精屬性喔！',
        variants: [
          {
            q: '2. 【沙奈朵動物醫院結帳・換數字挑戰】小語拿 500 元買 4 包牧草，每包 75 元，老闆要找回多少元？',
            hint: '列式：500 − 75 × 4。先乘後減：先算出 4 包牧草一共多少元（75 × 4），再從 500 元減掉！',
            opts: ['300 元', '180 元', '200 元', '220 元'],
            ans: 2,
            exp: '列式：500 − 75 × 4 ＝ 500 − 300 ＝ 200（元）！'
          },
          {
            q: '2. 【沙奈朵動物醫院結帳・換數字挑戰】小語拿 600 元買 5 包貓砂，每包 95 元，老闆要找回多少元？',
            hint: '列式：600 − 95 × 5。記得先算 5 包貓砂 95 × 5 是多少元，再從 600 元扣掉！',
            opts: ['475 元', '135 元', '115 元', '125 元'],
            ans: 3,
            exp: '列式：600 − 95 × 5 ＝ 600 − 475 ＝ 125（元）！'
          }
        ]
      },
      {
        id: 'q3',
        tier: 'core',
        comp: {
          who: '💚 小晴 ＆ 三花小貓',
          ep: '烘焙小廚房・第 3 關',
          vid: 'assets/anim/four-s3-loop.mp4',
          poster: 'assets/four-story-3-boxes.jpg',
          ask: '「喵～新到的寵物罐頭平分裝進好幾個箱子，我們只搬 1 箱上架，要先算哪一步呢？」',
          ok: '「太棒啦！先除算出 1 箱有幾罐，再加原本架上的罐數，毛小孩都開心等開飯啦！」',
          try: '「想想看～如果先把原本架上的罐數拿去一起平分，算出來還會比原本架上更少就怪怪的囉！先除後加！」'
        },
        q: '3. 【🐾 小小獸醫・主食罐補貨】動物醫院架上原有 12 罐小貓主食罐。今天新到 48 罐平分放進 6 個箱子裡，小語搬了其中 1 箱放到架上，現在架上共有幾罐？',
        hint: '列式：12 ＋ 48 ÷ 6。有除有加要「先除後加」：先算出 1 箱有幾罐（48 ÷ 6），再加原本架上的 12 罐！',
        opts: ['10 罐', '18 罐', '24 罐', '20 罐'],
        ans: 3,
        exp: '列式：12 ＋ 48 ÷ 6。先除算出 1 箱有 48 ÷ 6 ＝ 8 罐，再加原本的 12 罐 ➔ 12 ＋ 8 ＝ 20（罐）！',
        variants: [
          {
            q: '3. 【🐾 小小獸醫・換數字挑戰】動物醫院架上原有 15 罐小貓主食罐。新到 56 罐平分裝進 7 箱，小語搬了 1 箱上架，現在架上共有幾罐？',
            hint: '列式：15 ＋ 56 ÷ 7。先算 1 箱有幾罐（56 ÷ 7），再加原本的 15 罐！',
            opts: ['23 罐', '10 罐', '22 罐', '24 罐'],
            ans: 0,
            exp: '列式：15 ＋ 56 ÷ 7 ＝ 15 ＋ 8 ＝ 23（罐）！'
          },
          {
            q: '3. 【🐾 小小獸醫・換數字挑戰】動物醫院架上原有 18 罐小狗肉泥。新到 72 罐平分裝進 8 箱，小語搬了 1 箱上架，現在架上共有幾罐？',
            hint: '列式：18 ＋ 72 ÷ 8。先除後加，先算出 72 ÷ 8 是 1 箱幾罐，再加 18！',
            opts: ['11 罐', '27 罐', '26 罐', '29 罐'],
            ans: 1,
            exp: '列式：18 ＋ 72 ÷ 8 ＝ 18 ＋ 9 ＝ 27（罐）！'
          }
        ]
      },
      {
        id: 'q4',
        tier: 'core',
        comp: {
          who: '❤️ 拉帝亞斯 ＆ 小水獺',
          ep: '海邊保育站・第 4 關',
          vid: 'assets/anim/four-s4-after-loop.mp4',
          poster: 'assets/four-story-4-after.jpg',
          ask: '「海邊保育站剛烤好一大盤點心餅乾！先平分裝盤、再端走幾盤給小夥伴，別踩到運算順序陷阱喔！」',
          ok: '「咻～完美起飛！乘除一樣大由左而右算，保育站的小夥伴都在拍手歡呼啦！」',
          try: '「乘和除一樣大，要由左往右先平分算出 1 盤有幾塊，再乘以端走的盤數喔！」'
        },
        q: '4. 【拉帝亞斯海洋保育站】保育站烤了 48 塊小魚餅乾平分成 6 盤，拉帝亞斯幫忙浮空端走其中 2 盤給小水獺，一共端走幾塊？',
        hint: '列式：48 ÷ 6 × 2。乘和除一樣大，要「由左而右」先算 48 ÷ 6 算出每盤幾塊，再 × 2！千萬別先算 6 × 2 喔！',
        opts: ['4 塊', '16 塊', '12 塊', '24 塊'],
        ans: 1,
        exp: '列式：48 ÷ 6 × 2。由左而右先平分 48 ÷ 6 ＝ 8（每盤 8 塊），再算 2 盤 8 × 2 ＝ 16（塊）！小彩蛋：拉帝亞斯專屬招式「薄霧球」還有 50% 機率降對手特攻呢！',
        variants: [
          {
            q: '4. 【拉帝亞斯海洋保育站・換數字挑戰】保育站烤了 54 塊小魚餅乾平分成 9 盤，拉帝亞斯端走其中 3 盤給小水獺，一共端走幾塊？',
            hint: '列式：54 ÷ 9 × 3。乘和除一樣大，要由左而右先平分（54 ÷ 9）算出每盤幾塊，再乘以 3 盤！',
            opts: ['2 塊', '15 塊', '18 塊', '21 塊'],
            ans: 2,
            exp: '列式：54 ÷ 9 × 3 ＝ 6 × 3 ＝ 18（塊）！千萬別錯算成 54 ÷ 27 ＝ 2 喔！'
          },
          {
            q: '4. 【拉帝亞斯海洋保育站・換數字挑戰】保育站烤了 64 塊海藻餅乾平分成 8 盤，拉帝亞斯端走其中 3 盤給小海龜，一共端走幾塊？',
            hint: '列式：64 ÷ 8 × 3。乘除一樣大由左往右，先算每盤有幾塊，再乘 3 盤！',
            opts: ['24 塊', '16 塊', '21 塊', '32 塊'],
            ans: 0,
            exp: '列式：64 ÷ 8 × 3 ＝ 8 × 3 ＝ 24（塊）！'
          }
        ]
      },
      {
        id: 'q5',
        tier: 'core',
        comp: {
          who: '✨ 波克基斯 ＆ 兔兔天竺鼠',
          ep: '溫馨照護室・第 5 關',
          vid: 'assets/anim/four-s5-after-loop.mp4',
          poster: 'assets/four-story-5-after.jpg',
          ask: '「波克～每份點心禮盒都裝了兩種點心，一次買好幾份的時候，要怎麼把每份先算清楚呢？」',
          ok: '「波克～算得好快！先算 1 份禮盒再乘上份數，連我的天恩空氣斬都追不上你！」',
          try: '「先把 1 份禮盒裡的兩種點心加起來（記得用括號框住），再乘以買的份數試試看喔！」'
        },
        q: '5. 【波克基斯慶祝禮盒】每份慶祝禮盒有 1 包 35 元的貓草餅乾和 1 包 25 元的小魚餅乾，小語和波克基斯一共買了 4 份禮盒，總共要付多少元？',
        hint: '先把 1 份禮盒用括號框起來：(35 ＋ 25) × 4！先算括號裡面 1 份多少元，再乘 4 份！',
        opts: ['135 元', '165 元', '240 元', '200 元'],
        ans: 2,
        exp: '列式：(35 ＋ 25) × 4。先算括號內 1 份禮盒 35 ＋ 25 ＝ 60 元，買 4 份 ➔ 60 × 4 ＝ 240（元）！',
        variants: [
          {
            q: '5. 【波克基斯慶祝禮盒・換數字挑戰】每份點心禮盒有 1 包 42 元的兔兔牧草餅和 1 包 18 元的胡蘿蔔乾，小語買了 5 份禮盒，總共要付多少元？',
            hint: '列式：(42 ＋ 18) × 5。先算 1 份禮盒 42 ＋ 18 是幾元，再乘 5 份！',
            opts: ['132 元', '228 元', '280 元', '300 元'],
            ans: 3,
            exp: '列式：(42 ＋ 18) × 5 ＝ 60 × 5 ＝ 300（元）！'
          },
          {
            q: '5. 【波克基斯慶祝禮盒・換數字挑戰】每份點心禮盒有 1 包 28 元的雞肉乾和 1 包 32 元的起司條，小語買了 6 份禮盒，總共要付多少元？',
            hint: '列式：(28 ＋ 32) × 6。先算括號裡面的 28 ＋ 32，再乘以 6 份！',
            opts: ['360 元', '220 元', '200 元', '320 元'],
            ans: 0,
            exp: '列式：(28 ＋ 32) × 6 ＝ 60 × 6 ＝ 360（元）！'
          }
        ]
      },
      {
        id: 'q6',
        tier: 'adv',
        advIdx: 1,
        comp: {
          who: '💙 路卡利歐 ＆ 小柴犬',
          ep: '併式大偵探',
          vid: 'assets/anim/four-s1-before-loop.mp4',
          poster: 'assets/four-story-1-before.jpg',
          ask: '「進階挑戰來了！這次要幫毛小孩買兩樣用品找零，請睜大眼睛找出『併式寫對、答案也算對』的那一個！」',
          ok: '「太神準了！減去兩樣合起來一定要戴上括號，你的括號直覺滿分！」',
          try: '「小心括號陷阱喔！如果沒戴括號直接寫減第一個再加第二個，等於老闆還倒貼錢給你就不對啦！」'
        },
        q: '6. 【哪個併式才正確？】小語帶 300 元幫小柴犬買 1 條 125 元的牽繩和 1 個 75 元的飼料碗，老闆要找回多少元？哪一個併式和答案都正確？',
        hint: '兩樣東西都要花錢，所以要先算「兩樣一共花多少元（125 ＋ 75）」，再一起從 300 元減掉——記得把要先加的兩樣戴上括號！',
        opts: ['300 − (125 ＋ 75) ＝ 100 元', '300 − 125 ＋ 75 ＝ 250 元', '(300 − 125) ＋ 75 ＝ 250 元', '300 − (125 − 75) ＝ 250 元'],
        ans: 0,
        exp: '要把兩樣花費合起來一起扣掉，必須戴括號寫成 300 − (125 ＋ 75) ＝ 300 − 200 ＝ 100（元）！沒戴括號變成「＋ 75」等於老闆還倒貼你 75 元就不對囉！',
        variants: [
          {
            q: '6. 【換數字挑戰】小語帶 500 元幫小柴犬買 1 個 180 元的睡墊和 1 把 140 元的梳子，老闆要找回多少元？哪一個併式和答案都正確？',
            hint: '先用括號把兩樣花費 (180 ＋ 140) 加起來，再從 500 元減掉！',
            opts: ['500 − 180 ＋ 140 ＝ 460 元', '500 − (180 ＋ 140) ＝ 180 元', '(500 − 180) ＋ 140 ＝ 460 元', '500 − (180 − 140) ＝ 460 元'],
            ans: 1,
            exp: '兩樣合起來扣掉要寫成 500 − (180 ＋ 140) ＝ 500 − 320 ＝ 180（元）！'
          },
          {
            q: '6. 【換數字挑戰】小語帶 400 元幫垂耳兔買 1 個 135 元的提籠墊和 1 個 115 元的水瓶，老闆要找回多少元？哪一個併式和答案都正確？',
            hint: '把 135 元和 115 元放進括號裡先加，再一起從 400 元扣掉！',
            opts: ['400 − 135 ＋ 115 ＝ 380 元', '400 − (135 − 115) ＝ 380 元', '400 − (135 ＋ 115) ＝ 150 元', '(400 − 135) ＋ 115 ＝ 380 元'],
            ans: 2,
            exp: '正確併式為 400 − (135 ＋ 115) ＝ 400 − 250 ＝ 150（元）！'
          }
        ]
      },
      {
        id: 'q7',
        tier: 'adv',
        advIdx: 2,
        comp: {
          who: '🌿 沙奈朵 ＆ 垂耳兔',
          ep: '精明比價小獸醫',
          vid: 'assets/anim/four-s2-loop.mp4',
          poster: 'assets/four-story-2-apples.jpg',
          ask: '「動物醫院採購比價挑戰！A 店單買、B 店整組特價，你能算出 B 店平均每份便宜幾元嗎？」',
          ok: '「太會精打細算了！先除算出 B 店平均單價，再跟 A 店相減，動物醫院省下好多預算！」',
          try: '「先用除法算出 B 店平均 1 份多少元，再拿 A 店單買的價錢去減它就能比出來囉！」'
        },
        q: '7. 【誰比較划算？】動物醫院要買小貓肉泥：A 店單買每罐 45 元；B 店特價「6 罐一組只要 228 元」。在 B 店買 1 罐平均比 A 店便宜幾元？',
        hint: '兩步驟思考：先算 B 店 1 罐平均多少元（228 ÷ 6），再用 A 店的 45 元減掉它！併式是 45 − 228 ÷ 6。',
        opts: ['便宜 5 元', '便宜 7 元', '便宜 9 元', '便宜 38 元'],
        ans: 1,
        exp: '列式：45 − 228 ÷ 6。先除算出 B 店平均每罐 228 ÷ 6 ＝ 38 元，再比價 45 − 38 ＝ 7（元），所以每罐便宜 7 元！',
        variants: [
          {
            q: '7. 【換數字挑戰】要幫狗狗買肉乾：A 店單買每包 52 元；B 店特價「5 包一組只要 225 元」。在 B 店買 1 包平均比 A 店便宜幾元？',
            hint: '先算 B 店 1 包平均幾元（225 ÷ 5），再從 A 店每包 52 元扣掉它！併式是 52 − 225 ÷ 5。',
            opts: ['便宜 45 元', '便宜 9 元', '便宜 5 元', '便宜 7 元'],
            ans: 3,
            exp: '列式：52 − 225 ÷ 5 ＝ 52 − 45 ＝ 7（元）！'
          },
          {
            q: '7. 【換數字挑戰】要幫小狗買潔牙棒：A 店單買每條 35 元；B 店特價「8 條一組只要 216 元」。在 B 店買 1 條平均比 A 店便宜幾元？',
            hint: '先用 216 ÷ 8 算出 B 店平均每條幾元，再用 A 店的 35 元去減！併式是 35 − 216 ÷ 8。',
            opts: ['便宜 8 元', '便宜 27 元', '便宜 6 元', '便宜 9 元'],
            ans: 0,
            exp: '列式：35 − 216 ÷ 8 ＝ 35 − 27 ＝ 8（元）！'
          }
        ]
      },
      {
        id: 'q8',
        tier: 'adv',
        advIdx: 3,
        comp: {
          who: '❤️ 拉帝亞斯 ＆ 波克基斯',
          ep: '壓軸括號平分',
          vid: 'assets/anim/four-s4-after-loop.mp4',
          poster: 'assets/four-story-4-after.jpg',
          ask: '「壓軸大挑戰！先留下一部分備用、剩下的才要平分給大家，小心這題需要先減再除喔！」',
          ok: '「大滿貫通關！先減再除一定要記得括號，陽光動物醫院全體夥伴起立為你鼓掌！」',
          try: '「要先扣掉先留下來的數量，剩下來的才平分喔！用括號把減法包起來再做除法試試看～」'
        },
        q: '8. 【壓軸平分任務】海邊保育站準備了 150 條小魚乾，先留 24 條給明天當早餐，剩下的平分給 6 隻小水獺，每隻小水獺分到幾條？',
        hint: '要先算出「扣掉早餐後剩下幾條（150 − 24）」，再平分給 6 隻小水獺！列式要戴括號：(150 − 24) ÷ 6。',
        opts: ['146 條', '25 條', '19 條', '21 條'],
        ans: 3,
        exp: '列式：(150 − 24) ÷ 6。先算括號內剩下 150 − 24 ＝ 126 條，再平分 126 ÷ 6 ＝ 21（條）！（如果忘記括號寫成 150 − 24 ÷ 6 ＝ 146 條就鬧笑話囉！）',
        variants: [
          {
            q: '8. 【換數字挑戰】動物醫院切了 180 顆紅蘿蔔丁，先留 36 顆給明天早上，剩下的平分給 8 隻垂耳兔，每隻垂耳兔分到幾顆？',
            hint: '列式：(180 − 36) ÷ 8。先算扣掉 36 顆後剩下幾顆，再除以 8 隻垂耳兔！',
            opts: ['18 顆', '175 顆', '22 顆', '16 顆'],
            ans: 0,
            exp: '列式：(180 − 36) ÷ 8 ＝ 144 ÷ 8 ＝ 18（顆）！'
          },
          {
            q: '8. 【換數字挑戰】動物醫院烤了 140 塊小狗肉乾，先留 28 塊給晚班值班，剩下的平分給 7 隻小狗，每隻小狗分到幾塊？',
            hint: '列式：(140 − 28) ÷ 7。先把 140 − 28 算出來，再平分給 7 隻小狗！',
            opts: ['136 塊', '16 塊', '20 塊', '14 塊'],
            ans: 1,
            exp: '列式：(140 − 28) ÷ 7 ＝ 112 ÷ 7 ＝ 16（塊）！'
          }
        ]
      }
    ],

    summary: {
      doneKicker: '🎊 第 3 話・陽光動物醫院巡診完成！',
      doneEp: '星光獸醫旅團・第 3 話完食',
      doneLine: '「謝謝小語獸醫把小柴犬、兔兔、三花貓、小水獺和天竺鼠照顧得這麼好！快看剛飛來的密阿雷市求救信！」',
      remainLine: function (remain) {
        return '「小語加油！還有 ' + remain + ' 關巡診任務沒完成，完成後就能把我們 4 個的圖鑑徽章點亮喔！」';
      },
      nextTeaser: '🎬 <strong>下集預告・第 4 話：</strong>《喚醒超級基格爾德！密阿雷市小數天空冒險》——動物醫院剛收到密阿雷市樹木枯黃的緊急求救信，基格爾德 10% 與密勒頓正等著小語出發！',
      comp: {
        who: '✨ 陽光醫院 4 大寶可夢小隊',
        vid: 'assets/anim/four-s5-after-loop.mp4',
        poster: 'assets/four-story-5-after.jpg'
      }
    },

    journal: {
      title: '📖 小語的陽光醫院巡診手札',
      shortLabel: '巡診手札與秘密任務',
      logTabLabel: '🗺️ 巡診手札（4 大發現）',
      loreTabLabel: '⚡ 寶可夢秘密任務（3 題互動）',
      entries: [
        {
          tag: '第 1 ＆ 4 站・診間與海邊',
          title: '🐾 只有加減或只有乘除：照故事順序！',
          body: '今天跟路卡利歐分餅乾 <strong>9 − 3 ＋ 2</strong>、請拉帝亞斯端小魚餅 <strong>6 ÷ 3 × 2</strong> 都一樣：先發生的先算，<strong>由左而右</strong>才不會把後面先偷加或偷乘！'
        },
        {
          tag: '第 2 站・陽光草地野餐墊',
          title: '🍎 有乘除又有加減：成組的先算！',
          body: '跟沙奈朵幫兔兔數蘋果 <strong>3 ＋ 4 × 2</strong> 時懂了：2 籃每籃 4 顆本來是一組，先把 <strong>4 × 2</strong> 算出來再加白盤 3 顆，才不會把白盤也多算兩倍！'
        },
        {
          tag: '第 3 站・烘焙小廚房',
          title: '🐱 括號 ( ) 像把同一盒先綁起來！',
          body: '幫三花小貓裝粉紅禮盒 <strong>(2 ＋ 3) × 3</strong> 時，括號先把每盒裡的 2 塊星星和 3 塊圓圓框在一起，不管裡面是加還是減，框進 <strong>( )</strong> 就最先算！'
        },
        {
          tag: '第 5 站・溫馨照護室',
          title: '🥕 一次扣掉兩份，記得幫它們戴括號！',
          body: '和波克基斯分紅蘿蔔 <strong>10 − (3 ＋ 2)</strong> 跟連減 <strong>10 − 3 − 2</strong> 都是剩 5 根；要是漏了括號寫成 <strong>10 − 3 ＋ 2</strong> 就會變成加回去囉！'
        }
      ],
      lore: [
        {
          who: '路卡利歐',
          avatar: 'assets/avatar-lucario.jpg',
          q: '<strong>路卡利歐考考你：</strong>「當我超級進化成『超級路卡利歐』獲得特性<strong>『適應力』</strong>時，使出同屬性招式（格鬥或鋼，像波導彈、彗星拳）的威力加成，會從原本的 1.5 倍提升成幾倍？」',
          opts: ['直接提升成 2 倍！', '微幅變成 1.2 倍', '威力不變，只會加防禦力'],
          ans: 0,
          okReply: '💙 路卡利歐開心點頭：「答對了！超級進化後的『適應力』會把同屬性招式（格鬥、鋼）加成從 1.5 倍直接提升成 2 倍，配波導彈或近身戰威力超驚人！」',
          tryReply: '💙 路卡利歐笑著提示：「再猜猜看～一般寶可夢使出同屬性招式已經是 1.5 倍了，『適應力』會讓威力比 1.5 倍更強喔！」'
        },
        {
          who: '拉帝亞斯',
          avatar: 'assets/avatar-latias.jpg',
          q: '<strong>拉帝亞斯笑著出題：</strong>「我和哥哥拉帝歐斯攜帶專屬寶物<strong>『心之水滴（Soul Dew）』</strong>上場時，哪兩個屬性的招式威力會同時強化 20%？」',
          opts: ['水屬性與飛行屬性', '超能力屬性與龍屬性！', '妖精屬性與一般屬性'],
          ans: 1,
          okReply: '❤️ 拉帝亞斯空中轉圈：「太懂了吧！我和哥哥拉帝歐斯都是龍＋超能力屬性，攜帶『心之水滴』就能讓超能力招（像薄霧球）跟龍招（像流星群）威力同時強化 20%！」',
          tryReply: '❤️ 拉帝亞斯眨眨眼：「想想看我和拉帝歐斯本身的兩個屬性是什麼～心之水滴強化的就是我們自己的兩個本系屬性喔！」'
        },
        {
          who: '波克基斯',
          avatar: 'assets/avatar-togekiss.jpg',
          q: '<strong>波克基斯壓軸考題：</strong>「我的招牌特性<strong>『天恩』</strong>會讓招式追加效果機率翻成 <strong>2 倍</strong>！如果我使出原本有 <strong>30% 機率讓對手畏縮</strong>的『空氣斬』，命中後對手畏縮機率會變成多少？」',
          opts: ['變成 32%', '變成 100% 必定畏縮', '變成 60%（超過一半會畏縮！）'],
          ans: 2,
          okReply: '✨ 波克基斯拍拍翅膀：「波克～30% × 2 ＝ 60%！難怪對戰裡大家都超怕我的『天恩＋空氣斬』，不過遇到第 1 站路卡利歐的『精神力』特性就不會畏縮囉！」',
          tryReply: '✨ 波克基斯歪頭笑：「『天恩』是把追加機率乘以 2 倍喔！算算看 30 × 2 是多少～」'
        }
      ]
    },

    scopeNote: {
      title: '😌 放輕鬆！這 3 種現在還不用急著學',
      cards: [
        {
          title: '以後再學：中括號與超長算式',
          body: '像 <strong>[ (12 ＋ 8) × 3 − 10 ] ÷ 5</strong> 這種好多層括號的大算式，等<strong>高年級</strong>再慢慢破關就好。',
          note: '✅ 現在看懂：兩步驟故事併成一個算式、看懂小括號 ( )！'
        },
        {
          title: '以後再學：巧算速算拆拆樂',
          body: '像把 <strong>99 × 47</strong> 拆成 <strong>(100 − 1) × 47</strong> 的分配律巧算，以後高年級再來玩。',
          note: '✅ 現在看懂：一步一步照順序算準、零粗心就很棒！'
        },
        {
          title: '以後再學：負數與分數混合四則',
          body: '現在不會出現不夠減的負數，也不會把分數、小數全混在一個四則長算式裡。',
          note: '✅ 現在先用清楚的整數把運算順序的直覺打超穩！'
        }
      ]
    },

    gemini: {
      persona: '請扮演非常溫柔、有耐心的台灣國小四年級家教老師，正在陪「小語」（小四女生，超喜歡真實小動物、夢想以後當獸醫，也愛路卡利歐、沙奈朵、拉帝亞斯、波克基斯等寶可夢）從零慢慢學會整數四則運算。',
      guidelines: '嚴格遵守台灣 108 課綱國小四年級整數四則範圍（加減由左而右、乘除由左而右、先乘除後加減、括號併式），不超綱講中括號或複雜分配律巧算，用動物醫院照護情境一步一步溫柔引導。',
      unitLabel: '小四數學・整數四則運算（第 3 話：路卡利歐、沙奈朵與動物醫院大點名）',
      defaultQuestion: '請用動物醫院的可愛小例子，再慢慢帶我練習一次先乘除後加減和括號！',
      quickPrompts: [
        { label: '🍎 為什麼先乘後加', prompt: '我還是有點不懂為什麼 3 ＋ 4 × 2 要先算乘法，可以用沙奈朵和蘋果再慢慢講一次嗎？' },
        { label: '🐱 什麼時候加括號', prompt: '我不太確定什麼時候一定要加括號，可以用動物醫院買點心的例子再帶我試一次嗎？' },
        { label: '📝 出 1 題讓我試試看', prompt: '請用動物醫院或路卡利歐、拉帝亞斯出 1 題小四整數四則兩步驟題目讓我試試看，先不要公布答案！' }
      ]
    }
  };
})(window);
