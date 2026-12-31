/* ==========================================================================
   Scheme A: Storybook-Coherent Full-Width Crisp Vector Whiteboards
   for math-charts.html (5 Ocean Observatory Stations — Exact Data!)
   Beat 1: Full illustrated storybook scene
   Beat 2: Smooth rack-focus cut to handcrafted themed easel + crisp SVG chart
   Beat 3: Progressive highlight / scale expansion / bar growth reveal!
   ========================================================================== */
(function (global) {
  'use strict';

  const DECOR = {
    beach:
      '<svg class="st-board-decor" viewBox="0 0 880 495" preserveAspectRatio="none" aria-hidden="true">' +
        '<g opacity="0.18" fill="none" stroke="var(--bd-sky)" stroke-width="3" stroke-linecap="round">' +
          '<path d="M18,468 Q46,454 74,468 T130,468"/>' +
          '<path d="M748,468 Q776,454 804,468 T860,468"/>' +
        '</g>' +
        '<g opacity="0.16" fill="var(--bd-mint)">' +
          '<path d="M22,22 Q56,14 78,42 Q46,38 22,22 Z"/>' +
          '<path d="M22,22 Q36,52 18,76 Q14,48 22,22 Z"/>' +
        '</g>' +
        '<g transform="translate(822,404) rotate(12)" fill="var(--bd-orange)" opacity="0.17">' +
          '<path d="M18,2 L22,13 L34,14 L25,22 L28,34 L18,27 L8,34 L11,22 L2,14 L14,13 Z"/>' +
        '</g>' +
      '</svg>',
    clinic:
      '<svg class="st-board-decor" viewBox="0 0 880 495" preserveAspectRatio="none" aria-hidden="true">' +
        '<g fill="var(--bd-mint)" opacity="0.14">' +
          '<circle cx="34" cy="454" r="14"/><circle cx="62" cy="466" r="8"/>' +
          '<circle cx="844" cy="454" r="14"/><circle cx="816" cy="466" r="8"/>' +
        '</g>' +
        '<g transform="translate(816,400) rotate(-14)" fill="var(--bd-amber)" opacity="0.18">' +
          '<ellipse cx="18" cy="22" rx="9" ry="7"/><circle cx="8" cy="11" r="3.6"/><circle cx="17" cy="7" r="3.6"/><circle cx="26" cy="10" r="3.6"/><circle cx="31" cy="18" r="3.2"/>' +
        '</g>' +
      '</svg>',
    reef:
      '<svg class="st-board-decor" viewBox="0 0 880 495" preserveAspectRatio="none" aria-hidden="true">' +
        '<g opacity="0.20" fill="none" stroke="var(--bd-sky)" stroke-width="2.6">' +
          '<circle cx="34" cy="444" r="10"/><circle cx="52" cy="420" r="6"/><circle cx="24" cy="414" r="4.5"/>' +
          '<circle cx="844" cy="444" r="10"/><circle cx="826" cy="420" r="6"/><circle cx="852" cy="414" r="4.5"/>' +
        '</g>' +
        '<g opacity="0.16" fill="none" stroke="var(--bd-mint)" stroke-width="3" stroke-linecap="round">' +
          '<path d="M18,474 Q50,460 82,474 T146,474"/>' +
          '<path d="M734,474 Q766,460 798,474 T862,474"/>' +
        '</g>' +
      '</svg>',
    bay:
      '<svg class="st-board-decor" viewBox="0 0 880 495" preserveAspectRatio="none" aria-hidden="true">' +
        '<g opacity="0.16" fill="none" stroke="var(--bd-sky)" stroke-width="2.8" stroke-linecap="round">' +
          '<path d="M22,42 Q40,26 58,40 Q76,26 94,42"/>' +
          '<path d="M786,42 Q804,26 822,40 Q840,26 858,42"/>' +
        '</g>' +
      '</svg>',
    fest:
      '<svg class="st-board-decor" viewBox="0 0 880 495" preserveAspectRatio="none" aria-hidden="true">' +
        '<g opacity="0.24">' +
          '<path d="M0,26 Q84,58 176,8" fill="none" stroke="var(--bd-sky)" stroke-width="2"/>' +
          '<polygon points="18,32 42,38 26,56" fill="var(--bd-rose)"/>' +
          '<polygon points="54,39 80,39 67,59" fill="var(--bd-amber)"/>' +
          '<polygon points="92,37 116,31 108,53" fill="var(--bd-mint)"/>' +
          '<polygon points="128,27 150,18 145,41" fill="var(--bd-sky)"/>' +
        '</g>' +
        '<g fill="var(--bd-amber)" opacity="0.24">' +
          '<path d="M40,438 L43,446 L51,449 L43,452 L40,460 L37,452 L29,449 L37,446 Z"/>' +
          '<path d="M840,438 L843,446 L851,449 L843,452 L840,460 L837,452 L829,449 L837,446 Z"/>' +
        '</g>' +
      '</svg>'
  };

  /* Helper to generate Y-axis gridlines & labels cleanly */
  function buildYGrid(x1, x2, yBottom, yTop, values, unitText, labelX) {
    const n = values.length - 1;
    let out = '';
    if (unitText) {
      out += '<text x="' + labelX + '" y="' + (yTop - 20) + '" text-anchor="end" font-size="20" font-weight="900" fill="var(--bd-muted)">' + unitText + '</text>';
    }
    values.forEach(function (v, i) {
      const y = Math.round(yBottom - (i / n) * (yBottom - yTop));
      out += '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="var(--bd-grid)" stroke-width="' + (i === 0 ? 3 : 1.6) + '"/>';
      out += '<text x="' + labelX + '" y="' + (y + 7) + '" text-anchor="end" font-size="21" font-weight="800" fill="var(--bd-ink)">' + v + '</text>';
    });
    out += '<line x1="' + x1 + '" y1="' + (yTop - 8) + '" x2="' + x1 + '" y2="' + yBottom + '" stroke="var(--bd-ink)" stroke-width="3" stroke-linecap="round"/>';
    out += '<line x1="' + x1 + '" y1="' + yBottom + '" x2="' + x2 + '" y2="' + yBottom + '" stroke="var(--bd-ink)" stroke-width="3" stroke-linecap="round"/>';
    return out;
  }

  /* ==================== 5 EXACT-DATA CRISP VECTOR CHART BOARDS ==================== */
  const BOARDS = [
    /* Scene 1: 單一長條圖 (1 格 = 2 隻: 綠蠵龜 18, 小水獺 10, 小企鵝 12, 小海豹 4) */
    {
      woodTone: 'beach',
      svg:
        '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="藍莓海濱今日健檢小動物長條圖">' +
          '<text x="440" y="46" text-anchor="middle" font-size="28" font-weight="900" fill="var(--bd-ink)">藍莓海濱今日健檢小動物</text>' +
          buildYGrid(134, 720, 424, 100, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18], '(隻)', 120) +
          /* Bars: y = 424 - (val/18)*324 => 18px per 1 unit (36px per grid step of 2!) */
          /* 綠蠵龜 18 -> y=100, h=324 */
          '<rect x="176" y="100" width="84" height="324" rx="8" fill="var(--bd-mint)"/>' +
          '<text x="218" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">綠蠵龜</text>' +
          /* 小水獺 10 -> y=244, h=180 */
          '<rect x="314" y="244" width="84" height="180" rx="8" fill="var(--bd-sky)" opacity="0.62"/>' +
          '<text x="356" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-muted)">小水獺</text>' +
          /* 小企鵝 12 -> y=208, h=216 */
          '<rect x="452" y="208" width="84" height="216" rx="8" fill="var(--bd-violet)" opacity="0.62"/>' +
          '<text x="494" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-muted)">小企鵝</text>' +
          /* 小海豹 4 -> y=352, h=72 */
          '<rect x="590" y="352" width="84" height="72" rx="8" fill="var(--bd-orange)"/>' +
          '<text x="632" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">小海豹</text>' +

          /* Beat 3 Solve Reveal: Dashed alignment lines + value pills + difference bracket */
          '<g class="b-solve" style="--d:0.06s">' +
            '<line x1="134" y1="100" x2="736" y2="100" stroke="var(--bd-mint)" stroke-width="3.5" stroke-dasharray="9,6"/>' +
            '<line x1="134" y1="352" x2="736" y2="352" stroke="var(--bd-orange)" stroke-width="3.5" stroke-dasharray="9,6"/>' +
            '<rect x="174" y="58" width="88" height="36" rx="18" fill="var(--bd-mint)"/>' +
            '<text x="218" y="84" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">18 隻</text>' +
            '<rect x="588" y="310" width="88" height="36" rx="18" fill="var(--bd-orange)"/>' +
            '<text x="632" y="336" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">4 隻</text>' +
          '</g>' +
          '<g class="b-solve" style="--d:0.20s">' +
            '<polyline points="724,100 744,100 744,352 724,352" fill="none" stroke="var(--bd-red)" stroke-width="4.5" stroke-linejoin="round"/>' +
            '<rect x="706" y="188" width="144" height="74" rx="16" fill="var(--bd-pill-bg)" stroke="var(--bd-red)" stroke-width="3.5"/>' +
            '<text x="778" y="219" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-red)">差 7 格</text>' +
            '<text x="778" y="250" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-red)">＝ 14 隻</text>' +
          '</g>' +
        '</svg>'
    },

    /* Scene 2: 複式長條圖 (1 格 = 5 份: 上午 vs 下午; 海藻凍 15/10, 小魚乾 5/30, 紅蘿蔔 20/15) */
    {
      woodTone: 'clinic',
      svg:
        '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="海濱診療室點心領取份數複式長條圖">' +
          '<text x="276" y="46" text-anchor="middle" font-size="27" font-weight="900" fill="var(--bd-ink)">海濱診療室點心領取份數</text>' +
          /* Crisp Legend cleanly left of top-right toggle */
          '<rect x="470" y="18" width="212" height="40" rx="14" fill="var(--bd-pill-bg)" stroke="var(--bd-grid)" stroke-width="2"/>' +
          '<rect x="486" y="28" width="20" height="20" rx="5" fill="var(--bd-orange)"/>' +
          '<text x="514" y="46" font-size="22" font-weight="900" fill="var(--bd-ink)">上午</text>' +
          '<rect x="586" y="28" width="20" height="20" rx="5" fill="var(--bd-sky)"/>' +
          '<text x="614" y="46" font-size="22" font-weight="900" fill="var(--bd-ink)">下午</text>' +

          buildYGrid(134, 804, 424, 102, [0, 5, 10, 15, 20, 25, 30, 35], '(份)', 120) +
          /* Scale: 322px / 35 = 9.2px per unit (46px per 5-unit grid!) */
          /* Group 1: 海藻凍 (15 -> y=286 h=138, 10 -> y=332 h=92) */
          '<rect x="190" y="286" width="60" height="138" rx="7" fill="var(--bd-orange)" opacity="0.46"/>' +
          '<rect x="256" y="332" width="60" height="92" rx="7" fill="var(--bd-sky)" opacity="0.46"/>' +
          '<text x="253" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-muted)">海藻凍</text>' +
          /* Group 2: 小魚乾 (5 -> y=378 h=46, 30 -> y=148 h=276) */
          '<rect x="410" y="378" width="60" height="46" rx="7" fill="var(--bd-orange)" stroke="var(--bd-red)" stroke-width="2.5"/>' +
          '<rect x="476" y="148" width="60" height="276" rx="7" fill="var(--bd-sky)" stroke="var(--bd-sky)" stroke-width="2.5"/>' +
          '<text x="473" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">小魚乾</text>' +
          /* Group 3: 紅蘿蔔 (20 -> y=240 h=184, 15 -> y=286 h=138) */
          '<rect x="630" y="240" width="60" height="184" rx="7" fill="var(--bd-orange)" opacity="0.46"/>' +
          '<rect x="696" y="286" width="60" height="138" rx="7" fill="var(--bd-sky)" opacity="0.46"/>' +
          '<text x="693" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-muted)">紅蘿蔔</text>' +

          /* Beat 3 Solve Reveal */
          '<g class="b-solve" style="--d:0.06s">' +
            '<line x1="134" y1="148" x2="546" y2="148" stroke="var(--bd-sky)" stroke-width="3.5" stroke-dasharray="9,6"/>' +
            '<line x1="134" y1="378" x2="546" y2="378" stroke="var(--bd-orange)" stroke-width="3.5" stroke-dasharray="9,6"/>' +
            '<rect x="462" y="106" width="88" height="36" rx="18" fill="var(--bd-sky)"/>' +
            '<text x="506" y="132" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">30 份</text>' +
            '<rect x="398" y="336" width="84" height="36" rx="18" fill="var(--bd-orange)"/>' +
            '<text x="440" y="362" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">5 份</text>' +
          '</g>' +
          '<g class="b-solve" style="--d:0.20s">' +
            '<rect x="250" y="206" width="180" height="72" rx="16" fill="var(--bd-pill-bg)" stroke="var(--bd-mint)" stroke-width="3.5"/>' +
            '<text x="340" y="236" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-mint)">多出 5 格</text>' +
            '<text x="340" y="266" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-mint)">＝ 25 份</text>' +
          '</g>' +
        '</svg>'
    },

    /* Scene 3: 省略符號 ≈ 視覺陷阱 (Beat 2 = 省略版看起來差 3 倍 -> Beat 3 = 展開 0~20 還原真相!) */
    {
      woodTone: 'reef',
      svg:
        '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="三個礁岩區的海星數量省略符號展開對照圖">' +
          /* ---- BEAT 2 (Pre): Truncated Chart with ≈ Break (looks like 3x!) ---- */
          '<g class="b-pre">' +
            '<text x="440" y="48" text-anchor="middle" font-size="28" font-weight="900" fill="var(--bd-ink)">三個礁岩區的海星數量（有省略符號 ≈）</text>' +
            '<text x="148" y="88" text-anchor="end" font-size="20" font-weight="900" fill="var(--bd-muted)">(隻)</text>' +
            /* Axis 0, break, 20, 22, 24, 26, 28 */
            '<line x1="162" y1="106" x2="730" y2="106" stroke="var(--bd-grid)" stroke-width="1.6"/>' +
            '<text x="148" y="114" text-anchor="end" font-size="22" font-weight="800" fill="var(--bd-ink)">28</text>' +
            '<line x1="162" y1="164" x2="730" y2="164" stroke="var(--bd-grid)" stroke-width="1.6"/>' +
            '<text x="148" y="172" text-anchor="end" font-size="22" font-weight="800" fill="var(--bd-ink)">26</text>' +
            '<line x1="162" y1="222" x2="730" y2="222" stroke="var(--bd-grid)" stroke-width="1.6"/>' +
            '<text x="148" y="230" text-anchor="end" font-size="22" font-weight="800" fill="var(--bd-ink)">24</text>' +
            '<line x1="162" y1="280" x2="730" y2="280" stroke="var(--bd-grid)" stroke-width="1.6"/>' +
            '<text x="148" y="288" text-anchor="end" font-size="22" font-weight="800" fill="var(--bd-ink)">22</text>' +
            '<line x1="162" y1="338" x2="730" y2="338" stroke="var(--bd-grid)" stroke-width="1.6"/>' +
            '<text x="148" y="346" text-anchor="end" font-size="22" font-weight="800" fill="var(--bd-ink)">20</text>' +
            '<line x1="162" y1="422" x2="730" y2="422" stroke="var(--bd-ink)" stroke-width="3"/>' +
            '<text x="148" y="430" text-anchor="end" font-size="22" font-weight="800" fill="var(--bd-ink)">0</text>' +
            '<line x1="162" y1="96" x2="162" y2="358" stroke="var(--bd-ink)" stroke-width="3"/>' +
            '<line x1="162" y1="398" x2="162" y2="422" stroke="var(--bd-ink)" stroke-width="3"/>' +
            /* Red ≈ wave break on axis */
            '<path d="M148,370 Q155,362 162,370 T176,370" fill="none" stroke="var(--bd-red)" stroke-width="4" stroke-linecap="round"/>' +
            '<path d="M148,386 Q155,378 162,386 T176,386" fill="none" stroke="var(--bd-red)" stroke-width="4" stroke-linecap="round"/>' +
            '<text x="136" y="385" text-anchor="end" font-size="21" font-weight="900" fill="var(--bd-red)">省略</text>' +
            /* Truncated bars: 珊瑚區 22 (y=280), 淺灘區 26 (y=164), 海草區 24 (y=222) */
            '<rect x="218" y="280" width="96" height="142" rx="8" fill="var(--bd-rose)"/>' +
            '<rect x="398" y="164" width="96" height="258" rx="8" fill="var(--bd-sky)"/>' +
            '<rect x="578" y="222" width="96" height="200" rx="8" fill="var(--bd-mint)"/>' +
            /* White break band slicing across the 3 bars */
            '<rect x="200" y="358" width="494" height="36" fill="var(--bd-paper-a)" opacity="0.96"/>' +
            '<line x1="200" y1="358" x2="694" y2="358" stroke="var(--bd-red)" stroke-width="2.5" stroke-dasharray="8,6"/>' +
            '<line x1="200" y1="394" x2="694" y2="394" stroke="var(--bd-red)" stroke-width="2.5" stroke-dasharray="8,6"/>' +
            '<text x="266" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">珊瑚區</text>' +
            '<text x="446" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">淺灘區</text>' +
            '<text x="626" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">海草區</text>' +
            '<text x="266" y="268" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-rose)">22</text>' +
            '<text x="446" y="152" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-sky)">26</text>' +
            '<text x="626" y="210" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-mint)">24</text>' +
          '</g>' +

          /* ---- BEAT 3 (Solve): Full Unbroken 0..28 Axis Revealing True Proportions! ---- */
          '<g class="b-solve" style="--d:0.04s">' +
            '<text x="440" y="48" text-anchor="middle" font-size="27" font-weight="900" fill="var(--bd-mint)">✨ 把 0～20 展開！原來兩區高度很接近！</text>' +
            buildYGrid(124, 594, 424, 102, [0, 4, 8, 12, 16, 20, 24, 28], '(隻)', 110) +
            /* Scale: 322px / 28 = 11.5px per unit */
            /* 22 -> y=171 h=253; 26 -> y=125 h=299; 24 -> y=148 h=276; 20 line -> y=194 */
            '<rect x="166" y="171" width="90" height="253" rx="8" fill="var(--bd-rose)"/>' +
            '<text x="211" y="159" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-rose)">22</text>' +
            '<text x="211" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">珊瑚區</text>' +
            '<rect x="316" y="125" width="90" height="299" rx="8" fill="var(--bd-sky)"/>' +
            '<text x="361" y="113" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-sky)">26</text>' +
            '<text x="361" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">淺灘區</text>' +
            '<rect x="466" y="148" width="90" height="276" rx="8" fill="var(--bd-mint)"/>' +
            '<text x="511" y="136" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-mint)">24</text>' +
            '<text x="511" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">海草區</text>' +
            '<line x1="124" y1="194" x2="594" y2="194" stroke="var(--bd-orange)" stroke-width="3.5" stroke-dasharray="9,6"/>' +
            /* Right side truth callout card */
            '<rect x="614" y="144" width="224" height="214" rx="18" fill="var(--bd-pill-bg)" stroke="var(--bd-mint)" stroke-width="3.5"/>' +
            '<text x="726" y="186" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">展開真相</text>' +
            '<text x="726" y="226" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-rose)">珊瑚 22 隻</text>' +
            '<text x="726" y="262" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-sky)">淺灘 26 隻</text>' +
            '<line x1="642" y1="282" x2="810" y2="282" stroke="var(--bd-grid)" stroke-width="2"/>' +
            '<text x="726" y="314" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-red)">只多 4 隻！</text>' +
            '<text x="726" y="344" text-anchor="middle" font-size="21" font-weight="900" fill="var(--bd-red)">（不是 3 倍！）</text>' +
          '</g>' +
        '</svg>'
    },

    /* Scene 4: 雙折線圖刻度陷阱 (東灣 1格=1隻: 11,12,14,16 vs 西灣 1格=10隻: 10,20,20,40) */
    {
      woodTone: 'bay',
      svg:
        '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="東灣與西灣小海龜隻數雙折線圖刻度對照">' +
          '<text x="440" y="42" text-anchor="middle" font-size="26" font-weight="900" fill="var(--bd-ink)">兩座海灣・星期一到星期四小海龜隻數</text>' +

          /* ---- LEFT PANEL: 東灣 (1 格 = 1 隻, y: 10..16 with ≈ break to 0) ---- */
          '<rect x="34" y="58" width="396" height="332" rx="16" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="3"/>' +
          '<text x="54" y="92" font-size="23" font-weight="900" fill="var(--bd-orange)">東灣（隻）</text>' +
          '<rect x="278" y="68" width="136" height="34" rx="17" fill="var(--bd-orange)"/>' +
          '<text x="346" y="92" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">1 格 ＝ 1 隻</text>' +
          /* East Y axis: 16(y=124), 15(157), 14(190), 13(223), 12(256), 11(289), 10(322), 0(354) */
          '<line x1="94" y1="124" x2="404" y2="124" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="94" y1="157" x2="404" y2="157" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="94" y1="190" x2="404" y2="190" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="94" y1="223" x2="404" y2="223" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="94" y1="256" x2="404" y2="256" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="94" y1="289" x2="404" y2="289" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="94" y1="322" x2="404" y2="322" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="94" y1="116" x2="94" y2="354" stroke="var(--bd-ink)" stroke-width="2.6"/>' +
          '<line x1="94" y1="354" x2="404" y2="354" stroke="var(--bd-ink)" stroke-width="2.6"/>' +
          '<text x="84" y="131" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">16</text>' +
          '<text x="84" y="164" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">15</text>' +
          '<text x="84" y="197" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">14</text>' +
          '<text x="84" y="230" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">13</text>' +
          '<text x="84" y="263" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">12</text>' +
          '<text x="84" y="296" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">11</text>' +
          '<text x="84" y="329" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">10</text>' +
          '<text x="84" y="359" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">0</text>' +
          /* Small ≈ break between 0 and 10 */
          '<path d="M84,336 Q94,329 104,336" fill="none" stroke="var(--bd-orange)" stroke-width="3"/>' +
          '<path d="M84,344 Q94,337 104,344" fill="none" stroke="var(--bd-orange)" stroke-width="3"/>' +
          /* X labels: 112, 202, 292, 382 */
          '<text x="112" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週一</text>' +
          '<text x="202" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週二</text>' +
          '<text x="292" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週三</text>' +
          '<text x="382" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週四</text>' +
          /* East polyline: (112,289) -> (202,256) -> (292,190) -> (382,124) */
          '<polyline points="112,289 202,256 292,190 382,124" fill="none" stroke="var(--bd-orange)" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>' +
          '<circle cx="112" cy="289" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="4"/>' +
          '<circle cx="202" cy="256" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="4"/>' +
          '<circle cx="292" cy="190" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="4"/>' +
          '<circle cx="382" cy="124" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="4"/>' +
          '<text x="128" y="314" font-size="20" font-weight="900" fill="var(--bd-orange)">11</text>' +
          '<text x="358" y="116" text-anchor="end" font-size="20" font-weight="900" fill="var(--bd-orange)">16</text>' +

          /* ---- RIGHT PANEL: 西灣 (1 格 = 10 隻, y: 0..60) ---- */
          '<rect x="450" y="58" width="396" height="332" rx="16" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="3"/>' +
          '<text x="470" y="92" font-size="23" font-weight="900" fill="var(--bd-sky)">西灣（隻）</text>' +
          '<rect x="686" y="68" width="144" height="34" rx="17" fill="var(--bd-sky)"/>' +
          '<text x="758" y="92" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">1 格 ＝ 10 隻</text>' +
          /* West Y axis: 60(124), 50(162), 40(200), 30(238), 20(276), 10(314), 0(354) */
          '<line x1="510" y1="124" x2="820" y2="124" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="510" y1="162" x2="820" y2="162" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="510" y1="200" x2="820" y2="200" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="510" y1="238" x2="820" y2="238" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="510" y1="276" x2="820" y2="276" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="510" y1="314" x2="820" y2="314" stroke="var(--bd-grid)" stroke-width="1.4"/>' +
          '<line x1="510" y1="116" x2="510" y2="354" stroke="var(--bd-ink)" stroke-width="2.6"/>' +
          '<line x1="510" y1="354" x2="820" y2="354" stroke="var(--bd-ink)" stroke-width="2.6"/>' +
          '<text x="500" y="131" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">60</text>' +
          '<text x="500" y="169" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">50</text>' +
          '<text x="500" y="207" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">40</text>' +
          '<text x="500" y="245" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">30</text>' +
          '<text x="500" y="283" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">20</text>' +
          '<text x="500" y="321" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">10</text>' +
          '<text x="500" y="359" text-anchor="end" font-size="18" font-weight="800" fill="var(--bd-ink)">0</text>' +
          '<text x="528" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週一</text>' +
          '<text x="618" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週二</text>' +
          '<text x="708" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週三</text>' +
          '<text x="798" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週四</text>' +
          /* West polyline: (528,314) -> (618,276) -> (708,276) -> (798,200) */
          '<polyline points="528,314 618,276 708,276 798,200" fill="none" stroke="var(--bd-sky)" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>' +
          '<circle cx="528" cy="314" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="4"/>' +
          '<circle cx="618" cy="276" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="4"/>' +
          '<circle cx="708" cy="276" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="4"/>' +
          '<circle cx="798" cy="200" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="4"/>' +
          '<text x="544" y="338" font-size="20" font-weight="900" fill="var(--bd-sky)">10</text>' +
          '<text x="796" y="186" text-anchor="middle" font-size="20" font-weight="900" fill="var(--bd-sky)">40</text>' +

          /* ---- BEAT 3 Solve Reveal: Delta pills + Same-Scale Bottom Comparison Bar! ---- */
          '<g class="b-solve" style="--d:0.06s">' +
            '<rect x="112" y="132" width="184" height="38" rx="19" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="3"/>' +
            '<text x="204" y="158" text-anchor="middle" font-size="20" font-weight="900" fill="var(--bd-orange)">11 ➔ 16 (+5 隻)</text>' +
            '<rect x="528" y="132" width="194" height="38" rx="19" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="3"/>' +
            '<text x="625" y="158" text-anchor="middle" font-size="20" font-weight="900" fill="var(--bd-sky)">10 ➔ 40 (+30 隻)</text>' +
          '</g>' +
          '<g class="b-solve" style="--d:0.20s">' +
            '<rect x="34" y="402" width="812" height="72" rx="16" fill="var(--bd-pill-bg)" stroke="var(--bd-mint)" stroke-width="3"/>' +
            '<text x="54" y="430" font-size="20" font-weight="900" fill="var(--bd-mint)">✨ 用同樣刻度比增加量：</text>' +
            '<text x="54" y="460" font-size="21" font-weight="900" fill="var(--bd-orange)">東灣 +5</text>' +
            '<rect x="148" y="443" width="38" height="20" rx="8" fill="var(--bd-orange)"/>' +
            '<text x="210" y="460" font-size="21" font-weight="900" fill="var(--bd-sky)">西灣 +30</text>' +
            '<rect x="316" y="443" width="228" height="20" rx="8" fill="var(--bd-sky)"/>' +
            '<text x="562" y="461" font-size="23" font-weight="900" fill="var(--bd-mint)">整整多 6 倍！</text>' +
          '</g>' +
        '</svg>'
    },

    /* Scene 5: 慶功點心投票 (從統計表畫長條圖: 海藻凍 14, 小魚乾 18, 紅蘿蔔 10, 蘋果片 6; 總共 48 票!) */
    {
      woodTone: 'fest',
      svg:
        '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="慶功點心投票從統計表畫長條圖">' +
          '<text x="440" y="44" text-anchor="middle" font-size="27" font-weight="900" fill="var(--bd-ink)">慶功點心投票：從統計表畫長條圖</text>' +

          /* ---- LEFT: Crisp Tally/Frequency Table ---- */
          '<rect x="40" y="88" width="258" height="296" rx="16" fill="var(--bd-pill-bg)" stroke="var(--bd-mint)" stroke-width="3"/>' +
          '<rect x="40" y="88" width="258" height="54" rx="14" fill="var(--bd-mint-soft)"/>' +
          '<line x1="40" y1="142" x2="298" y2="142" stroke="var(--bd-mint)" stroke-width="2.5"/>' +
          '<line x1="176" y1="88" x2="176" y2="384" stroke="var(--bd-grid)" stroke-width="2"/>' +
          '<text x="108" y="123" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-ink)">點心</text>' +
          '<text x="237" y="123" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-ink)">票數</text>' +
          /* 4 rows */
          '<line x1="40" y1="202" x2="298" y2="202" stroke="var(--bd-grid)" stroke-width="1.5"/>' +
          '<text x="108" y="182" text-anchor="middle" font-size="22" font-weight="800" fill="var(--bd-ink)">海藻凍</text>' +
          '<text x="237" y="182" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-mint)">14 票</text>' +
          '<line x1="40" y1="262" x2="298" y2="262" stroke="var(--bd-grid)" stroke-width="1.5"/>' +
          '<text x="108" y="242" text-anchor="middle" font-size="22" font-weight="800" fill="var(--bd-ink)">小魚乾</text>' +
          '<text x="237" y="242" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-sky)">18 票</text>' +
          '<line x1="40" y1="322" x2="298" y2="322" stroke="var(--bd-grid)" stroke-width="1.5"/>' +
          '<text x="108" y="302" text-anchor="middle" font-size="22" font-weight="800" fill="var(--bd-ink)">紅蘿蔔</text>' +
          '<text x="237" y="302" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-orange)">10 票</text>' +
          '<text x="108" y="362" text-anchor="middle" font-size="22" font-weight="800" fill="var(--bd-ink)">蘋果片</text>' +
          '<text x="237" y="362" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-rose)">6 票</text>' +
          /* Arrow from table to chart */
          '<text x="322" y="246" text-anchor="middle" font-size="30" font-weight="900" fill="var(--bd-sky)">➔</text>' +

          /* ---- RIGHT: Bar Chart Coordinate Grid (0..20 by 2) ---- */
          buildYGrid(402, 838, 378, 98, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20], '(票)', 390) +
          '<text x="462" y="408" text-anchor="middle" font-size="21" font-weight="900" fill="var(--bd-ink)">海藻凍</text>' +
          '<text x="564" y="408" text-anchor="middle" font-size="21" font-weight="900" fill="var(--bd-ink)">小魚乾</text>' +
          '<text x="666" y="408" text-anchor="middle" font-size="21" font-weight="900" fill="var(--bd-ink)">紅蘿蔔</text>' +
          '<text x="768" y="408" text-anchor="middle" font-size="21" font-weight="900" fill="var(--bd-ink)">蘋果片</text>' +
          '<text class="b-pre" x="620" y="244" text-anchor="middle" font-size="26" font-weight="900" fill="var(--bd-muted)">按 → 依票數畫出 4 根長條！</text>' +

          /* ---- BEAT 3 Solve Reveal: Bars grow smoothly upward (14px per vote!) ---- */
          /* 14 -> y=182 h=196; 18 -> y=126 h=252; 10 -> y=238 h=140; 6 -> y=294 h=84 */
          '<g class="b-solve b-grow" style="--d:0.04s">' +
            '<rect x="430" y="182" width="64" height="196" rx="8" fill="var(--bd-mint)"/>' +
            '<text x="462" y="172" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-mint)">14</text>' +
          '</g>' +
          '<g class="b-solve b-grow" style="--d:0.12s">' +
            '<rect x="532" y="126" width="64" height="252" rx="8" fill="var(--bd-sky)"/>' +
            '<text x="564" y="116" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-sky)">18</text>' +
          '</g>' +
          '<g class="b-solve b-grow" style="--d:0.20s">' +
            '<rect x="634" y="238" width="64" height="140" rx="8" fill="var(--bd-orange)"/>' +
            '<text x="666" y="228" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-orange)">10</text>' +
          '</g>' +
          '<g class="b-solve b-grow" style="--d:0.28s">' +
            '<rect x="736" y="294" width="64" height="84" rx="8" fill="var(--bd-rose)"/>' +
            '<text x="768" y="284" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-rose)">6</text>' +
          '</g>' +
          '<g class="b-solve" style="--d:0.34s">' +
            '<rect x="118" y="426" width="644" height="48" rx="24" fill="var(--bd-pill-bg)" stroke="var(--bd-mint)" stroke-width="3.2"/>' +
            '<text x="440" y="458" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-mint)">🎉 畫好囉！全部共 14 ＋ 18 ＋ 10 ＋ 6 ＝ 48 票！</text>' +
          '</g>' +
        '</svg>'
    }
  ];

  let cssInjected = false;
  function ensureStyles() {
    if (cssInjected) return;
    cssInjected = true;
    const style = document.createElement('style');
    style.id = 'mathChartsBoardStyles';
    style.textContent =
      '.st-board-layer{--bd-frame-a:#dfaf76;--bd-frame-b:#a36e3b;--bd-paper-a:#fffdf8;--bd-paper-b:#f5f9fc;--bd-grid:rgba(100,116,139,0.24);--bd-ink:#1e293b;--bd-muted:#64748b;--bd-rose:#f43f5e;--bd-sky:#0ea5e9;--bd-mint:#0d9488;--bd-mint-soft:rgba(13,148,136,0.14);--bd-amber:#d97706;--bd-orange:#f97316;--bd-violet:#818cf8;--bd-red:#dc2626;--bd-pill-bg:#ffffff;position:absolute;inset:0;z-index:5;padding:13px 18px;display:flex;align-items:center;justify-content:center;overflow:hidden;opacity:0;transform:scale(0.97);pointer-events:none;transition:opacity 0.30s cubic-bezier(0.22,1,0.36,1),transform 0.34s cubic-bezier(0.22,1,0.36,1);}' +
      '.st-board-layer[data-wood="clinic"]{--bd-frame-a:#9ecbb8;--bd-frame-b:#5f9482;--bd-paper-a:#fffefb;--bd-paper-b:#f2faf6;}' +
      '.st-board-layer[data-wood="reef"]{--bd-frame-a:#92c0d2;--bd-frame-b:#4f8198;--bd-paper-a:#fcfeff;--bd-paper-b:#edf7fb;}' +
      '.st-board-layer[data-wood="bay"]{--bd-frame-a:#8db6d8;--bd-frame-b:#486f96;--bd-paper-a:#fbfdff;--bd-paper-b:#eef5fd;}' +
      '.st-board-layer[data-wood="fest"]{--bd-frame-a:#e5b293;--bd-frame-b:#b07152;--bd-paper-a:#fffdf9;--bd-paper-b:#fdf4ec;}' +
      '.st-board-layer.active{opacity:1;transform:scale(1);pointer-events:auto;}' +
      '.st-board-backdrop{position:absolute;inset:-14px;background-size:cover;background-position:center;filter:blur(5px) saturate(1.16) brightness(0.96);transform:scale(1.04);z-index:0;pointer-events:none;}' +
      '.st-board-backdrop::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(255,252,245,0.12) 0%,rgba(15,30,45,0.24) 100%);}' +
      '.st-board-easel{position:relative;z-index:2;width:100%;height:100%;padding:7px;border-radius:16px;background:repeating-linear-gradient(96deg,rgba(255,255,255,0.08) 0px,rgba(255,255,255,0.08) 3px,rgba(45,35,20,0.06) 3px,rgba(45,35,20,0.06) 9px),linear-gradient(135deg,var(--bd-frame-a) 0%,var(--bd-frame-b) 100%);box-shadow:0 12px 30px rgba(15,28,42,0.32),inset 0 1.5px 0 rgba(255,255,255,0.45),inset 0 -2px 0 rgba(35,30,20,0.26);}' +
      '.st-board-surface{position:relative;width:100%;height:100%;border-radius:11px;background:radial-gradient(circle at 18% 16%,rgba(255,255,255,0.75) 0%,transparent 56%),linear-gradient(160deg,var(--bd-paper-a) 0%,var(--bd-paper-b) 100%);box-shadow:inset 0 2px 12px rgba(30,55,75,0.09),inset 0 0 0 1.5px color-mix(in srgb,var(--bd-frame-b) 26%,transparent);overflow:hidden;display:flex;align-items:center;justify-content:center;}' +
      '.st-board-decor{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;}' +
      '.st-board-canvas{position:relative;z-index:3;width:100%;height:100%;display:flex;align-items:center;justify-content:center;}' +
      '.st-board-canvas svg{width:100%;height:100%;display:block;font-family:"PingFang TC","Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif;}' +
      '.st-board-layer .b-solve{opacity:0;transform:translateY(6px);transition:opacity 0.34s ease var(--d,0s),transform 0.42s cubic-bezier(0.34,1.56,0.64,1) var(--d,0s);}' +
      '.st-board-layer.solved .b-solve{opacity:1;transform:translateY(0);}' +
      '.st-board-layer .b-pre{opacity:1;transition:opacity 0.24s ease;}' +
      '.st-board-layer.solved .b-pre{opacity:0;pointer-events:none;}' +
      '.st-board-toggle{position:absolute;top:24px;right:30px;z-index:8;display:none;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;border:1.5px solid rgba(15,23,42,0.16);background:rgba(255,253,248,0.92);color:#1e293b;font-size:0.72rem;font-weight:900;cursor:pointer;box-shadow:0 4px 12px rgba(15,23,42,0.14);transition:transform 0.14s ease,background 0.14s ease;}' +
      '.st-board-toggle.show{display:inline-flex;}' +
      '.st-board-toggle:hover{transform:translateY(-1px);background:#ffffff;}' +
      '[data-theme="dark"] .st-board-layer{--bd-frame-a:#8e6842;--bd-frame-b:#52381f;--bd-paper-a:#132136;--bd-paper-b:#0c1728;--bd-grid:rgba(148,163,184,0.22);--bd-ink:#f1f5f9;--bd-muted:#94a3b8;--bd-rose:#fb7185;--bd-sky:#38bdf8;--bd-mint:#2dd4bf;--bd-mint-soft:rgba(45,212,191,0.18);--bd-amber:#fbbf24;--bd-orange:#fb923c;--bd-violet:#a5b4fc;--bd-red:#f87171;--bd-pill-bg:#182b44;}' +
      '[data-theme="dark"] .st-board-layer[data-wood="clinic"]{--bd-frame-a:#4c7d6d;--bd-frame-b:#2c4d43;--bd-paper-a:#112427;--bd-paper-b:#0b181b;}' +
      '[data-theme="dark"] .st-board-layer[data-wood="reef"]{--bd-frame-a:#49758d;--bd-frame-b:#284658;--bd-paper-a:#102236;--bd-paper-b:#0a1726;}' +
      '[data-theme="dark"] .st-board-layer[data-wood="bay"]{--bd-frame-a:#4b7399;--bd-frame-b:#294461;--bd-paper-a:#112038;--bd-paper-b:#0b1526;}' +
      '[data-theme="dark"] .st-board-backdrop{filter:blur(5px) saturate(1.08) brightness(0.45);}' +
      '[data-theme="dark"] .st-board-surface{background:radial-gradient(circle at 20% 16%,rgba(148,163,184,0.08) 0%,transparent 56%),linear-gradient(160deg,var(--bd-paper-a) 0%,var(--bd-paper-b) 100%);}' +
      '[data-theme="dark"] .st-board-toggle{background:rgba(16,32,54,0.90);color:#f1f5f9;border-color:rgba(148,163,184,0.36);}' +
      '@media (max-width:759px){.st-board-layer{padding:6px 8px;}.st-board-easel{padding:4px;border-radius:12px;}.st-board-surface{border-radius:8px;}.st-board-toggle{top:13px;right:16px;padding:2px 7px;font-size:0.64rem;}}' +
      '@media (prefers-reduced-motion:reduce){.st-board-layer,.st-board-layer .b-solve,.st-board-layer .b-pre{transition:none !important;}}';
    document.head.appendChild(style);
  }

  let layerEl = null;
  let toggleEl = null;
  let renderedIdx = -1;
  let override = null; // null | 'scene' | 'board'
  let lastCtx = null;

  function ensureNodes(stageFrame) {
    ensureStyles();
    if (!layerEl) {
      layerEl = document.createElement('div');
      layerEl.className = 'st-board-layer';
      layerEl.setAttribute('aria-hidden', 'true');
      stageFrame.appendChild(layerEl);
    }
    if (!toggleEl) {
      toggleEl = document.createElement('button');
      toggleEl.type = 'button';
      toggleEl.className = 'st-board-toggle';
      toggleEl.addEventListener('click', function (e) {
        e.stopPropagation();
        if (!lastCtx) return;
        const currentlyBoard = layerEl && layerEl.classList.contains('active');
        override = currentlyBoard ? 'scene' : 'board';
        sync(lastCtx.stageFrame, lastCtx.sc, lastCtx.sceneIdx, lastCtx.beat, lastCtx.steppedFromBeat2, lastCtx.onPauseVideo, lastCtx.onResumeVideo);
        toggleEl.blur();
      });
      stageFrame.appendChild(toggleEl);
    }
  }

  function hide() {
    if (layerEl) {
      layerEl.classList.remove('active', 'solved');
      layerEl.setAttribute('aria-hidden', 'true');
    }
    if (toggleEl) toggleEl.classList.remove('show');
    override = null;
  }

  function sync(stageFrame, sc, sceneIdx, beat, steppedFromBeat2, onPauseVideo, onResumeVideo) {
    const bd = BOARDS[sceneIdx];
    if (!stageFrame || !bd) {
      hide();
      return false;
    }
    const sceneChanged = renderedIdx !== sceneIdx;
    if (sceneChanged) override = null;
    lastCtx = { stageFrame: stageFrame, sc: sc, sceneIdx: sceneIdx, beat: beat, steppedFromBeat2: steppedFromBeat2, onPauseVideo: onPauseVideo, onResumeVideo: onResumeVideo };
    ensureNodes(stageFrame);

    if (sceneChanged) {
      renderedIdx = sceneIdx;
      const tone = bd.woodTone || 'beach';
      const decorHtml = DECOR[tone] || DECOR.beach;
      const bgUrl = (sc && sc.img) ? sc.img : '';
      layerEl.dataset.wood = tone;
      layerEl.classList.remove('solved');
      layerEl.innerHTML =
        (bgUrl ? '<div class="st-board-backdrop" style="background-image:url(\'' + bgUrl + '\')" aria-hidden="true"></div>' : '') +
        '<div class="st-board-easel">' +
          '<div class="st-board-surface">' +
            decorHtml +
            '<div class="st-board-canvas">' + bd.svg + '</div>' +
          '</div>' +
        '</div>';
    }

    const showBoardNow = beat >= 2 && override !== 'scene';
    if (beat >= 2) {
      toggleEl.classList.add('show');
      toggleEl.textContent = showBoardNow ? '🎨 看全景' : '📐 看大白板';
      toggleEl.title = showBoardNow ? '切回繪本全景畫面' : '切回滿版高清統計圖表白板';
    } else {
      toggleEl.classList.remove('show');
    }

    if (showBoardNow) {
      layerEl.classList.add('active');
      layerEl.setAttribute('aria-hidden', 'false');
      if (beat >= 3) {
        if (steppedFromBeat2 && !layerEl.classList.contains('solved')) {
          requestAnimationFrame(function () {
            if (layerEl && lastCtx && lastCtx.sceneIdx === sceneIdx && lastCtx.beat >= 3) {
              layerEl.classList.add('solved');
            }
          });
        } else {
          layerEl.classList.add('solved');
        }
      } else {
        layerEl.classList.remove('solved');
      }
      if (typeof onPauseVideo === 'function') onPauseVideo();
      return true;
    } else {
      layerEl.classList.remove('active');
      layerEl.setAttribute('aria-hidden', 'true');
      if (typeof onResumeVideo === 'function') onResumeVideo();
      return false;
    }
  }

  global.MathChartsBoard = { sync: sync, hide: hide };
})(window);
