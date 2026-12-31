/* ==========================================================================
   Declarative Unit Manifest (Layer 3):
   數學四上・第 1 單元（等值分數、異分母比大小、分數換小數、基準整體意識）
   《草莓蛋糕與阿爾宙斯》
   Pure data manifest — zero DOM manipulation or runtime control flow!
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};
  const M = SH.math || {
    fracHtml: function (n, d) { return n + '/' + d; },
    fmtValHtml: function (w, n, d) { return w + '又' + n + '/' + d; },
    richFrac: function (s) { return String(s); }
  };
  const fracHtml = M.fracHtml;
  const richFrac = M.richFrac;

  function buildMiniTable(tbl) {
    if (!tbl) return '';
    return '<table class="mini-table" aria-label="愛心園遊會餅乾盒賣出紀錄">' +
      '<thead><tr><th>餅乾口味（' + tbl.unit + '）</th>' +
      tbl.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') +
      '</tr></thead>' +
      '<tbody><tr><td>已賣出數量</td>' +
      tbl.cells.map(function (c) { return '<td>' + richFrac(c) + '</td>'; }).join('') +
      '</tr></tbody></table>';
  }

  function formatQuizItem(item) {
    const out = Object.assign({}, item, {
      q: richFrac(item.q),
      hint: item.hint ? richFrac(item.hint) : '',
      extraHtml: item.table ? buildMiniTable(item.table) : '',
      opts: (item.opts || []).map(richFrac),
      exp: richFrac(item.exp)
    });
    if (Array.isArray(item.variants)) {
      out.variants = item.variants.map(function (v) {
        return Object.assign({}, v, {
          q: richFrac(v.q),
          hint: v.hint ? richFrac(v.hint) : '',
          extraHtml: v.table ? buildMiniTable(v.table) : '',
          opts: (v.opts || []).map(richFrac),
          exp: richFrac(v.exp)
        });
      });
    }
    return out;
  }

  const RAW_QUIZ = [
    {
      id: 'q1',
      tier: 'core',
      comp: {
        who: '💚 小晴 ＆ 甜點禮盒',
        ep: '甜點禮盒・第 1 題',
        vid: 'assets/anim/frac-s2-loop.mp4',
        poster: 'assets/frac-story-2-macarons.jpg',
        ask: '「甜點禮盒開箱囉！小語算算看拿走的是多少，也等於幾分之幾盒吧！」',
        ok: '「太準了！上下同乘變成分母一樣，馬上看出拿走了多少！」',
        try: '「先把整盒平分成和分母一樣多的份數，看看 1 份有多少再數幾份喔！」'
      },
      q: '1. 【馬卡龍篇】一盒馬卡龍有 12 顆，小語吃了 3/4 盒，請問她吃了幾顆？這也等於「十二分之幾」盒？',
      hint: '先把 12 顆馬卡龍平分成 4 份，想一想 1 份有幾顆，再算 3 份；也可以把 3/4 的分母和分子同時乘 3 變成分母 12！',
      opts: ['吃了 6 顆（6/12 盒）', '吃了 8 顆（8/12 盒）', '吃了 9 顆（9/12 盒）', '吃了 4 顆（4/12 盒）'],
      ans: 2,
      exp: '上下同乘 3：3/4 ＝ 9/12 盒！或是把 12 顆分成 4 份，每份 3 顆，吃 3 份就是 3 × 3 ＝ 9 顆喔！',
      variants: [
        {
          q: '1. 【馬卡龍篇・換數字挑戰】一盒馬卡龍有 12 顆，小晴吃了 2/3 盒，請問她吃了幾顆？這也等於「十二分之幾」盒？',
          hint: '把 12 顆平分成 3 份，先看 1 份有幾顆，再算 2 份；或者把 2/3 上下同乘 4！',
          opts: ['吃了 8 顆（8/12 盒）', '吃了 6 顆（6/12 盒）', '吃了 9 顆（9/12 盒）', '吃了 4 顆（4/12 盒）'],
          ans: 0,
          exp: '把 12 顆分成 3 份，每份 4 顆，2 份就是 4 × 2 ＝ 8 顆！上下同乘 4 也是 2/3 ＝ 8/12 盒喔！'
        },
        {
          q: '1. 【馬卡龍篇・換數字挑戰】一盒手工餅乾有 15 塊，小語分享給同學 3/5 盒，請問她分享了幾塊？這也等於「十五分之幾」盒？',
          hint: '把 15 塊平分成 5 份，先算 1 份有幾塊，再算 3 份；也可以把 3/5 上下同乘 3！',
          opts: ['分享了 6 塊（6/15 盒）', '分享了 10 塊（10/15 盒）', '分享了 12 塊（12/15 盒）', '分享了 9 塊（9/15 盒）'],
          ans: 3,
          exp: '把 15 塊分成 5 份，每份 3 塊，3 份就是 3 × 3 ＝ 9 塊！上下同乘 3 也是 3/5 ＝ 9/15 盒！'
        }
      ]
    },
    {
      id: 'q2',
      tier: 'core',
      comp: {
        who: '✨ 阿爾宙斯',
        ep: '創世神殿緞帶台・第 2 題',
        vid: 'assets/anim/frac-s3-loop.mp4',
        poster: 'assets/frac-story-3-ribbon.jpg',
        ask: '「兩條亮晶晶的彩色緞帶排好囉！小語比比看哪一條比較長吧！」',
        ok: '「優雅精準！分母一樣大之後，一眼就能看出哪一條比較長！」',
        try: '「分母不同別急著比分子喔！先把較小的分母放大成一樣大再比一次～」'
      },
      q: '2. 【阿爾宙斯緞帶篇】粉紅緞帶長 3/4 公尺，紫色緞帶長 5/8 公尺，哪一條緞帶比較長？',
      hint: '兩條的分母 4 和 8 不一樣大！先把 3/4 的分母和分子同時乘 2，變成分母 8 再比分子誰比較大。',
      opts: ['粉紅緞帶（3/4 公尺）比較長', '紫色緞帶（5/8 公尺）比較長', '兩條一樣長', '沒辦法比較'],
      ans: 0,
      exp: '分母不同先變一樣：把 3/4 上下同乘 2 變成 6/8。因為 6/8 ＞ 5/8，所以粉紅緞帶比較長！',
      variants: [
        {
          q: '2. 【阿爾宙斯緞帶篇・換數字挑戰】薄荷綠緞帶長 2/3 公尺，星空藍緞帶長 5/6 公尺，哪一條緞帶比較長？',
          hint: '分母 3 和 6 不一樣，先把 2/3 上下同乘 2，變成分母 6 再來比較分子！',
          opts: ['薄荷綠緞帶（2/3 公尺）比較長', '星空藍緞帶（5/6 公尺）比較長', '兩條一樣長', '沒辦法比較'],
          ans: 1,
          exp: '把 2/3 上下同乘 2 變成 4/6。因為 5/6 ＞ 4/6，所以星空藍緞帶比較長！'
        },
        {
          q: '2. 【阿爾宙斯緞帶篇・換數字挑戰】鵝黃緞帶長 4/5 公尺，櫻花粉緞帶長 7/10 公尺，哪一條緞帶比較長？',
          hint: '把分母 5 變成分母 10：將 4/5 上下同乘 2，再跟 7/10 比大小！',
          opts: ['櫻花粉緞帶（7/10 公尺）比較長', '兩條一樣長', '鵝黃緞帶（4/5 公尺）比較長', '沒辦法比較'],
          ans: 2,
          exp: '把 4/5 上下同乘 2 變成 8/10。因為 8/10 ＞ 7/10，所以鵝黃緞帶比較長！'
        }
      ]
    },
    {
      id: 'q3',
      tier: 'core',
      comp: {
        who: '✨ 阿爾宙斯 ＆ 小獸醫',
        ep: '動物醫院量尺・第 3 題',
        vid: 'assets/anim/frac-s3-loop.mp4',
        poster: 'assets/frac-story-3-ribbon.jpg',
        ask: '「動物醫院的健檢量尺要改記成小數囉！小語幫忙把紀錄填上去吧！」',
        ok: '「完美零粗心！十分位補 0 寫成二位小數，連小動物健檢紀錄都超專業！」',
        try: '「小心分母 100 是二位小數喔！分子不到 10 時，十分位要記得補 0 佔位！」'
      },
      q: '3. 【🐾 小小獸醫・量身長】動物醫院幫迷你小倉鼠量身長，量出來剛好是 7/100 公尺（7 公分），換成小數是多少公尺？',
      hint: '分母 100 代表「二位小數」（小數點後面有兩格）。只有 7 小格時，小數點後第一位要記得補 0 喔！',
      opts: ['0.7 公尺', '0.007 公尺', '7.1 公尺', '0.07 公尺'],
      ans: 3,
      exp: '分母 100 是二位小數，十分位沒有要補 0！7/100 只有 7 小格，所以是 0.07 公尺（0.7 是 7/10 ＝ 70/100 喔！）。',
      variants: [
        {
          q: '3. 【🐾 小小獸醫・換數字挑戰】動物醫院幫小天竺鼠量最愛的小紅蘿蔔條長度，量出來是 9/100 公尺（9 公分），換成小數是多少公尺？',
          hint: '分母是 100（二位小數），分子只有 9，別忘了在十分位補 0！',
          opts: ['0.9 公尺', '0.09 公尺', '0.009 公尺', '9.1 公尺'],
          ans: 1,
          exp: '分母 100 代表二位小數，9/100 在十分位補 0 就是 0.09 公尺（0.9 是 90/100 喔！）。'
        },
        {
          q: '3. 【🐾 小小獸醫・換數字挑戰】小語幫剛出生的小海龜量背甲寬度，是 5/100 公尺（5 公分），寫成小數是多少公尺？',
          hint: '分母 100 是二位小數，5 小格還沒滿 10 小格（0.1），要怎麼在十分位佔位呢？',
          opts: ['0.05 公尺', '0.5 公尺', '0.005 公尺', '5.01 公尺'],
          ans: 0,
          exp: '5/100 只有 5 小格，十分位是 0，寫成二位小數就是 0.05 公尺！'
        }
      ]
    },
    {
      id: 'q4',
      tier: 'core',
      comp: {
        who: '✨ 阿爾宙斯',
        ep: '創世神殿緞帶台・第 4 題',
        vid: 'assets/anim/frac-s3-loop.mp4',
        poster: 'assets/frac-story-3-ribbon.jpg',
        ask: '「這條緞帶的長度要印在小數標籤上，小語想想看會寫成多少公尺呢？」',
        ok: '「光輝滿點！把分母變成 10 或 100，分數馬上就能變身漂亮小數！」',
        try: '「別直接把分子和分母拼成小數喔！把分母湊成 10 或 100 再換小數試試看～」'
      },
      q: '4. 【阿爾宙斯緞帶篇】美勞課需要一條 3/4 公尺長的包裝緞帶，如果在標籤上改用小數寫，會是多少公尺？',
      hint: '想把分母 4 變成 100，想想看 4 乘以多少會等於 100（4 × 25 ＝ 100）？分子 3 也要跟著乘 25！',
      opts: ['0.34 公尺', '0.75 公尺', '0.6 公尺', '0.85 公尺'],
      ans: 1,
      exp: '4 配 25 湊 100：3/4 上下同乘 25 是 75/100，寫成小數就是 0.75 公尺！千萬別直接把 3 和 4 寫成 0.34 喔！',
      variants: [
        {
          q: '4. 【阿爾宙斯緞帶篇・換數字挑戰】小語剪了一段 1/4 公尺長的金色絲帶綁在阿爾宙斯的筆記本上，改用小數寫是多少公尺？',
          hint: '把 1/4 的分母 4 和分子 1 同時乘 25，變成分母 100 再換成二位小數！',
          opts: ['0.14 公尺', '0.4 公尺', '0.25 公尺', '0.5 公尺'],
          ans: 2,
          exp: '1/4 上下同乘 25 ＝ 25/100 ＝ 0.25 公尺！也可以想成 1/2（0.5）再對折一半就是 0.25！'
        },
        {
          q: '4. 【阿爾宙斯緞帶篇・換數字挑戰】小晴拿了一條 3/5 公尺長的淺藍緞帶，改用小數記在標籤上會是多少公尺？',
          hint: '分母 5 只要乘以 2 就會變成 10 喔！分子 3 也要跟著乘以 2！',
          opts: ['0.35 公尺', '0.53 公尺', '0.75 公尺', '0.6 公尺'],
          ans: 3,
          exp: '5 配 2 湊 10：3/5 上下同乘 2 是 6/10，寫成小數就是 0.6 公尺！'
        }
      ]
    },
    {
      id: 'q5',
      tier: 'core',
      comp: {
        who: '💚 小晴 ＆ 派對桌',
        ep: '防騙小偵探・第 5 題',
        vid: 'assets/anim/frac-s4-loop.mp4',
        poster: 'assets/frac-story-4-trap.jpg',
        ask: '「咦～兩個人都拿了一樣的分數，到底誰比較多呢？小語幫我看看有沒有藏陷阱！」',
        ok: '「哈哈完全沒被騙！比較分數前一定先確認原本的整體大小！」',
        try: '「還記得剛剛大披薩跟迷你披薩嗎？先想想原本的兩個東西一樣大嗎！」'
      },
      q: '5. 【披薩防騙陷阱】小語喝了「家庭號大瓶鮮奶」的 1/2，小晴喝了「早餐小瓶鮮奶」的 1/2，誰喝得比較多？',
      hint: '先別急著只看兩個分數都是 1/2！比比看兩個人原本的「1 整瓶鮮奶」一樣大嗎？',
      opts: ['小語喝得比較多', '兩個人都喝 1/2，所以一樣多', '小晴喝得比較多', '題目沒寫幾毫升，沒辦法比較'],
      ans: 0,
      exp: '跟大披薩 vs 迷你披薩一樣！兩瓶鮮奶原本的「1 整瓶」不一樣大，所以家庭號大瓶的一半當然比小瓶的一半多！',
      variants: [
        {
          q: '5. 【披薩防騙陷阱・換情境挑戰】點心時間，小語吃了「12 吋派對大披薩」的 1/4，小晴吃了「6 吋個人迷你披薩」的 1/4，誰吃得比較多？',
          hint: '先看看兩個披薩原本的「1 整個」是不是一樣大，再比較各自的一份（1/4）！',
          opts: ['兩個人都吃 1/4，一樣多', '小晴吃得比較多', '小語吃得比較多', '切法不同不能比'],
          ans: 2,
          exp: '12 吋大披薩的 1 整個比 6 吋迷你披薩大很多，所以同樣取 1/4 時，小語吃得比較多！'
        },
        {
          q: '5. 【披薩防騙陷阱・換情境挑戰】烘焙課烤了兩條麵包，小語拿了「家庭長條吐司」的 1/2，小晴拿了「掌心迷你餐包」的 1/2，誰拿到的麵包比較多？',
          hint: '兩個雖然都是「一半（1/2）」，但要看「是誰的一半」喔！',
          opts: ['小晴拿得比較多', '小語拿得比較多', '一樣多，因為都是 1/2', '沒秤重量不能比'],
          ans: 1,
          exp: '家庭長條吐司原本就比掌心餐包大很多，所以大麵包的一半一定比小餐包的一半多！'
        }
      ]
    },
    {
      id: 'q6',
      tier: 'adv',
      advIdx: 1,
      comp: {
        who: '✨ 阿爾宙斯',
        ep: '⚡ 進階挑戰 1/3・數線大偵探',
        vid: 'assets/anim/frac-s3-loop.mp4',
        poster: 'assets/frac-story-3-ribbon.jpg',
        ask: '「進階挑戰來囉！這題考驗小語的數線推理力，找出那個神祕位置的小數吧！」',
        ok: '「超強數線感！帶分數轉小數一氣呵成，阿爾宙斯為你閃耀金光！」',
        try: '「先看 1 大格平分成幾小格，超過 1 之後多出來的幾小格再換成小數看看！」'
      },
      q: '6. 【數線大偵探】在數線上，每 1 大格（0 到 1、1 到 2）都平分成 5 小格。從 0 往右數第 7 小格的位置，代表下面哪一個小數？',
      hint: '先想每 1 小格代表幾分之幾（平分成 5 格 → 每格 1/5 ＝ 0.2），數到第 5 格剛好是 1，再多往右 2 小格是多少呢？',
      opts: ['1.2', '1.7', '1.4', '0.7'],
      ans: 2,
      exp: '每 1 小格是 1/5（＝ 0.2），往右數 7 格是 7/5 ＝ 1又2/5；把 2/5 上下同乘 2 變成 4/10 ＝ 0.4，合起來就是 1.4！',
      variants: [
        {
          q: '6. 【換數字挑戰】在數線上，每 1 大格（0 到 1、1 到 2）都平分成 5 小格。從 0 往右數第 9 小格的位置，代表下面哪一個小數？',
          hint: '每 1 小格是 1/5（＝ 0.2）。第 5 小格是 1，第 9 小格就是 1 又多了幾小格？把 4/5 換成小數看看！',
          opts: ['1.4', '1.8', '1.9', '0.9'],
          ans: 1,
          exp: '每 1 小格是 1/5 ＝ 0.2，第 9 小格是 9/5 ＝ 1又4/5；把 4/5 上下同乘 2 ＝ 8/10 ＝ 0.8，合起來就是 1.8！'
        },
        {
          q: '6. 【換數字挑戰】在數線上，每 1 大格（0 到 1、1 到 2）都平分成 4 小格。從 0 往右數第 7 小格的位置，代表下面哪一個小數？',
          hint: '平分成 4 小格，每 1 小格是 1/4（＝ 0.25）。第 4 小格是 1，再多 3 小格是 1又3/4，換成小數是多少呢？',
          opts: ['1.75', '1.3', '1.7', '1.25'],
          ans: 0,
          exp: '每 1 小格是 1/4 ＝ 0.25，第 7 小格是 7/4 ＝ 1又3/4；而 3/4 ＝ 75/100 ＝ 0.75，所以合起來是 1.75！'
        }
      ]
    },
    {
      id: 'q7',
      tier: 'adv',
      advIdx: 2,
      comp: {
        who: '💚 小晴 ＆ 義賣攤位',
        ep: '⚡ 進階挑戰 2/3・小小獸醫義賣',
        vid: 'assets/anim/frac-s1-loop.mp4',
        poster: 'assets/frac-story-1-cake.jpg',
        ask: '「愛心園遊會三種餅乾都賣超好！小語幫忙比比看哪一種人氣最高吧！」',
        ok: '「愛心義賣大成功！把分數都換成小數排大小超俐落！」',
        try: '「先把表格裡的分數都換成小數，三種口味對齊比比看就清楚囉！」'
      },
      table: {
        head: ['🐶 狗狗骨頭', '🐱 貓咪魚魚', '🐰 兔兔胡蘿蔔'],
        cells: ['3/4 盒', '0.8 盒', '7/10 盒'],
        unit: '每盒 20 片'
      },
      q: '7. 【小小獸醫義賣】愛心園遊會賣迷你寵物造型餅乾盒。看下表，哪一種口味賣出最多？',
      hint: '分數和小數混在一起不好比！試著把 3/4 盒和 7/10 盒都換成「小數」，三位就能一眼排大小囉！',
      opts: ['🐶 狗狗骨頭餅乾', '🐰 兔兔胡蘿蔔餅乾', '狗狗和貓咪一樣多', '🐱 貓咪魚魚餅乾'],
      ans: 3,
      exp: '全部換成小數比超快：狗狗 3/4 盒 ＝ 0.75 盒、貓咪 0.8 盒（＝ 0.80 盒）、兔兔 7/10 盒 ＝ 0.7 盒（＝ 0.70 盒）。0.80 ＞ 0.75 ＞ 0.70，所以貓咪魚魚餅乾賣最多！',
      variants: [
        {
          table: {
            head: ['🐶 狗狗骨頭', '🐱 貓咪魚魚', '🐰 兔兔胡蘿蔔'],
            cells: ['4/5 盒', '0.75 盒', '9/10 盒'],
            unit: '每盒 20 片'
          },
          q: '7. 【換數字挑戰】愛心園遊會第二天開賣！看下表，這一天哪一種口味賣出最多？',
          hint: '分數和小數混在一起不好比！試著把 4/5 盒和 9/10 盒都換成「小數」，再跟 0.75 盒排大小！',
          opts: ['🐶 狗狗骨頭餅乾', '🐱 貓咪魚魚餅乾', '🐰 兔兔胡蘿蔔餅乾', '狗狗和兔兔一樣多'],
          ans: 2,
          exp: '全部換成小數：狗狗 4/5 ＝ 8/10 ＝ 0.80 盒、貓咪 0.75 盒、兔兔 9/10 ＝ 0.90 盒。0.90 ＞ 0.80 ＞ 0.75，所以兔兔胡蘿蔔餅乾賣最多！'
        },
        {
          table: {
            head: ['🐶 狗狗骨頭', '🐱 貓咪魚魚', '🐰 兔兔胡蘿蔔'],
            cells: ['3/4 盒', '0.65 盒', '3/5 盒'],
            unit: '每盒 20 片'
          },
          q: '7. 【換數字挑戰】愛心園遊會第三天開賣！看下表，這一天哪一種口味賣出最多？',
          hint: '試著把 3/4 盒和 3/5 盒都先換成「小數」，三位用一樣的寫法就能一眼比大小囉！',
          opts: ['🐶 狗狗骨頭餅乾', '🐱 貓咪魚魚餅乾', '🐰 兔兔胡蘿蔔餅乾', '貓咪和兔兔一樣多'],
          ans: 0,
          exp: '換成小數比大小：狗狗 3/4 ＝ 0.75 盒、貓咪 0.65 盒、兔兔 3/5 ＝ 0.60 盒。0.75 ＞ 0.65 ＞ 0.60，所以狗狗骨頭餅乾賣最多！'
        }
      ]
    },
    {
      id: 'q8',
      tier: 'adv',
      advIdx: 3,
      comp: {
        who: '✨ 阿爾宙斯 ＆ 小晴',
        ep: '⚡ 進階挑戰 3/3・壓軸剩餘挑戰',
        vid: 'assets/anim/frac-s2-loop.mp4',
        poster: 'assets/frac-story-2-macarons.jpg',
        ask: '「壓軸大挑戰登場！仔細讀清楚題目，幫義賣攤位點清楚餅乾盒裡的情況吧！」',
        ok: '「第 1 話大滿貫！沒有掉進『賣出 vs 剩下』的陷阱，阿爾宙斯正式加入旅團！」',
        try: '「小心看題目問的是『還剩下幾片』喔！把整盒片數減掉賣出的，或直接算剩下的幾分之幾！」'
      },
      q: '8. 【小心看題目】狗狗骨頭餅乾 1 盒有 20 片，已經賣出 3/4 盒，請問盒裡還「剩下」幾片？',
      hint: '兩步驟思考：先把 20 片平分成 4 份，算出已經賣出 3 份是幾片，最後再算盒裡還「剩下」幾片！（或者直接算剩下的 1/4 盒有幾片！）',
      opts: ['剩下 15 片', '剩下 5 片', '剩下 4 片', '剩下 12 片'],
      ans: 1,
      exp: '先算賣出：20 ÷ 4 ＝ 5 片（1 份），賣出 3 份是 15 片。題目問的是「還剩下幾片」，所以 20 − 15 ＝ 5 片（或直接算剩下 1/4 盒就是 5 片）！',
      variants: [
        {
          q: '8. 【換數字挑戰】貓咪魚魚餅乾 1 盒有 24 片，已經賣出 5/6 盒，請問盒裡還「剩下」幾片？',
          hint: '把 24 片平分成 6 份，1 份有幾片？賣出 5 份後，盒裡還剩下 1 份（1/6 盒）喔！',
          opts: ['剩下 20 片', '剩下 6 片', '剩下 4 片', '剩下 8 片'],
          ans: 2,
          exp: '把 24 片分成 6 份，每份 24 ÷ 6 ＝ 4 片。賣出 5 份是 20 片，還剩下 24 − 20 ＝ 4 片（也就是剩下的 1/6 盒）！'
        },
        {
          q: '8. 【換數字挑戰】兔兔胡蘿蔔餅乾 1 盒有 25 片，已經賣出 3/5 盒，請問盒裡還「剩下」幾片？',
          hint: '先算 25 片平分成 5 份、1 份有幾片；賣出 3 份後，還剩下 2 份（2/5 盒）是幾片呢？',
          opts: ['剩下 15 片', '剩下 5 片', '剩下 8 片', '剩下 10 片'],
          ans: 3,
          exp: '25 ÷ 5 ＝ 5 片（1 份），賣出 3 份是 15 片，還剩下 25 − 15 ＝ 10 片（也就是剩下的 2 份：5 × 2 ＝ 10 片）！'
        }
      ]
    }
  ];

  SH.units = SH.units || {};
  SH.units.mathFractions = {
    meta: {
      unitKey: 'el_unit_math_fractions_v1',
      schemaVer: 2,
      quizVer: 2,
      epChip: '🌟 星光獸醫旅團・第 1 話',
      title: '🍰 等值分數＆變小數',
      subtitle: '草莓蛋糕・馬卡龍・阿爾宙斯緞帶',
      quizTitle: '🌟 生活小練習',
      quizNavLabel: '🌟 生活小練習',
      retryWord: '換個數字',
      themeColor: { light: '#fff8fc', dark: '#0f0d1b' },
      partners: [
        { name: '阿爾宙斯', avatar: 'assets/avatar-arceus.jpg' }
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
      arceus: {
        name: '✨ 阿爾宙斯', img: 'assets/avatar-arceus.jpg', align: 'right',
        ring: '#f59e0b', tagBg: '#fef3c7', tagInk: '#92400e', bubbleBg: '#fffbeb', bubbleBorder: '#fcd34d'
      }
    },

    compVidMap: {
      'assets/frac-story-1-cake.jpg': 'assets/anim/frac-s1-loop.mp4',
      'assets/frac-story-2-macarons.jpg': 'assets/anim/frac-s2-loop.mp4',
      'assets/frac-story-3-ribbon.jpg': 'assets/anim/frac-s3-loop.mp4',
      'assets/frac-story-4-trap.jpg': 'assets/anim/frac-s4-loop.mp4'
    },

    scenes: [
      {
        navLabel: '🍰 1. 草莓蛋糕一樣大？',
        title: '第 1 幕：草莓蛋糕一樣大？（等值分數）',
        img: 'assets/frac-story-1-cake.jpg',
        vidBeforeLoop: 'assets/anim/frac-s1-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「欸小晴！我們等一下一人吃一半——你那盤切 4 塊可以拿 <span class="hl-b">2 塊</span>，我這盤切 2 大塊只能拿 <span class="hl-a">1 塊</span>，你是不是拿比較多啊？」' },
              { who: 'qing', text: '「哈哈你猜猜看！兩個草莓蛋糕原本一樣大，我只是多切了一刀——你覺得我們等一下誰拿的比較多呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把甜點、緞帶與披薩照成分數算式',
            headChip: '第 1 話・第 1 / 4 幕',
            nextLabel: '③ 算一算＋看回大圖 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '小語：1 個蛋糕切 2 大塊，準備拿 <span class="hl-a">1 塊</span>', math: fracHtml(1, 2) + ' 個' },
              { who: 'qing', tone: 'tone-b', life: '小晴：同大小蛋糕切 4 小塊，準備拿 <span class="hl-b">2 塊</span>', math: fracHtml(2, 4) + ' 個' },
              { who: 'mei', tone: 'tone-c', life: '想知道兩盤等一下誰拿比較多？', math: fracHtml(1, 2) + '　？　' + fracHtml(2, 4) }
            ],
            why: '💡 <strong>為什麼這樣寫？</strong>光聽「2 塊比 1 塊多」容易被騙；把「切幾塊（分母）」和「拿幾塊（分子）」寫在一起才公平！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 解答揭曉！對照上方畫面看算式怎麼想',
            headChip: '第 1 話・第 1 / 4 幕',
            nextLabel: '✅ 懂了！按 → 去下一幕 ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '小語：1 個蛋糕切 2 大塊，準備拿 <span class="hl-a">1 塊</span>', math: fracHtml(1, 2) + ' 個' },
              { who: 'qing', tone: 'tone-b', life: '小晴：同大小蛋糕切 4 小塊，準備拿 <span class="hl-b">2 塊</span>', math: fracHtml(2, 4) + ' 個' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看回大圖：左盤 <strong>1 大塊</strong>＝右盤 <strong>2 小塊</strong>，一樣大！', math: fracHtml(1, 2) + ' ＝ ' + fracHtml('1×2', '2×2') + ' ＝ <strong style="color:var(--ok);font-size:1.12rem;">' + fracHtml(2, 4) + '</strong>' }
            ],
            aha: '「喔～原來小晴只是把蛋糕多切了一刀，我們拿的一模一樣大耶！寫法不同、大小一樣，就叫<strong>等值分數</strong>！」'
          }
        ]
      },
      {
        navLabel: '🧁 2. 12 顆馬卡龍 PK',
        title: '第 2 幕：12 顆馬卡龍 PK（異分母比大小）',
        img: 'assets/frac-story-2-macarons.jpg',
        vidBeforeLoop: 'assets/anim/frac-s2-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「我們兩盒裝滿都是 12 顆！我這盒橫著看有 3 排，吃掉 1 排還剩 <span class="hl-a">滿滿 2 排</span>！」' },
              { who: 'qing', text: '「我這盒是 2 顆配成 1 小份、原本有 6 份，只吃掉 1 份還剩 <span class="hl-b">5 份</span>！你猜我們誰剩比較多呀？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把甜點、緞帶與披薩照成分數算式',
            headChip: '第 1 話・第 2 / 4 幕',
            nextLabel: '③ 算一算＋看回大圖 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '小語：3 排裡剩 <span class="hl-a">2 排</span>', math: fracHtml(2, 3) + ' 盒' },
              { who: 'qing', tone: 'tone-b', life: '小晴：6 份裡剩 <span class="hl-b">5 份</span>', math: fracHtml(5, 6) + ' 盒' },
              { who: 'mei', tone: 'tone-c', life: '想知道哪一盒剩下比較多？', math: fracHtml(2, 3) + '　？　' + fracHtml(5, 6) }
            ],
            why: '💡 <strong>為什麼先換成同一把尺？</strong>一人用「排」、一人用「份」沒辦法直接比，全部換成 12 格（分母 12）就一秒分勝負！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 解答揭曉！對照上方畫面看算式怎麼想',
            headChip: '第 1 話・第 2 / 4 幕',
            nextLabel: '✅ 懂了！按 → 去下一幕 ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '小語：3 排裡剩 <span class="hl-a">2 排</span>', math: fracHtml(2, 3) + ' 盒' },
              { who: 'qing', tone: 'tone-b', life: '小晴：6 份裡剩 <span class="hl-b">5 份</span>', math: fracHtml(5, 6) + ' 盒' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看回大圖：小語剩 <strong>8 顆</strong>、小晴 <strong>10 顆</strong>，小晴多 2 顆！', math: fracHtml(8, 12) + ' ＜ ' + fracHtml(10, 12) + ' ➔ <strong style="color:var(--ok);font-size:1.12rem;">' + fracHtml(2, 3) + ' ＜ ' + fracHtml(5, 6) + '</strong>' }
            ],
            aha: '「原來如此！兩盒裝滿都是 12 顆，都換成『一顆一顆數』就超公平，一眼看出小晴多 2 顆！」'
          }
        ]
      },
      {
        navLabel: '✨ 3. 阿爾宙斯折緞帶',
        title: '第 3 幕：阿爾宙斯折緞帶（分數變小數）',
        img: 'assets/frac-story-3-ribbon.jpg',
        vidBeforeLoop: 'assets/anim/frac-s3-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「阿爾宙斯你看！這兩條都是 <span class="hl-a">1 公尺長緞帶</span>，上面對折 2 段塗 <span class="hl-a">1 段粉紅</span>，下面對折 4 段塗 <span class="hl-b">1 段紫色</span>！」' },
              { who: 'arceus', text: '「我幫你把兩條緞帶拉直對齊囉！如果要印在文具店的小數標籤上，這兩段各要寫成多少公尺呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把甜點、緞帶與披薩照成分數算式',
            headChip: '第 1 話・第 3 / 4 幕',
            nextLabel: '③ 算一算＋看回大圖 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '上緞帶：1 公尺平分 2 段，粉紅佔 <span class="hl-a">1 段</span>', math: fracHtml(1, 2) + ' 公尺' },
              { who: 'mei', tone: 'tone-b', life: '下緞帶：1 公尺平分 4 段，紫色佔 <span class="hl-b">1 段</span>', math: fracHtml(1, 4) + ' 公尺' },
              { who: 'arceus', tone: 'tone-c', life: '想知道換成小數各是多少公尺？', math: fracHtml(1, 2) + ' ＝ ？　｜　' + fracHtml(1, 4) + ' ＝ ？' }
            ],
            why: '💡 <strong>為什麼要換成小數？</strong>直尺、體重計和文具標籤沒辦法印上下分數線，把分母湊成 10 或 100 就能寫成小數！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 解答揭曉！對照上方畫面看算式怎麼想',
            headChip: '第 1 話・第 3 / 4 幕',
            nextLabel: '✅ 懂了！按 → 去下一幕 ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '上緞帶：1 公尺平分 2 段，粉紅佔 <span class="hl-a">1 段</span>', math: fracHtml(1, 2) + ' 公尺' },
              { who: 'mei', tone: 'tone-b', life: '下緞帶：1 公尺平分 4 段，紫色佔 <span class="hl-b">1 段</span>', math: fracHtml(1, 4) + ' 公尺' },
              { who: 'arceus', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看回大圖：粉紅 <strong>0.5 公尺</strong>，紫色一半 <strong>0.25 公尺</strong>！', math: fracHtml(1, 2) + ' ＝ ' + fracHtml(5, 10) + ' ＝ <strong style="color:var(--primary);">0.5</strong>　｜　' + fracHtml(1, 4) + ' ＝ ' + fracHtml(25, 100) + ' ＝ <strong style="color:var(--primary-2);">0.25</strong>' }
            ],
            aha: '「懂了！把 1 公尺細分成 10 格或 100 格，粉紅佔 5 格（0.5）、紫色佔 25 格（0.25），其實是同一段長度耶！」'
          }
        ]
      },
      {
        navLabel: '🍕 4. 大小披薩防騙陷阱',
        title: '第 4 幕：大小披薩防騙陷阱（整體不同不能比！）',
        img: 'assets/frac-story-4-trap.jpg',
        vidBeforeLoop: 'assets/anim/frac-s4-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「哈哈！剛剛我們都說好各點 <span class="hl-a">半個披薩</span>，結果端上來，我的是 <span class="hl-a">派對大披薩</span>，你的竟然是 <span class="hl-b">掌心迷你披薩</span>耶！」' },
              { who: 'qing', text: '「咦～可是我們兩個等一下明明都只吃半個披薩，這樣算吃得一樣多嗎？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把甜點、緞帶與披薩照成分數算式',
            headChip: '第 1 話・第 4 / 4 幕',
            nextLabel: '③ 檢查看看一樣多嗎 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '小語：<span class="hl-a">派對大披薩</span>切 2 半準備吃 1 半', math: fracHtml(1, 2) + ' 個（大披薩）' },
              { who: 'qing', tone: 'tone-b', life: '小晴：<span class="hl-b">掌心迷你披薩</span>切 2 半準備吃 1 半', math: fracHtml(1, 2) + ' 個（迷你披薩）' },
              { who: 'mei', tone: 'tone-c', life: '兩個人吃得一樣多嗎？', math: '基準不同，能直接比 ' + fracHtml(1, 2) + ' 嗎？' }
            ],
            why: '💡 <strong>為什麼要寫明「大／迷你披薩」？</strong>' + fracHtml(1, 2) + ' 只記「佔一半」、沒記原本有多大，不寫清楚就會被題目騙到！'
          },
          {
            kind: 'math-solve',
            isCheck: true,
            headTitle: '✨ 解答揭曉！對照上方畫面看算式怎麼想',
            headChip: '第 1 話・第 4 / 4 幕',
            nextLabel: '✅ 4 幕都懂了！按 → 玩小暖身 ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '小語：<span class="hl-a">派對大披薩</span>切 2 半準備吃 1 半', math: fracHtml(1, 2) + ' 個（大披薩）' },
              { who: 'qing', tone: 'tone-b', life: '小晴：<span class="hl-b">掌心迷你披薩</span>切 2 半準備吃 1 半', math: fracHtml(1, 2) + ' 個（迷你披薩）' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🔍 先檢查', life: '🔍 看回大圖：大披薩的一半比迷你披薩大超多！', math: '<span style="font-size:0.98rem;">都是 ' + fracHtml(1, 2) + '，原本大小不同 ➔ <strong>大披薩較多！</strong></span>' }
            ],
            aha: '「哈哈差點被騙！大披薩的一半比迷你披薩大超多，看分數前要先看原本的『<strong>1 整個</strong>』一不一樣大！」'
          }
        ]
      }
    ],

    warmups: [
      {
        kicker: '🍰 小暖身 1 / 3：等值分數（不計分）',
        q: '一個草莓蛋糕原本切 3 塊拿了 ' + fracHtml(1, 3) + ' 個；如果每塊再切成 3 小塊（總共變 9 小塊），跟 ' + fracHtml(1, 3) + ' 一樣大的是幾分之幾？',
        cols: 3,
        center: true,
        hideLetters: true,
        opts: [fracHtml(1, 9) + ' 個', fracHtml(3, 9) + ' 個', fracHtml(4, 9) + ' 個'],
        ans: 1,
        tryFallback: richFrac('💭 小提醒：把 1/3 的分母 3 乘 3 變成 9，分子 1 也要一起乘 3 喔！再試一次～'),
        okExp: richFrac('🎉 答對了！上下同時乘 3，1/3 ＝ 3/9，大小一模一樣！按 → 繼續下一題～'),
        comp: {
          who: '💚 小晴 ＆ 草莓蛋糕',
          ep: '甜點屋・小暖身陪練中',
          vid: 'assets/anim/frac-s1-loop.mp4',
          poster: 'assets/frac-story-1-cake.jpg',
          ask: '「剛剛的草莓蛋糕 1/2 ＝ 2/4 你已經懂了！換成切 3 塊再細切，來試試看吧！」',
          ok: '「太棒了！分母和分子一起乘 3，蛋糕一樣大只是切細了而已！」',
          try: '「記得把分母和分子同時乘以一樣的數喔，再試一次看看～」'
        }
      },
      {
        kicker: '🐾 小暖身 2 / 3：分母不同先變一樣（不計分）',
        q: '動物醫院幫兩隻小狗準備一樣大的肉乾餅：小白吃了 ' + fracHtml(1, 2) + ' 塊，小黑吃了 ' + fracHtml(3, 8) + ' 塊。哪一隻小狗吃得比較多？',
        cols: 3,
        center: true,
        hideLetters: true,
        opts: ['小黑（' + fracHtml(3, 8) + ' 塊）', '兩隻一樣多', '小白（' + fracHtml(1, 2) + ' 塊）'],
        ans: 2,
        tryFallback: richFrac('💭 小提醒：把 1/2 上下同乘 4 變成 4/8，再跟 3/8 比分子誰比較大喔！'),
        okExp: richFrac('🎉 太棒了！1/2 ＝ 4/8，因為 4/8 ＞ 3/8，所以小白吃得比較多喔！按 → 繼續～'),
        comp: {
          who: '💚 小晴 ＆ 馬卡龍盒',
          ep: '甜點屋・小暖身陪練中',
          vid: 'assets/anim/frac-s2-loop.mp4',
          poster: 'assets/frac-story-2-macarons.jpg',
          ask: '「像剛才比馬卡龍一樣，遇到分母不一樣時，先把兩個換成同一把尺再比！」',
          ok: '「耶！先把分母變成一樣的 8，馬上一眼看出小白吃比較多！」',
          try: '「先把 1/2 換成分母是 8 的等值分數，再跟 3/8 比比看喔！」'
        }
      },
      {
        kicker: '✨ 小暖身 3 / 3：分數變小數防粗心（不計分）',
        q: '阿爾宙斯考考你：一條 1 公尺緞帶平分成 100 小段，取其中 3 小段（' + fracHtml(3, 100) + ' 公尺），寫成小數是多少公尺？',
        hint: '分母 100 代表二位小數（小數點後有兩格），分子只有 3 時，十分位沒有要補 0 喔！',
        cols: 3,
        center: true,
        hideLetters: true,
        opts: ['0.03 公尺', '0.3 公尺', '0.003 公尺'],
        ans: 0,
        tryHints: {
          1: richFrac('💭 小心陷阱！0.3 是 3/10（＝ 30/100），分母 100 只有 3 格要寫二位小數喔！'),
          2: richFrac('💭 差一點點！分母 100 是二位小數，分子只有 3，十分位（小數點後第一位）沒有，要補 0 喔！')
        },
        okExp: richFrac('🏆 大成功！分母 100 是二位小數，十分位沒有要補 0，所以 3/100 ＝ 0.03 公尺！'),
        helperBtn: { modal: 'journalModal', tab: 'log', label: '💡 翻開「4 個一看就懂的小發現」' },
        comp: {
          who: '✨ 阿爾宙斯',
          ep: '創世神殿緞帶台・小暖身陪練中',
          vid: 'assets/anim/frac-s3-loop.mp4',
          poster: 'assets/frac-story-3-ribbon.jpg',
          ask: '「最後一題小暖身！把 1 公尺緞帶細分成 100 小段取 3 小段，寫成小數是多少呢？」',
          ok: '「金色光環閃耀！3/100 就是 0.03 公尺，小語完全沒掉進陷阱！」',
          try: '「別慌～分母 100 代表小數點後面有兩格，再看清楚十分位要寫什麼！」'
        }
      }
    ],

    gate: {
      kicker: '🎉 故事與暖身大破關！',
      title: '太棒了！等值分數、比大小跟變小數都看懂囉！',
      prompt: '接下來有 <strong>5 題生活基礎題 ＋ 3 題 ⚡ 進階挑戰</strong>（共 8 題，一次 1 題慢慢想；卡住可點小提示，答錯也能換個數字再挑戰！）。準備好了嗎？',
      startLabel: '🌟 準備好了！開始 8 題小練習 (→) ▶',
      nextLabel: '開始 8 題小練習 (→) ▶',
      comp: {
        who: '✨ 阿爾宙斯',
        ep: '星光獸醫旅團・第 1 話起點',
        vid: 'assets/anim/frac-s3-loop.mp4',
        poster: 'assets/frac-story-3-ribbon.jpg',
        line: '「等值分數、比大小跟分數變小數都看懂啦！完成 5 題基礎＋3 題 ⚡ 進階挑戰，我就正式點亮加入你的星光寶可夢圖鑑！」'
      }
    },

    quiz: RAW_QUIZ.map(formatQuizItem),

    summary: {
      doneKicker: '🎊 星光獸醫旅團・第 1 話通關！',
      doneEp: '星光獸醫旅團・第 1 話完食',
      doneLine: '「太棒了小語！我的星光徽章正式點亮在你的星光圖鑑裡囉！下一站夢幻和烈空座在天空露臺等你！」',
      remainLine: function (remain) {
        return '「加油小語！把剩下的 ' + remain + ' 題也完成，就能在故事屋點亮我的寶可夢圖鑑喔！」';
      },
      nextTeaser: '🎬 <strong>下集預告・第 2 話：</strong>《夢幻、烈空座與披薩借 1 大作戰》——下一站小語和夢幻、天空霸主烈空座在天空露臺吃鬆餅分披薩，一起揭開分數減法借 1 的祕密！',
      comp: {
        who: '✨ 阿爾宙斯',
        vid: 'assets/anim/frac-s3-loop.mp4',
        poster: 'assets/frac-story-3-ribbon.jpg'
      }
    },

    journal: {
      title: '💡 4 個一看就懂的小發現與秘密任務',
      shortLabel: '小發現手札與秘密任務',
      logTabLabel: '💡 4 個一看就懂的小發現',
      loreTabLabel: '✨ 阿爾宙斯秘密任務（2 題互動）',
      entries: [
        {
          tag: '第 1 幕・草莓蛋糕',
          title: '🍰 多切幾刀不會變多',
          body: '把草莓蛋糕切細，全部的塊數跟你拿的塊數會一起變多倍，但蛋糕大小完全一樣，就叫「等值分數」！'
        },
        {
          tag: '第 2 幕・12 顆馬卡龍',
          title: '🧁 用同一把尺最公平',
          body: '比兩盒 12 顆馬卡龍時，先換成一樣的分法（同分母），直接數誰多幾顆就一清二楚！'
        },
        {
          tag: '第 3 幕・阿爾宙斯折緞帶',
          title: '✨ 分數和小數只是換件衣服',
          body: '1 公尺緞帶細分成 10 格就是一位小數（' + fracHtml(1, 2) + ' ＝ ' + fracHtml(5, 10) + ' ＝ 0.5）；細分成 100 格就是二位小數（' + fracHtml(1, 4) + ' ＝ ' + fracHtml(25, 100) + ' ＝ 0.25，只拿 7 格是 0.07）！'
        },
        {
          tag: '第 4 幕・大小披薩',
          title: '🍕 比之前先看原本有多大',
          body: '大披薩的一半比迷你披薩大很多，看到分數時先確認原本的「1 整個」是不是一樣大！'
        }
      ],
      lore: [
        {
          who: '阿爾宙斯',
          avatar: 'assets/avatar-arceus.jpg',
          q: '<strong>阿爾宙斯轉動金色光環出題：</strong>「我原本是一般屬性，但只要透過專屬特性<strong>『多屬性』</strong>並攜帶不同顏色的石板（例如『妖精石板』或『碧綠石板』），我的身體和專屬招式會發生什麼變化？」',
          opts: ['屬性跟專屬招式『制裁光礫』都會一起變成對應石板的屬性！', '只有外觀變色，屬性不會變', '只能變成火屬性或水屬性'],
          ans: 0,
          okReply: '✨ 阿爾宙斯閃耀星光：「答對了！『多屬性』會讓我跟專屬招式『制裁光礫』同時轉換成石板的屬性，就像分數和小數換不同寫法一樣靈活喔！」',
          tryReply: '✨ 阿爾宙斯微笑提示：「再想想喔～我身上的『多屬性』特性，就是讓我和專屬招式跟著攜帶的石板一起變換屬性！」'
        },
        {
          who: '阿爾宙斯',
          avatar: 'assets/avatar-arceus.jpg',
          q: '<strong>阿爾宙斯壓軸考題：</strong>「在《寶可夢傳說 阿爾宙斯》裡，有一塊非常特別的傳說石板，讓我在對戰使出『制裁光礫』時能自動切換成對對手最有效的屬性，它叫什麼名字？」',
          opts: ['火球石板', '傳說石板（Legend Plate）', '水滴石板'],
          ans: 1,
          okReply: '✨ 阿爾宙斯滿意點頭：「太專業啦小語！『傳說石板』能讓我每次出手都切換成最克制對手的屬性，就像把分數換成最方便比較的形式一樣聰明！」',
          tryReply: '✨ 阿爾宙斯眨眨眼：「提示藏在名字裡喔～這塊匯集全部石板力量的最終石板，名字裡就有『傳說』兩個字！」'
        }
      ]
    },

    scopeNote: {
      title: '😌 放輕鬆！這 3 種現在還不用急著學',
      cards: [
        {
          title: '以後再學：複雜異分母加減',
          body: '像 ' + fracHtml(2, 3) + ' ＋ ' + fracHtml(1, 4) + ' 這種要先通分再加減的，等<strong>五年級</strong>再慢慢玩就好。',
          note: '✅ 現在看懂：等值分數、把簡單不同分母換成一樣來比大小！'
        },
        {
          title: '以後再學：除不盡的小數',
          body: '像 ' + fracHtml(1, 3) + ' ＝ 0.333… 一直寫不完的小數，以後長大再學就好。',
          note: '✅ 現在看懂：像 2、4、5、10、25、100 這種好湊 10 或 100 的！'
        },
        {
          title: '以後再學：短除法與強制約分',
          body: '短除法是高年級才會教的工具，現在也不用硬要把每個分數約到最簡。',
          note: '✅ 看懂「切細大小不變」才是最厲害的地方！'
        }
      ]
    },

    gemini: {
      persona: '請扮演非常溫柔、有耐心的台灣國小四年級家教老師，正在陪「小語」（小四女生，超喜歡真實小動物、夢想以後當獸醫，也愛烈空座、阿爾宙斯、夢幻等寶可夢）從零慢慢學會等值分數、異分母比大小與分數變小數。',
      guidelines: '嚴格遵守台灣 108 課綱國小四年級範圍，不用背公式、不用高中理化感的量杯，也不用五年級複雜異分母加減。請用草莓蛋糕、馬卡龍盒、對折緞帶與可愛小動物照護例子，每次只講一小步。',
      unitLabel: '小四數學・等值分數與小數（第 1 話：草莓蛋糕與阿爾宙斯）',
      defaultQuestion: '請用草莓蛋糕或緞帶，一步一步再慢慢帶我理解一次等值分數與分數變小數！',
      quickPrompts: [
        { label: '🍰 為什麼 1/2 ＝ 2/4', prompt: '我還是有點不懂為什麼 1/2 和 2/4 一樣大，可以用草莓蛋糕再慢慢講一次嗎？' },
        { label: '✨ 0.07 vs 0.7', prompt: '為什麼 7/100 是 0.07 而不是 0.7？可以用生活例子幫我分清楚嗎？' },
        { label: '🐾 出 1 題讓我試試看', prompt: '請用可愛小動物或阿爾宙斯出 1 題簡單的小四等值分數或分數變小數讓我試試看，先別公布答案！' }
      ]
    }
  };
})(window);
