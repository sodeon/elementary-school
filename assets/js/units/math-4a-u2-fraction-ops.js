/* ==========================================================================
   Declarative Unit Manifest (Layer 3):
   數學四上・第 2 單元（同分母分數加減、整數減分數、帶分數借 1、分數的整數倍）
   《夢幻、烈空座與借 1》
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
  const fmtValHtml = M.fmtValHtml;
  const richFrac = M.richFrac;

  function formatQuizItem(item) {
    const out = Object.assign({}, item, {
      q: richFrac(item.q),
      hint: item.hint ? richFrac(item.hint) : '',
      opts: (item.opts || []).map(richFrac),
      exp: richFrac(item.exp)
    });
    if (Array.isArray(item.variants)) {
      out.variants = item.variants.map(function (v) {
        return Object.assign({}, v, {
          q: richFrac(v.q),
          hint: v.hint ? richFrac(v.hint) : '',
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
        who: '🩷 夢幻',
        ep: '天空露臺・第 1 題',
        vid: 'assets/anim/ops-s1-loop.mp4',
        poster: 'assets/ops-story-0-same-den.jpg',
        ask: '「咪～點心出爐囉！算算看兩個人一共吃了幾個吧！」',
        ok: '「咪～太準了！分母不動、分子相加，我們默契滿分！」',
        try: '「咪～合起來時每片還是一樣大喔！分母保持不動，把分子加起來試試看！」'
      },
      q: '1. 【夢幻披薩篇】一個披薩平分成 8 片，小語吃了 2/8 個，夢幻吃了 3/8 個，兩個人一共吃了幾個披薩？',
      hint: '兩個人吃的每一片都是 1/8，合起來時披薩沒有再切小塊喔！列式把 2/8 和 3/8 加起來，分母不動、分子相加。',
      opts: ['5/8 個', '5/16 個', '1/8 個', '6/8 個'],
      ans: 0,
      exp: '列式：2/8 ＋ 3/8 ＝ 5/8。每片都是 1/8 沒有變小，2 片和 3 片合起來是 5 片 ➔ 5/8 個！',
      variants: [
        {
          q: '1. 【夢幻披薩篇・換數字挑戰】一個大披薩平分成 10 片，小語吃了 3/10 個，夢幻吃了 4/10 個，兩個人一共吃了幾個披薩？',
          hint: '每片都是 1/10 沒有變小，把 3/10 和 4/10 的分子加起來，分母 10 保持不動！',
          opts: ['7/20 個', '7/10 個', '1/10 個', '8/10 個'],
          ans: 1,
          exp: '列式：3/10 ＋ 4/10 ＝ 7/10。3 片和 4 片合起來是 7 片，分母 10 不動 ➔ 7/10 個！'
        },
        {
          q: '1. 【夢幻披薩篇・換數字挑戰】一個草莓派平分成 6 片，小語吃了 1/6 個，小晴吃了 4/6 個，兩個人一共吃了幾個派？',
          hint: '把 1/6 和 4/6 加起來，小心分母 6 不要自己加成 12 喔！',
          opts: ['5/12 個', '3/6 個', '5/6 個', '4/6 個'],
          ans: 2,
          exp: '列式：1/6 ＋ 4/6 ＝ 5/6。1 片加上 4 片一共 5 片，每片一樣是 1/6 ➔ 5/6 個！'
        }
      ]
    },
    {
      id: 'q2',
      tier: 'core',
      comp: {
        who: '🐉 烈空座',
        ep: '動物醫院手作・第 2 題',
        vid: 'assets/anim/ops-s2-after-loop.mp4',
        poster: 'assets/ops-story-4-waffle.jpg',
        ask: '「吼～小語正在動手剪材料囉！剪掉這一段後還剩下幾公尺呢？」',
        ok: '「霸氣過關！先拆 1 份化成分數再相減，乾淨俐落！」',
        try: '「整數減帶分數時，把整數少 1、拆出 1 整個化成分數，再把整數與分子分開減喔！」'
      },
      q: '2. 【🐾 小小獸醫・整數拆 1】小語在動物醫院幫可愛小狗們做領巾，一捲緞帶長 5 公尺，剪掉 2又3/5 公尺後，還剩幾公尺？',
      hint: '要算 5 − 2又3/5 時，沒有零散的五分之一可以剪！先把 5 公尺拆出 1 公尺變成 5/5（也就是 4又5/5）再減。',
      opts: ['3又3/5 公尺', '3又2/5 公尺', '2又3/5 公尺', '2又2/5 公尺'],
      ans: 3,
      exp: '列式：5 − 2又3/5。先把 5 拆成 4又5/5，整數 4 − 2 ＝ 2，分子 5 − 3 ＝ 2 ➔ 4又5/5 − 2又3/5 ＝ 2又2/5（公尺）！',
      variants: [
        {
          q: '2. 【🐾 小小獸醫・換數字挑戰】動物醫院一捲毛巾布長 4 公尺，剪掉 1又2/5 公尺幫小貓做睡墊後，還剩幾公尺？',
          hint: '列式是 4 − 1又2/5。把 4 公尺拆 1 公尺變成 3又5/5，再把整數和分數分別減掉！',
          opts: ['2又3/5 公尺', '3又3/5 公尺', '3又2/5 公尺', '2又2/5 公尺'],
          ans: 0,
          exp: '先把 4 拆成 3又5/5，3 − 1 ＝ 2、5 − 2 ＝ 3 ➔ 3又5/5 − 1又2/5 ＝ 2又3/5（公尺）！'
        },
        {
          q: '2. 【🐾 小小獸醫・換數字挑戰】烈空座幫忙拿來一條 6 公尺的護欄織帶，用掉 2又3/4 公尺後，還剩幾公尺？',
          hint: '列式是 6 − 2又3/4。先從 6 公尺拆 1 公尺化成 4/4（變成 5又4/4），就很好減囉！',
          opts: ['4又1/4 公尺', '3又1/4 公尺', '4又3/4 公尺', '3又3/4 公尺'],
          ans: 1,
          exp: '把 6 拆成 5又4/4，5 − 2 ＝ 3、4 − 3 ＝ 1 ➔ 5又4/4 − 2又3/4 ＝ 3又1/4（公尺）！'
        }
      ]
    },
    {
      id: 'q3',
      tier: 'core',
      comp: {
        who: '💚 小晴',
        ep: '借 1 大作戰・第 3 題',
        vid: 'assets/anim/ops-s4-after-loop.mp4',
        poster: 'assets/ops-story-2-borrow.jpg',
        ask: '「這題遇到零散部分不太一樣的情況囉，小語細心算算看還剩多少吧！」',
        ok: '「太穩了！借 1 拆開加上原本零散部分，再也不怕不夠減！」',
        try: '「小心別倒著減喔！從整數借 1 拆開（看分母是幾就變出幾份），再把整數跟分子分開減！」'
      },
      q: '3. 【披薩借 1 篇】桌上有 3又1/8 個大披薩（每個切 8 片），大家吃掉 1又5/8 個，還剩幾個披薩？',
      hint: '盤上只有 1 片（1/8），不夠拿走 5 片！記得把 3 個完整披薩拆開 1 個變 8 片，跟原本 1 片合起來變成 2又9/8 再減。',
      opts: ['2又4/8 個', '1又4/8 個', '1又6/8 個', '2又6/8 個'],
      ans: 1,
      exp: '列式：3又1/8 − 1又5/8。1 片不夠拿 5 片，把 3又1/8 拆 1 個暫寫成 2又9/8（1＋8＝9），2又9/8 − 1又5/8 ＝ 1又4/8（個）！',
      variants: [
        {
          q: '3. 【披薩借 1 篇・換數字挑戰】桌上有 4又2/8 個大披薩（每個切 8 片），大家吃掉 1又7/8 個，還剩幾個披薩？',
          hint: '2 片不夠減 7 片！拆 1 個完整披薩變成 8 片，2 ＋ 8 ＝ 10 片，也就是把 4又2/8 寫成 3又10/8 再減！',
          opts: ['3又5/8 個', '2又5/8 個', '2又3/8 個', '3又3/8 個'],
          ans: 2,
          exp: '把 4又2/8 拆 1 個暫寫成 3又10/8（2＋8＝10），3又10/8 − 1又7/8 ＝ 2又3/8（個）！'
        },
        {
          q: '3. 【披薩借 1 篇・換數字挑戰】幫兔兔佈置小窩的彩帶原本長 5又1/6 公尺，剪掉 2又5/6 公尺，還剩幾公尺？',
          hint: '1/6 不夠減 5/6，千萬不能拿 5 − 1 倒著減！把 5又1/6 拆 1 公尺化成 4又7/6 再減 2又5/6！',
          opts: ['3又4/6 公尺', '2又4/6 公尺', '2又1/6 公尺', '2又2/6 公尺'],
          ans: 3,
          exp: '把 5又1/6 拆 1 公尺暫寫成 4又7/6（1＋6＝7），4又7/6 − 2又5/6 ＝ 2又2/6（公尺）！'
        }
      ]
    },
    {
      id: 'q4',
      tier: 'core',
      comp: {
        who: '🐉 烈空座',
        ep: '下午茶鬆餅・第 4 題',
        vid: 'assets/anim/ops-s2-before-loop.mp4',
        poster: 'assets/ops-story-4-waffle-start.jpg',
        ask: '「吼～好香的下午茶！小語幫忙算算看兩次合起來一共是多少呢？」',
        ok: '「吼～大滿足！散塊滿整份就進位成 1 整個，完全算對！」',
        try: '「分母不動喔！把整數和分子各相加後，如果分子滿分母就湊成 1 個完整的進位！」'
      },
      q: '4. 【烈空座鬆餅篇】下午茶第一盤吃了 1又3/4 個格子鬆餅，第二盤又吃了 1又3/4 個，兩盤一共吃了幾個鬆餅？',
      hint: '把整數和整數相加、分子和分子相加（分母 4 不動）。如果散塊湊滿 4 塊（4/4），記得進位成 1 個完整的喔！',
      opts: ['2又6/8 個', '3又2/4 個', '2又2/4 個', '3又1/4 個'],
      ans: 1,
      exp: '列式：1又3/4 ＋ 1又3/4。整數 1＋1＝2，分子 3＋3＝6，先得 2又6/4；滿 4 塊進位成 1 個完整、剩 2 塊 ➔ 3又2/4（個）！',
      variants: [
        {
          q: '4. 【烈空座鬆餅篇・換數字挑戰】下午茶第一盤吃了 1又5/6 個起司派，第二盤又吃了 1又4/6 個，一共吃了幾個起司派？',
          hint: '把整數和整數相加、分子和分子相加（分母 6 不動），散塊湊滿 6 塊（6/6）時記得進位成 1 個完整的喔！',
          opts: ['3又3/6 個', '2又9/12 個', '2又3/6 個', '3又2/6 個'],
          ans: 0,
          exp: '1又5/6 ＋ 1又4/6 ＝ 2又9/6；9 塊裡面有 6 塊湊成 1 個完整、還剩 3 塊 ➔ 3又3/6（個）！'
        },
        {
          q: '4. 【烈空座鬆餅篇・換數字挑戰】點心時間第一輪烤了 2又4/5 個鬆餅，第二輪又烤了 1又3/5 個，兩輪一共烤了幾個？',
          hint: '把整數和整數相加、分子和分子相加（分母 5 不動），散塊滿 5 塊（5/5）就進位成 1 個完整的！',
          opts: ['3又7/10 個', '3又2/5 個', '4又2/5 個', '4又1/5 個'],
          ans: 2,
          exp: '2又4/5 ＋ 1又3/5 ＝ 3又7/5；滿 5 塊進位成 1 個完整、剩 2 塊 ➔ 4又2/5（個）！'
        }
      ]
    },
    {
      id: 'q5',
      tier: 'core',
      comp: {
        who: '🩷 夢幻 ＆ 小獸醫',
        ep: '動物醫院點心・第 5 題',
        vid: 'assets/anim/ops-s1-loop.mp4',
        poster: 'assets/ops-story-0-same-den.jpg',
        ask: '「咪～可愛小動物排排坐等點心囉！幫忙算算一共要準備多少吧！」',
        ok: '「咪～好棒的小獸醫！分子乘以倍數再換成帶分數，超厲害！」',
        try: '「分母保持不動，把分子乘上隻數，最後再把假分數換成帶分數喔！」'
      },
      q: '5. 【🐾 小小獸醫・分數的整數倍】小語幫兔兔準備點心，每隻兔兔分到 3/5 根紅蘿蔔，照顧 4 隻兔兔一共需要幾根紅蘿蔔？',
      hint: '4 隻兔兔就是 4 個 3/5（列式：3/5 × 4）。分母 5 不動、分子 3 × 4 ＝ 12，再把 12/5 換成帶分數看看！',
      opts: ['12/20 根', '2又1/5 根', '2又2/5 根', '1又4/5 根'],
      ans: 2,
      exp: '列式：3/5 × 4 ＝ 12/5 ＝ 2又2/5（根）！每 5 份湊成 1 整根，12 份可以湊成 2 整根又多 2 份喔！',
      variants: [
        {
          q: '5. 【🐾 小小獸醫・換數字挑戰】小語幫天竺鼠切蘋果，每隻分到 2/3 顆蘋果，一共照顧 5 隻天竺鼠，總共需要幾顆蘋果？',
          hint: '5 個 2/3 就是 2/3 × 5！分母 3 不動、分子 2 × 5 ＝ 10，再把 10/3 換成帶分數！',
          opts: ['10/15 顆', '3又2/3 顆', '2又2/3 顆', '3又1/3 顆'],
          ans: 3,
          exp: '列式：2/3 × 5 ＝ 10/3 ＝ 3又1/3（顆）！10 ÷ 3 ＝ 3 餘 1，就是 3 整顆又多 1/3 顆！'
        },
        {
          q: '5. 【🐾 小小獸醫・換數字挑戰】夢幻幫忙烤小狗地瓜餅，每隻小狗分到 3/4 塊，5 隻小狗一共需要幾塊地瓜餅？',
          hint: '列式是 3/4 × 5，分子 3 × 5 ＝ 15，分母 4 不動，再把 15/4 換成帶分數！',
          opts: ['3又3/4 塊', '15/20 塊', '3又1/4 塊', '4又1/4 塊'],
          ans: 0,
          exp: '列式：3/4 × 5 ＝ 15/4 ＝ 3又3/4（塊）！每 4 小塊湊 1 整塊，15 塊可以湊成 3 整塊又剩 3 小塊！'
        }
      ]
    },
    {
      id: 'q6',
      tier: 'adv',
      advIdx: 1,
      comp: {
        who: '🩷 夢幻',
        ep: '⚡ 進階挑戰 1/3・派對點心',
        vid: 'assets/anim/ops-s5-after-loop.mp4',
        poster: 'assets/ops-story-3-take.jpg',
        ask: '「咪～進階挑戰來囉！點心又合起來又送出去，小語來當派對大管家算算最後剩幾個！」',
        ok: '「咪～太強了！先加進位再借 1 減法，兩大絕招一次破關！」',
        try: '「分成兩步慢慢算：先把原有的兩份加起來，再減掉送出去的那一份喔！」'
      },
      q: '6. 【夢幻先合再分】露臺有 2又3/6 個起司披薩和 1又4/6 個夏威夷披薩，合起來後又包了 1又5/6 個給小晴帶回家，桌上最後還剩幾個披薩？',
      hint: '分兩步驟慢慢算！先算 2又3/6 ＋ 1又4/6 合起來共有幾個（記得滿 6/6 要進位），再減掉給小晴的 1又5/6（不夠減要借 1 喔）！',
      opts: ['2又4/6 個', '3又2/6 個', '2又2/6 個', '1又4/6 個'],
      ans: 2,
      exp: '第 1 步合起來：2又3/6 ＋ 1又4/6 ＝ 3又7/6 ＝ 4又1/6（個）。第 2 步分給小晴：4又1/6 − 1又5/6 ＝ 3又7/6 − 1又5/6 ＝ 2又2/6（個）！',
      variants: [
        {
          q: '6. 【換數字挑戰】露臺有 1又4/8 個燻雞披薩和 2又5/8 個海鮮披薩，合起來後包了 1又7/8 個給動物醫院的志工，最後還剩幾個披薩？',
          hint: '兩步驟慢慢算：先把 1又4/8 和 2又5/8 加起來（滿 8/8 要進位），再減掉 1又7/8（不夠減記得拆 1 個變 8 片）！',
          opts: ['2又2/8 個', '2又6/8 個', '3又2/8 個', '1又6/8 個'],
          ans: 0,
          exp: '先合起來：1又4/8 ＋ 2又5/8 ＝ 3又9/8 ＝ 4又1/8。再減掉 1又7/8：3又9/8 − 1又7/8 ＝ 2又2/8（個）！'
        },
        {
          q: '6. 【換數字挑戰】烘焙桌上原有 2又3/5 個草莓塔和 1又4/5 個藍莓塔，送給鄰居 2又4/5 個後，還剩幾個水果塔？',
          hint: '先算 2又3/5 ＋ 1又4/5 合起來有幾個（滿 5/5 記得進位），再減掉送給鄰居的 2又4/5！',
          opts: ['2又3/5 個', '1又3/5 個', '1又2/5 個', '2又1/5 個'],
          ans: 1,
          exp: '先合起來：2又3/5 ＋ 1又4/5 ＝ 3又7/5 ＝ 4又2/5。再減 2又4/5：3又7/5 − 2又4/5 ＝ 1又3/5（個）！'
        }
      ]
    },
    {
      id: 'q7',
      tier: 'adv',
      advIdx: 2,
      comp: {
        who: '🐉 烈空座',
        ep: '⚡ 進階挑戰 2/3・神秘原長',
        vid: 'assets/anim/ops-s2-after-loop.mp4',
        poster: 'assets/ops-story-4-waffle.jpg',
        ask: '「吼～進階挑戰來了！只知道用掉和剩下的，小語推得出它『原本』有多少嗎？」',
        ok: '「吼～智慧滿分！沒被『剪掉／吃掉』騙去用減法，反推加回來神準！」',
        try: '「要找『原本』有多少，把用掉的和剩下的重新合起來加回去試試看！」'
      },
      q: '7. 【烈空座反推原本】幫兔兔佈置小窩時，小語先剪下 2又5/8 公尺彩帶，結果捲軸上還剩下 1又6/8 公尺。請問這捲彩帶「原本」有多長？',
      hint: '小心別看到「剪下」就直接用減的！把「剪掉的部分」和「剩下的部分」重新接回去，就能找到原本的長度喔！',
      opts: ['7/8 公尺', '3又3/8 公尺', '4又1/8 公尺', '4又3/8 公尺'],
      ans: 3,
      exp: '反推原本要把剪下的和剩下的加回來：2又5/8 ＋ 1又6/8 ＝ 3又11/8；滿 8/8 進位成 1 公尺、剩 3/8 ➔ 4又3/8（公尺）！',
      variants: [
        {
          q: '7. 【換數字挑戰】夢幻剪下 1又4/6 公尺星光緞帶綁花束後，捲軸上還剩下 2又5/6 公尺。這捲緞帶「原本」有多長？',
          hint: '把剪下的 1又4/6 公尺和剩下的 2又5/6 公尺加回去，滿 6/6 記得進位！',
          opts: ['1又1/6 公尺', '4又3/6 公尺', '3又3/6 公尺', '4又1/6 公尺'],
          ans: 1,
          exp: '加回去算原本：1又4/6 ＋ 2又5/6 ＝ 3又9/6 ＝ 4又3/6（公尺）！'
        },
        {
          q: '7. 【換數字挑戰】烈空座吃掉 2又3/4 個鬆餅後，盤子上還剩下 1又3/4 個鬆餅。請問盤子上「原本」有幾個鬆餅？',
          hint: '想找到原本全部有幾個，要把「吃掉的」和「剩下的」合起來（滿 4/4 要進位喔）！',
          opts: ['1 個', '3又2/4 個', '4又2/4 個', '4又1/4 個'],
          ans: 2,
          exp: '原本數量 ＝ 吃掉的 ＋ 剩下的：2又3/4 ＋ 1又3/4 ＝ 3又6/4 ＝ 4又2/4（個）！'
        }
      ]
    },
    {
      id: 'q8',
      tier: 'adv',
      advIdx: 3,
      comp: {
        who: '🩷 夢幻 ＆ 🐉 烈空座',
        ep: '⚡ 進階挑戰 3/3・壓軸點心大補貨',
        vid: 'assets/anim/ops-s5-after-loop.mp4',
        poster: 'assets/ops-story-3-take.jpg',
        ask: '「壓軸大挑戰！小動物們都在等開飯囉，小語能幫忙分完點心、算出還剩多少嗎？」',
        ok: '「第 2 話大滿貫！我們兩個正式點亮加入你的星光寶可夢圖鑑囉！」',
        try: '「兩步驟思考：先算出大家一共要吃掉多少（換成帶分數），再從原本準備的整數去減！」'
      },
      q: '8. 【寵物點心大補貨】一盒寵物蛋糕切 8 塊，每隻小狗點心盤要放 5/8 盒。小語準備了 3 盒完整蛋糕分給 4 隻小狗，分完後還剩下幾盒？',
      hint: '兩步驟思考：先用整數倍算出 4 隻小狗一共需要幾盒（5/8 × 4），再從原本準備的 3 盒裡減掉！',
      opts: ['剩下 4/8 盒', '剩下 1又4/8 盒', '剩下 2又4/8 盒', '剩下 3/8 盒'],
      ans: 0,
      exp: '第 1 步：4 隻小狗需要 5/8 × 4 ＝ 20/8 ＝ 2又4/8（盒）。第 2 步：3 − 2又4/8 ＝ 2又8/8 − 2又4/8 ＝ 4/8（盒）！',
      variants: [
        {
          q: '8. 【換數字挑戰】每隻兔兔點心碗要放 3/5 根紅蘿蔔，小語準備了 3 根完整紅蘿蔔分給 4 隻兔兔，分完後還剩下幾根？',
          hint: '兩步驟思考：先算 4 隻兔兔一共需要幾根（3/5 × 4 並換成帶分數），再從原本準備的 3 根裡減掉！',
          opts: ['剩下 2又2/5 根', '剩下 1又3/5 根', '剩下 2/5 根', '剩下 3/5 根'],
          ans: 3,
          exp: '4 隻兔兔共需 3/5 × 4 ＝ 12/5 ＝ 2又2/5（根）。原本 3 根減掉：2又5/5 − 2又2/5 ＝ 3/5（根）！'
        },
        {
          q: '8. 【換數字挑戰】每隻小貓點心盤要放 5/6 份雞肉凍，小語準備了 4 份完整的雞肉凍分給 3 隻小貓，分完後還剩下幾份？',
          hint: '先算 3 隻小貓一共需要幾份（5/6 × 3 並換成帶分數），再從 4 份裡面拆 1 份出來減！',
          opts: ['剩下 2又3/6 份', '剩下 1又3/6 份', '剩下 3/6 份', '剩下 1又2/6 份'],
          ans: 1,
          exp: '3 隻小貓共需 5/6 × 3 ＝ 15/6 ＝ 2又3/6（份）。剩下：4 − 2又3/6 ＝ 3又6/6 − 2又3/6 ＝ 1又3/6（份）！'
        }
      ]
    }
  ];

  SH.units = SH.units || {};
  SH.units.mathFractionOps = {
    meta: {
      unitKey: 'el_unit_math_fraction_ops_v1',
      schemaVer: 2,
      quizVer: 2,
      epChip: '🌟 星光獸醫旅團・第 2 話',
      title: '🍕 夢幻、烈空座與借 1',
      subtitle: '天空露臺・鬆餅與披薩大作戰',
      quizTitle: '🌟 生活小練習',
      quizNavLabel: '🌟 生活小練習',
      retryWord: '換個數字',
      themeColor: { light: '#fff9fd', dark: '#0f0d1b' },
      partners: [
        { name: '夢幻', avatar: 'assets/avatar-mew.jpg' },
        { name: '烈空座', avatar: 'assets/avatar-rayquaza.jpg' }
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
      mew: {
        name: '🩷 夢幻', img: 'assets/avatar-mew.jpg', align: 'right',
        ring: '#db2777', tagBg: '#fce7f3', tagInk: '#9d174d', bubbleBg: '#fdf2f8', bubbleBorder: '#f472b6'
      },
      rayquaza: {
        name: '🐉 烈空座', img: 'assets/avatar-rayquaza.jpg', align: 'right',
        ring: '#059669', tagBg: '#d1fae5', tagInk: '#065f46', bubbleBg: '#ecfdf5', bubbleBorder: '#6ee7b7'
      }
    },

    compVidMap: {
      'assets/ops-story-0-same-den.jpg': 'assets/anim/ops-s1-loop.mp4',
      'assets/ops-story-4-waffle-start.jpg': 'assets/anim/ops-s2-before-loop.mp4',
      'assets/ops-story-4-waffle.jpg': 'assets/anim/ops-s2-after-loop.mp4',
      'assets/ops-story-1-start.jpg': 'assets/anim/ops-s3-loop.mp4',
      'assets/ops-story-2-borrow.jpg': 'assets/anim/ops-s4-after-loop.mp4',
      'assets/ops-story-3-take.jpg': 'assets/anim/ops-s5-after-loop.mp4'
    },

    scenes: [
      {
        navLabel: '🌱 1. 夢幻數披薩',
        title: '第 1 幕：夢幻數披薩（為什麼分母不動？）',
        img: 'assets/ops-story-0-same-den.jpg',
        vidBeforeLoop: 'assets/anim/ops-s1-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「夢幻你看！這個披薩平分成 4 片，我的盤上有 <span class="hl-a">1 片</span>！」' },
              { who: 'mew', text: '「咪～我這邊也有 <span class="hl-b">2 片一樣大的</span>！我們兩盤合起來一共有幾個披薩呀？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把披薩與鬆餅照成分數算式',
            headChip: '第 2 話・第 1 / 5 幕',
            nextLabel: '③ 算一算＋看回大圖 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '小語盤上：<span class="hl-a">1 片</span>（每 1 個切 4 片）', math: fracHtml(1, 4) + ' 個' },
              { who: 'mew', tone: 'tone-b', life: '夢幻盤上：<span class="hl-b">2 片</span>（每片一樣大）', math: fracHtml(2, 4) + ' 個' },
              { who: 'mei', tone: 'tone-c', life: '想知道兩盤合起來有幾個？', math: fracHtml(1, 4) + ' ＋ ' + fracHtml(2, 4) + ' ＝ ？' }
            ],
            why: '💡 <strong>為什麼這樣寫？</strong>分母 4 記錄「每片有多大」，分子記錄「有幾片」，寫清楚就不會數錯！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 解答揭曉！對照上方畫面看算式怎麼想',
            headChip: '第 2 話・第 1 / 5 幕',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '小語盤上：<span class="hl-a">1 片</span>（每 1 個切 4 片）', math: fracHtml(1, 4) + ' 個' },
              { who: 'mew', tone: 'tone-b', life: '夢幻盤上：<span class="hl-b">2 片</span>（每片一樣大）', math: fracHtml(2, 4) + ' 個' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看回大圖：左盤 <strong>1 片</strong>和右盤 <strong>2 片</strong>，合起來剛好 <strong>3 片</strong>', math: fracHtml(1, 4) + ' ＋ ' + fracHtml(2, 4) + ' ＝ <strong style="color:var(--ok);font-size:1.12rem;">' + fracHtml(3, 4) + '</strong>（個）' }
            ],
            aha: '「喔～我們只是把兩盤的披薩片合起來數，每一片都沒有變小，所以<strong>分母 4 當然不用變</strong>！」'
          }
        ]
      },
      {
        navLabel: '🌿 2. 烈空座吃鬆餅',
        title: '第 2 幕：烈空座吃鬆餅（先拆 1 個完整的！）',
        img: 'assets/ops-story-4-waffle-start.jpg',
        imgAfter: 'assets/ops-story-4-waffle.jpg',
        vidBeforeLoop: 'assets/anim/ops-s2-before-loop.mp4',
        vidTrans: 'assets/anim/ops-s2-trans.mp4',
        vidAfterLoop: 'assets/anim/ops-s2-after-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「下午茶烤好 <span class="hl-a">2 個完整的格子鬆餅</span>（每個天生分成 4 塊），都還沒拆開喔！」' },
              { who: 'rayquaza', text: '「吼～好香！我的盤子還空空的，等一下我想從中間那個鬆餅拿走 <span class="hl-b">3 塊</span>，那<strong>小語這邊</strong>會剩下幾個鬆餅呀？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把披薩與鬆餅照成分數算式',
            headChip: '第 2 話・第 2 / 5 幕',
            nextLabel: '③ 算一算＋看大圖變化 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '原本烤好：<span class="hl-a">2 個完整鬆餅</span>（每個 4 塊）', math: '<strong>2</strong> 個' },
              { who: 'rayquaza', tone: 'tone-b', life: '烈空座等一下要拿：<span class="hl-b">3 塊</span>', math: fracHtml(3, 4) + ' 個' },
              { who: 'mei', tone: 'tone-c', life: '想知道小語這邊會剩幾個？', math: '<strong>2</strong> − ' + fracHtml(3, 4) + ' ＝ ？' }
            ],
            why: '💡 <strong>遇到小難題了！</strong>兩個鬆餅都完完整整、沒有零散塊能直接拿 3 塊——下一拍把中間那個拆成 4 塊試試看！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 看畫面變身！對照算式怎麼算',
            headChip: '第 2 話・第 2 / 5 幕',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '原本烤好：<span class="hl-a">2 個完整鬆餅</span>（每個 4 塊）', math: '<strong>2</strong> 個' },
              { who: 'rayquaza', tone: 'tone-b', life: '烈空座等一下要拿：<span class="hl-b">3 塊</span>', math: fracHtml(3, 4) + ' 個' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 圖變了！小語左盤 <strong>1 整個完整</strong>、中盤剛好剩 <strong>1 塊</strong>', math: '<strong>2</strong> − ' + fracHtml(3, 4) + ' ＝ ' + fmtValHtml(1, 4, 4) + ' − ' + fracHtml(3, 4) + ' ＝ <strong style="color:var(--ok);font-size:1.12rem;">' + fmtValHtml(1, 1, 4) + '</strong>（個）' }
            ],
            aha: '「原來如此！把 1 個鬆餅掰成 4 小塊，烈空座拿走 3 塊、桌上剩 1 個完整和 1 塊——加起來還是原本那 2 個！」'
          }
        ]
      },
      {
        navLabel: '🌳 3. 披薩不夠拿？',
        title: '第 3 幕：披薩不夠拿？（遇到問題！）',
        img: 'assets/ops-story-1-start.jpg',
        vidBeforeLoop: 'assets/anim/ops-s3-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'qing', text: '「小語，我們那桌要拿 <span class="hl-b">1 個完整披薩再加 3 片</span>，我的空木托盤準備好囉！」' },
              { who: 'mei', text: '「桌上有 <span class="hl-a">2 個完整披薩（每個切 4 片）和白盤上 1 片</span>——可是白盤上只有 1 片，怎麼拿得出 3 片給你啊？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把披薩與鬆餅照成分數算式',
            headChip: '第 2 話・第 3 / 5 幕',
            nextLabel: '③ 檢查看看夠不夠減 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '桌上原有：<span class="hl-a">2 個完整和 1 片</span>（每 1 個切 4 片）', math: fmtValHtml(2, 1, 4) + ' 個' },
              { who: 'qing', tone: 'tone-b', life: '小晴要拿走：<span class="hl-b">1 個完整和 3 片</span>', math: fmtValHtml(1, 3, 4) + ' 個' },
              { who: 'mei', tone: 'tone-c', life: '想知道分出去後剩幾個？', math: fmtValHtml(2, 1, 4) + ' − ' + fmtValHtml(1, 3, 4) + ' ＝ ？' }
            ],
            why: '💡 <strong>為什麼要寫成帶分數？</strong>平常夠拿時，只要「完整減完整、零散減零散」就好；分開對齊後，馬上就能檢查夠不夠拿！'
          },
          {
            kind: 'math-solve',
            isCheck: true,
            headTitle: '🔍 檢查結果！對照上方畫面看看夠不夠拿',
            headChip: '第 2 話・第 3 / 5 幕',
            nextLabel: '✅ 懂了！按 → 去下一幕 ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '桌上原有：<span class="hl-a">2 個完整和 1 片</span>（每 1 個切 4 片）', math: fmtValHtml(2, 1, 4) + ' 個' },
              { who: 'qing', tone: 'tone-b', life: '小晴要拿走：<span class="hl-b">1 個完整和 3 片</span>', math: fmtValHtml(1, 3, 4) + ' 個' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🔍 先檢查', life: '🔍 對齊分數一看：' + fracHtml(1, 4) + ' 比 ' + fracHtml(3, 4) + ' 小，白盤不夠拿 3 片！', math: fracHtml(1, 4) + ' ＜ ' + fracHtml(3, 4) + ' ➔ 需借 1 個拆開' }
            ],
            aha: '「喔～白盤真的只有 1 片，沒辦法直接拿走 3 片（也不能倒著算 3 − 1 喔）！按 <strong>→</strong> 下一幕，我們把中間那 1 個完整披薩拆開吧！」'
          }
        ]
      },
      {
        navLabel: '🌳 4. 借 1 個來拆開',
        title: '第 4 幕：借 1 個來拆開！',
        img: 'assets/ops-story-1-start.jpg',
        imgAfter: 'assets/ops-story-2-borrow.jpg',
        vidBeforeLoop: 'assets/anim/ops-s4-before-loop.mp4',
        vidTrans: 'assets/anim/ops-s4-trans.mp4',
        vidAfterLoop: 'assets/anim/ops-s4-after-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「用剛剛烈空座鬆餅那招！如果我把中間木板這 <span class="hl-a">1 個完整披薩（4 片）</span>拆開移到白盤上——原本白盤上的 <span class="hl-b">1 片</span>加上這 4 片，拆完後桌上會變成什麼樣子呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把披薩與鬆餅照成分數算式',
            headChip: '第 2 話・第 4 / 5 幕',
            nextLabel: '③ 拆開變身＋看大圖變化 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '現在桌上有：<span class="hl-a">2 個完整和 1 片</span>', math: fmtValHtml(2, 1, 4) + ' 個' },
              { who: 'mei', tone: 'tone-b', life: '打算把中間 1 個完整拆成 <span class="hl-b">4 片</span>', math: '<strong>2</strong> ＝ <strong>1</strong> ＋ ' + fracHtml(4, 4) },
              { who: 'mei', tone: 'tone-c', life: '剩下的完整披薩，加上移來 4 片和白盤原本 1 片', math: '<strong>1</strong> ＋ ' + fracHtml(4, 4) + ' ＋ ' + fracHtml(1, 4) + ' ＝ ？' }
            ],
            why: '💡 <strong>為什麼拆 1 個會多出 4 片（而不是 10 片）？</strong>因為這個披薩 1 整個就是切 4 片（分母是 4），拆 1 個當然掉出 4 片！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 看畫面變身！對照算式怎麼算',
            headChip: '第 2 話・第 4 / 5 幕',
            nextLabel: '✅ 懂了！按 → 去下一幕 ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '現在桌上有：<span class="hl-a">2 個完整和 1 片</span>', math: fmtValHtml(2, 1, 4) + ' 個' },
              { who: 'mei', tone: 'tone-b', life: '打算把中間 1 個完整拆成 <span class="hl-b">4 片</span>', math: '<strong>2</strong> ＝ <strong>1</strong> ＋ ' + fracHtml(4, 4) },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 拆開變身', life: '🎉 圖變了！左木板剩 <strong>1 整個</strong>、白盤變 <strong>5 片</strong>（共 9 片）', math: fmtValHtml(2, 1, 4) + ' ＝ <strong>1</strong> ＋ ' + fracHtml(4, 4) + ' ＋ ' + fracHtml(1, 4) + ' ＝ <strong style="color:var(--primary);font-size:1.12rem;">' + fmtValHtml(1, 5, 4) + '</strong>（個）' }
            ],
            aha: '「原來 1 個披薩原本就切 4 片，拆開當然多出 4 片！先暫時寫成 ' + fmtValHtml(1, 5, 4) + '，現在白盤夠拿 3 片啦！」'
          }
        ]
      },
      {
        navLabel: '🌳 5. 分完剩多少？',
        title: '第 5 幕：分給小晴，盤上剩多少？',
        img: 'assets/ops-story-2-borrow.jpg',
        imgAfter: 'assets/ops-story-3-take.jpg',
        vidBeforeLoop: 'assets/anim/ops-s4-after-loop.mp4',
        vidTrans: 'assets/anim/ops-s5-trans.mp4',
        vidAfterLoop: 'assets/anim/ops-s5-after-loop.mp4',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「太好了！現在左邊木板上有 <span class="hl-a">1 個完整披薩</span>、白盤上有 <span class="hl-a">5 片</span>，小晴可以裝進托盤囉！」' },
              { who: 'qing', text: '「謝謝小語！等一下我把 <span class="hl-b">1 個完整披薩和 3 片</span>放進木托盤端走，那<strong>小語這邊</strong>會剩下幾個披薩呀？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把披薩與鬆餅照成分數算式',
            headChip: '第 2 話・第 5 / 5 幕',
            nextLabel: '③ 算一算＋看大圖變化 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '桌上準備好：<span class="hl-a">1 個完整和 5 片</span>', math: fmtValHtml(1, 5, 4) + ' 個' },
              { who: 'qing', tone: 'tone-b', life: '小晴等一下要裝走：<span class="hl-b">1 個完整和 3 片</span>', math: fmtValHtml(1, 3, 4) + ' 個' },
              { who: 'mei', tone: 'tone-c', life: '想知道裝走後小語這邊會剩幾個？', math: fmtValHtml(1, 5, 4) + ' − ' + fmtValHtml(1, 3, 4) + ' ＝ ？' }
            ],
            why: '💡 <strong>為什麼對齊減這麼好用？</strong>完整減完整、零散減零散，以後就算有 10 個披薩也一秒算對、不會數亂！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 看畫面變身！對照算式怎麼算',
            headChip: '第 2 話・第 5 / 5 幕',
            nextLabel: '✅ 5 幕都懂了！按 → 玩小暖身 ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '桌上準備好：<span class="hl-a">1 個完整和 5 片</span>', math: fmtValHtml(1, 5, 4) + ' 個' },
              { who: 'qing', tone: 'tone-b', life: '小晴等一下要裝走：<span class="hl-b">1 個完整和 3 片</span>', math: fmtValHtml(1, 3, 4) + ' 個' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 圖變了！兩木板全空，小語白盤清清楚楚剩 <strong>2 片</strong>', math: fmtValHtml(1, 5, 4) + ' − ' + fmtValHtml(1, 3, 4) + ' ＝ <strong style="color:var(--ok);font-size:1.14rem;">' + fracHtml(2, 4) + '</strong>（個）' }
            ],
            aha: '「超清楚！完整的拿完整的、零散的拿零散的，小晴端走 1 個完整和 3 片，白盤上剛好就是剩 2 片！」'
          }
        ]
      }
    ],

    warmups: [
      {
        kicker: '✨ 小暖身 1 / 3：分母不動（不計分）',
        q: '大披薩平分成 <strong>6 片</strong>。小語盤上有 ' + fracHtml(2, 6) + ' 個，夢幻盤上有 ' + fracHtml(3, 6) + ' 個。兩盤合起來一共有幾個披薩？',
        center: true,
        hideLetters: true,
        opts: [fracHtml(5, 12) + ' 個', fracHtml(5, 6) + ' 個'],
        ans: 1,
        tryHints: {
          0: '💭 小提醒：把 2 片和 3 片放一起時，披薩有變小塊成 12 片嗎？沒有喔，分母 6 不動！再試一次～'
        },
        okExp: richFrac('🎉 答對了！2 片和 3 片合起來是 5 片，每片一樣是 1/6，所以是 5/6 個！按 → 繼續下一題～'),
        comp: {
          who: '🩷 夢幻',
          ep: '天空露臺・小暖身陪練中',
          vid: 'assets/anim/ops-s1-loop.mp4',
          poster: 'assets/ops-story-0-same-den.jpg',
          ask: '「咪～換成切 6 片的大披薩，我們兩盤合起來是幾個呢？」',
          ok: '「咪～答對了！每片還是 1/6 沒變小，所以是 5/6 個披薩！」',
          try: '「咪～把披薩片合起來數，分母不會變兩倍喔，再試試看～」'
        }
      },
      {
        kicker: '🌿 小暖身 2 / 3：先拆 1 個完整的（不計分）',
        q: '下午茶烤了 <strong>2 個</strong> 4 塊格子鬆餅，烈空座這次只吃掉 ' + fracHtml(1, 4) + ' 個（1 塊）。小語這邊還剩幾個鬆餅？',
        cols: 3,
        center: true,
        hideLetters: true,
        opts: [fmtValHtml(2, 3, 4) + ' 個', fmtValHtml(1, 3, 4) + ' 個', fmtValHtml(1, 1, 4) + ' 個'],
        ans: 1,
        tryHints: {
          0: richFrac('💭 想想看：原本只有 2 個鬆餅，吃掉 1 塊後一定比 2 個少，不會變成 2又3/4 個喔！試著把 2 拆成 1又4/4 再減 1/4～'),
          2: richFrac('💭 這次烈空座只吃 1 塊喔！先把 2 拆成 1又4/4，4 塊吃掉 1 塊，剩下 4 − 1 ＝ 3 塊！')
        },
        okExp: richFrac('🎉 太棒了！把 2 想成 1又4/4，4 塊拿走 1 塊剩 3 塊，再加上沒動的 1 個完整，就是 1又3/4 個！按 → 繼續～'),
        comp: {
          who: '🐉 烈空座',
          ep: '天空露臺・小暖身陪練中',
          vid: 'assets/anim/ops-s2-after-loop.mp4',
          poster: 'assets/ops-story-4-waffle.jpg',
          ask: '「吼～這次我只吃 1 塊格子鬆餅，試著先拆 1 個完整的算算看吧！」',
          ok: '「吼～太俐落了！把 2 想成 1又4/4，拿走 1 塊剛好剩 1又3/4 個！」',
          try: '「先拆開其中 1 個鬆餅變 4 塊再拿走 1 塊，看看剩幾個喔！」'
        }
      },
      {
        kicker: '🌳 小暖身 3 / 3：分兩步慢慢借 1！',
        q: '桌上有 <strong>' + fmtValHtml(3, 1, 4) + ' 個</strong>披薩（每個切 4 片），要分給小晴 <strong>' + fmtValHtml(1, 3, 4) + ' 個</strong>。<br /><strong>第 ① 小步</strong>：盤上 1 片不夠拿 3 片，拆 1 個完整披薩移過來。拆完後 <strong>' + fmtValHtml(3, 1, 4) + '</strong> 會變成多少？',
        cols: 3,
        center: true,
        hideLetters: true,
        opts: [fmtValHtml(2, 11, 4), fmtValHtml(3, 5, 4), fmtValHtml(2, 5, 4)],
        ans: 2,
        tryHints: {
          0: '💭 小心陷阱！1 個披薩只有 4 片，拆開會多出 4 片（1＋4＝5），不會變出 10 片喔！',
          1: '💭 記得已經從 3 個完整披薩裡拿 1 個去拆開了，完整的從 3 變成 2 個喔！'
        },
        okExp: richFrac('🎉 完全正確！3 個拿走 1 個剩 2 個，拆出的 4 片加原本 1 片變 5 片 ➔ 2又5/4！來完成第 ② 小步吧！'),
        substep: {
          q: '<strong>第 ② 小步（最後一步！）</strong>：現在準備好 <strong>' + fmtValHtml(2, 5, 4) + ' 個</strong>，分給小晴 <strong>' + fmtValHtml(1, 3, 4) + ' 個</strong>後，還剩下幾個？',
          center: true,
          hideLetters: true,
          opts: [fmtValHtml(1, 2, 4) + ' 個', fmtValHtml(2, 2, 4) + ' 個'],
          ans: 0,
          tryHints: {
            1: '💭 整數也要記得減：原本剩 2 個完整，分給小晴 1 個完整，2 − 1 ＝ 1 個！'
          },
          okExp: richFrac('🏆 大成功！2 − 1 ＝ 1，5 − 3 ＝ 2，答案就是 1又2/4 個！分數借位完全學會啦！'),
          compAsk: '「拆開變身完全正確！接著算最後一步，分給我之後還剩幾個？」',
          compVid: 'assets/anim/ops-s4-after-loop.mp4',
          compPoster: 'assets/ops-story-2-borrow.jpg'
        },
        helperBtn: { modal: 'journalModal', tab: 'log', label: '🕐 還想聽一次：為什麼借 1 不是加 10？（時鐘小故事）' },
        comp: {
          who: '💚 小晴',
          ep: '派對木桌・小暖身陪練中',
          vid: 'assets/anim/ops-s3-loop.mp4',
          poster: 'assets/ops-story-1-start.jpg',
          ask: '「像剛剛借 1 拆盤一樣，先想清楚拆完 1 個披薩後會變成幾又幾分之幾！」',
          ok: '「大成功！兩步驟借 1 完全學會，我們去闖 8 題小練習吧！」',
          try: '「想想看：1 個披薩切 4 片，借 1 個來拆會多出幾片、完整的又會剩幾個呢？」'
        }
      }
    ],

    gate: {
      kicker: '🎉 故事與暖身大破關！',
      title: '太棒了！分數加減與借位的故事都看懂囉！',
      prompt: '接下來有 <strong>5 題生活基礎題 ＋ 3 題 ⚡ 進階挑戰</strong>（共 8 題，一次 1 題慢慢想；卡住可點小提示，答錯也能換個數字再挑戰！）。準備好了嗎？',
      startLabel: '🌟 準備好了！開始 8 題小練習 (→) ▶',
      nextLabel: '開始 8 題小練習 (→) ▶',
      comp: {
        who: '🩷 夢幻 ＆ 🐉 烈空座',
        ep: '天空露臺・準備出發',
        vid: 'assets/anim/ops-s2-after-loop.mp4',
        poster: 'assets/ops-story-4-waffle.jpg',
        line: '「鬆餅和披薩借 1 都看懂啦！完成 5 題生活基礎 ＋ 3 題 ⚡ 進階挑戰，我們兩個就能一起點亮加入你的星光寶可夢圖鑑囉！」'
      }
    },

    quiz: RAW_QUIZ.map(formatQuizItem),

    summary: {
      doneKicker: '🎊 星光獸醫旅團・第 2 話通關！',
      doneEp: '星光獸醫旅團・第 2 話完食',
      doneLine: '「太棒了小語！我們兩個正式點亮加入你的星光寶可夢圖鑑囉！下一站陽光動物醫院傳來早班呼叫！」',
      remainLine: function (remain) {
        return '「加油小語！把剩下的 ' + remain + ' 題也完成，就能在故事屋點亮我們兩個的圖鑑喔！」';
      },
      nextTeaser: '🎬 <strong>下集預告・第 3 話：</strong>《路卡利歐、沙奈朵與動物醫院大點名》——陽光動物醫院早班鈴聲響起！小柴犬、垂耳兔、三花小貓、小水獺和天竺鼠正等著小語幫忙分點心！',
      comp: {
        who: '🩷 夢幻 ＆ 🐉 烈空座',
        vid: 'assets/anim/ops-s2-after-loop.mp4',
        poster: 'assets/ops-story-4-waffle.jpg'
      }
    },

    journal: {
      title: '🕐 小語的時鐘借 1 手札與秘密任務',
      shortLabel: '時鐘借 1 手札與秘密任務',
      logTabLabel: '🕐 為什麼借 1 不是加 10？',
      loreTabLabel: '✨ 夢幻＆烈空座秘密任務（2 題互動）',
      entries: [
        {
          tag: '日常比一比・整數減法',
          title: '🔢 整數減法借 1 ＝ 多出 10',
          body: '算像 <strong>31 − 14</strong> 的整數減法時，因為 1 個十裡面有 <strong>10 個一</strong>，所以跟十位借 1 會變出 <strong>10</strong>。'
        },
        {
          tag: '看時鐘想一想・時間減法',
          title: '🕐 時間減法借 1 小時 ＝ 多出 60 分',
          body: '算像 <strong>2 小時 15 分 − 1 小時 30 分</strong> 時，1 小時有 <strong>60 分鐘</strong>，所以借 1 小時會多出 <strong>60 分鐘</strong>（不是多 10 分鐘喔！）。'
        },
        {
          tag: '天空露臺・披薩分數借 1',
          title: '🍕 分數借 1 ＝ 多出跟「分母」一樣多的片數！',
          body: '1 個披薩切 <strong>4 片</strong>，拆 1 個就多出 <strong>4 片</strong>；切 <strong>8 片</strong>就多出 <strong>8 片</strong>！只要看「1 整個切成幾片（分母）」，就能一秒知道借 1 會變出幾片！'
        },
        {
          tag: '同分母加減心法',
          title: '🍰 為什麼分母不用加也不用減？',
          body: '分母記錄的是「每 1 片的大小」，把盤上的披薩片合起來或拿走時，每一片沒有變大也沒變小，所以只要加減分子，<strong>分母保持不動</strong>！'
        }
      ],
      lore: [
        {
          who: '夢幻',
          avatar: 'assets/avatar-mew.jpg',
          q: '<strong>夢幻翻著跟斗出題：</strong>「傳說我體內藏著所有寶可夢的基因！所以在我身上有一項連許多傳說寶可夢都辦不到的特別能力，是哪一個呢？」',
          opts: ['能學會幾乎所有招式學習機的招式！', '只會使出超能力屬性招式', '一定要裝備超級石才能變身'],
          ans: 0,
          okReply: '🩷 夢幻開心轉圈：「咪嗚～答對了！因為我擁有所有寶可夢的基因，幾乎每張招式學習機我都能學會，還能用『變身』模仿夥伴喔！」',
          tryReply: '🩷 夢幻眨眨眼：「再想想看喔～我體內藏著『所有寶可夢的基因』，代表我學招式的本領有多廣呢？」'
        },
        {
          who: '烈空座',
          avatar: 'assets/avatar-rayquaza.jpg',
          q: '<strong>烈空座從雲海俯衝考考你：</strong>「其他寶可夢超級進化都需要帶著『超級石』，但只要我學會哪一招專屬飛行屬性絕招，就能靠體內的隕石力量直接超級進化？」',
          opts: ['流星群', '畫龍點睛', '暴風'],
          ans: 1,
          okReply: '🐉 烈空座豪氣大笑：「吼～答對了！只要學會專屬招式『畫龍點睛』，我就能在對戰中直接超級進化，而且連道具格都能空出來戴別的寶物喔！」',
          tryReply: '🐉 烈空座微微點頭：「再猜一次～那是我名字超霸氣的專屬飛行屬性招式，發動時會像彗星一樣從高空俯衝喔！」'
        }
      ]
    },

    scopeNote: {
      title: '😌 放輕鬆！這 3 種現在還不用急著學',
      cards: [
        {
          title: '以後再學：不同分母加減',
          body: '像 ' + fracHtml(2, 3) + ' − ' + fracHtml(1, 4) + ' 這種分母不一樣要先通分的減法，等<strong>五年級</strong>再慢慢玩就好。',
          note: '✅ 現在看懂：分母一樣的分數加減、整數減分數、帶分數借 1！'
        },
        {
          title: '以後再學：分數乘除分數',
          body: '像 ' + fracHtml(2, 3) + ' × ' + fracHtml(3, 5) + ' 或除以分數，以後高年級再學就好。',
          note: '✅ 現在看懂：同分母加減，還有簡單的分數乘以整數。'
        },
        {
          title: '以後再學：負分數與一定要約分',
          body: '現在不會要你拿小的減大的，也不用硬要把每個分數約到最簡。',
          note: '✅ 寫 ' + fracHtml(2, 4) + ' 或 ' + fracHtml(1, 2) + ' 都可以，真正看懂畫面最重要！'
        }
      ]
    },

    gemini: {
      persona: '請扮演非常溫柔、有耐心的台灣國小四年級家教老師，正在陪「小語」（小四女生，超喜歡真實小動物、夢想以後當獸醫，也愛烈空座、阿爾宙斯、夢幻等寶可夢）從零慢慢學會分數加減與借位。',
      guidelines: '嚴格遵守台灣 108 課綱國小四年級範圍（同分母分數加減、整數減分數、帶分數借 1、分數的整數倍），不用背公式、不用高中理化感的量杯，也不用五年級異分母通分。請用切塊披薩、格子鬆餅、包裝緞帶與可愛小動物照護例子，每次只講一小步。',
      unitLabel: '小四數學・分數加減與整數倍（第 2 話：夢幻、烈空座與借 1）',
      defaultQuestion: '請用披薩或鬆餅，一步一步再慢慢帶我理解一次分數減法借 1！',
      quickPrompts: [
        { label: '🍕 為什麼分母不動', prompt: '我還是有點不懂為什麼分母不用加也不用減，可以用披薩再慢慢講一次嗎？' },
        { label: '🐉 再慢慢講一次借 1', prompt: '我還是不太懂帶分數減法借 1，可以用烈空座吃鬆餅或分披薩慢慢帶我走一遍嗎？' },
        { label: '📝 出 1 題讓我試試看', prompt: '請用披薩或鬆餅出 1 題超簡單的小四分數減法讓我慢慢練習，先不要公布答案！' }
      ]
    }
  };
})(window);
