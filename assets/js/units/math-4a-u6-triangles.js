/* ==========================================================================
   Declarative Unit Manifest (Layer 3):
   數學四上・第 6 單元（康軒版對齊：三角形依邊分類、依角分類、雙重身分、全等與對應）
   《蒂安希、巨金怪與星光水晶屋頂》
   Pure data manifest — zero DOM manipulation or runtime control flow!
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

  /* ---- Crisp Inline SVG Geometry Figures for Warmups & Quiz (Exact Euclidean Coordinates!) ---- */
  const FIG = {
    w1RotIso:
      '<svg viewBox="0 0 320 138" width="320" height="138" aria-label="斜放的等腰三角形，邊長 8 cm、8 cm、5 cm">' +
        '<polygon points="92,18 238,52 106,124" fill="rgba(236,72,153,0.14)" stroke="#db2777" stroke-width="3" stroke-linejoin="round"/>' +
        '<text class="svg-rose" x="168" y="29" font-size="14" font-weight="900" fill="#be185d">8 cm</text>' +
        '<text class="svg-rose" x="180" y="106" font-size="14" font-weight="900" fill="#be185d">8 cm</text>' +
        '<text class="svg-sky" x="52" y="80" font-size="14" font-weight="900" fill="#0284c7">5 cm</text>' +
      '</svg>',
    w2ObtuseCheck:
      '<svg viewBox="0 0 320 132" width="320" height="132" aria-label="有一個大於直角的鈍角三角形">' +
        '<polygon points="48,96 146,84 274,30" fill="rgba(249,115,22,0.14)" stroke="#ea580c" stroke-width="3" stroke-linejoin="round"/>' +
        '<line x1="146" y1="84" x2="138" y2="20" stroke="#0284c7" stroke-width="2" stroke-dasharray="5,4"/>' +
        '<path d="M132,85 A16,16 0 0,1 160,77" fill="none" stroke="#ea580c" stroke-width="2.6"/>' +
        '<text class="svg-sky" x="150" y="40" font-size="12" font-weight="900" fill="#0284c7">90° 直角線</text>' +
        '<text class="svg-amber" x="128" y="116" font-size="13" font-weight="900" fill="#c2410c">最大角比直角還開！</text>' +
      '</svg>',
    w3Congruent:
      '<svg viewBox="0 0 360 136" width="360" height="136" aria-label="全等三角形 ABC 與翻轉旋轉的 DEF">' +
        '<polygon points="36,106 152,106 72,43" fill="rgba(14,165,233,0.14)" stroke="#0284c7" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<text class="svg-sky" x="68" y="34" font-size="13" font-weight="900" fill="#0369a1">A</text>' +
        '<text class="svg-sky" x="21" y="114" font-size="13" font-weight="900" fill="#0369a1">B</text>' +
        '<text class="svg-sky" x="157" y="114" font-size="13" font-weight="900" fill="#0369a1">C</text>' +
        '<text class="svg-rose" x="16" y="74" font-size="12" font-weight="900" fill="#be185d">5 cm</text>' +
        '<text class="svg-mint" x="116" y="68" font-size="12" font-weight="900" fill="#0f766e">7 cm</text>' +
        '<text class="svg-sky" x="78" y="124" font-size="12" font-weight="900" fill="#0284c7">8 cm</text>' +
        '<polygon points="212,38 327,54 239,106" fill="rgba(236,72,153,0.14)" stroke="#db2777" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<text class="svg-rose" x="197" y="40" font-size="13" font-weight="900" fill="#be185d">D</text>' +
        '<text class="svg-rose" x="332" y="58" font-size="13" font-weight="900" fill="#be185d">E</text>' +
        '<text class="svg-rose" x="234" y="123" font-size="13" font-weight="900" fill="#be185d">F</text>' +
        '<text class="svg-sky" x="258" y="36" font-size="12" font-weight="900" fill="#0284c7">8 cm</text>' +
        '<text class="svg-rose" x="188" y="82" font-size="12" font-weight="900" fill="#be185d">5 cm</text>' +
        '<text class="svg-mint" x="292" y="96" font-size="12" font-weight="900" fill="#0f766e">7 cm</text>' +
      '</svg>',
    q3Right:
      '<svg viewBox="0 0 300 130" width="300" height="130" aria-label="三個角為 35 度、55 度、90 度的旋轉直角三角形">' +
        '<polygon points="72,96 128,30 222,110" fill="rgba(14,165,233,0.14)" stroke="#0284c7" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<text class="svg-rose" x="115" y="55" font-size="13" font-weight="900" fill="#dc2626">90°</text>' +
        '<text class="svg-sky" x="90" y="93" font-size="12" font-weight="900" fill="#0369a1">55°</text>' +
        '<text class="svg-sky" x="174" y="102" font-size="12" font-weight="900" fill="#0369a1">35°</text>' +
      '</svg>',
    q4RightIso:
      '<svg viewBox="0 0 300 128" width="300" height="128" aria-label="有一個直角且兩夾邊各長 6 cm 的等腰直角三角形">' +
        '<polygon points="100,104 100,24 180,104" fill="rgba(16,185,129,0.15)" stroke="#059669" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<polyline points="100,88 116,88 116,104" fill="none" stroke="#dc2626" stroke-width="2.4"/>' +
        '<text class="svg-mint" x="56" y="68" font-size="13" font-weight="900" fill="#047857">6 cm</text>' +
        '<text class="svg-mint" x="124" y="122" font-size="13" font-weight="900" fill="#047857">6 cm</text>' +
        '<text class="svg-rose" x="120" y="96" font-size="12" font-weight="900" fill="#dc2626">90°</text>' +
      '</svg>',
    q5CongB:
      '<svg viewBox="0 0 360 134" width="360" height="134" aria-label="全等三角形甲乙丙與丁戊己">' +
        '<polygon points="34,104 154,104 84,26" fill="rgba(14,165,233,0.14)" stroke="#0284c7" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<text class="svg-sky" x="80" y="19" font-size="13" font-weight="900" fill="#0369a1">甲</text>' +
        '<text class="svg-sky" x="18" y="110" font-size="13" font-weight="900" fill="#0369a1">乙</text>' +
        '<text class="svg-sky" x="158" y="110" font-size="13" font-weight="900" fill="#0369a1">丙</text>' +
        '<text class="svg-rose" x="18" y="66" font-size="12" font-weight="900" fill="#be185d">6 cm</text>' +
        '<text class="svg-mint" x="124" y="64" font-size="12" font-weight="900" fill="#0f766e">7 cm</text>' +
        '<text class="svg-sky" x="80" y="121" font-size="12" font-weight="900" fill="#0284c7">9 cm</text>' +
        '<polygon points="214,32 336,42 277,115" fill="rgba(168,85,247,0.14)" stroke="#7c3aed" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<text class="svg-sky" x="198" y="34" font-size="13" font-weight="900" fill="#6d28d9">丁</text>' +
        '<text class="svg-sky" x="340" y="46" font-size="13" font-weight="900" fill="#6d28d9">戊</text>' +
        '<text class="svg-sky" x="273" y="130" font-size="13" font-weight="900" fill="#6d28d9">己</text>' +
        '<text class="svg-sky" x="264" y="29" font-size="12" font-weight="900" fill="#0284c7">9 cm</text>' +
        '<text class="svg-mint" x="206" y="86" font-size="12" font-weight="900" fill="#0f766e">7 cm</text>' +
        '<text class="svg-rose" x="312" y="92" font-size="12" font-weight="900" fill="#be185d">6 cm</text>' +
      '</svg>',
    q5CongC:
      '<svg viewBox="0 0 360 132" width="360" height="132" aria-label="全等三角形 PQR 與 XYZ">' +
        '<polygon points="36,104 152,104 64,34" fill="rgba(14,165,233,0.14)" stroke="#0284c7" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<text class="svg-sky" x="58" y="26" font-size="13" font-weight="900" fill="#0369a1">P</text>' +
        '<text class="svg-sky" x="22" y="110" font-size="13" font-weight="900" fill="#0369a1">Q</text>' +
        '<text class="svg-sky" x="156" y="110" font-size="13" font-weight="900" fill="#0369a1">R</text>' +
        '<text class="svg-rose" x="14" y="70" font-size="12" font-weight="900" fill="#be185d">4 cm</text>' +
        '<text class="svg-mint" x="112" y="64" font-size="12" font-weight="900" fill="#0f766e">6 cm</text>' +
        '<text class="svg-sky" x="78" y="121" font-size="12" font-weight="900" fill="#0284c7">7 cm</text>' +
        '<polygon points="218,38 334,38 246,108" fill="rgba(236,72,153,0.14)" stroke="#db2777" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<text class="svg-rose" x="204" y="42" font-size="13" font-weight="900" fill="#be185d">X</text>' +
        '<text class="svg-rose" x="338" y="42" font-size="13" font-weight="900" fill="#be185d">Y</text>' +
        '<text class="svg-rose" x="242" y="125" font-size="13" font-weight="900" fill="#be185d">Z</text>' +
        '<text class="svg-sky" x="262" y="30" font-size="12" font-weight="900" fill="#0284c7">7 cm</text>' +
        '<text class="svg-rose" x="192" y="80" font-size="12" font-weight="900" fill="#be185d">4 cm</text>' +
        '<text class="svg-mint" x="296" y="88" font-size="12" font-weight="900" fill="#0f766e">6 cm</text>' +
      '</svg>',
    q8CongPerim:
      '<svg viewBox="0 0 360 136" width="360" height="136" aria-label="全等三角形 ABC 與 DEF，利用對應邊算周長與對應角">' +
        '<polygon points="36,106 152,106 72,43" fill="rgba(14,165,233,0.14)" stroke="#0284c7" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<text class="svg-sky" x="68" y="34" font-size="13" font-weight="900" fill="#0369a1">A</text>' +
        '<text class="svg-sky" x="21" y="114" font-size="13" font-weight="900" fill="#0369a1">B</text>' +
        '<text class="svg-sky" x="157" y="114" font-size="13" font-weight="900" fill="#0369a1">C</text>' +
        '<text class="svg-rose" x="16" y="74" font-size="12" font-weight="900" fill="#be185d">5 cm</text>' +
        '<text class="svg-mint" x="116" y="68" font-size="12" font-weight="900" fill="#0f766e">7 cm</text>' +
        '<text class="svg-sky" x="88" y="124" font-size="12" font-weight="900" fill="#64748b">?</text>' +
        '<text class="svg-amber" x="48" y="97" font-size="11" font-weight="900" fill="#ea580c">60°</text>' +
        '<polygon points="212,38 327,54 239,106" fill="rgba(236,72,153,0.14)" stroke="#db2777" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<text class="svg-rose" x="197" y="40" font-size="13" font-weight="900" fill="#be185d">D</text>' +
        '<text class="svg-rose" x="332" y="58" font-size="13" font-weight="900" fill="#be185d">E</text>' +
        '<text class="svg-rose" x="234" y="123" font-size="13" font-weight="900" fill="#be185d">F</text>' +
        '<text class="svg-sky" x="258" y="36" font-size="12" font-weight="900" fill="#0284c7">8 cm</text>' +
        '<text class="svg-amber" x="224" y="60" font-size="11" font-weight="900" fill="#ea580c">∠D = ?</text>' +
      '</svg>'
  };

  /* ---- Scheme A: Full-Width Crisp Vector Teaching Whiteboards (Beat 2 -> Beat 3 Progressive Reveal!) ---- */
  const BOARD = {
    s1:
      '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="A號正三角形與斜放的B號等腰三角形教學白板">' +
        /* Center subtle divider */
        '<line x1="440" y1="68" x2="440" y2="458" stroke="var(--bd-muted)" stroke-width="2" stroke-dasharray="7,7" opacity="0.32"/>' +
        /* ---- LEFT: A號木架 (Exact Equilateral 6-6-6 cm, rotated) ---- */
        '<text x="235" y="96" text-anchor="middle" font-size="28" font-weight="900" fill="var(--bd-rose)">A 號木架</text>' +
        '<polygon points="259,138 321,327 126,286" fill="var(--bd-rose-soft)" stroke="var(--bd-rose)" stroke-width="6" stroke-linejoin="round"/>' +
        '<text x="150" y="200" text-anchor="end" font-size="26" font-weight="900" fill="var(--bd-rose)">6 cm</text>' +
        '<text x="318" y="232" text-anchor="start" font-size="26" font-weight="900" fill="var(--bd-rose)">6 cm</text>' +
        '<text x="218" y="346" text-anchor="middle" font-size="26" font-weight="900" fill="var(--bd-rose)">6 cm</text>' +
        /* Beat 3 Solve Reveal: A */
        '<g class="b-solve" style="--d:0.06s">' +
          '<line x1="183" y1="204" x2="201" y2="220" stroke="var(--bd-rose)" stroke-width="4.5" stroke-linecap="round"/>' +
          '<line x1="279" y1="236" x2="302" y2="229" stroke="var(--bd-rose)" stroke-width="4.5" stroke-linecap="round"/>' +
          '<line x1="226" y1="295" x2="221" y2="318" stroke="var(--bd-rose)" stroke-width="4.5" stroke-linecap="round"/>' +
          '<path d="M243,156 A26,26 0 0,0 267,163" fill="none" stroke="var(--bd-rose)" stroke-width="4"/>' +
          '<path d="M313,302 A26,26 0 0,0 296,321" fill="none" stroke="var(--bd-rose)" stroke-width="4"/>' +
          '<path d="M151,291 A26,26 0 0,0 143,267" fill="none" stroke="var(--bd-rose)" stroke-width="4"/>' +
          '<text x="224" y="264" text-anchor="middle" font-size="20" font-weight="900" fill="var(--bd-ink)">三個角皆 60°</text>' +
        '</g>' +
        '<g class="b-solve" style="--d:0.20s">' +
          '<rect x="76" y="394" width="318" height="54" rx="27" fill="var(--bd-pill-bg)" stroke="var(--bd-rose)" stroke-width="3.5"/>' +
          '<text x="235" y="430" text-anchor="middle" font-size="25" font-weight="900" fill="var(--bd-rose)">正三角形（3 邊等長）</text>' +
        '</g>' +

        /* ---- RIGHT: B號木架 (Exact Euclidean 7-7-4 cm, slanted!) ---- */
        '<text x="655" y="96" text-anchor="middle" font-size="28" font-weight="900" fill="var(--bd-sky)">B 號木架（斜放）</text>' +
        '<polygon points="565,171 496,289 728,344" fill="var(--bd-sky-soft)" stroke="var(--bd-sky)" stroke-width="6" stroke-linejoin="round"/>' +
        '<text x="502" y="218" text-anchor="end" font-size="26" font-weight="900" fill="var(--bd-orange)">4 cm</text>' +
        '<text x="664" y="238" text-anchor="start" font-size="26" font-weight="900" fill="var(--bd-sky)">7 cm</text>' +
        '<text x="580" y="358" text-anchor="middle" font-size="26" font-weight="900" fill="var(--bd-sky)">7 cm</text>' +
        /* Beat 3 Solve Reveal: B */
        '<g class="b-solve" style="--d:0.12s">' +
          /* Highlight base in orange */
          '<line x1="565" y1="171" x2="496" y2="289" stroke="var(--bd-orange)" stroke-width="7.5" stroke-linecap="round"/>' +
          '<text x="502" y="186" text-anchor="end" font-size="23" font-weight="900" fill="var(--bd-orange)">底邊</text>' +
          /* Double ticks on the two 7cm legs */
          '<line x1="635" y1="262" x2="651" y2="246" stroke="var(--bd-sky)" stroke-width="4.2" stroke-linecap="round"/>' +
          '<line x1="644" y1="271" x2="660" y2="255" stroke="var(--bd-sky)" stroke-width="4.2" stroke-linecap="round"/>' +
          '<line x1="605" y1="304" x2="599" y2="325" stroke="var(--bd-sky)" stroke-width="4.2" stroke-linecap="round"/>' +
          '<line x1="617" y1="307" x2="611" y2="328" stroke="var(--bd-sky)" stroke-width="4.2" stroke-linecap="round"/>' +
          '<text x="728" y="238" text-anchor="start" font-size="22" font-weight="900" fill="var(--bd-sky)">（腰）</text>' +
          '<text x="626" y="358" text-anchor="start" font-size="22" font-weight="900" fill="var(--bd-sky)">（腰）</text>' +
          /* Equal base angles + apex label */
          '<path d="M551,195 A28,28 0 0,0 584,191" fill="none" stroke="var(--bd-mint)" stroke-width="4.5"/>' +
          '<path d="M523,295 A28,28 0 0,0 510,265" fill="none" stroke="var(--bd-mint)" stroke-width="4.5"/>' +
          '<text x="582" y="275" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-mint)">兩底角相等</text>' +
          '<text x="748" y="354" text-anchor="start" font-size="23" font-weight="900" fill="var(--bd-amber)">頂角</text>' +
        '</g>' +
        '<g class="b-solve" style="--d:0.26s">' +
          '<rect x="496" y="394" width="318" height="54" rx="27" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="3.5"/>' +
          '<text x="655" y="430" text-anchor="middle" font-size="25" font-weight="900" fill="var(--bd-sky)">等腰三角形（2 邊等長）</text>' +
        '</g>' +
      '</svg>',

    s2:
      '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="銳角、直角與鈍角三角形以最大角分類教學白板">' +
        /* ---- ① 號帆：銳角三角形 (Top-Left) ---- */
        '<text x="92" y="106" font-size="26" font-weight="900" fill="var(--bd-mint)">① 號帆</text>' +
        '<polygon points="222,94 134,234 316,222" fill="var(--bd-mint-soft)" stroke="var(--bd-mint)" stroke-width="5.5" stroke-linejoin="round"/>' +
        '<g class="b-solve" style="--d:0.06s">' +
          '<path d="M208,116 A25,25 0 0,0 237,114" fill="none" stroke="var(--bd-mint)" stroke-width="4"/>' +
          '<path d="M159,232 A25,25 0 0,0 148,212" fill="none" stroke="var(--bd-mint)" stroke-width="4"/>' +
          '<path d="M300,202 A25,25 0 0,0 291,223" fill="none" stroke="var(--bd-mint)" stroke-width="4"/>' +
          '<rect x="78" y="248" width="290" height="44" rx="22" fill="var(--bd-pill-bg)" stroke="var(--bd-mint)" stroke-width="3"/>' +
          '<text x="223" y="278" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-mint)">3 銳角 ➔ 銳角三角形</text>' +
        '</g>' +

        /* ---- ② 號帆：旋轉直角三角形 (Top-Right, exact 90° at 622,100) ---- */
        '<text x="742" y="106" font-size="26" font-weight="900" fill="var(--bd-sky)">② 號帆</text>' +
        '<polygon points="622,100 507,192 724,229" fill="var(--bd-sky-soft)" stroke="var(--bd-sky)" stroke-width="5.5" stroke-linejoin="round"/>' +
        '<g class="b-solve" style="--d:0.14s">' +
          /* Exact rotated right-angle square at (622,100) */
          '<polyline points="605,114 619,131 636,117" fill="none" stroke="var(--bd-red)" stroke-width="4.5" stroke-linejoin="round"/>' +
          '<text x="622" y="164" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-red)">90°</text>' +
          '<rect x="488" y="248" width="290" height="44" rx="22" fill="var(--bd-pill-bg)" stroke="var(--bd-sky)" stroke-width="3"/>' +
          '<text x="633" y="278" text-anchor="middle" font-size="23" font-weight="900" fill="var(--bd-sky)">1 直角 ➔ 直角三角形</text>' +
        '</g>' +

        /* ---- ③ 號帆：鈍角三角形＋藍色三角板實測超出 90° (Bottom-Center) ---- */
        '<text x="110" y="366" font-size="26" font-weight="900" fill="var(--bd-orange)">③ 號帆</text>' +
        '<polygon points="222,324 442,406 668,324" fill="var(--bd-orange-soft)" stroke="var(--bd-orange)" stroke-width="5.5" stroke-linejoin="round"/>' +
        '<g class="b-solve" style="--d:0.22s">' +
          /* Blue 90° set-square flush on left leg at (442,406) + dashed perpendicular line */
          '<polygon points="442,406 322,361 482,300" fill="rgba(14,165,233,0.18)" stroke="var(--bd-sky)" stroke-width="3" stroke-linejoin="round"/>' +
          '<line x1="442" y1="406" x2="486" y2="290" stroke="var(--bd-sky)" stroke-width="3.5" stroke-dasharray="7,5"/>' +
          '<path d="M407,393 A38,38 0 0,1 478,393" fill="none" stroke="var(--bd-orange)" stroke-width="5"/>' +
          '<text x="502" y="346" font-size="23" font-weight="900" fill="var(--bd-red)">超出 90°！</text>' +
          '<rect x="206" y="424" width="468" height="48" rx="24" fill="var(--bd-pill-bg)" stroke="var(--bd-orange)" stroke-width="3.2"/>' +
          '<text x="440" y="456" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-orange)">1 鈍角（最大角 ＞ 90°）➔ 鈍角三角形</text>' +
        '</g>' +
      '</svg>',

    s3:
      '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="等腰直角三角形、鈍角等腰三角形與兩個直角不可能合攏證明白板">' +
        '<line x1="316" y1="74" x2="316" y2="458" stroke="var(--bd-muted)" stroke-width="2" stroke-dasharray="7,7" opacity="0.28"/>' +
        '<line x1="604" y1="74" x2="604" y2="458" stroke="var(--bd-muted)" stroke-width="2" stroke-dasharray="7,7" opacity="0.28"/>' +

        /* ---- Col 1: 甲支架 (Exact 5-5 Isosceles Right Triangle) ---- */
        '<text x="176" y="102" text-anchor="middle" font-size="27" font-weight="900" fill="var(--bd-mint)">甲支架</text>' +
        '<polygon points="104,158 104,344 290,344" fill="var(--bd-mint-soft)" stroke="var(--bd-mint)" stroke-width="6" stroke-linejoin="round"/>' +
        '<polyline points="104,316 132,316 132,344" fill="none" stroke="var(--bd-red)" stroke-width="4.5"/>' +
        '<text x="90" y="258" text-anchor="end" font-size="25" font-weight="900" fill="var(--bd-mint)">5 cm</text>' +
        '<text x="197" y="382" text-anchor="middle" font-size="25" font-weight="900" fill="var(--bd-mint)">5 cm</text>' +
        '<g class="b-solve" style="--d:0.06s">' +
          '<line x1="94" y1="250" x2="114" y2="250" stroke="var(--bd-mint)" stroke-width="4.5" stroke-linecap="round"/>' +
          '<line x1="197" y1="334" x2="197" y2="354" stroke="var(--bd-mint)" stroke-width="4.5" stroke-linecap="round"/>' +
          '<text x="114" y="232" font-size="20" font-weight="900" fill="var(--bd-sky)">45°</text>' +
          '<text x="224" y="330" font-size="21" font-weight="900" fill="var(--bd-sky)">45°</text>' +
          '<rect x="50" y="404" width="248" height="50" rx="25" fill="var(--bd-pill-bg)" stroke="var(--bd-mint)" stroke-width="3.2"/>' +
          '<text x="174" y="438" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-mint)">等腰直角三角形</text>' +
        '</g>' +

        /* ---- Col 2: 乙支架 (Exact 6-6 Obtuse Isosceles Triangle) ---- */
        '<text x="460" y="102" text-anchor="middle" font-size="27" font-weight="900" fill="var(--bd-rose)">乙支架</text>' +
        '<polygon points="460,248 342,344 578,344" fill="var(--bd-rose-soft)" stroke="var(--bd-rose)" stroke-width="6" stroke-linejoin="round"/>' +
        '<text x="394" y="276" text-anchor="end" font-size="25" font-weight="900" fill="var(--bd-rose)">6 cm</text>' +
        '<text x="526" y="276" text-anchor="start" font-size="25" font-weight="900" fill="var(--bd-rose)">6 cm</text>' +
        '<g class="b-solve" style="--d:0.14s">' +
          /* Obtuse arc at apex */
          '<path d="M432,271 A36,36 0 0,0 488,271" fill="var(--bd-amber-soft)" stroke="var(--bd-orange)" stroke-width="4.5"/>' +
          '<text x="460" y="226" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-orange)">鈍角 ＞ 90°</text>' +
          /* Double ticks on both 6cm legs */
          '<line x1="392" y1="286" x2="404" y2="302" stroke="var(--bd-rose)" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="402" y1="278" x2="414" y2="294" stroke="var(--bd-rose)" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="528" y1="286" x2="516" y2="302" stroke="var(--bd-rose)" stroke-width="4" stroke-linecap="round"/>' +
          '<line x1="518" y1="278" x2="506" y2="294" stroke="var(--bd-rose)" stroke-width="4" stroke-linecap="round"/>' +
          '<rect x="336" y="404" width="248" height="50" rx="25" fill="var(--bd-pill-bg)" stroke="var(--bd-rose)" stroke-width="3.2"/>' +
          '<text x="460" y="438" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-rose)">鈍角等腰三角形</text>' +
        '</g>' +

        /* ---- Col 3: 2 個直角？ (Visual Parallel Proof!) ---- */
        '<text x="742" y="102" text-anchor="middle" font-size="27" font-weight="900" fill="var(--bd-amber)">2 個直角？</text>' +
        '<polyline points="670,276 670,344 814,344 814,276" fill="none" stroke="var(--bd-amber)" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<polyline points="670,318 696,318 696,344" fill="none" stroke="var(--bd-amber)" stroke-width="4"/>' +
        '<polyline points="814,318 788,318 788,344" fill="none" stroke="var(--bd-amber)" stroke-width="4"/>' +
        '<text class="b-pre" x="742" y="220" text-anchor="middle" font-size="44" font-weight="900" fill="var(--bd-muted)">？</text>' +
        '<g class="b-solve" style="--d:0.22s">' +
          '<line x1="670" y1="272" x2="670" y2="146" stroke="var(--bd-red)" stroke-width="5.5" stroke-dasharray="10,8"/>' +
          '<polygon points="670,130 658,154 682,154" fill="var(--bd-red)"/>' +
          '<line x1="814" y1="272" x2="814" y2="146" stroke="var(--bd-red)" stroke-width="5.5" stroke-dasharray="10,8"/>' +
          '<polygon points="814,130 802,154 826,154" fill="var(--bd-red)"/>' +
          '<rect x="652" y="196" width="180" height="40" rx="12" fill="var(--bd-pill-bg)" stroke="var(--bd-red)" stroke-width="2.5"/>' +
          '<text x="742" y="224" text-anchor="middle" font-size="22" font-weight="900" fill="var(--bd-red)">平行合不攏 ✕</text>' +
          '<rect x="654" y="404" width="176" height="50" rx="25" fill="var(--bd-pill-bg)" stroke="var(--bd-red)" stroke-width="3.2"/>' +
          '<text x="742" y="438" text-anchor="middle" font-size="24" font-weight="900" fill="var(--bd-red)">不可能 ✕</text>' +
        '</g>' +
      '</svg>',

    s4:
      '<svg viewBox="0 0 880 495" preserveAspectRatio="xMidYMid meet" role="img" aria-label="全等三角形ABC與翻轉旋轉的DEF對應邊與對應頂點教學白板">' +
        /* ---- Left: △ABC (Exact 5-7-8 cm: B=108,342 C=380,342 A=193,195) ---- */
        '<text x="236" y="102" text-anchor="middle" font-size="28" font-weight="900" fill="var(--bd-sky)">△ABC</text>' +
        '<polygon points="193,195 108,342 380,342" fill="var(--bd-sky-soft)" stroke="var(--bd-sky)" stroke-width="5.5" stroke-linejoin="round"/>' +
        '<text x="193" y="176" text-anchor="middle" font-size="28" font-weight="900" fill="var(--bd-rose)">A</text>' +
        '<text x="86" y="354" text-anchor="end" font-size="28" font-weight="900" fill="var(--bd-sky)">B</text>' +
        '<text x="396" y="354" text-anchor="start" font-size="28" font-weight="900" fill="var(--bd-mint)">C</text>' +
        '<text x="136" y="264" text-anchor="end" font-size="25" font-weight="900" fill="var(--bd-rose)">5 cm</text>' +
        '<text x="302" y="254" text-anchor="start" font-size="25" font-weight="900" fill="var(--bd-mint)">7 cm</text>' +
        '<text x="244" y="378" text-anchor="middle" font-size="25" font-weight="900" fill="var(--bd-sky)">8 cm</text>' +

        /* ---- Right: △DEF (Exact congruent flipped + rotated: D=500,294 E=722,136 F=655,365) ---- */
        '<text x="642" y="102" text-anchor="middle" font-size="28" font-weight="900" fill="var(--bd-rose)">△DEF（翻轉＋旋轉）</text>' +
        '<polygon points="500,294 722,136 655,365" fill="var(--bd-rose-soft)" stroke="var(--bd-rose)" stroke-width="5.5" stroke-linejoin="round"/>' +
        '<text x="484" y="306" text-anchor="end" font-size="28" font-weight="900" fill="var(--bd-sky)">D</text>' +
        '<text x="740" y="142" text-anchor="start" font-size="28" font-weight="900" fill="var(--bd-mint)">E</text>' +
        '<text x="668" y="392" text-anchor="start" font-size="28" font-weight="900" fill="var(--bd-rose)">F</text>' +
        '<text x="598" y="200" text-anchor="end" font-size="25" font-weight="900" fill="var(--bd-sky)">8 cm</text>' +
        '<text x="708" y="274" text-anchor="start" font-size="25" font-weight="900" fill="var(--bd-mint)">7 cm</text>' +
        '<text x="562" y="362" text-anchor="end" font-size="25" font-weight="900" fill="var(--bd-rose)">5 cm</text>' +

        /* ---- Beat 3 Solve Reveal: Color-Matched Corresponding Edges + Vertices + Answer Pill ---- */
        '<g class="b-solve" style="--d:0.08s">' +
          /* 5 cm Rose pair: AB <-> DF */
          '<line x1="193" y1="195" x2="108" y2="342" stroke="var(--bd-rose)" stroke-width="8" stroke-linecap="round"/>' +
          '<line x1="500" y1="294" x2="655" y2="365" stroke="var(--bd-rose)" stroke-width="8" stroke-linecap="round"/>' +
          /* 7 cm Mint pair: AC <-> EF */
          '<line x1="193" y1="195" x2="380" y2="342" stroke="var(--bd-mint)" stroke-width="8" stroke-linecap="round"/>' +
          '<line x1="722" y1="136" x2="655" y2="365" stroke="var(--bd-mint)" stroke-width="8" stroke-linecap="round"/>' +
          /* 8 cm Sky pair: BC <-> DE */
          '<line x1="108" y1="342" x2="380" y2="342" stroke="var(--bd-sky)" stroke-width="8" stroke-linecap="round"/>' +
          '<line x1="500" y1="294" x2="722" y2="136" stroke="var(--bd-sky)" stroke-width="8" stroke-linecap="round"/>' +
          /* Color-matched vertex dots: A/F rose, B/D sky, C/E mint */
          '<circle cx="193" cy="195" r="9" fill="var(--bd-rose)" stroke="#fff" stroke-width="2.5"/>' +
          '<circle cx="655" cy="365" r="9" fill="var(--bd-rose)" stroke="#fff" stroke-width="2.5"/>' +
          '<circle cx="108" cy="342" r="9" fill="var(--bd-sky)" stroke="#fff" stroke-width="2.5"/>' +
          '<circle cx="500" cy="294" r="9" fill="var(--bd-sky)" stroke="#fff" stroke-width="2.5"/>' +
          '<circle cx="380" cy="342" r="9" fill="var(--bd-mint)" stroke="#fff" stroke-width="2.5"/>' +
          '<circle cx="722" cy="136" r="9" fill="var(--bd-mint)" stroke="#fff" stroke-width="2.5"/>' +
        '</g>' +
        '<g class="b-solve" style="--d:0.22s">' +
          '<rect x="134" y="416" width="612" height="54" rx="27" fill="var(--bd-pill-bg)" stroke="var(--bd-amber)" stroke-width="3.5"/>' +
          '<text x="440" y="452" text-anchor="middle" font-size="26" font-weight="900" fill="var(--bd-ink)">對應頂點：<tspan fill="var(--bd-rose)">A ↔ F</tspan>  •  <tspan fill="var(--bd-sky)">B ↔ D</tspan>  •  <tspan fill="var(--bd-mint)">C ↔ E</tspan></text>' +
        '</g>' +
      '</svg>'
  };

  const UNIT_DATA = {
    meta: {
      unitKey: 'el_unit_triangles_v1',
      epChip: '🔺 星光獸醫旅團・第 6 話',
      title: '💎 蒂安希、巨金怪與星光水晶屋頂',
      subtitle: '屋頂花園・水晶露臺・木工坊・星光廣場',
      quizNavLabel: '💎 水晶建築任務',
      quizTitle: '💎 水晶建築任務',
      retryWord: '換個數字',
      quizVer: 1,
      themeColor: { light: '#fdf4f8', dark: '#141122' },
      partners: [
        { name: '蒂安希', avatar: 'assets/avatar-diancie.jpg' },
        { name: '巨金怪', avatar: 'assets/avatar-metagross.jpg' }
      ]
    },

    avatars: {
      mei: {
        name: '💜 小語',
        img: 'assets/avatar-xiaomei.jpg',
        align: 'left',
        ring: '#ec4899',
        tagBg: '#fce7f3',
        tagInk: '#be185d',
        bubbleBg: '#ffffff',
        bubbleBorder: '#f9a8d4'
      },
      diancie: {
        name: '💎 蒂安希',
        img: 'assets/avatar-diancie.jpg',
        align: 'right',
        ring: '#ec4899',
        tagBg: '#fce7f3',
        tagInk: '#be185d',
        bubbleBg: '#fff5fa',
        bubbleBorder: '#f472b6'
      },
      metagross: {
        name: '🤖 巨金怪',
        img: 'assets/avatar-metagross.jpg',
        align: 'right',
        ring: '#0284c7',
        tagBg: '#e0f2fe',
        tagInk: '#0369a1',
        bubbleBg: '#f0f9ff',
        bubbleBorder: '#7dd3fc'
      }
    },

    compVidMap: {
      'assets/math-tri-s1-before.jpg': 'assets/anim/tri-s1-before-loop.mp4',
      'assets/math-tri-s1-after.jpg': 'assets/anim/tri-s1-after-loop.mp4',
      'assets/math-tri-s2-before.jpg': 'assets/anim/tri-s2-before-loop.mp4',
      'assets/math-tri-s2-after.jpg': 'assets/anim/tri-s2-after-loop.mp4',
      'assets/math-tri-s3-before.jpg': 'assets/anim/tri-s3-before-loop.mp4',
      'assets/math-tri-s3-after.jpg': 'assets/anim/tri-s3-after-loop.mp4',
      'assets/math-tri-s4-before.jpg': 'assets/anim/tri-s4-before-loop.mp4',
      'assets/math-tri-s4-after.jpg': 'assets/anim/tri-s4-after-loop.mp4'
    },

    scenes: [
      /* ==================== SCENE 1: 依邊分類（正三角形 vs 等腰三角形，旋轉破底邊捷徑） ==================== */
      {
        navLabel: '🐰 1. 屋頂花園：正三角形與等腰三角形',
        title: '第 1 站・密阿雷屋頂花園：量量邊長！斜放也能一眼找出「腰」和「底邊」',
        img: 'assets/math-tri-s1-before.jpg',
        imgAfter: 'assets/math-tri-s1-after.jpg',
        vidBeforeLoop: 'assets/anim/tri-s1-before-loop.mp4',
        vidTrans: 'assets/anim/tri-s1-trans.mp4',
        vidAfterLoop: 'assets/anim/tri-s1-after-loop.mp4',
        board: {
          badge: '📐 第 1 站・依邊分類白板',
          woodTone: 'oak',
          guides: [
            { img: 'assets/avatar-xiaomei.jpg', name: '小語' },
            { img: 'assets/avatar-metagross.jpg', name: '巨金怪' }
          ],
          svg: BOARD.s1
        },
        alt: '小語在密阿雷屋頂花園右側拿木尺和垂耳兔一起觀察左側畫板上的兩塊斜放三角形木架，巨金怪在右上晴空盤旋',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成數學眼光 (→) ▶',
            chats: [
              { who: 'mei', text: '「前一站剛幫海洋觀測站整理完圖表，今天要幫垂耳兔搭超穩的三角形小帳篷！畫板上這兩塊木架都 <span class="hl-a">斜斜放著</span>，A 號三條邊都是 <span class="hl-b">6 cm</span>，B 號卻是 <span class="hl-c">7 cm、7 cm、4 cm</span> 耶！」' },
              { who: 'metagross', text: '「我的四顆超級大腦剛量好了！別被木架歪斜的擺法騙過去喔——想幫三角形取名字，先比比看『有幾條邊一樣長』，就能找出哪兩條是腰、哪一條才是真正的底邊！」' }
            ]
          },
          {
            kind: 'math-translate',
            nextLabel: '③ 標出等長記號與底角 (→) ▶',
            headTitle: '🔄 翻譯成數學：依「邊長」幫三角形分類（不看擺放方向！）',
            headChip: '第 1 站・依邊分類',
            rows: [
              { who: 'mei', life: 'A 號木架：三條邊量出來都是 6 cm', math: '3 條邊等長 ➔ 正三角形' },
              { who: 'metagross', life: 'B 號木架：兩條邊 7 cm、另一條 4 cm', math: '2 條邊等長 ➔ 等腰三角形' },
              { who: 'mei', life: 'B 號斜躺著，誰才是「腰」和「底邊」？', math: '先找兩條一樣長的邊！' }
            ],
            why: '💡 <strong>破除陷阱：</strong>不要以為「擺在最下面的那一條」就是底邊！等腰三角形先找<strong>一樣長的兩條邊（叫「腰」）</strong>，剩下那一條不管朝上、朝左還是斜躺，都叫<strong>「底邊」</strong>！'
          },
          {
            kind: 'math-solve',
            headTitle: '🎉 看大圖！等長記號與相等的角全亮起來囉！',
            headChip: '第 1 站・破解完成',
            rows: [
              { who: 'mei', life: 'A 號正三角形（6 cm、6 cm、6 cm）', math: '3 邊等長，且 3 個角都是 60°' },
              { who: 'metagross', life: 'B 號等腰三角形（7 cm、7 cm、4 cm）', math: '兩腰 = 7 cm，底邊 = 4 cm' },
              { who: 'mei', life: '兩腰夾著「頂角」，底邊兩端是「底角」', pill: '重要發現', math: '兩個底角一樣大！', solved: true }
            ],
            aha: '「喔～原來 B 號就算歪著放，只要找到那兩條都是 7 cm 的『腰』，就能立刻認出 4 cm 是底邊、旁邊的兩個『底角』也一模一樣大；而正三角形三條邊都等長，順手用量角器一量，三個角竟然剛好全都是 60° 呢！」'
          }
        ]
      },

      /* ==================== SCENE 2: 依角分類（銳角／直角／鈍角，破解 2 銳角迷思） ==================== */
      {
        navLabel: '💎 2. 水晶露臺：銳角、直角與鈍角三角形',
        title: '第 2 站・陽光水晶露臺：用三角板比最大角！破解「有兩個銳角」大陷阱',
        img: 'assets/math-tri-s2-before.jpg',
        imgAfter: 'assets/math-tri-s2-after.jpg',
        vidBeforeLoop: 'assets/anim/tri-s2-before-loop.mp4',
        vidTrans: 'assets/anim/tri-s2-trans.mp4',
        vidAfterLoop: 'assets/anim/tri-s2-after-loop.mp4',
        board: {
          badge: '📐 第 2 站・依角分類白板',
          woodTone: 'rose',
          guides: [
            { img: 'assets/avatar-xiaomei.jpg', name: '小語' },
            { img: 'assets/avatar-diancie.jpg', name: '蒂安希' }
          ],
          svg: BOARD.s2
        },
        alt: '小語在左側陽光水晶露臺舉著透明藍色直角三角板，與蒂安希和三花貓一起測量右側粉金展板上的三片旋轉水晶三角形',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 用三角板翻譯成數學 (→) ▶',
            chats: [
              { who: 'mei', text: '「哇，蒂安希的水晶遮陽帆好閃亮！可是三花貓剛剛歪著頭看半天——右邊展板上 ①、②、③ 三片帆，每一片看起來都至少有 <span class="hl-a">兩個尖尖的角</span>，那它們全都是銳角三角形嗎？」' },
              { who: 'diancie', text: '「哈哈，差一點就被外表騙過去囉！任何三角形天生就至少會有兩個銳角呢！小語，快舉起手上的 <span class="hl-b">直角三角板</span>，去比比看每一片『最大的那個角』吧！」' }
            ]
          },
          {
            kind: 'math-translate',
            nextLabel: '③ 滑動三角板實測最大角 (→) ▶',
            headTitle: '🔄 翻譯成數學：依「最大的角」幫三角形分類的比對規則',
            headChip: '第 2 站・依角分類',
            rows: [
              { who: 'diancie', life: '三個角用三角板比，全都比直角小', math: '3 個角都是銳角 ➔ 銳角三角形' },
              { who: 'mei', life: '轉個方向貼貼看，最大角剛好貼合直角', math: '有 1 個直角（90°）➔ 直角三角形' },
              { who: 'diancie', life: '最大角撐得比直角還開（超出 90°）', math: '按 → 滑動三角板實測 ①、②、③ 號！' }
            ],
            why: '💡 <strong>為什麼要找最大角？</strong>因為不管哪種三角形都一定有 2 個銳角！只有<strong>3 個角全都是銳角</strong>才叫銳角三角形；只要出現 1 個直角或 1 個鈍角，就要用那個最大角來命名！'
          },
          {
            kind: 'math-solve',
            headTitle: '🎉 三角板量出來了！最大角一測就現形！',
            headChip: '第 2 站・破解完成',
            rows: [
              { who: 'diancie', life: '① 號：三個角都小於 90°', math: '3 銳角 ➔ 銳角三角形' },
              { who: 'mei', life: '② 號：最大角剛好貼合直角 ∟', math: '1 直角 ＋ 2 銳角 ➔ 直角三角形' },
              { who: 'diancie', life: '③ 號：最大角撐開超出直角線', pill: '抓到最大角', math: '1 鈍角 ＋ 2 銳角 ➔ 鈍角三角形', solved: true }
            ],
            aha: '「難怪差點被 ③ 號那兩個尖尖的角騙到！原來分類不能只看其中兩個角，要把三角板對準『最大的角』：三個都小於直角才是銳角三角形，有一個直角就是直角三角形，有一個鈍角就是鈍角三角形！」'
          }
        ]
      },

      /* ==================== SCENE 3: 邊角雙重身分 ＋ 為什麼不能有兩個直角 ==================== */
      {
        navLabel: '🐕 3. 木工坊：雙重身分與不可能的三角形',
        title: '第 3 站・藍莓動物木工坊：等腰直角三角形＆為什麼畫不出「兩個直角」？',
        img: 'assets/math-tri-s3-before.jpg',
        imgAfter: 'assets/math-tri-s3-after.jpg',
        vidBeforeLoop: 'assets/anim/tri-s3-before-loop.mp4',
        vidTrans: 'assets/anim/tri-s3-trans.mp4',
        vidAfterLoop: 'assets/anim/tri-s3-after-loop.mp4',
        board: {
          badge: '📐 第 3 站・雙重身分藍圖',
          woodTone: 'workshop',
          guides: [
            { img: 'assets/avatar-xiaomei.jpg', name: '小語' },
            { img: 'assets/avatar-metagross.jpg', name: '巨金怪' }
          ],
          svg: BOARD.s3
        },
        alt: '小語在右側陽光木工坊拿木尺與小柴犬、巨金怪一起看左側藍圖畫板上的三種屋頂支架草圖',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 幫支架核對雙重身分 (→) ▶',
            chats: [
              { who: 'mei', text: '「幫小柴犬設計新屋頂時我發現一件超酷的事！藍圖上 <span class="hl-a">甲支架</span> 有一個直角，兩條邊還都是 <span class="hl-b">5 cm</span>；<span class="hl-c">乙支架</span> 有一個鈍角，兩條腰都是 6 cm——同一個三角形可以有兩種名字嗎？」' },
              { who: 'metagross', text: '「完全可以！就像我既是『鋼屬性』又是『超能力屬性』一樣！不過你看最右邊那個想塞進 <span class="hl-c">兩個直角</span> 的草圖，等一下往上延伸看看會發生什麼事喔！」' }
            ]
          },
          {
            kind: 'math-translate',
            nextLabel: '③ 檢查雙重身分與延伸草圖 (→) ▶',
            headTitle: '🔄 翻譯成數學：邊的名字 × 角的名字（還能測試能不能圍起來！）',
            headChip: '第 3 站・雙重身分',
            rows: [
              { who: 'mei', life: '甲支架：有 1 個直角，夾住直角的兩邊皆 5 cm', math: '直角 ＋ 等腰 ➔ 等腰直角三角形' },
              { who: 'metagross', life: '乙支架：有 1 個鈍角，兩條腰皆 6 cm', math: '鈍角 ＋ 等腰 ➔ 鈍角等腰三角形' },
              { who: 'mei', life: '最右邊試畫：底邊左右各立一個 90° 直角', math: '兩條直立邊往上畫，碰得到一起嗎？' }
            ],
            why: '💡 <strong>像寶可夢的雙屬性！</strong>每個三角形都可以同時用「邊」和「角」各叫一次名字；例如等腰三角形可以是銳角、直角，也可以是鈍角三角形（只有正三角形一定是銳角三角形喔！）。'
          },
          {
            kind: 'math-solve',
            headTitle: '🎉 看大圖！雙重身分達陣，兩個直角果然永遠合不攏！',
            headChip: '第 3 站・破解完成',
            rows: [
              { who: 'mei', life: '甲支架（5 cm、5 cm、1 直角，量角器一量兩底角各 45°）', math: '等腰直角三角形' },
              { who: 'metagross', life: '乙支架（6 cm、6 cm、1 鈍角）', math: '鈍角等腰三角形（兩底角一樣大）' },
              { who: 'mei', life: '想在同一個三角形裡塞進 2 個直角', pill: '視覺證明', math: '兩邊平行合不起來 ➔ 不可能！', solved: true }
            ],
            aha: '「哈哈，巨金怪這個比喻超好懂！三角形就像雙屬性寶可夢，甲支架同時是『等腰』又是『直角』！而且底邊兩端如果都畫成直角，兩條邊直直往上像火車鐵軌一樣永遠碰不到，難怪不可能有兩個直角或兩個鈍角！」'
          }
        ]
      },

      /* ==================== SCENE 4: 全等三角形與對應頂點／對應邊／對應角（翻轉旋轉破位置捷徑） ==================== */
      {
        navLabel: '🐦 4. 星光廣場：全等三角形與對應點邊角',
        title: '第 4 站・星光廣場：翻轉又旋轉也不怕！靠「邊長」精準找出對應頂點、邊與角',
        img: 'assets/math-tri-s4-before.jpg',
        imgAfter: 'assets/math-tri-s4-after.jpg',
        vidBeforeLoop: 'assets/anim/tri-s4-before-loop.mp4',
        vidTrans: 'assets/anim/tri-s4-trans.mp4',
        vidAfterLoop: 'assets/anim/tri-s4-after-loop.mp4',
        board: {
          badge: '📐 第 4 站・全等配對白板',
          woodTone: 'sky',
          guides: [
            { img: 'assets/avatar-xiaomei.jpg', name: '小語' },
            { img: 'assets/avatar-diancie.jpg', name: '蒂安希' }
          ],
          svg: BOARD.s4
        },
        alt: '小語在星光廣場左側拿放大鏡與站立在板角的白頭翁一起觀察中央展板上翻轉旋轉的兩枚全等星光徽章，右側有蒂安希與巨金怪',
        beats: [
          {
            kind: 'dialogue',
            nextLabel: '② 翻譯成全等配對線索 (→) ▶',
            chats: [
              { who: 'mei', text: '「動物小屋完工囉！連停在板角上的 <span class="hl-a">白頭翁</span> 都歪頭盯著閃亮徽章看呢！蒂安希和巨金怪送了我們兩枚形狀、大小完全一樣的 <span class="hl-a">△ABC</span> 和 <span class="hl-b">△DEF</span>，可是右邊被 <span class="hl-c">翻轉又轉彎</span> 了，頂點 A 還對應最上面那個點嗎？」' },
              { who: 'diancie', text: '「千萬不要用『都在最上面』偷懶猜喔！仔細看這兩枚徽章的三條邊長分別是 <span class="hl-a">5 cm</span>、<span class="hl-b">7 cm</span>、<span class="hl-c">8 cm</span>——每一條長度都獨一無二，先找『一樣長的邊』，再讓巨金怪把它翻過來重疊就一清二楚啦！」' }
            ]
          },
          {
            kind: 'math-translate',
            nextLabel: '③ 翻轉重疊確認完全重合 (→) ▶',
            headTitle: '🔄 翻譯成數學：全等三角形靠「邊長配對」找對應邊與對應頂點',
            headChip: '第 4 站・全等與對應',
            rows: [
              { who: 'diancie', life: '△ABC 和 △DEF 形狀、大小完全一樣', math: '可以完全重合 ➔ 全等三角形' },
              { who: 'mei', life: '按邊長找一樣長的對應邊（5、7、8 cm）', math: 'AB ↔ DF (5)、AC ↔ EF (7)、BC ↔ DE (8)' },
              { who: 'metagross', life: '頂點 A 夾在 5 cm 和 7 cm 之間，在右圖是誰？', math: '翻轉重疊看看誰跟 A 疊在一起！' }
            ],
            why: '💡 <strong>防騙必殺技：</strong>全等三角形就算被<strong>旋轉或翻面</strong>，一樣長的邊依然互相對應！找到對應邊後，兩條對應邊交會的那個尖角，就是 100% 不會找錯的<strong>對應頂點</strong>與<strong>對應角</strong>！'
          },
          {
            kind: 'math-solve',
            headTitle: '🎉 巨金怪超能力翻轉重合！對應頂點、對應邊、對應角 100% 對齊！',
            headChip: '第 4 站・4 站全破',
            rows: [
              { who: 'diancie', life: '三組對應邊（長度相等）', math: '邊 AB ↔ 邊 DF、邊 AC ↔ 邊 EF、邊 BC ↔ 邊 DE' },
              { who: 'metagross', life: '三組對應頂點（疊合在一起的點）', math: 'A ↔ F、B ↔ D、C ↔ E' },
              { who: 'mei', life: '三組對應角（角度一樣大）', pill: '完全重合', math: '∠A ↔ ∠F、∠B ↔ ∠D、∠C ↔ ∠E', solved: true }
            ],
            aha: '「太酷了！剛剛如果只看『最上面的點』我就會猜錯成 E，還好用 5 cm 和 7 cm 這兩條對應邊一夾，立刻抓出頂點 A 其實對應 F！翻過來真的嚴絲合縫疊成一個三角形耶！」'
          }
        ]
      }
    ],

    /* ==================== WARMUPS (3 題，先建立直覺、不計分) ==================== */
    warmups: [
      {
        widget: 'math-figure-mcq',
        kicker: '🐰 小暖身 1 / 3：斜放也能認出腰和底邊！（不計分）',
        q: '垂耳兔的小帳篷木架斜斜擺著，三條邊量出來是 <strong>8 cm、8 cm、5 cm</strong>。請問這是哪一種三角形？它的「底邊」長幾公分？',
        hint: '先找哪兩條邊一樣長（它們叫「腰」），剩下沒配對的那一條就是底邊，不管它有沒有放在最下面喔！',
        figureSvg: FIG.w1RotIso,
        figureCaption: '斜放的三角形木架：兩條 8 cm、一條 5 cm',
        opts: [
          '等腰三角形，底邊是 5 cm',
          '等腰三角形，底邊是 8 cm',
          '正三角形，底邊是 5 cm'
        ],
        cols: 1,
        ans: 0,
        okExp: '🎉 漂亮！兩條一樣長的 8 cm 是「腰」，剩下那條 5 cm 不管怎麼歪斜都是「底邊」，完全沒被擺放方向騙到！按 → 繼續下一題～',
        tryHints: {
          1: '💭 8 cm 有兩條一樣長，這兩條一樣長的邊叫「腰」喔！剩下那一條才是底邊，再選一次～',
          2: '💭 正三角形要「三條邊全部一樣長」，這裡是 8、8、5 cm，只有兩條邊一樣長喔！'
        },
        comp: {
          who: '🤖 巨金怪',
          ep: '小暖身 1 / 3・依邊分類',
          poster: 'assets/math-tri-s1-after.jpg',
          pos: '78% 42%', origin: '78% 42%', scale: '1.36',
          ask: '別看誰在最下面，先用超強眼力找出「一樣長的兩條邊」！',
          ok: '精準鎖定！兩條 8 cm 是腰、5 cm 是底邊，四顆大腦都為你拍手！',
          try: '差一點點～先數數看有幾條邊是 8 cm，一樣長的兩條邊叫「腰」喔！'
        }
      },
      {
        widget: 'math-figure-mcq',
        kicker: '💎 小暖身 2 / 3：小心「兩個銳角」的經典陷阱！（不計分）',
        q: '蒂安希把直角三角板貼在這片水晶帆的最大角上，發現<strong>最大角比直角（90°）還要開</strong>，另外兩個角都比直角小。這是哪一種三角形？',
        hint: '任何三角形都至少有 2 個銳角！幫三角形依「角」取名字，要看的是「最大的那個角」喔。',
        figureSvg: FIG.w2ObtuseCheck,
        figureCaption: '最大角撐開超出了藍色 90° 直角虛線',
        opts: [
          '銳角三角形（因為有 2 個銳角）',
          '直角三角形',
          '鈍角三角形（因為有 1 個鈍角）'
        ],
        cols: 1,
        ans: 2,
        okExp: '🎉 太敏銳了！只要有一個角比直角（90°）大，就是鈍角三角形，不會被另外兩個銳角騙過去！按 → 去最後一題暖身～',
        tryHints: {
          0: '💭 差一點掉進陷阱囉！所有三角形都有至少 2 個銳角，要「3 個角全部都是銳角」才叫銳角三角形喔！',
          1: '💭 直角三角形的最大角要「剛好貼合 90° 直角」，這片比直角還開呢！'
        },
        comp: {
          who: '💎 蒂安希',
          ep: '小暖身 2 / 3・依角分類',
          poster: 'assets/math-tri-s2-after.jpg',
          pos: '24% 48%', origin: '24% 48%', scale: '1.38',
          ask: '快看那條藍色 90° 虛線！最大角比直角大還是小呢？',
          ok: '答對囉！看最大角就絕對不會被兩個銳角騙到！',
          try: '再瞄一眼藍色 90° 直角線～最大的那個角已經撐到直角外面去囉！'
        }
      },
      {
        widget: 'math-figure-mcq',
        kicker: '🐦 小暖身 3 / 3：翻轉也不怕，靠邊長找對應邊！（不計分）',
        q: '下面兩個星光徽章 <strong>△ABC</strong> 和 <strong>△DEF</strong> 是全等三角形（△DEF 翻轉旋轉過）。請問 <strong>邊 BC</strong> 的對應邊是哪一條？',
        hint: '先看看左圖的邊 BC 長幾公分，再到右圖找一樣長的那一條邊！',
        figureSvg: FIG.w3Congruent,
        figureCaption: '△ABC 與翻轉旋轉後的 △DEF 全等',
        opts: [
          '邊 DF（5 cm）',
          '邊 DE（8 cm）',
          '邊 EF（7 cm）'
        ],
        cols: 3,
        center: true,
        ans: 1,
        okExp: '🎉 完全命中！邊 BC 是 8 cm，右圖一樣長 8 cm 的是邊 DE，全等三角形的對應邊一定一樣長！',
        tryHints: {
          0: '💭 邊 BC 的長度是 8 cm，而邊 DF 是 5 cm 喔，找一樣長的邊就對了！',
          2: '💭 邊 EF 是 7 cm，它對應的是 7 cm 的邊 AC，再找找 8 cm 的那一條～'
        },
        comp: {
          who: '💜 小語',
          ep: '小暖身 3 / 3・全等對應',
          poster: 'assets/math-tri-s4-after.jpg',
          pos: '18% 54%', origin: '18% 54%', scale: '1.34',
          ask: '拿放大鏡比對邊長！邊 BC 是 8 cm，右邊哪一條也是 8 cm 呢？',
          ok: '耶！小暖身全破！準備好一起挑戰 8 關水晶建築任務了嗎？',
          try: '先看左圖邊 BC 旁邊寫著幾公分，再去右圖找同一個數字吧！'
        }
      }
    ],

    gate: {
      kicker: '🎉 4 站繪本與 3 題暖身全部完成！',
      title: '準備好挑戰「💎 8 關水晶建築任務」了嗎？',
      prompt: '共有 5 關生活基礎題 ＋ 3 關 ⚡ 進階挑戰！完成全部 8 關，就能在故事屋的星光寶可夢圖鑑同時點亮 <strong>蒂安希</strong> 與 <strong>巨金怪</strong> 喔！',
      startLabel: '🚀 開始 8 關水晶建築任務 (→) ▶',
      nextLabel: '開始 8 關水晶建築任務 (→) ▶',
      comp: {
        who: '💎 蒂安希＆巨金怪',
        ep: '第 6 話・出發挑戰',
        poster: 'assets/math-tri-s4-after.jpg',
        pos: '82% 52%', origin: '82% 52%', scale: '1.32',
        line: '小語，8 關水晶建築任務等你大顯身手！卡住可以點小提示，答錯也能換個數字再挑戰一次喔！'
      }
    },

    /* ==================== QUIZ (5 題基礎 + 3 題 ⚡ 進階 = 8 題，每題皆含 2 組全新數字 variants) ==================== */
    quiz: [
      /* ---- Q1: 基礎 1 — 等腰三角形的腰與底邊（含底邊比腰長變題！） ---- */
      {
        id: 'q1',
        widget: 'mcq',
        tier: 'basic',
        q: '垂耳兔的新小屋木框是一個斜放的等腰三角形，三條邊量出來分別是 <strong>9 cm、9 cm、6 cm</strong>。請問它的「腰」和「底邊」各長幾公分？',
        hint: '在等腰三角形裡，兩條一樣長的邊叫做「腰」，剩下那一條叫做「底邊」。',
        opts: ['腰 9 cm、底邊 6 cm', '腰 6 cm、底邊 9 cm', '腰 9 cm、底邊 9 cm', '腰 6 cm、底邊 6 cm'],
        ans: 0,
        exp: '兩條一樣長的 9 cm 是「腰」，剩下單獨一條 6 cm 是「底邊」，和木框怎麼旋轉擺放無關喔！',
        comp: {
          who: '🤖 巨金怪', ep: '第 1 關・等腰三角形',
          poster: 'assets/math-tri-s1-after.jpg', pos: '78% 42%', origin: '78% 42%', scale: '1.36',
          ask: '找找看三條邊裡哪兩條一樣長，就能秒殺腰和底邊！',
          ok: '答對了！一樣長的兩條邊就是腰，剩下那一條不管長短或方向都是底邊！',
          try: '差一點點！記得「重複出現、一樣長的兩條邊」才叫腰喔，換個數字再試一次！'
        },
        variants: [
          {
            q: '小柴犬的遮陽棚支架是一個倒放的等腰三角形，三條邊量出來是 <strong>10 cm、7 cm、7 cm</strong>。請問它的「腰」和「底邊」各長幾公分？',
            hint: '別被長度大小騙囉！先找出「重複出現兩次」一樣長的邊就是腰，底邊也可以比腰長喔！',
            opts: ['腰 10 cm、底邊 7 cm', '腰 7 cm、底邊 10 cm', '腰 10 cm、底邊 10 cm', '三條邊都是底邊'],
            ans: 1,
            exp: '這題很厲害喔！一樣長的兩條 7 cm 是「腰」，剩下那條 10 cm 是「底邊」——等腰三角形的底邊完全可以比腰更長！'
          },
          {
            q: '三花貓的三角貓抓板外框是等腰三角形，三條邊分別是 <strong>11 cm、8 cm、11 cm</strong>。請問它的「腰」和「底邊」各長幾公分？',
            hint: '找出一樣長的兩條邊當作「腰」，剩下那條單獨的邊就是「底邊」。',
            opts: ['腰 8 cm、底邊 11 cm', '腰 8 cm、底邊 8 cm', '腰 11 cm、底邊 8 cm', '腰 11 cm、底邊 11 cm'],
            ans: 2,
            exp: '兩條 11 cm 一樣長，所以腰長 11 cm，剩下那條 8 cm 就是底邊！'
          }
        ]
      },

      /* ---- Q2: 基礎 2 — 正三角形性質與周長 ---- */
      {
        id: 'q2',
        widget: 'mcq',
        tier: 'basic',
        q: '蒂安希切出一塊<strong>正三角形</strong>的粉鑽徽章，小語量出其中一條邊是 <strong>8 cm</strong>。請問另外兩條邊各長幾公分？每個角各是幾度？',
        hint: '正三角形的三條邊全部一樣長，而且三個角也全部一樣大喔！',
        opts: [
          '另外兩條邊各 8 cm，三個角都是 60°',
          '另外兩條邊各 8 cm，三個角都是 90°',
          '另外兩條邊各 4 cm，三個角都是 60°',
          '只有一條邊是 8 cm，角度不一定'
        ],
        cols: 1,
        ans: 0,
        exp: '正三角形的三條邊都等長（全都是 8 cm），三個角也都一樣大，每個角剛好都是 60°！',
        comp: {
          who: '💎 蒂安希', ep: '第 2 關・正三角形',
          poster: 'assets/math-tri-s1-after.jpg', pos: '72% 46%', origin: '72% 46%', scale: '1.34',
          ask: '正三角形是我最喜歡的水晶切面！三條邊和三個角有什麼秘密呢？',
          ok: '閃耀滿分！正三角形三邊等長、三個角都是 60°！',
          try: '再想想看正三角形的三個角會不會是 90° 呢？三個 90° 可是合不起來的喔！'
        },
        variants: [
          {
            q: '小語用木條拼一個<strong>正三角形</strong>的小鳥屋屋頂，每條邊長 <strong>9 cm</strong>。請問繞這個屋頂外框一圈（三條邊合起來）共需要多長的木條？',
            hint: '正三角形三條邊都一樣長，每條都是 9 cm，算算 3 條合起來有多長！',
            opts: ['18 cm', '27 cm', '36 cm', '12 cm'],
            cols: 2, center: true,
            ans: 1,
            exp: '正三角形三條邊都一樣長，所以周長是 9 × 3 ＝ 27（cm）！'
          },
          {
            q: '巨金怪拿一條長 <strong>24 cm</strong> 的星光金屬條，剛好折成一個<strong>正三角形</strong>（沒有剩下）。請問每條邊長幾公分？每個角是幾度？',
            hint: '24 cm 平分成 3 條一樣長的邊，用 24 ÷ 3 算算看！',
            opts: [
              '每條邊 6 cm，每個角 60°',
              '每條邊 8 cm，每個角 90°',
              '每條邊 8 cm，每個角 60°',
              '每條邊 12 cm，每個角 60°'
            ],
            cols: 1,
            ans: 2,
            exp: '24 ÷ 3 ＝ 8（cm），所以每條邊都是 8 cm，而且正三角形每個角都是 60°！'
          }
        ]
      },

      /* ---- Q3: 基礎 3 — 依「角」分類（銳角／直角／鈍角） ---- */
      {
        id: 'q3',
        widget: 'math-figure-mcq',
        tier: 'basic',
        q: '這片斜放的水晶遮陽帆，三個角量出來分別是 <strong>35°、55°、90°</strong>。請問它是哪一種三角形？',
        hint: '先找三個角裡面「最大」的那個角，再跟直角（90°）比大小！',
        figureSvg: FIG.q3Right,
        figureCaption: '三個角分別為 35°、55°、90°',
        opts: ['銳角三角形', '直角三角形', '鈍角三角形', '正三角形'],
        cols: 2, center: true,
        ans: 1,
        exp: '三個角裡有一個剛好是 90° 的直角，所以不管它怎麼斜放，都是「直角三角形」！（不要因為有 35° 和 55° 兩個銳角就誤選銳角三角形喔。）',
        comp: {
          who: '💎 蒂安希', ep: '第 3 關・依角分類',
          poster: 'assets/math-tri-s2-after.jpg', pos: '24% 48%', origin: '24% 48%', scale: '1.38',
          ask: '先鎖定三個角裡「最大」的那個角是幾度，再跟 90° 直角比大小！',
          ok: '火眼金睛！鎖定最大角來分類，保證一題都不會被騙到！',
          try: '記得先找「最大的那個角」跟 90° 比大小，不要被兩個銳角分散注意力喔！'
        },
        variants: [
          {
            widget: 'mcq',
            q: '另一片水晶遮陽帆的三個角分別是 <strong>25°、35°、120°</strong>。它有兩個銳角，請問它是哪一種三角形？',
            hint: '先找出最大的角：120° 比直角 90° 大還是小？',
            opts: ['銳角三角形', '直角三角形', '鈍角三角形', '正三角形'],
            cols: 2, center: true,
            ans: 2,
            exp: '最大角 120° 比直角（90°）還大，是個鈍角，所以它是「鈍角三角形」！'
          },
          {
            widget: 'mcq',
            q: '小鳥屋的三角透氣窗，三個角分別是 <strong>50°、60°、70°</strong>。請問它是哪一種三角形？',
            hint: '檢查三個角是不是全部都小於直角（90°）！',
            opts: ['銳角三角形', '直角三角形', '鈍角三角形', '正三角形'],
            cols: 2, center: true,
            ans: 0,
            exp: '50°、60°、70° 三個角全部都比 90° 小（全是銳角），所以是「銳角三角形」！（三個角沒全部一樣大，所以不是正三角形喔。）'
          }
        ]
      },

      /* ---- Q4: 基礎 4 — 邊與角的雙重身分 ---- */
      {
        id: 'q4',
        widget: 'math-figure-mcq',
        tier: 'basic',
        q: '小語幫小柴犬做了一個屋頂木支架，裡面有 <strong>1 個 90° 直角</strong>，而且夾住直角的兩條邊都是 <strong>6 cm</strong>。這個支架同時符合哪兩種三角形的身分？',
        hint: '分開想兩件事：① 依「角」看有一個直角；② 依「邊」看有兩條邊都是 6 cm 一樣長！',
        figureSvg: FIG.q4RightIso,
        figureCaption: '1 個直角 ∟，兩條夾邊皆長 6 cm',
        opts: [
          '既是直角三角形，又是等腰三角形（等腰直角三角形）',
          '既是直角三角形，又是正三角形',
          '既是銳角三角形，又是等腰三角形',
          '既是鈍角三角形，又是等腰三角形'
        ],
        cols: 1,
        ans: 0,
        exp: '它有 1 個直角（直角三角形），又有兩條 6 cm 的等長邊（等腰三角形），合起來就是超實用的「等腰直角三角形」！',
        comp: {
          who: '🤖 巨金怪', ep: '第 4 關・雙重身分',
          poster: 'assets/math-tri-s3-after.jpg', pos: '76% 48%', origin: '76% 48%', scale: '1.34',
          ask: '就像寶可夢有雙屬性，一起從「角」和「邊」幫這個三角形驗明正身！',
          ok: '完美命中！邊和角兩種身分都抓得一清二楚！',
          try: '試著把「角的名字」和「邊的名字」分開檢查一次，就能輕鬆配對囉！'
        },
        variants: [
          {
            widget: 'mcq',
            q: '星光廣場掛著一面三角彩旗，三個角是 <strong>30°、30°、120°</strong>，且有兩條邊一樣長。它同時符合哪兩種身分？',
            hint: '先看最大角 120° 是哪種角，再看兩條邊一樣長是哪種三角形！',
            opts: [
              '既是銳角三角形，又是等腰三角形',
              '既是鈍角三角形，又是正三角形',
              '既是鈍角三角形，又是等腰三角形',
              '既是直角三角形，又是等腰三角形'
            ],
            cols: 1,
            ans: 2,
            exp: '最大角 120° 是鈍角（鈍角三角形），加上兩條邊等長、兩底角皆 30°（等腰三角形），所以同時是鈍角三角形和等腰三角形！'
          },
          {
            widget: 'mcq',
            q: '蒂安希的水晶招牌三條邊都是 <strong>7 cm</strong>，三個角都是 <strong>60°</strong>。請問依「邊」和依「角」分類，它分別是什麼三角形？',
            hint: '三邊等長是「正三角形」，再檢查三個 60° 是銳角、直角還是鈍角！',
            opts: [
              '依邊是等腰三角形，依角是直角三角形',
              '依邊是正三角形，依角是銳角三角形',
              '依邊是正三角形，依角是鈍角三角形',
              '依邊是正三角形，依角是直角三角形'
            ],
            cols: 1,
            ans: 1,
            exp: '三條邊都是 7 cm ➔ 正三角形；三個角都是 60°（全都小於 90°）➔ 銳角三角形！所有的正三角形都一定是銳角三角形喔。'
          }
        ]
      },

      /* ---- Q5: 基礎 5 — 全等三角形找對應頂點／邊／角（主軸換成全新字母甲乙丙防背第 4 站答案！） ---- */
      {
        id: 'q5',
        widget: 'math-figure-mcq',
        tier: 'basic',
        q: '<strong>△甲乙丙</strong> 和 <strong>△丁戊己</strong> 是全等三角形。已知 甲乙 ＝ 6 cm、乙丙 ＝ 9 cm、甲丙 ＝ 7 cm，而 戊己 ＝ 6 cm、丁戊 ＝ 9 cm、丁己 ＝ 7 cm。請問「<strong>邊 乙丙</strong>」的對應邊是哪一條？',
        hint: '先找 邊 乙丙 的長度（9 cm），再去右圖找一樣是 9 cm 的那一條邊！',
        figureSvg: FIG.q5CongB,
        figureCaption: '△甲乙丙 與翻轉旋轉後的 △丁戊己全等',
        opts: ['邊 丁己（7 cm）', '邊 戊己（6 cm）', '邊 丁戊（9 cm）', '邊 丙丁'],
        cols: 2, center: true,
        ans: 2,
        exp: '邊 乙丙 長 9 cm，右圖裡一樣長 9 cm 的是「邊 丁戊」，所以對應邊就是邊 丁戊！',
        comp: {
          who: '💜 小語', ep: '第 5 關・全等找對應',
          poster: 'assets/math-tri-s4-after.jpg', pos: '18% 54%', origin: '18% 54%', scale: '1.34',
          ask: '別被翻轉或旋轉騙了！先靠「一樣長的邊」一步步配對喔！',
          ok: '超神準！用邊長配對找對應邊、頂點和角完全零失誤！',
          try: '先對照左右兩張圖上「一樣長」的邊，就能準確找到對應位置囉！'
        },
        variants: [
          {
            widget: 'math-figure-mcq',
            q: '兩枚星光徽章 <strong>△ABC</strong> 和 <strong>△DEF</strong> 是全等三角形。已知 AB ＝ 5 cm、BC ＝ 8 cm、AC ＝ 7 cm，而 DF ＝ 5 cm、DE ＝ 8 cm、EF ＝ 7 cm。請問「<strong>頂點 A</strong>」的對應頂點是哪一個？',
            hint: '看看頂點 A 夾在哪兩條邊中間（5 cm 和 7 cm），再去右邊找夾在 5 cm 和 7 cm 中間的頂點！',
            figureSvg: FIG.w3Congruent,
            figureCaption: '△ABC 與翻轉旋轉後的 △DEF 全等',
            opts: ['頂點 D', '頂點 E', '頂點 F', '無法判斷'],
            cols: 2, center: true,
            ans: 2,
            exp: '頂點 A 夾在 5 cm（邊 AB）和 7 cm（邊 AC）之間；在右圖裡，夾在 5 cm（邊 DF）和 7 cm（邊 EF）之間的是「頂點 F」，所以 A 對應 F！'
          },
          {
            widget: 'math-figure-mcq',
            q: '<strong>△PQR</strong> 和 <strong>△XYZ</strong> 是全等三角形。已知 PQ ＝ 4 cm、QR ＝ 7 cm、PR ＝ 6 cm，而 XZ ＝ 4 cm、XY ＝ 7 cm、YZ ＝ 6 cm。請問「<strong>∠Q</strong>」的對應角是哪一個？',
            hint: '看看 ∠Q 夾在 4 cm 和 7 cm 之間（對面是 6 cm），去右圖找夾在 4 cm 和 7 cm 之間的角！',
            figureSvg: FIG.q5CongC,
            figureCaption: '△PQR 與翻轉後的 △XYZ 全等',
            opts: ['∠X', '∠Y', '∠Z', '三個角都一樣大'],
            cols: 2, center: true,
            ans: 0,
            exp: '∠Q 夾在 4 cm（邊 PQ）和 7 cm（邊 QR）之間；右圖中夾在 4 cm（邊 XZ）和 7 cm（邊 XY）之間的是 ∠X，所以 ∠Q 對應 ∠X！'
          }
        ]
      },

      /* ---- Q6: ⚡ 進階挑戰 1/3 — 等腰三角形周長反推底邊／腰長 ---- */
      {
        id: 'q6',
        widget: 'mcq',
        tier: 'adv',
        advIdx: 1,
        q: '小語用一條長 <strong>28 cm</strong> 的彩帶，剛好圍成一個<strong>等腰三角形</strong>的垂耳兔門牌。如果其中一條「腰」長 <strong>10 cm</strong>，請問它的「底邊」長幾公分？',
        hint: '等腰三角形有「兩條」一樣長的腰喔！先把兩條腰的長度加起來，再從總長 28 cm 減掉。',
        opts: ['18 cm', '8 cm', '9 cm', '14 cm'],
        cols: 2, center: true,
        ans: 1,
        exp: '兩條腰都是 10 cm，合起來 10 × 2 ＝ 20（cm）；再用總長減掉兩條腰：28 − 20 ＝ 8（cm），所以底邊是 8 cm！（別忘了減掉「兩」條腰喔！）',
        comp: {
          who: '🤖 巨金怪', ep: '⚡ 進階挑戰 1/3・周長反推',
          poster: 'assets/math-tri-s1-after.jpg', pos: '78% 42%', origin: '78% 42%', scale: '1.36',
          ask: '進入進階挑戰！小心喔，等腰三角形有「兩條」一樣長的腰呢！',
          ok: '太強了！把兩條等長的腰算得清清楚楚，周長反推一次過關！',
          try: '小心小陷阱～等腰三角形有「兩條」一樣長的腰喔！先畫個草圖標出三條邊再算算看！'
        },
        variants: [
          {
            q: '巨金怪用一條長 <strong>30 cm</strong> 的金屬絲，剛好圍成一個<strong>等腰三角形</strong>畫框。已知「底邊」長 <strong>12 cm</strong>，請問它的每一條「腰」長幾公分？',
            hint: '先從總長 30 cm 減掉底邊 12 cm，剩下的長度是「兩條一樣長的腰」合起來，記得要平分成 2 份！',
            opts: ['18 cm', '6 cm', '9 cm', '15 cm'],
            cols: 2, center: true,
            ans: 2,
            exp: '先減掉底邊：30 − 12 ＝ 18（cm），這 18 cm 是兩條腰合起來的長度，所以每條腰是 18 ÷ 2 ＝ 9（cm）！'
          },
          {
            q: '蒂安希用一條長 <strong>25 cm</strong> 的粉晶絲，剛好圍成一個<strong>等腰三角形</strong>項鍊框。如果其中一條「腰」長 <strong>9 cm</strong>，請問它的「底邊」長幾公分？',
            hint: '兩條腰都是 9 cm，合起來 18 cm，從總長 25 cm 扣掉就知道底邊囉！',
            opts: ['16 cm', '7 cm', '8 cm', '11 cm'],
            cols: 2, center: true,
            ans: 1,
            exp: '兩條腰合起來 9 × 2 ＝ 18（cm），剩下的底邊就是 25 − 18 ＝ 7（cm）！'
          }
        ]
      },

      /* ---- Q7: ⚡ 進階挑戰 2/3 — 三角形性質思辨（可能與不可能） ---- */
      {
        id: 'q7',
        widget: 'mcq',
        tier: 'adv',
        advIdx: 2,
        q: '四位小隊員在木工坊討論想畫的三角形，下面哪一個是「<strong>絕對不可能畫出來</strong>」的三角形？',
        hint: '回想第 3 站木工坊的實驗：如果在底邊兩端各立一個 90° 的邊，往上畫會發生什麼事？',
        opts: [
          '三個角都是銳角的等腰三角形',
          '有 1 個鈍角的等腰三角形',
          '有 2 個直角的三角形',
          '有 1 個直角和 2 個銳角的三角形'
        ],
        cols: 1,
        ans: 2,
        exp: '在底邊兩端同時畫出 2 個直角時，兩條邊會直直往上平行、永遠合不起來！所以一個三角形最多只能有 1 個直角（或 1 個鈍角），不可能有 2 個直角。',
        comp: {
          who: '💜 小語', ep: '⚡ 進階挑戰 2/3・幾何思辨',
          poster: 'assets/math-tri-s3-after.jpg', pos: '76% 48%', origin: '76% 48%', scale: '1.34',
          ask: '在腦中動手畫畫看！逐個檢驗每個說法是不是真的合理喔！',
          ok: '邏輯滿分！你已經完全看透三角形的邊與角秘密了！',
          try: '別急喔～試著拿實際數字或圖形在腦中畫畫看，馬上就能抓出破綻！'
        },
        variants: [
          {
            q: '關於正三角形和等腰三角形，下面哪一句話是<strong>完全正確</strong>的？',
            hint: '逐句用例子檢驗看看！例如 7 cm、7 cm、10 cm 的等腰三角形，或三個角都是 60° 的正三角形。',
            opts: [
              '正三角形有 1 個直角和 2 個銳角',
              '只要有 2 個角是銳角，就一定是銳角三角形',
              '等腰三角形一定有兩個一樣大的角',
              '等腰三角形的底邊一定比腰短'
            ],
            cols: 1,
            ans: 2,
            exp: '等腰三角形的兩個「底角」一定一樣大！A 錯在正三角形三角都是 60°；B 錯在直角和鈍角三角形也都有 2 個銳角；D 錯在像 7、7、10 cm 的底邊就比腰長。'
          },
          {
            q: '小語把一個等腰三角形的木牌轉了個大彎，讓「底邊」斜斜朝向左邊。下面哪一件事<strong>一定不會改變</strong>？',
            hint: '旋轉一塊木牌就像轉動手裡的餅乾，餅乾本身的邊長和角度會變嗎？',
            opts: [
              '轉完後最下面那一條邊會變成新的底邊，原本底邊會變腰',
              '原本兩條腰一樣長、兩個底角一樣大的性質完全不變',
              '原本比直角小的銳角會因為轉了方向而變成鈍角',
              '旋轉之後三條邊會自動變一樣長，變成正三角形'
            ],
            cols: 1,
            ans: 1,
            exp: '旋轉只是改變擺放方向，三角形原本的邊長與角度都不會變！所以兩條腰依然一樣長、兩個底角也依然一樣大。'
          }
        ]
      },

      /* ---- Q8: ⚡ 進階挑戰 3/3 — 全等三角形跨圖找未知邊與對應角算周長 ---- */
      {
        id: 'q8',
        widget: 'math-figure-mcq',
        tier: 'adv',
        advIdx: 3,
        q: '兩枚星光徽章 <strong>△ABC</strong> 和 <strong>△DEF</strong> 是全等三角形（對應頂點：<strong>A ↔ F、B ↔ D、C ↔ E</strong>）。已知 AB = 5 cm、AC = 7 cm、∠B = 60°，且在右圖量得 <strong>DE = 8 cm</strong>。請問 △ABC 的周長（三邊總長）與 ∠D 各是多少？',
        hint: '先由 B ↔ D、C ↔ E 知道 邊 BC 對應 邊 DE，所以 BC 也是 8 cm！再把三邊加起來，並找 ∠B 的對應角。',
        figureSvg: FIG.q8CongPerim,
        figureCaption: 'A ↔ F、B ↔ D、C ↔ E，先找出左圖缺少的那條邊長！',
        opts: [
          '周長 20 cm，∠D ＝ 60°',
          '周長 18 cm，∠D ＝ 60°',
          '周長 20 cm，∠D ＝ 90°',
          '周長 15 cm，∠D ＝ 60°'
        ],
        cols: 2,
        ans: 0,
        exp: '因為 B ↔ D、C ↔ E，所以對應邊 BC ＝ DE ＝ 8 cm！△ABC 的周長是 5 ＋ 7 ＋ 8 ＝ 20（cm）；而 ∠D 對應 ∠B，所以 ∠D ＝ 60°！',
        comp: {
          who: '💎 蒂安希＆巨金怪', ep: '⚡ 進階挑戰 3/3・壓軸大關',
          poster: 'assets/math-tri-s4-after.jpg', pos: '82% 52%', origin: '82% 52%', scale: '1.32',
          ask: '最後壓軸關！利用全等三角形的「對應邊」借來缺少的那條邊長，就能一次破關！',
          ok: '壓軸全破！你已經是星光水晶幾何大師了，快去圖鑑點亮我們吧！',
          try: '先對照題目給的對應頂點順序，找出缺少的那條邊對應哪一條已知邊，再把三邊加起來喔！'
        },
        variants: [
          {
            widget: 'mcq',
            q: '兩片全等的三角形玻璃 <strong>△甲乙丙</strong> 與 <strong>△丁戊己</strong>，對應頂點為 <strong>甲 ↔ 己、乙 ↔ 丁、丙 ↔ 戊</strong>。已知 甲乙 = 6 cm、乙丙 = 8 cm、∠乙 = 90°，而在右圖量得 <strong>戊己 = 10 cm</strong>。請問 △甲乙丙 的周長與 ∠丁 各是多少？',
            hint: '由 丙 ↔ 戊、甲 ↔ 己 可知 邊 丙甲 對應 邊 戊己（10 cm），再算 6 ＋ 8 ＋ 10 與 ∠乙 的對應角！',
            opts: [
              '周長 22 cm，∠丁 = 90°',
              '周長 24 cm，∠丁 = 60°',
              '周長 24 cm，∠丁 = 90°',
              '周長 18 cm，∠丁 = 90°'
            ],
            cols: 2,
            ans: 2,
            exp: '丙 ↔ 戊、甲 ↔ 己 ➔ 邊 丙甲 ＝ 邊 戊己 ＝ 10 cm！周長 ＝ 6 ＋ 8 ＋ 10 ＝ 24（cm）；又 乙 ↔ 丁 ➔ ∠丁 ＝ ∠乙 ＝ 90°！'
          },
          {
            widget: 'mcq',
            q: '兩塊全等的三角形積木 <strong>△PQR</strong> 與 <strong>△XYZ</strong>，對應頂點為 <strong>P ↔ Y、Q ↔ Z、R ↔ X</strong>。已知 PQ = 9 cm、QR = 12 cm、∠Q = 90°，而在右圖量得 <strong>XY = 15 cm</strong>。請問 △XYZ 的周長與 ∠Z 各是多少？',
            hint: '全等三角形周長一樣大！由 R ↔ X、P ↔ Y 知道 RP ＝ XY ＝ 15 cm，算 9 ＋ 12 ＋ 15 並看 Q ↔ Z！',
            opts: [
              '周長 36 cm，∠Z = 90°',
              '周長 33 cm，∠Z = 90°',
              '周長 36 cm，∠Z = 60°',
              '周長 27 cm，∠Z = 90°'
            ],
            cols: 2,
            ans: 0,
            exp: '由 R ↔ X、P ↔ Y 得 RP ＝ XY ＝ 15 cm，兩個全等三角形的周長都是 9 ＋ 12 ＋ 15 ＝ 36（cm）；又 Q ↔ Z ➔ ∠Z ＝ ∠Q ＝ 90°！'
          }
        ]
      }
    ],

    /* ==================== JOURNAL + POKEMON SECRET MISSIONS ==================== */
    journal: {
      shortLabel: '水晶建築手札',
      title: '📖 小語的星光水晶建築手札',
      logTabLabel: '🔺 三角形手札',
      loreTabLabel: '💎 蒂安希＆巨金怪秘密任務',
      logs: [
        {
          title: '🐰 第 1 站・依「邊」看：正三角形 vs 等腰三角形',
          text: '<strong>正三角形</strong>：3 條邊等長，3 個角也都一樣大（都是 60°）。<br/><strong>等腰三角形</strong>：2 條一樣長的邊叫「腰」，剩下那一條叫「底邊」（就算斜放或朝上也還是底邊！），底邊兩端的兩個「底角」一樣大。'
        },
        {
          title: '💎 第 2 站・依「角」看：永遠先找最大角！',
          text: '所有三角形都至少有 2 個銳角！分類時用三角板比<strong>最大的那個角</strong>：3 個角全是銳角 ➔ <strong>銳角三角形</strong>；有 1 個直角 ➔ <strong>直角三角形</strong>；有 1 個鈍角 ➔ <strong>鈍角三角形</strong>。'
        },
        {
          title: '🐕 第 3 站・雙重身分 ＆ 不可能的三角形',
          text: '同一個三角形可以同時從邊和角命名（像<strong>等腰直角三角形</strong>、<strong>鈍角等腰三角形</strong>）。但絕不可能同時出現 2 個直角或 2 個鈍角，因為兩條邊會平行合不起來！'
        },
        {
          title: '🐦 第 4 站・全等三角形：翻轉旋轉靠邊長找對應',
          text: '形狀和大小完全一樣、可以完全疊合的是<strong>全等三角形</strong>。不要只看「都在最上面」猜位置，先找<strong>一樣長的對應邊</strong>，就能準確找到<strong>對應頂點</strong>與<strong>對應角</strong>！'
        }
      ],
      lore: [
        {
          badge: '💎 蒂安希的粉鑽機密 1 / 2',
          story: '蒂安希雖然外表像水晶公主，其實是由地底的「小碎鑽」發生突變誕生的幻之寶可夢！當牠發動超級進化變成「超級蒂安希」後，原本的「恆淨之軀」特性會換成能把對手變化招式原封不動反彈回去的超強特性。小語知道那個特性叫什麼嗎？',
          opts: ['魔法鏡（Magic Bounce）', '結實（Sturdy）', '飄浮（Levitate）'],
          ans: 0,
          ok: '🌟 內行！超級蒂安希的特性就是「魔法鏡」，能把對手的隱形岩、電磁波、挑釁等變化招式通通原封不動反彈回去！而且牠的專屬招式「鑽石風暴」還有高機率大幅提升防禦喔！',
          try: '💭 提示：就像一面閃亮的水晶鏡子，能把對手的干擾招式直接彈回去喔～再選一次！'
        },
        {
          badge: '🤖 巨金怪的四腦幾何機密 2 / 2',
          story: '巨金怪是由 2 隻金屬怪（＝4 隻鐵啞鈴）合體而成，體內擁有 4 個大腦，計算速度超越超級電腦！當牠超級進化成「超級巨金怪」時，會獲得一個讓所有「接觸類招式」（像彗星拳、子彈拳、思念頭槌）威力都大幅提升的特性，小語記得是哪一個嗎？',
          opts: ['硬爪（Tough Claws）', '氣閘（Air Lock）', '強子引擎（Hadron Engine）'],
          ans: 0,
          ok: '🌟 太懂了！超級巨金怪的特性就是「硬爪」，讓彗星拳和子彈拳這類直接打到對手的接觸招式威力大爆發！難怪牠只要瞄一眼，就能瞬間算出全等三角形的翻轉角度呢！',
          try: '💭 提示：氣閘是烈空座的、強子引擎是密勒頓的喔！想想巨金怪四隻粗壯大爪子揮出彗星拳的樣子～'
        }
      ]
    },

    /* ==================== RELAXED SCOPE NOTE ==================== */
    skip: {
      title: '😌 放輕鬆！這 3 件事現在還不用急著學',
      intro: '今天只要把三角形的邊、角分類和全等對應看懂就已經超棒了！下面這些以後高年級或國中才會學，現在完全不用急：',
      items: [
        {
          title: '📐 1. 用公式算「三個角加起來是 180°」與「外角」',
          desc: '今天只要會用三角板和量角器看銳角、直角、鈍角，並從視覺知道「兩個直角合不起來」就很夠囉！五年級之後才會正式學習「三角形三個角加起來是 180°」與多邊形內角和。'
        },
        {
          title: '📏 2. 三角形面積公式（底 × 高 ÷ 2）',
          desc: '幫小動物搭屋頂只要先認識邊和角，找三角形的高與計算面積（底 × 高 ÷ 2）是五年級的單元，現在完全不用提前背公式！'
        },
        {
          title: '🧭 3. 國中全等證明代號（SSS、SAS、ASA、RHS）',
          desc: '今天用眼睛觀察重疊、用邊長找對應頂點、對應邊與對應角就拿滿分了！那些英文字母全等性質定理留到國中再慢慢玩就好。'
        }
      ]
    },

    summary: {
      doneKicker: '🎊 星光水晶屋頂全部完工！',
      doneEp: '第 6 話・雙夥伴收服完成！',
      doneLine: '小語太厲害了！蒂安希和巨金怪已經飛進你的星光寶可夢圖鑑囉，快回故事屋欣賞牠們的超級進化吧！',
      remainLine: function (remain) {
        return '再完成剩下的 ' + remain + ' 關水晶建築任務，就能同時點亮蒂安希和巨金怪喔！';
      },
      nextTeaser: '🎬 <strong>下回預告：</strong>動物醫院的檔案室裡，<strong>耿鬼</strong>偷偷把病歷上的形近字和多音字全調包了！快跟小語一起展開國語字詞大偵探任務吧！',
      comp: {
        who: '💎 蒂安希＆巨金怪',
        poster: 'assets/math-tri-s4-after.jpg',
        pos: '82% 52%', origin: '82% 52%', scale: '1.32'
      }
    },

    gemini: {
      unitLabel: '國小四年級數學「三角形（依邊分類、依角分類、等腰直角三角形、全等三角形與對應點邊角）」',
      quickPrompts: [
        { label: '🤔 有兩個銳角為何可能是鈍角？', prompt: '為什麼三角形有兩個銳角，還可能是鈍角三角形？' },
        { label: '📐 斜放等腰怎麼分腰和底邊？', prompt: '斜放的等腰三角形，怎麼分辨誰是腰、誰是底邊？' },
        { label: '💎 翻轉全等怎麼找對應點？', prompt: '翻轉後的全等三角形，要怎麼找對應頂點才不會找錯？' },
        { label: '🚧 為什麼不能有兩個直角？', prompt: '為什麼一個三角形不可能有兩個直角？' }
      ]
    }
  };

  SH.units = SH.units || {};
  SH.units.mathTriangles = UNIT_DATA;
})(window);
