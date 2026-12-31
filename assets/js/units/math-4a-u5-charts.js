/* ==========================================================================
   Declarative Unit Manifest (Layer 3):
   數學四上・第 5 單元（統計圖：長條圖、並列長條圖、省略符號、折線圖、報讀與繪製）
   《厄鬼椪、蓋歐卡與藍莓海洋觀測站》
   Pure data manifest — zero DOM manipulation or runtime control flow!
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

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

  /* ---- Scheme A: Full-Width Crisp Vector Chart Whiteboards (5 Stations) ---- */
  const BOARDS = [
    /* Scene 1: 單一長條圖 (1 格 = 2 隻: 綠蠵龜 18, 小水獺 10, 小企鵝 12, 小海豹 4) */
    {
      woodTone: 'beach',
      toggleTitleBoard: '切回滿版高清統計圖表白板',
      svg:
        '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="藍莓海濱今日健檢小動物長條圖">' +
          '<text x="440" y="46" text-anchor="middle" font-size="28" font-weight="900" fill="var(--bd-ink)">藍莓海濱今日健檢小動物</text>' +
          buildYGrid(134, 720, 424, 100, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18], '(隻)', 120) +
          '<rect x="176" y="100" width="84" height="324" rx="8" fill="var(--bd-mint)"/>' +
          '<text x="218" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">綠蠵龜</text>' +
          '<rect x="314" y="244" width="84" height="180" rx="8" fill="var(--bd-sky)" opacity="0.62"/>' +
          '<text x="356" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-muted)">小水獺</text>' +
          '<rect x="452" y="208" width="84" height="216" rx="8" fill="var(--bd-violet)" opacity="0.62"/>' +
          '<text x="494" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-muted)">小企鵝</text>' +
          '<rect x="590" y="352" width="84" height="72" rx="8" fill="var(--bd-orange)"/>' +
          '<text x="632" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">小海豹</text>' +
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
    /* Scene 2: 並列長條圖 (1 格 = 5 份: 上午 vs 下午; 海藻凍 15/10, 小魚乾 5/30, 紅蘿蔔 20/15) */
    {
      woodTone: 'clinic',
      toggleTitleBoard: '切回滿版高清統計圖表白板',
      svg:
        '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="海濱診療室點心領取份數並列長條圖">' +
          '<text x="276" y="46" text-anchor="middle" font-size="27" font-weight="900" fill="var(--bd-ink)">海濱診療室點心領取份數</text>' +
          '<rect x="470" y="18" width="212" height="40" rx="14" fill="var(--bd-pill-bg)" stroke="var(--bd-grid)" stroke-width="2"/>' +
          '<rect x="486" y="28" width="20" height="20" rx="5" fill="var(--bd-orange)"/>' +
          '<text x="514" y="46" font-size="22" font-weight="900" fill="var(--bd-ink)">上午</text>' +
          '<rect x="586" y="28" width="20" height="20" rx="5" fill="var(--bd-sky)"/>' +
          '<text x="614" y="46" font-size="22" font-weight="900" fill="var(--bd-ink)">下午</text>' +
          buildYGrid(134, 804, 424, 102, [0, 5, 10, 15, 20, 25, 30, 35], '(份)', 120) +
          '<rect x="190" y="286" width="60" height="138" rx="7" fill="var(--bd-orange)" opacity="0.46"/>' +
          '<rect x="256" y="332" width="60" height="92" rx="7" fill="var(--bd-sky)" opacity="0.46"/>' +
          '<text x="253" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-muted)">海藻凍</text>' +
          '<rect x="410" y="378" width="60" height="46" rx="7" fill="var(--bd-orange)" stroke="var(--bd-red)" stroke-width="2.5"/>' +
          '<rect x="476" y="148" width="60" height="276" rx="7" fill="var(--bd-sky)" stroke="var(--bd-sky)" stroke-width="2.5"/>' +
          '<text x="473" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-ink)">小魚乾</text>' +
          '<rect x="630" y="240" width="60" height="184" rx="7" fill="var(--bd-orange)" opacity="0.46"/>' +
          '<rect x="696" y="286" width="60" height="138" rx="7" fill="var(--bd-sky)" opacity="0.46"/>' +
          '<text x="693" y="462" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-muted)">紅蘿蔔</text>' +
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
    /* Scene 3: 省略符號 〰 視覺陷阱 (Beat 2 = 省略版 -> Beat 3 = 展開 0~20 真相) */
    {
      woodTone: 'reef',
      toggleTitleBoard: '切回滿版高清統計圖表白板',
      svg:
        '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="三個礁岩區的海星數量省略符號展開對照圖">' +
          '<g class="b-pre">' +
            '<text x="440" y="48" text-anchor="middle" font-size="28" font-weight="900" fill="var(--bd-ink)">三個礁岩區的海星數量（有省略符號 ≈）</text>' +
            '<text x="148" y="88" text-anchor="end" font-size="20" font-weight="900" fill="var(--bd-muted)">(隻)</text>' +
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
            '<path d="M148,370 Q155,362 162,370 T176,370" fill="none" stroke="var(--bd-red)" stroke-width="4" stroke-linecap="round"/>' +
            '<path d="M148,386 Q155,378 162,386 T176,386" fill="none" stroke="var(--bd-red)" stroke-width="4" stroke-linecap="round"/>' +
            '<text x="136" y="385" text-anchor="end" font-size="21" font-weight="900" fill="var(--bd-red)">省略</text>' +
            '<rect x="218" y="280" width="96" height="142" rx="8" fill="var(--bd-rose)"/>' +
            '<rect x="398" y="164" width="96" height="258" rx="8" fill="var(--bd-sky)"/>' +
            '<rect x="578" y="222" width="96" height="200" rx="8" fill="var(--bd-mint)"/>' +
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
          '<g class="b-solve" style="--d:0.04s">' +
            '<text x="440" y="48" text-anchor="middle" font-size="27" font-weight="900" fill="var(--bd-mint)">✨ 把 0～20 展開！原來兩區高度很接近！</text>' +
            buildYGrid(124, 594, 424, 102, [0, 4, 8, 12, 16, 20, 24, 28], '(隻)', 110) +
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
      toggleTitleBoard: '切回滿版高清統計圖表白板',
      svg:
        '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="東灣與西灣小海龜隻數雙折線圖刻度對照">' +
          '<text x="440" y="42" text-anchor="middle" font-size="26" font-weight="900" fill="var(--bd-ink)">兩座海灣・星期一到星期四小海龜隻數</text>' +
          '<rect x="34" y="58" width="396" height="332" rx="16" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="3"/>' +
          '<text x="54" y="92" font-size="23" font-weight="900" fill="var(--bd-orange)">東灣（隻）</text>' +
          '<rect x="278" y="68" width="136" height="34" rx="17" fill="var(--bd-orange)"/>' +
          '<text x="346" y="92" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">1 格 ＝ 1 隻</text>' +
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
          '<path d="M84,336 Q94,329 104,336" fill="none" stroke="var(--bd-orange)" stroke-width="3"/>' +
          '<path d="M84,344 Q94,337 104,344" fill="none" stroke="var(--bd-orange)" stroke-width="3"/>' +
          '<text x="112" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週一</text>' +
          '<text x="202" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週二</text>' +
          '<text x="292" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週三</text>' +
          '<text x="382" y="378" text-anchor="middle" font-size="18" font-weight="800" fill="var(--bd-ink)">週四</text>' +
          '<polyline points="112,289 202,256 292,190 382,124" fill="none" stroke="var(--bd-orange)" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>' +
          '<circle cx="112" cy="289" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="4"/>' +
          '<circle cx="202" cy="256" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="4"/>' +
          '<circle cx="292" cy="190" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="4"/>' +
          '<circle cx="382" cy="124" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="4"/>' +
          '<text x="128" y="314" font-size="20" font-weight="900" fill="var(--bd-orange)">11</text>' +
          '<text x="358" y="116" text-anchor="end" font-size="20" font-weight="900" fill="var(--bd-orange)">16</text>' +
          '<rect x="450" y="58" width="396" height="332" rx="16" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="3"/>' +
          '<text x="470" y="92" font-size="23" font-weight="900" fill="var(--bd-sky)">西灣（隻）</text>' +
          '<rect x="686" y="68" width="144" height="34" rx="17" fill="var(--bd-sky)"/>' +
          '<text x="758" y="92" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">1 格 ＝ 10 隻</text>' +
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
          '<polyline points="528,314 618,276 708,276 798,200" fill="none" stroke="var(--bd-sky)" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>' +
          '<circle cx="528" cy="314" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="4"/>' +
          '<circle cx="618" cy="276" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="4"/>' +
          '<circle cx="708" cy="276" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="4"/>' +
          '<circle cx="798" cy="200" r="7.5" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="4"/>' +
          '<text x="544" y="338" font-size="20" font-weight="900" fill="var(--bd-sky)">10</text>' +
          '<text x="796" y="186" text-anchor="middle" font-size="20" font-weight="900" fill="var(--bd-sky)">40</text>' +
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
      toggleTitleBoard: '切回滿版高清統計圖表白板',
      svg:
        '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="慶功點心投票從統計表畫長條圖">' +
          '<text x="440" y="44" text-anchor="middle" font-size="27" font-weight="900" fill="var(--bd-ink)">慶功點心投票：從統計表畫長條圖</text>' +
          '<rect x="40" y="88" width="258" height="296" rx="16" fill="var(--bd-pill-bg)" stroke="var(--bd-mint)" stroke-width="3"/>' +
          '<rect x="40" y="88" width="258" height="54" rx="14" fill="var(--bd-mint-soft)"/>' +
          '<line x1="40" y1="142" x2="298" y2="142" stroke="var(--bd-mint)" stroke-width="2.5"/>' +
          '<line x1="176" y1="88" x2="176" y2="384" stroke="var(--bd-grid)" stroke-width="2"/>' +
          '<text x="108" y="123" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-ink)">點心</text>' +
          '<text x="237" y="123" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-ink)">票數</text>' +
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
          '<text x="322" y="246" text-anchor="middle" font-size="30" font-weight="900" fill="var(--bd-sky)">➔</text>' +
          buildYGrid(402, 838, 378, 98, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20], '(票)', 390) +
          '<text x="462" y="408" text-anchor="middle" font-size="21" font-weight="900" fill="var(--bd-ink)">海藻凍</text>' +
          '<text x="564" y="408" text-anchor="middle" font-size="21" font-weight="900" fill="var(--bd-ink)">小魚乾</text>' +
          '<text x="666" y="408" text-anchor="middle" font-size="21" font-weight="900" fill="var(--bd-ink)">紅蘿蔔</text>' +
          '<text x="768" y="408" text-anchor="middle" font-size="21" font-weight="900" fill="var(--bd-ink)">蘋果片</text>' +
          '<text class="b-pre" x="620" y="244" text-anchor="middle" font-size="26" font-weight="900" fill="var(--bd-muted)">按 → 依票數畫出 4 根長條！</text>' +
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

  SH.units = SH.units || {};
  SH.units.mathCharts = {
    meta: {
      unitKey: 'el_unit_math_charts_v1',
      schemaVer: 2,
      quizVer: 1,
      epChip: '🌟 星光獸醫旅團・第 5 話',
      title: '📊 厄鬼椪、蓋歐卡與藍莓海洋觀測站',
      subtitle: '藍莓海濱・診療點心吧・淺海棧橋',
      quizTitle: '🌊 藍莓海洋觀測任務',
      quizNavLabel: '🌊 觀測任務',
      retryWord: '換個數字',
      themeColor: { light: '#f3fbff', dark: '#091524' },
      partners: [
        { name: '厄鬼椪', avatar: 'assets/avatar-ogerpon.jpg' },
        { name: '蓋歐卡', avatar: 'assets/avatar-kyogre.jpg' },
        { name: '快龍', avatar: 'assets/avatar-dragonite.jpg' }
      ]
    },

    avatars: {
      mei: {
        name: '💜 小語', img: 'assets/avatar-xiaomei.jpg', align: 'left',
        ring: '#ec4899', tagBg: '#fce7f3', tagInk: '#9d174d', bubbleBg: '#fff5fa', bubbleBorder: '#f9a8d4'
      },
      ogerpon: {
        name: '🍃 厄鬼椪', img: 'assets/avatar-ogerpon.jpg', align: 'right',
        ring: '#0d9488', tagBg: '#ccfbf1', tagInk: '#115e59', bubbleBg: '#f0fdfa', bubbleBorder: '#5eead4'
      },
      ogerponW: {
        name: '💧 厄鬼椪', img: 'assets/avatar-ogerpon-wellspring.jpg', align: 'left',
        ring: '#0284c7', tagBg: '#e0f2fe', tagInk: '#075985', bubbleBg: '#f0f9ff', bubbleBorder: '#7dd3fc'
      },
      dragonite: {
        name: '🧡 快龍', img: 'assets/avatar-dragonite.jpg', align: 'right',
        ring: '#ea580c', tagBg: '#ffedd5', tagInk: '#9a3412', bubbleBg: '#fff7ed', bubbleBorder: '#fdba74'
      },
      kyogre: {
        name: '🌊 蓋歐卡', img: 'assets/avatar-kyogre.jpg', align: 'right',
        ring: '#0284c7', tagBg: '#e0f2fe', tagInk: '#075985', bubbleBg: '#f0f9ff', bubbleBorder: '#7dd3fc'
      }
    },

    compVidMap: {
      'assets/chart-story-1-bar.jpg': 'assets/anim/chart-s1-after-loop.mp4',
      'assets/chart-story-2-grouped.jpg': 'assets/anim/chart-s2-after-loop.mp4',
      'assets/chart-story-3-break.jpg': 'assets/anim/chart-s3-after-loop.mp4',
      'assets/chart-story-4-line.jpg': 'assets/anim/chart-s4-after-loop.mp4',
      'assets/chart-story-5-make.jpg': 'assets/anim/chart-s5-after-loop.mp4'
    },

    scenes: [
      {
        navLabel: '🐢 1. 海濱接待：一格代表幾隻？',
        title: '第 1 站・海濱接待坪：長條圖刻度（一格代表 2 隻！）',
        img: 'assets/chart-story-1-before.jpg',
        imgAfter: 'assets/chart-story-1-after.jpg',
        vidBeforeLoop: 'assets/anim/chart-s1-before-loop.mp4',
        vidTrans: 'assets/anim/chart-s1-trans.mp4',
        vidAfterLoop: 'assets/anim/chart-s1-after-loop.mp4',
        board: BOARDS[0],
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「從密阿雷市飛到藍莓學園海濱生態巨蛋囉！厄鬼椪，我們先看今天要健檢的小動物長條圖——最高的 <span class="hl-a">綠蠵龜</span> 畫到 9 格、最矮的 <span class="hl-c">小海豹</span> 畫到 2 格！」' },
              { who: 'ogerpon', text: '「波尼！綠蠵龜比小海豹高出 7 格耶——可是左邊直直那條線（縱軸）寫著 0、2、4、6……每小格代表 2 隻！這兩種小動物到底相差幾隻呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把觀測板上的圖照成數學算式',
            headChip: '第 5 話・第 1 / 5 站',
            nextLabel: '③ 算一算＋看刻度揭曉 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '最高柱子「<span class="hl-a">綠蠵龜</span>」對齊縱軸刻度（9 格）', math: '18 隻' },
              { who: 'ogerpon', tone: 'tone-b', life: '最矮柱子「<span class="hl-c">小海豹</span>」對齊縱軸刻度（2 格）', math: '4 隻' },
              { who: 'mei', tone: 'tone-c', life: '想知道最多和最少相差幾隻？', math: '18 − 4 ＝ ？' }
            ],
            why: '💡 <strong>為什麼不能直接數「多 7 格」就答 7 隻？</strong>因為這張圖<strong>每小格代表 2 隻</strong>！看長條圖的第一步，一定要先往左邊確認縱軸每小格是多少！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 觀測板揭曉！對照上方統計圖看算式怎麼算',
            headChip: '第 5 話・第 1 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '最高柱子「<span class="hl-a">綠蠵龜</span>」對齊縱軸刻度（9 格）', math: '18 隻' },
              { who: 'ogerpon', tone: 'tone-b', life: '最矮柱子「<span class="hl-c">小海豹</span>」對齊縱軸刻度（2 格）', math: '4 隻' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看回觀測板：差 <strong>7 格</strong>，每格 2 隻共差 <strong>14 隻</strong>', math: '18 − 4 ＝ <strong style="color:var(--ok);font-size:1.12rem;">14</strong>（隻）' }
            ],
            aha: '「喔～原來看長條圖絕不能只數格子！這張圖一格代表 2 隻，對齊縱軸刻度一算，18 − 4 ＝ 14 隻超清楚！」'
          }
        ]
      },
      {
        navLabel: '🐟 2. 點心吧台：並列長條圖',
        title: '第 2 站・海濱點心吧台：並列長條圖與圖例（一格代表 5 份！）',
        img: 'assets/chart-story-2-before.jpg',
        imgAfter: 'assets/chart-story-2-after.jpg',
        vidBeforeLoop: 'assets/anim/chart-s2-before-loop.mp4',
        vidTrans: 'assets/anim/chart-s2-trans.mp4',
        vidAfterLoop: 'assets/anim/chart-s2-after-loop.mp4',
        board: BOARDS[1],
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'dragonite', text: '「小語獸醫，我剛把上午和下午的動物點心都送完囉！看牆上的並列長條圖：每種點心都有 <span class="hl-c">暖橘（上午）</span> 和 <span class="hl-b">水藍（下午）</span> 兩根柱子！」' },
              { who: 'mei', text: '「哇，小水獺最愛的<strong>小魚乾</strong>上午只有 1 格、下午衝到 6 格！而且這張圖的縱軸換成<strong>每小格代表 5 份</strong>了——小魚乾下午比上午多領了幾份呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把觀測板上的圖照成數學算式',
            headChip: '第 5 話・第 2 / 5 站',
            nextLabel: '③ 算一算＋看雙柱對照 (→) ▶',
            rows: [
              { who: 'dragonite', tone: 'tone-b', life: '看圖例水藍：小魚乾「<span class="hl-b">下午</span>」對齊刻度（6 格）', math: '30 份' },
              { who: 'mei', tone: 'tone-a', life: '看圖例暖橘：小魚乾「<span class="hl-c">上午</span>」對齊刻度（1 格）', math: '5 份' },
              { who: 'mei', tone: 'tone-c', life: '小魚乾下午比上午多領了幾份？', math: '30 − 5 ＝ ？' }
            ],
            why: '💡 <strong>看並列長條圖的兩大步驟：</strong>先看右上角「圖例」分清楚兩種顏色，再看縱軸刻度（這張圖改成每格 5 份囉！），才不會看錯柱子或算錯份數！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 觀測板揭曉！對照上方統計圖看算式怎麼算',
            headChip: '第 5 話・第 2 / 5 站',
            rows: [
              { who: 'dragonite', tone: 'tone-b', life: '看圖例水藍：小魚乾「<span class="hl-b">下午</span>」對齊刻度（6 格）', math: '30 份' },
              { who: 'mei', tone: 'tone-a', life: '看圖例暖橘：小魚乾「<span class="hl-c">上午</span>」對齊刻度（1 格）', math: '5 份' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 看回觀測板：小魚乾下午 <strong>30 份</strong>、上午 <strong>5 份</strong>', math: '30 − 5 ＝ <strong style="color:var(--ok);font-size:1.12rem;">25</strong>（份）' }
            ],
            aha: '「懂了！並列長條圖先認圖例顏色，再看縱軸一格是 5 份，就能輕鬆把下午 30 份減上午 5 份算出 25 份！」'
          }
        ]
      },
      {
        navLabel: '🌊 3. 淺海棧橋：省略符號陷阱',
        title: '第 3 站・淺海觀測棧橋：省略符號「〰」的視覺陷阱！',
        img: 'assets/chart-story-3-before.jpg',
        imgAfter: 'assets/chart-story-3-after.jpg',
        vidBeforeLoop: 'assets/anim/chart-s3-before-loop.mp4',
        vidTrans: 'assets/anim/chart-s3-trans.mp4',
        vidAfterLoop: 'assets/anim/chart-s3-after-loop.mp4',
        board: BOARDS[2],
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'ogerponW', text: '「波尼！我換上藍色水井面具來看海星統計圖啦！哇——<span class="hl-b">淺灘區</span>的柱子看起來是<span class="hl-c">珊瑚區</span>的 <strong>3 倍高</strong>，難道海星有 3 倍那麼多嗎？！」' },
              { who: 'kyogre', text: '「哈哈，別被左下角那個波浪『省略符號』騙囉！它只是把 0 到 20 先摺起來省空間——對齊刻度算算看，淺灘區其實只比珊瑚區多幾隻海星呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把觀測板上的圖照成數學算式',
            headChip: '第 5 話・第 3 / 5 站',
            nextLabel: '③ 展開 0～20 看真相 (→) ▶',
            rows: [
              { who: 'kyogre', tone: 'tone-b', life: '<span class="hl-b">淺灘區</span>海星數量（對齊縱軸刻度）', math: '26 隻' },
              { who: 'ogerponW', tone: 'tone-a', life: '<span class="hl-c">珊瑚區</span>海星數量（對齊縱軸刻度）', math: '22 隻' },
              { who: 'mei', tone: 'tone-c', life: '淺灘區實際上只比珊瑚區多幾隻？', math: '26 − 22 ＝ ？' }
            ],
            why: '💡 <strong>為什麼要畫省略符號（〰）？</strong>因為三區海星都在 22～26 之間，把下面 0～20 摺起來比較容易看清上方差距——但千萬不能只看柱子長短就猜倍數！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 觀測板揭曉！對照上方統計圖看算式怎麼算',
            headChip: '第 5 話・第 3 / 5 站',
            rows: [
              { who: 'kyogre', tone: 'tone-b', life: '<span class="hl-b">淺灘區</span>海星數量（對齊縱軸刻度）', math: '26 隻' },
              { who: 'ogerponW', tone: 'tone-a', life: '<span class="hl-c">珊瑚區</span>海星數量（對齊縱軸刻度）', math: '22 隻' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 把 0～20 展開一看：22 和 26 高度超近，只差 <strong>4 隻</strong>！', math: '26 − 22 ＝ <strong style="color:var(--ok);font-size:1.12rem;">4</strong>（隻）' }
            ],
            aha: '「哇～把 0 到 20 展開後一眼就看破了！26 和 22 其實只差 4 隻、根本不是 3 倍，以後看到省略符號絕對不會上當！」'
          }
        ]
      },
      {
        navLabel: '📈 4. 洋流觀測：折線圖比陡峭',
        title: '第 4 站・晴空洋流觀測臺：折線圖趨勢 ＆ 線越陡就越多嗎？',
        img: 'assets/chart-story-4-before.jpg',
        imgAfter: 'assets/chart-story-4-after.jpg',
        vidBeforeLoop: 'assets/anim/chart-s4-before-loop.mp4',
        vidTrans: 'assets/anim/chart-s4-trans.mp4',
        vidAfterLoop: 'assets/anim/chart-s4-after-loop.mp4',
        board: BOARDS[3],
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「登上觀測臺看星期一到星期四的折線圖！左邊 <span class="hl-c">東灣</span> 的線一路衝上去 5 格看起來超陡，右邊 <span class="hl-b">西灣</span> 週二到週三平平的、整體只爬了 3 格！」' },
              { who: 'dragonite', text: '「等一下小語！快看看兩張圖的縱軸刻度——東灣每小格是 <strong>1 隻</strong>，西灣每小格竟然是 <strong>10 隻</strong>！這四天到底哪座海灣增加比較多、<strong>多增加了幾隻</strong>呢？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把觀測板上的圖照成數學算式',
            headChip: '第 5 話・第 4 / 5 站',
            nextLabel: '③ 統一刻度比一比 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '<span class="hl-c">東灣</span>（每小格代表 1 隻）：週一 11 隻到週四 16 隻', math: '16 − 11 ＝ 5（隻）' },
              { who: 'dragonite', tone: 'tone-b', life: '<span class="hl-b">西灣</span>（每小格代表 10 隻）：週一 10 隻到週四 40 隻', math: '40 − 10 ＝ 30（隻）' },
              { who: 'mei', tone: 'tone-c', life: '西灣比東灣多增加了幾隻小海龜？', math: '30 − 5 ＝ ？' }
            ],
            why: '💡 <strong>折線圖專門看「隨時間的變化」（上升、下降、水平＝持平）！</strong>比兩張折線圖時，絕不能只看「哪條線比較陡」，一定要先看縱軸刻度算出實際增加多少！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 觀測板揭曉！對照上方統計圖看算式怎麼算',
            headChip: '第 5 話・第 4 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '<span class="hl-c">東灣</span>（每小格代表 1 隻）：週一 11 隻到週四 16 隻', math: '16 − 11 ＝ 5（隻）' },
              { who: 'dragonite', tone: 'tone-b', life: '<span class="hl-b">西灣</span>（每小格代表 10 隻）：週一 10 隻到週四 40 隻', math: '40 − 10 ＝ 30（隻）' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 統一刻度比：<strong>西灣多 30 隻</strong>，是東灣多 5 隻的 6 倍！', math: '30 − 5 ＝ <strong style="color:var(--ok);font-size:1.12rem;">25</strong>（隻）' }
            ],
            aha: '「好險有看刻度！東灣看起來超陡其實只多了 5 隻，西灣雖然有段持平又比較平緩，實際卻大增 30 隻，多增加了 25 隻！」'
          }
        ]
      },
      {
        navLabel: '🎉 5. 慶功廣場：看表畫長條圖',
        title: '第 5 站・慶功廣場：選對統計圖 ＆ 看表畫長條圖！',
        img: 'assets/chart-story-5-before.jpg',
        imgAfter: 'assets/chart-story-5-after.jpg',
        vidBeforeLoop: 'assets/anim/chart-s5-before-loop.mp4',
        vidTrans: 'assets/anim/chart-s5-trans.mp4',
        vidAfterLoop: 'assets/anim/chart-s5-after-loop.mp4',
        board: BOARDS[4],
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「健檢任務大成功！小動物們投票選慶功點心，統計表有 <span class="hl-a">海藻凍 14、小魚乾 18</span> 和 <span class="hl-c">紅蘿蔔 10、蘋果片 6</span>——這是比 4 種不同點心誰多誰少，最適合畫<strong>長條圖</strong>！」' },
              { who: 'ogerpon', text: '「波尼！跟剛剛記錄星期一到星期四變化的折線圖不一樣呢！如果每小格代表 2 票，各要畫到幾格高、全部一共投了幾票呀？」' }
            ]
          },
          {
            kind: 'math-translate',
            headTitle: '🔍 小語的星光翻譯鏡：把觀測板上的圖照成數學算式',
            headChip: '第 5 話・第 5 / 5 站',
            nextLabel: '③ 畫出長條＋算總票數 (→) ▶',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '海藻凍 14 票、小魚乾 18 票（每格 2 票畫幾格）', math: '14 ÷ 2 ＝ 7（格）、18 ÷ 2 ＝ 9（格）' },
              { who: 'ogerpon', tone: 'tone-b', life: '紅蘿蔔 10 票、蘋果片 6 票（每格 2 票畫幾格）', math: '10 ÷ 2 ＝ 5（格）、6 ÷ 2 ＝ 3（格）' },
              { who: 'mei', tone: 'tone-c', life: '畫完 4 根長條，全部一共投了幾票？', math: '14 ＋ 18 ＋ 10 ＋ 6 ＝ ？' }
            ],
            why: '💡 <strong>長條圖 vs 折線圖怎麼選？</strong>不同種類比多寡（順序調換也沒關係）用<strong>長條圖</strong>；同一件事隨時間看起伏變化（時間順序不能亂）用<strong>折線圖</strong>！'
          },
          {
            kind: 'math-solve',
            headTitle: '✨ 觀測板揭曉！對照上方統計圖看算式怎麼算',
            headChip: '第 5 話・第 5 / 5 站',
            rows: [
              { who: 'mei', tone: 'tone-a', life: '海藻凍 14 票、小魚乾 18 票（每格 2 票畫幾格）', math: '14 ÷ 2 ＝ 7（格）、18 ÷ 2 ＝ 9（格）' },
              { who: 'ogerpon', tone: 'tone-b', life: '紅蘿蔔 10 票、蘋果片 6 票（每格 2 票畫幾格）', math: '10 ÷ 2 ＝ 5（格）、6 ÷ 2 ＝ 3（格）' },
              { who: 'mei', solved: true, hideAvatar: true, pill: '🧮 算一算', life: '🎉 4 根長條畫好對齊刻度囉！全部一共投了 <strong>48 票</strong>', math: '14 ＋ 18 ＋ 10 ＋ 6 ＝ <strong style="color:var(--ok);font-size:1.12rem;">48</strong>（票）' }
            ],
            aha: '「慶功開始！比種類畫長條圖、看時間畫折線圖，照表畫完一眼就能看出小魚乾 18 票奪冠、總共 48 票！」'
          }
        ]
      }
    ],

    warmups: [
      {
        kicker: '🍃 小暖身 1 / 3：長條圖 vs 折線圖（不計分）',
        q: '小小獸醫小語想記錄小柴犬 <strong>1 月到 5 月每個月的體重變化</strong>，一眼看出哪個月長最快、哪個月持平。選哪一種統計圖最合適？',
        hideLetters: true,
        opts: ['📊 長條圖', '📈 折線圖'],
        ans: 1,
        tryHints: {
          0: '💭 小提醒：長條圖適合比較不同種類誰多誰少；想要看「每個月隨時間是長胖還是持平」，用線連起來看起伏最清楚喔！再試一次～'
        },
        okExp: '🎉 完全正確！觀察同一隻小狗隨時間的變化趨勢，用折線圖最清楚！按 → 繼續下一題～',
        comp: {
          who: '🍃 厄鬼椪',
          ep: '海濱接待坪・小暖身陪練中',
          poster: 'assets/chart-story-1-bar.jpg',
          ask: '「波尼！先來暖身一下：如果小語要追蹤小柴犬 1 月到 5 月的體重變化，該選哪種統計圖？」',
          ok: '「波尼～答對啦！看隨時間怎麼變化，用折線圖最直覺！」',
          try: '「波尼？想看小柴犬每個月體重怎麼上升或持平，選哪種圖最清楚呢？」'
        }
      },
      {
        kicker: '🐾 小暖身 2 / 3：看清縱軸一格多少（不計分）',
        q: '動物醫院長條圖的縱軸刻度是 <strong>0、5、10、15、20、25</strong>（每小格代表 5 隻）。三花貓的柱子剛好畫到<strong>第 4 格</strong>，代表來了幾隻三花貓？',
        hint: '每 1 格代表 5 隻，畫到第 4 格就是 4 個 5，算算 5 × 4！',
        cols: 3,
        center: true,
        hideLetters: true,
        opts: ['4 隻', '20 隻', '25 隻'],
        ans: 1,
        tryHints: {
          0: '💭 哎呀！4 是「格數」不是「隻數」喔！記得這張圖每小格代表 5 隻，4 格一共是 5 × 4 隻！',
          2: '💭 再數一次格數：是畫到第 4 格，不是第 5 格喔！算算看 5 × 4！'
        },
        okExp: '🎉 太厲害了！每小格代表 5 隻，4 格就是 5 × 4 ＝ 20（隻）！按 → 繼續～',
        comp: {
          who: '🧡 快龍',
          ep: '海濱點心吧・小暖身陪練中',
          poster: 'assets/chart-story-2-grouped.jpg',
          ask: '「再考考你讀刻度！看清楚這張長條圖每一小格代表幾隻小貓喔～」',
          ok: '「太棒了小語！每小格 5 隻，4 格就是 5 × 4 ＝ 20 隻三花貓！」',
          try: '「小心別直接把格數當成隻數喔！每格代表 5 隻，再算一次～」'
        }
      },
      {
        kicker: '🌊 小暖身 3 / 3：兩步破解省略符號！',
        q: '貝殼統計長條圖縱軸有省略符號：<strong>0 〰 50、55、60、65、70</strong>（每小格代表 <strong>5 顆</strong>）。A 區畫到 <strong>55</strong>、B 區畫到 <strong>65</strong>。<br /><strong>第 ① 小步</strong>：B 區柱子比 A 區柱子高出<strong>幾格</strong>？',
        cols: 3,
        center: true,
        hideLetters: true,
        opts: ['1 格', '2 格', '10 格'],
        ans: 1,
        tryHints: {
          0: '💭 數數看從 55 往上走到 60（1 格），再走到 65（第 2 格），一共高出 2 格喔！',
          2: '💭 10 是「相差幾顆」，第 ① 小步先問「高出幾格」喔！從 55 到 65 走了幾格？'
        },
        okExp: '🎉 完全正確！從 55 ➔ 60 ➔ 65 高出 2 格！來完成第 ② 小步吧！',
        substep: {
          q: '<strong>第 ② 小步（最後一步！）</strong>：每小格代表 <strong>5 顆</strong>，所以 B 區其實比 A 區多多少？（別看高度猜倍數喔！）',
          cols: 3,
          center: true,
          hideLetters: true,
          opts: ['多 10 顆', '多 2 顆', '剛好是 A 區的 3 倍'],
          ans: 0,
          tryHints: {
            1: '💭 2 是高出的「格數」，別忘了每小格代表 5 顆喔！再算算 5 × 2！',
            2: '💭 別被省略符號騙囉！50 以下被摺起來了，65 − 55 只多 10 顆，絕對不是 3 倍喔！'
          },
          okExp: '🏆 大成功！高出 2 格、每格代表 5 顆，5 × 2 ＝ 10（顆）！你已經完全看透省略符號囉！',
          compAsk: '「沒錯，高出 2 格！現在算第 ② 小步：每格代表 5 顆，B 區到底比 A 區多幾顆呢？」'
        },
        helperBtn: { modal: 'journalModal', tab: 'log', label: '📖 翻開觀測手札與寶可夢秘密任務' },
        comp: {
          who: '🌊 蓋歐卡',
          ep: '淺海棧橋・小暖身陪練中',
          poster: 'assets/chart-story-3-break.jpg',
          ask: '「最後一題暖身，分兩步拆解省略符號！先數數看 B 區比 A 區高出幾格吧！」',
          ok: '「完美破解！65 − 55 ＝ 10 顆，省略符號再也騙不到小語了！」',
          try: '「再數數看從 55 往上走到 65 經過了幾格喔！」'
        }
      }
    ],

    gate: {
      kicker: '🎉 藍莓海洋觀測站 5 站全破！',
      title: '長條圖、省略符號與折線圖全都看懂囉！',
      prompt: '接下來是 <strong>5 關基礎觀測 ＋ 3 關 ⚡ 進階挑戰</strong>（共 8 關，卡住可點小提示，答錯也能換數字再挑戰！）。準備出發了嗎？',
      startLabel: '🌊 出發！開始 8 關觀測任務 (→) ▶',
      nextLabel: '開始 8 關觀測任務 (→) ▶',
      comp: {
        who: '🍃 厄鬼椪 ＆ 🌊 蓋歐卡',
        ep: '藍莓海濱觀測站・準備巡查',
        poster: 'assets/chart-story-5-make.jpg',
        line: '「5 大觀測站全都破解啦！接下來有 5 關基礎觀測 ＋ 3 關 ⚡ 進階挑戰（共 8 關），完成全部 8 關就能點亮我們三位新夥伴喔！」'
      }
    },

    quiz: [
      {
        id: 'q1',
        tier: 'core',
        comp: {
          who: '🍃 厄鬼椪',
          ep: '北上鄉果園・第 1 關',
          poster: 'assets/chart-story-1-bar.jpg',
          ask: '「波尼！我們把北上鄉摘的果實畫成長條圖了，記得先看縱軸每小格代表幾顆再相減喔！」',
          ok: '「波尼～太準了！先乘上每小格的數量再相減，一顆果實都沒算錯！」',
          try: '「波尼，差一點點！別直接把格子數拿來當顆數，要乘上每小格代表的顆數喔！」'
        },
        q: '1. 【🍃 北上鄉果園收成】厄鬼椪看果園長條圖，縱軸每小格代表 5 顆果實。甜桃果畫到第 8 格、藍橘果畫到第 4 格、文柚果畫到第 2 格。最多的甜桃果比最少的文柚果多幾顆？',
        hint: '先算出每種各幾顆：甜桃果是 5 × 8、文柚果是 5 × 2（或者先看多出 8 − 2 ＝ 6 格、每格 5 顆，再算 5 × 6）！',
        opts: ['6 顆', '20 顆', '30 顆', '40 顆'],
        ans: 2,
        exp: '甜桃果 5 × 8 ＝ 40（顆），文柚果 5 × 2 ＝ 10（顆），相差 40 − 10 ＝ 30（顆）！（也可以想成多出 6 格、每格 5 顆 ➔ 5 × 6 ＝ 30 顆！）',
        variants: [
          {
            q: '1. 【🍃 北上鄉果園收成・換數字挑戰】這張果園長條圖的縱軸每小格代表 4 顆果實。甜桃果畫到第 8 格、藍橘果畫到第 6 格、文柚果畫到第 3 格。最多的甜桃果比最少的文柚果多幾顆？',
            hint: '每小格代表 4 顆：先算 4 × 8 和 4 × 3，再相減（或先算出多出 5 格、每格 4 顆，再算 4 × 5）！',
            opts: ['5 顆', '16 顆', '20 顆', '24 顆'],
            ans: 2,
            exp: '甜桃果 4 × 8 ＝ 32（顆），文柚果 4 × 3 ＝ 12（顆），相差 32 − 12 ＝ 20（顆）！'
          },
          {
            q: '1. 【🍃 北上鄉果園收成・換數字挑戰】換成大豐收長條圖，縱軸每小格代表 10 顆果實。甜桃果畫到第 6 格、藍橘果畫到第 4 格、文柚果畫到第 1 格。最多比最少多幾顆？',
            hint: '每小格代表 10 顆：第 6 格是 60 顆、第 1 格是 10 顆，兩個相減就出來囉！',
            opts: ['50 顆', '5 顆', '40 顆', '60 顆'],
            ans: 0,
            exp: '甜桃果 10 × 6 ＝ 60（顆），文柚果 10 × 1 ＝ 10（顆），相差 60 − 10 ＝ 50（顆）！'
          }
        ]
      },
      {
        id: 'q2',
        tier: 'core',
        comp: {
          who: '🧡 快龍',
          ep: '海濱動物醫院・第 2 關',
          poster: 'assets/chart-story-2-grouped.jpg',
          ask: '「小語獸醫，週末掛號並列長條圖來囉！先看清楚每小格代表幾隻，再把星期六和星期日合起來吧～」',
          ok: '「太棒了！每小格的隻數都有算進去，週末掛號統計 100 分！」',
          try: '「小心別只把格子數加起來喔！先把兩天各幾隻算出來，再合起來加！」'
        },
        q: '2. 【🐾 小小獸醫・週末掛號並列長條圖】動物醫院的並列長條圖中，暖橘代表星期六、水藍代表星期日，縱軸每小格代表 2 隻。小柴犬星期六畫到第 6 格、星期日畫到第 9 格，這兩天一共來了幾隻小柴犬？',
        hint: '每小格是 2 隻：星期六有 2 × 6 隻、星期日有 2 × 9 隻，算完再加在一起！',
        opts: ['15 隻', '24 隻', '30 隻', '36 隻'],
        ans: 2,
        exp: '星期六 2 × 6 ＝ 12（隻），星期日 2 × 9 ＝ 18（隻），兩天合計 12 ＋ 18 ＝ 30（隻）！（若答 15 隻是忘了乘每格 2 隻喔！）',
        variants: [
          {
            q: '2. 【🐾 小小獸醫・換數字挑戰】並列長條圖的縱軸改成每小格代表 3 隻。三花貓星期六畫到第 4 格、星期日畫到第 7 格，這兩天一共來了幾隻三花貓？',
            hint: '每小格是 3 隻：先算 3 × 4 和 3 × 7，再把兩天加起來！',
            opts: ['33 隻', '11 隻', '27 隻', '36 隻'],
            ans: 0,
            exp: '星期六 3 × 4 ＝ 12（隻），星期日 3 × 7 ＝ 21（隻），合計 12 ＋ 21 ＝ 33（隻）！'
          },
          {
            q: '2. 【🐾 小小獸醫・換數字挑戰】並列長條圖的縱軸每小格代表 5 隻。垂耳兔星期六畫到第 3 格、星期日畫到第 6 格，這兩天一共來了幾隻垂耳兔？',
            hint: '每小格是 5 隻：先算 5 × 3 和 5 × 6，再合起來加！',
            opts: ['9 隻', '45 隻', '35 隻', '50 隻'],
            ans: 1,
            exp: '星期六 5 × 3 ＝ 15（隻），星期日 5 × 6 ＝ 30（隻），合計 15 ＋ 30 ＝ 45（隻）！'
          }
        ]
      },
      {
        id: 'q3',
        tier: 'core',
        comp: {
          who: '🌊 蓋歐卡',
          ep: '淺海觀測站・第 3 關',
          poster: 'assets/chart-story-3-break.jpg',
          ask: '「這張長條圖下面藏了波浪『省略符號』喔！千萬別只看柱子看起來多高，對準縱軸數字判斷哪句話才對！」',
          ok: '「太厲害了！省略符號的視覺陷阱完全騙不到你！」',
          try: '「再看一眼縱軸喔！0 到最下面的刻度被摺起來了，不能只看上方格子高 3 倍就以為是 3 倍喔！」'
        },
        q: '3. 【🌊 省略符號大考驗】藍莓海灣氣溫長條圖的縱軸畫了省略符號：0 〰 15、18、21、24、27（單位：°C）。上午 10 點畫到 18°C（15 上方 1 格）、下午 2 點畫到 24°C（15 上方 3 格）。哪一句說法才正確？',
        hint: '有省略符號時，直接看對齊的實際數字：24°C 和 18°C 實際相差幾度？24 是 18 的 3 倍嗎？',
        opts: [
          '下午 2 點的溫度是上午 10 點的 3 倍',
          '下午 2 點比上午 10 點高了 6°C',
          '下午 2 點比上午 10 點只高了 2°C',
          '因為有省略符號，沒辦法知道實際溫度'
        ],
        ans: 1,
        exp: '對齊實際刻度：24 − 18 ＝ 6（°C）！看起來高 3 倍只是因為 0～15 被省略了，並不是真的 3 倍喔！',
        variants: [
          {
            q: '3. 【🌊 省略符號・換數字挑戰】海鷗隻數長條圖的縱軸有省略符號：0 〰 40、45、50、55、60（隻）。星期一畫到 45 隻（40 上方 1 格）、星期二畫到 55 隻（40 上方 3 格）。哪一句說法才正確？',
            hint: '看實際刻度數字 55 隻和 45 隻，算算看差了幾隻！',
            opts: [
              '星期二的海鷗隻數是星期一的 3 倍',
              '星期二比星期一少了 10 隻',
              '星期二比星期一多了 10 隻，並不是 3 倍',
              '星期二只比星期一多 2 隻'
            ],
            ans: 2,
            exp: '55 − 45 ＝ 10（隻），40 以下被省略了，所以絕對不是 3 倍喔！'
          },
          {
            q: '3. 【🌊 省略符號・換數字挑戰】生態巨蛋參觀人數長條圖有省略符號：0 〰 100、110、120、130、140（人）。甲館畫到 110 人（100 上方 1 格）、乙館畫到 130 人（100 上方 3 格）。哪一句說法才正確？',
            hint: '直接比較實際數字 130 人和 110 人相差多少！',
            opts: [
              '乙館比甲館多 20 人，並不是 3 倍',
              '乙館人數是甲館的 3 倍',
              '乙館比甲館只多 2 人',
              '兩館人數都不到 50 人'
            ],
            ans: 0,
            exp: '130 − 110 ＝ 20（人），因為省略了 0～100，所以不能看柱子高度猜 3 倍！'
          }
        ]
      },
      {
        id: 'q4',
        tier: 'core',
        comp: {
          who: '🧡 快龍',
          ep: '洋流觀測臺・第 4 關',
          poster: 'assets/chart-story-4-line.jpg',
          ask: '「這份是 5 天的折線圖紀錄！找找看哪兩天數字一模一樣（線平平的持平），還有哪兩天之間增加最多吧！」',
          ok: '「觀察力滿分！持平跟上升最多那一段一眼就抓出來了！」',
          try: '「把相鄰兩天的數字一個一個減減看：差 0 的就是持平，增加最大的就是最陡上升那段喔！」'
        },
        q: '4. 【🐢 綠蠵龜復健折線圖】小語記錄綠蠵龜寶寶連續 5 天游過的距離（公尺）：第 1 天 15、第 2 天 25、第 3 天 25、第 4 天 45、第 5 天 40。折線圖上哪一段是平平的（持平），又哪兩天之間增加最多？',
        hint: '先找哪相鄰兩天數字相同（持平），再把每段上升的差算出來比較：第 1→2 天多 10、第 3→4 天多多少？',
        opts: [
          '第 1～2 天持平；第 4～5 天增加最多',
          '第 2～3 天持平；第 3～4 天增加最多',
          '第 2～3 天持平；第 1～2 天增加最多',
          '第 3～4 天持平；第 4～5 天增加最多'
        ],
        ans: 1,
        exp: '第 2 天和第 3 天都是 25 公尺（持平）；第 3→4 天從 25 增加到 45，一口氣多了 20 公尺（比第 1→2 天多 10 公尺還多），第 4→5 天則是下降 5 公尺！',
        variants: [
          {
            q: '4. 【🦦 小水獺撿貝殼・換數字挑戰】小水獺連續 5 天撿到的貝殼數折線圖：第 1 天 12、第 2 天 12、第 3 天 20、第 4 天 35、第 5 天 30。哪一段持平，哪兩天之間增加最多？',
            hint: '數字一樣就是持平；比比看第 2→3 天（＋8）和第 3→4 天（＋15）哪段多！',
            opts: [
              '第 1～2 天持平；第 3～4 天增加最多',
              '第 1～2 天持平；第 2～3 天增加最多',
              '第 3～4 天持平；第 4～5 天增加最多',
              '第 4～5 天持平；第 3～4 天增加最多'
            ],
            ans: 0,
            exp: '第 1～2 天都是 12 顆（持平）；第 3→4 天從 20 變 35，增加了 15 顆最多！'
          },
          {
            q: '4. 【🌊 海灣浪高紀錄・換數字挑戰】蓋歐卡記錄連續 5 天浪高（公分）：第 1 天 30、第 2 天 55、第 3 天 65、第 4 天 65、第 5 天 50。哪一段持平，哪兩天之間增加最多？',
            hint: '第 3 天和第 4 天數字相同（持平）；比較第 1→2 天和第 2→3 天各增加幾公分！',
            opts: [
              '第 3～4 天持平；第 2～3 天增加最多',
              '第 2～3 天持平；第 1～2 天增加最多',
              '第 3～4 天持平；第 1～2 天增加最多',
              '第 4～5 天持平；第 2～3 天增加最多'
            ],
            ans: 2,
            exp: '第 3～4 天都是 65 公分（持平）；第 1→2 天增加 55 − 30 ＝ 25 公分最多！'
          }
        ]
      },
      {
        id: 'q5',
        tier: 'core',
        comp: {
          who: '🍃 厄鬼椪',
          ep: '慶功廣場・第 5 關',
          poster: 'assets/chart-story-5-make.jpg',
          ask: '「來幫小動物調查選最合適的統計圖！選完再算算看，對準縱軸刻度這根柱子要畫幾格高喔～」',
          ok: '「波尼！選對圖表又把格數算得剛剛好，你已經是統計圖小達人啦！」',
          try: '「先想想看這是在比『不同種類誰多』還是『隨時間變化』，再把總數除以每格代表多少喔！」'
        },
        q: '5. 【🎉 選圖與畫格數】班上調查「同學最喜歡的小動物（狗、貓、兔子、倉鼠）」，其中喜歡小狗的有 28 人。最適合畫哪一種統計圖？如果縱軸每小格代表 4 人，小狗要畫到幾格高？',
        hint: '比較不同種類（順序可調換）用長條圖！每 4 人畫 1 格，28 人要畫 28 ÷ 4 格喔！',
        opts: ['折線圖；畫到 7 格', '長條圖；畫到 28 格', '長條圖；畫到 7 格', '折線圖；畫到 14 格'],
        ans: 2,
        exp: '比較不同動物的人數沒有時間先後，最適合用長條圖；每小格 4 人，28 ÷ 4 ＝ 7（格）！',
        variants: [
          {
            q: '5. 【🎉 選圖與畫格數・換數字挑戰】統計藍莓巨蛋 4 個區域（海濱、草原、雪原、峽谷）各自的小動物隻數，雪原區有 45 隻。最適合畫哪種圖？若縱軸每格代表 5 隻，雪原區要畫幾格高？',
            hint: '4 個不同區域比多寡 ➔ 長條圖；45 隻除以每格 5 隻！',
            opts: ['長條圖；畫到 9 格', '折線圖；畫到 9 格', '長條圖；畫到 45 格', '折線圖；畫到 5 格'],
            ans: 0,
            exp: '比較不同區域用長條圖；45 ÷ 5 ＝ 9（格）！'
          },
          {
            q: '5. 【🎉 選圖與畫格數・換數字挑戰】慶功派對統計 4 種果汁（柳橙、蘋果、葡萄、芒果）各點了幾杯，芒果汁有 24 杯。最適合畫哪種圖？若縱軸每格代表 3 杯，芒果汁要畫幾格高？',
            hint: '比較 4 種不同果汁 ➔ 長條圖；24 杯除以每格 3 杯！',
            opts: ['折線圖；畫到 8 格', '長條圖；畫到 8 格', '長條圖；畫到 6 格', '折線圖；畫到 24 格'],
            ans: 1,
            exp: '不同種類比多少用長條圖；24 ÷ 3 ＝ 8（格）！'
          }
        ]
      },
      {
        id: 'q6',
        tier: 'adv',
        advIdx: 1,
        comp: {
          who: '🍃 厄鬼椪',
          ep: '進階挑戰 1/3・反推補畫',
          poster: 'assets/chart-story-5-make.jpg',
          ask: '「⚡ 進階挑戰開始！不小心打翻水把最後一根柱子弄濕了——用總數反推剩下幾隻，再換成『幾格高』吧！」',
          ok: '「波尼！！先反推剩下的隻數，再除以每格隻數，進階第 1 關輕鬆破關！」',
          try: '「差一步！算出小海豹有幾隻之後，題目問的是要畫到『幾格高』，別忘了除以每小格的隻數喔！」'
        },
        q: '6. 【補畫弄濕的長條圖】保育站今天共有 60 隻小動物來打預防針，畫成「每小格代表 2 隻」的長條圖。圖上已畫好綠蠵龜 22 隻、小水獺 16 隻、小企鵝 10 隻，還沒畫的小海豹應該畫到幾格高？',
        hint: '分兩步：① 先從 60 隻扣掉另外三種算出小海豹有幾隻；② 每格代表 2 隻，再除以 2 換成格數！',
        opts: ['6 格', '12 格', '7 格', '8 格'],
        ans: 0,
        exp: '先算小海豹隻數：60 − (22 ＋ 16 ＋ 10) ＝ 60 − 48 ＝ 12（隻）。再換成格數：每格 2 隻 ➔ 12 ÷ 2 ＝ 6（格）！',
        variants: [
          {
            q: '6. 【補畫長條圖・換數字挑戰】動物醫院今天共發了 85 份點心，畫成「每小格代表 5 份」的長條圖。已畫好海藻凍 25 份、小魚乾 30 份、蘋果片 10 份，還沒畫的紅蘿蔔應該畫到幾格高？',
            hint: '① 先用 85 扣掉 25、30、10 算出紅蘿蔔有幾份；② 每格代表 5 份，再除以 5！',
            opts: ['20 格', '5 格', '4 格', '3 格'],
            ans: 2,
            exp: '紅蘿蔔有 85 − (25 ＋ 30 ＋ 10) ＝ 20（份）；每格 5 份 ➔ 20 ÷ 5 ＝ 4（格）！'
          },
          {
            q: '6. 【補畫長條圖・換數字挑戰】慶功派對共有 42 位小志工投票，畫成「每小格代表 3 票」的長條圖。已畫好海濱區 15 票、草原區 9 票、雪原區 6 票，還沒畫的峽谷區應該畫到幾格高？',
            hint: '① 先用 42 扣掉 15、9、6 算出峽谷區幾票；② 每格 3 票，再除以 3！',
            opts: ['12 格', '4 格', '5 格', '6 格'],
            ans: 1,
            exp: '峽谷區有 42 − (15 ＋ 9 ＋ 6) ＝ 12（票）；每格 3 票 ➔ 12 ÷ 3 ＝ 4（格）！'
          }
        ]
      },
      {
        id: 'q7',
        tier: 'adv',
        advIdx: 2,
        comp: {
          who: '🌊 蓋歐卡',
          ep: '進階挑戰 2/3・不同刻度對決',
          poster: 'assets/chart-story-4-line.jpg',
          ask: '「⚡ 兩張折線圖的縱軸刻度完全不同！別被甲圖看起來超陡騙了，算出兩張圖各自增加的真實數量比一比！」',
          ok: '「壯觀的判斷力！不被線條看起來很陡的假象迷惑，精準算出真實增加量！」',
          try: '「把兩張圖各自的『每格隻數』乘以『上升格數』分別算出來，再看看誰真的增加比較多喔！」'
        },
        q: '7. 【折線圖刻度大對決】觀察員畫了兩張星期一到星期五的折線圖：甲圖（每小格代表 2 隻）往上衝了 6 格看起來很陡；乙圖（每小格代表 5 隻）只往上爬了 4 格。哪一張圖其實增加比較多，多增加幾隻？',
        hint: '分別算實際增加量：甲圖是 2 × 6 隻，乙圖是 5 × 4 隻，比比看哪個大、差多少！',
        opts: [
          '甲圖增加比較多，多增加 2 隻',
          '乙圖增加比較多，多增加 8 隻',
          '乙圖增加比較多，多增加 12 隻',
          '兩張圖增加得一樣多'
        ],
        ans: 1,
        exp: '甲圖實際增加 2 × 6 ＝ 12（隻），乙圖實際增加 5 × 4 ＝ 20（隻）！乙圖雖然看起來較平緩，但其實比甲圖多增加了 20 − 12 ＝ 8（隻）！',
        variants: [
          {
            q: '7. 【折線圖刻度對決・換數字挑戰】甲圖（每小格代表 2 隻）的線往上衝了 7 格；乙圖（每小格代表 10 隻）的線只往上爬了 3 格。哪一張圖實際增加比較多，多增加幾隻？',
            hint: '甲圖增加 2 × 7 隻，乙圖增加 10 × 3 隻，算出兩個差！',
            opts: [
              '乙圖增加比較多，多增加 16 隻',
              '甲圖增加比較多，多增加 4 隻',
              '乙圖增加比較多，多增加 14 隻',
              '甲圖增加比較多，多增加 16 隻'
            ],
            ans: 0,
            exp: '甲圖增加 2 × 7 ＝ 14（隻），乙圖增加 10 × 3 ＝ 30（隻），乙圖多增加 30 − 14 ＝ 16（隻）！'
          },
          {
            q: '7. 【折線圖刻度對決・換數字挑戰】甲圖（每小格代表 3 隻）的線往上衝了 7 格；乙圖（每小格代表 10 隻）的線只往上爬了 4 格。哪一張圖實際增加比較多，多增加幾隻？',
            hint: '甲圖增加 3 × 7 隻，乙圖增加 10 × 4 隻，兩個相減就知道了！',
            opts: [
              '甲圖增加比較多，多增加 3 隻',
              '乙圖增加比較多，多增加 21 隻',
              '乙圖增加比較多，多增加 19 隻',
              '兩張圖增加得一樣多'
            ],
            ans: 2,
            exp: '甲圖增加 3 × 7 ＝ 21（隻），乙圖增加 10 × 4 ＝ 40（隻），乙圖多增加 40 − 21 ＝ 19（隻）！'
          }
        ]
      },
      {
        id: 'q8',
        tier: 'adv',
        advIdx: 3,
        comp: {
          who: '🧡 快龍',
          ep: '壓軸進階 3/3・移多補少',
          poster: 'assets/chart-story-2-grouped.jpg',
          ask: '「⚡ 最後一關壓軸題！快龍要從多的那邊搬幾份點心過去，兩根長條才會剛好一樣高呢？」',
          ok: '「太神啦！！全部 8 關完美通關，厄鬼椪、蓋歐卡和快龍都迫不及待要加入你的星光圖鑑囉！」',
          try: '「小心喔！如果把相差的全部都搬過去，兩邊就只是交換而已——只要搬『相差的一半』兩邊就會剛好平手喔！」'
        },
        q: '8. 【壓軸・移多補少一樣高】在「海藻凍庫存長條圖」（每小格代表 5 份）中，東灣畫到第 7 格、西灣畫到第 3 格。快龍要從東灣搬幾份海藻凍到西灣，兩邊才會剛好一樣多？',
        hint: '先看東灣比西灣多出幾格（7 − 3 ＝ 4 格），只要搬「一半的格數（2 格）」過去就會平手，每格是 5 份喔！',
        opts: ['2 份', '10 份', '20 份', '25 份'],
        ans: 1,
        exp: '東灣 5 × 7 ＝ 35（份），西灣 5 × 3 ＝ 15（份），相差 20 份。搬一半過去：20 ÷ 2 ＝ 10（份），搬完兩邊都是 25 份剛剛好！',
        variants: [
          {
            q: '8. 【壓軸・換數字挑戰】「小魚乾庫存長條圖」（每小格代表 4 份）中，A 區畫到第 8 格、B 區畫到第 2 格。要從 A 區搬幾份給 B 區，兩邊才會剛好一樣多？',
            hint: 'A 區比 B 區多 6 格，搬一半（3 格）過去就一樣高！記得每格代表 4 份！',
            opts: ['3 份', '24 份', '12 份', '20 份'],
            ans: 2,
            exp: 'A 區 4 × 8 ＝ 32（份），B 區 4 × 2 ＝ 8（份），相差 24 份；搬一半 24 ÷ 2 ＝ 12（份），兩邊就都是 20 份！'
          },
          {
            q: '8. 【壓軸・換數字挑戰】「紅蘿蔔點心長條圖」（每小格代表 6 份）中，左盤畫到第 9 格、右盤畫到第 5 格。要從左盤搬幾份到右盤，兩邊才會剛好一樣多？',
            hint: '左盤比右盤多 4 格，搬一半（2 格）過去就平手！每格代表 6 份！',
            opts: ['12 份', '2 份', '24 份', '42 份'],
            ans: 0,
            exp: '左盤 6 × 9 ＝ 54（份），右盤 6 × 5 ＝ 30（份），相差 24 份；搬一半 24 ÷ 2 ＝ 12（份），兩邊就都是 42 份！'
          }
        ]
      }
    ],

    summary: {
      doneKicker: '🎊 第 5 話・藍莓海洋觀測站完成！',
      doneEp: '星光獸醫旅團・第 5 話完食',
      doneLine: '「波尼！謝謝小語完成全部 8 關海洋觀測任務！厄鬼椪、蓋歐卡和快龍都已經加入你的星光寶可夢圖鑑囉！」',
      remainLine: function (remain) {
        return '「小語加油！把剩下的 ' + remain + ' 關觀測任務也完成，我們就能正式加入你的星光寶可夢圖鑑囉！」';
      },
      nextTeaser: '🎬 <strong>下一站・第 6 話：</strong>《蒂安希、巨金怪與星光水晶屋頂》——回到密阿雷市星光屋頂花園，和蒂安希、巨金怪一起解開三角形邊長、角度與全等屋頂的秘密！',
      comp: {
        who: '🍃 厄鬼椪・🌊 蓋歐卡・🧡 快龍',
        poster: 'assets/chart-story-5-make.jpg'
      }
    },

    journal: {
      title: '📖 小語的藍莓海濱觀測手札',
      shortLabel: '觀測手札與秘密任務',
      logTabLabel: '🗺️ 觀測手札（4 大發現）',
      loreTabLabel: '🌊 寶可夢秘密任務（3 題互動）',
      entries: [
        {
          tag: '第 1～2 站・海濱與點心吧',
          title: '🐢 看圖先找「一格幾隻」和「圖例」！',
          body: '今天跟厄鬼椪和快龍發現：每張長條圖的縱軸刻度都不一定一樣（有時一格 2 隻、有時一格 5 份），並列長條圖還要先看右上角圖例分清兩種顏色！'
        },
        {
          tag: '第 3 站・淺海觀測棧橋',
          title: '🌊 省略符號「〰」會放大上面差距！',
          body: '蓋歐卡提醒得超準：看到縱軸有波浪線省略 0～20 時，柱子看起來高 3 倍，其實 22 和 26 只差 4 隻——把 0 展開來看馬上就不會被騙囉！'
        },
        {
          tag: '第 4 站・晴空洋流觀測臺',
          title: '📈 線比較陡，不一定增加比較多！',
          body: '東灣一格＝1 隻（衝 5 格只多 5 隻），西灣一格＝10 隻（爬 3 格卻多 30 隻！）。比兩張折線圖一定要看縱軸刻度算實際差值，水平線則代表「持平」！'
        },
        {
          tag: '第 5 站・慶功廣場',
          title: '🎉 長條圖比種類，折線圖看時間！',
          body: '比較不同種類誰多誰少（像 4 種慶功點心票數）用<strong>長條圖</strong>；觀察同一件事隨時間怎麼起伏變化（像星期一到星期四的海龜隻數）用<strong>折線圖</strong>！'
        }
      ],
      lore: [
        {
          who: '厄鬼椪',
          avatar: 'assets/avatar-ogerpon.jpg',
          q: '<strong>厄鬼椪換上水井面具考考你：</strong>「我戴上『水井面具』時，專屬招式『棘藤棒』會變成水屬性——如果我這時候發動太晶化，專屬特性『面影輝映』會讓我哪一項能力直接提升 1 階？」',
          opts: ['攻擊', '特防', '速度'],
          ans: 1,
          okReply: '🍃 厄鬼椪開心轉圈：「波尼！超專業耶小語！4 種面具太晶化時『面影輝映』提升的能力各不相同：碧草提速度、火灶提攻擊、礎石提防禦，而水井面具就是提升『特防』喔！」',
          tryReply: '🍃 厄鬼椪眨眨眼：「再猜一次～碧草面具提速度、火灶面具提攻擊，那溫柔沉穩的水井面具太晶化時會提升哪一項防禦能力呢？」'
        },
        {
          who: '蓋歐卡',
          avatar: 'assets/avatar-kyogre.jpg',
          q: '<strong>蓋歐卡從海面躍起出題：</strong>「當我帶著『靛藍色寶珠』原始回歸成『原始蓋歐卡』、發動專屬特性『始源之海』降下大雨時，對手的哪一種屬性攻擊招式會被豪雨完全澆熄失效？」',
          opts: ['火屬性攻擊招式', '草屬性攻擊招式', '電屬性攻擊招式'],
          ans: 0,
          okReply: '🌊 蓋歐卡掀起閃亮浪花：「完全答對！原始回歸後的『始源之海』降下大雨，讓對手的火屬性攻擊招式完全蒸發失效，連普通下雨天都換不掉我的天氣喔！」',
          tryReply: '🌊 蓋歐卡笑著搖頭：「再想想看～漫天大雨會把哪一種怕水的屬性攻擊招式整個澆熄呢？」'
        },
        {
          who: '快龍',
          avatar: 'assets/avatar-dragonite.jpg',
          q: '<strong>快龍拍拍翅膀壓軸考題：</strong>「對戰訓練家最愛幫我配隱藏特性『多重鱗片（多鱗）』——只要滿足什麼條件，我受到的攻擊傷害就會直接減半？」',
          opts: ['天氣是下雪的時候', 'HP 只剩一半以下的時候', 'HP 全滿的時候！'],
          ans: 2,
          okReply: '🧡 快龍開心點頭：「答對啦！只要我 HP 全滿，『多重鱗片』就能把受到的攻擊傷害直接減半，就算遇到 4 倍弱點的冰屬性招式也能穩穩扛住再反擊喔！」',
          tryReply: '🧡 快龍溫柔提示：「再想想喔～『多重鱗片』是在狀態最完美、一滴血都還沒扣的時候保護我的！」'
        }
      ]
    },

    scopeNote: {
      title: '😌 放輕鬆！這 3 種現在還不用急著學',
      cards: [
        {
          title: '以後再學：圓形圖與百分率',
          body: '把資料算成 <strong>%（百分率）</strong> 再用量角器畫圓心角切圓餅，等<strong>五、六年級</strong>再慢慢學就好。',
          note: '✅ 現在看懂長條圖、並列長條圖、省略符號與折線圖就超強！'
        },
        {
          title: '以後再學：算術平均數',
          body: '把全部柱子加起來再平分算「平均數」或「中位數」，等<strong>高年級和國中</strong>再來破關。',
          note: '✅ 現在會找最多、最少、相差多少與合起來共多少！'
        },
        {
          title: '以後再學：分組直方圖與散佈圖',
          body: '像「130～135 公分」把區間黏在一起畫的直方圖或散佈圖，等國中再認識喔。',
          note: '✅ 現在先能看懂刻度、不被視覺陷阱騙倒，就是小小觀測專家！'
        }
      ]
    },

    gemini: {
      persona: '你是一位親切、有耐心的台灣國小四年級數學老師，正在教一位 10 歲、喜歡真實小動物（想當獸醫）和寶可夢（厄鬼椪、蓋歐卡、快龍）的女生「小語」。',
      guidelines: '嚴格遵守台灣 108 課綱國小四年級統計圖範圍（長條圖、並列長條圖、省略符號、折線圖、從統計表畫長條圖），不超綱講圓形圖百分率或平均數，不用公式說教，一步一步溫柔引導她自己看懂。',
      unitLabel: '小四數學・統計圖（第 5 話：厄鬼椪、蓋歐卡與藍莓海洋觀測站）',
      defaultQuestion: '請用最簡單的生活例子，幫我再講一次長條圖和折線圖怎麼看！',
      quickPrompts: [
        { label: '🌊 為什麼省略符號會騙人', prompt: '我還是有點不懂為什麼有省略符號（波浪線）的時候，柱子看起來是 3 倍高卻不是 3 倍，可以用蓋歐卡的海星再講一次嗎？' },
        { label: '📈 長條圖 vs 折線圖', prompt: '什麼時候要畫長條圖、什麼時候要畫折線圖？可以舉兩個動物醫院的小例子讓我分辨看看嗎？' },
        { label: '📝 出 1 題讓我試試看', prompt: '請用藍莓學園海濱小海龜或厄鬼椪，出 1 題小四統計圖題目讓我試試看，先不要公布答案！' }
      ]
    }
  };
})(window);
