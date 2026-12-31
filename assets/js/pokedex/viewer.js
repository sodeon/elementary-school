/* ==========================================================================
   Starlight Pokédex Interactive Showcase Modal (Offline file:// Native)
   Single shared WebGL renderer, lazily created on open & disposed on close.
   ========================================================================== */
(function (global) {
  "use strict";

  let initialized = false;
  let api = null;

  function init(options) {
    if (initialized && api) {
      if (options && typeof options === "object") api.configure(options);
      return api;
    }
    const Catalog = global.PokedexCatalog;
    if (!Catalog) {
      console.error("[PokedexViewer] PokedexCatalog must be loaded before viewer.js");
      return null;
    }

    const TYPE_STYLE = Catalog.TYPE_STYLE;
    const DEX_DATA = Catalog.DEX_DATA;
    let navOrder = Catalog.DEX_ORDER.slice();

    const hooks = {
      onOpen: (options && options.onOpen) || null,
      onClose: (options && options.onClose) || null,
      onPartyChange: (options && options.onPartyChange) || null
    };
    if (options && Array.isArray(options.navOrder) && options.navOrder.length) {
      navOrder = options.navOrder.slice();
    }

    if (!document.getElementById("dexModal")) {
      const holder = document.createElement("div");
      holder.innerHTML = "\n  <div class=\"dex-modal\" id=\"dexModal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"dexTitle\">\n    <div class=\"dex-dialog\">\n      <header class=\"dex-head\">\n        <div class=\"dex-head-left\">\n          <span class=\"dex-no\" id=\"dexNo\">No.0000</span>\n          <h2 class=\"dex-title\" id=\"dexTitle\">寶可夢 <span class=\"dex-en\" id=\"dexEn\"></span></h2>\n          <span class=\"dex-cat\" id=\"dexCat\">寶可夢</span>\n        </div>\n        <div class=\"dex-head-right\">\n          <button type=\"button\" class=\"dex-nav-btn party-btn hidden\" id=\"dexPartyBtn\" title=\"加入或移出同行隊伍\">♡ 加入同行</button>\n          <button type=\"button\" class=\"dex-nav-btn\" id=\"dexPrevBtn\" title=\"上一隻寶可夢\">◀</button>\n          <button type=\"button\" class=\"dex-nav-btn\" id=\"dexNextBtn\" title=\"下一隻寶可夢\">▶</button>\n          <button type=\"button\" class=\"dex-nav-btn close\" id=\"dexCloseBtn\" aria-label=\"關閉圖鑑\">✕<span class=\"dex-btn-txt\"> 關閉</span></button>\n        </div>\n      </header>\n\n      <div class=\"dex-body\">\n        <div class=\"dex-stage-col\">\n          <div class=\"dex-canvas-wrap\" id=\"dexCanvasWrap\">\n            <span class=\"dex-gesture-hint\" id=\"dexGestureHint\">🖱️ 拖曳旋轉・雙指滑動平移・捏合／滾輪縮放</span>\n            <div class=\"dex-stage-tools\" id=\"dexStageTools\">\n              <button type=\"button\" class=\"dex-tool-btn active\" id=\"dexAutoRotBtn\">🔄 自動旋轉</button>\n              <button type=\"button\" class=\"dex-tool-btn\" id=\"dexLightModeBtn\">💡 影棚光</button>\n              <button type=\"button\" class=\"dex-tool-btn\" id=\"dexResetCamBtn\">🎯 重置視角</button>\n              <button type=\"button\" class=\"dex-tool-btn\" id=\"dexCheerBtn\">✨ 打招呼！</button>\n            </div>\n            <div class=\"dex-loading-overlay\" id=\"dexLoading\">\n              <span class=\"dex-spinner\" aria-hidden=\"true\"></span>\n              <span id=\"dexLoadingText\">正在召喚寶可夢…</span>\n            </div>\n            <div class=\"dex-illus-stage\" id=\"dexIllusStage\">\n              <div class=\"dex-illus-ring\"><img id=\"dexIllusImg\" src=\"assets/avatar-ogerpon.jpg\" alt=\"\" /></div>\n              <div class=\"dex-illus-badge\" id=\"dexIllusBadge\">✨ 碧草面具</div>\n            </div>\n            <div class=\"dex-locked-overlay\" id=\"dexLockedOverlay\">\n              <div class=\"dex-locked-sil\">\n                <img id=\"dexLockedImg\" src=\"assets/avatar-arceus.jpg\" alt=\"\" />\n                <span>？</span>\n              </div>\n              <h3 id=\"dexLockedTitle\">尚未收服這隻寶可夢喔！</h3>\n              <p id=\"dexLockedDesc\"></p>\n              <a class=\"dex-go-ep-btn\" id=\"dexLockedGoBtn\" href=\"math-fractions.html\">🗺️ 前往遇見 →</a>\n            </div>\n          </div>\n          <div class=\"dex-stage-dock\" id=\"dexStageDock\">\n            <div class=\"dex-dock-row\" id=\"dexFormsRow\">\n              <span class=\"dex-dock-label\">✨ 形態切換：</span>\n              <div class=\"dex-dock-row\" id=\"dexFormsBtns\"></div>\n            </div>\n            <div class=\"dex-dock-row hidden\" id=\"dexClipsRow\">\n              <span class=\"dex-dock-label\">⚡ 招式姿態：</span>\n              <div class=\"dex-dock-row\" id=\"dexClipsBtns\"></div>\n            </div>\n          </div>\n        </div>\n\n        <aside class=\"dex-info-col\" id=\"dexInfoCol\">\n          <div>\n            <div class=\"dex-section-label\">🏷️ 屬性</div>\n            <div class=\"dex-type-row\" id=\"dexTypesRow\"></div>\n          </div>\n\n          <div class=\"dex-matchup-box\">\n            <div>\n              <div class=\"dex-section-label\">🔥 弱點（怕這些屬性！）</div>\n              <div class=\"dex-type-row\" id=\"dexWeakRow\"></div>\n            </div>\n            <div>\n              <div class=\"dex-section-label\">🛡️ 抗性 ＆ 無效（最不怕！）</div>\n              <div class=\"dex-type-row\" id=\"dexResistRow\"></div>\n            </div>\n            <div class=\"dex-form-tip\" id=\"dexFormTip\" style=\"display:none;\"></div>\n          </div>\n\n          <div class=\"dex-stats-grid\">\n            <div class=\"dex-stat-card\">\n              <div class=\"dex-stat-k\">✨ 特性</div>\n              <div class=\"dex-stat-v\" id=\"dexAbility\">-</div>\n            </div>\n            <div class=\"dex-stat-card\">\n              <div class=\"dex-stat-k\">⚡ 代表／專屬招式</div>\n              <div class=\"dex-stat-v\" id=\"dexMove\">-</div>\n            </div>\n            <div class=\"dex-stat-card\">\n              <div class=\"dex-stat-k\">📏 身高 ／ ⚖️ 體重</div>\n              <div class=\"dex-stat-v\" id=\"dexSize\">-</div>\n            </div>\n            <div class=\"dex-stat-card\">\n              <div class=\"dex-stat-k\">🗺️ 遇見地點</div>\n              <div class=\"dex-stat-v\" id=\"dexEpText\">-</div>\n            </div>\n          </div>\n\n          <div class=\"dex-story-box\" id=\"dexStoryBox\"></div>\n\n          <div class=\"dex-info-foot\">\n            <a class=\"dex-ep-link\" id=\"dexEpLink\" href=\"math-fractions.html\">🗺️ 前往遇見地點 →</a>\n          </div>\n        </aside>\n      </div>\n    </div>\n  </div>\n  <div class=\"dex-party-toast\" id=\"dexPartyToast\" role=\"status\" aria-live=\"polite\"></div>\n";
      while (holder.firstChild) document.body.appendChild(holder.firstChild);
    }

    const modal = document.getElementById("dexModal");
    const canvasWrap = document.getElementById("dexCanvasWrap");
    const loadingEl = document.getElementById("dexLoading");
    const loadingText = document.getElementById("dexLoadingText");
    const illusStageEl = document.getElementById("dexIllusStage");
    const illusImgEl = document.getElementById("dexIllusImg");
    const illusBadgeEl = document.getElementById("dexIllusBadge");
    const lockedEl = document.getElementById("dexLockedOverlay");
    const lockedImg = document.getElementById("dexLockedImg");
    const lockedTitle = document.getElementById("dexLockedTitle");
    const lockedDesc = document.getElementById("dexLockedDesc");
    const lockedGoBtn = document.getElementById("dexLockedGoBtn");
    const stageDock = document.getElementById("dexStageDock");
    const stageTools = document.getElementById("dexStageTools");
    const gestureHint = document.getElementById("dexGestureHint");
    const formsBtns = document.getElementById("dexFormsBtns");
    const clipsRow = document.getElementById("dexClipsRow");
    const clipsBtns = document.getElementById("dexClipsBtns");
    const autoRotBtn = document.getElementById("dexAutoRotBtn");
    const lightModeBtn = document.getElementById("dexLightModeBtn");
    const resetCamBtn = document.getElementById("dexResetCamBtn");
    const cheerBtn = document.getElementById("dexCheerBtn");
    const partyBtn = document.getElementById("dexPartyBtn");
    const partyToast = document.getElementById("dexPartyToast");
    const prevBtn = document.getElementById("dexPrevBtn");
    const nextBtn = document.getElementById("dexNextBtn");
    const closeBtn = document.getElementById("dexCloseBtn");

    let toastTimer = 0;
    function showToast(msg) {
      if (!partyToast) return;
      partyToast.textContent = msg;
      partyToast.classList.add("show");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => partyToast.classList.remove("show"), 2200);
    }

    function syncPartyButton(dexId) {
      if (!partyBtn) return;
      const st = Catalog.getUnlockStatus(dexId);
      if (!st.unlocked) {
        partyBtn.classList.add("hidden");
        return;
      }
      partyBtn.classList.remove("hidden");
      const inParty = Catalog.isInParty(dexId);
      const count = Catalog.getDisplayParty().length;
      partyBtn.classList.toggle("in-party", inParty);
      partyBtn.innerHTML = inParty
        ? `❤️<span class="dex-btn-txt"> 同行中 (${count}/${Catalog.MAX_PARTY})</span>`
        : `♡<span class="dex-btn-txt"> 加入同行 (${count}/${Catalog.MAX_PARTY})</span>`;
      partyBtn.title = inParty ? "點我移出同行隊伍" : "點我加入小語的 6 隻同行隊伍";
    }

    const PBR_STAGE_PROFILE = {
      arceus:    { rim: 0xfff7d6, ring: 0xfbbf24, flare: 0xfde047, shadowTint: 0x8f86b0, rimStr: 0.85, clearcoat: 0.34, sheen: 0.14, envMul: 0.92, emisMul: 0.85 },
      mew:       { rim: 0xffe0f2, ring: 0xf472b6, flare: 0xf9a8d4, shadowTint: 0xa078b0, rimStr: 0.86, clearcoat: 0.24, sheen: 0.34, envMul: 0.64, emisMul: 0.75 },
      rayquaza:  { rim: 0x86efac, ring: 0x10b981, flare: 0x34d399, shadowTint: 0x5c849c, rimStr: 0.92, clearcoat: 0.44, sheen: 0.08, envMul: 0.88, emisMul: 1.2 },
      lucario:   { rim: 0x93c5fd, ring: 0x38bdf8, flare: 0x38bdf8, shadowTint: 0x627ab0, rimStr: 0.90, clearcoat: 0.26, sheen: 0.32, envMul: 0.68, emisMul: 1.25 },
      gardevoir: { rim: 0xdcfce7, ring: 0x4ade80, flare: 0x86efac, shadowTint: 0x6c8ea8, rimStr: 0.84, clearcoat: 0.24, sheen: 0.32, envMul: 0.64, emisMul: 0.85 },
      latias:    { rim: 0xffe4e6, ring: 0xfb7185, flare: 0xfda4af, shadowTint: 0x9474a6, rimStr: 0.88, clearcoat: 0.40, sheen: 0.18, envMul: 0.82, emisMul: 0.85 },
      togekiss:  { rim: 0xe0f2fe, ring: 0x60a5fa, flare: 0x93c5fd, shadowTint: 0x7b92c4, rimStr: 0.84, clearcoat: 0.26, sheen: 0.34, envMul: 0.62, emisMul: 0.75 },
      zygarde:   { rim: 0x86efac, ring: 0x34d399, flare: 0x22c55e, shadowTint: 0x587696, rimStr: 0.98, clearcoat: 0.38, sheen: 0.06, envMul: 0.82, emisMul: 1.55 },
      miraidon:  { rim: 0xddd6fe, ring: 0x818cf8, flare: 0xa78bfa, shadowTint: 0x6a68b0, rimStr: 0.98, clearcoat: 0.56, sheen: 0.0,  envMul: 1.05, emisMul: 1.5 },
      ogerpon:   { rim: 0x99f6e4, ring: 0x14b8a6, flare: 0x2dd4bf, shadowTint: 0x5d8278, rimStr: 0.88, clearcoat: 0.28, sheen: 0.24, envMul: 0.72, emisMul: 0.95 },
      kyogre:    { rim: 0x7dd3fc, ring: 0x0284c7, flare: 0x38bdf8, shadowTint: 0x486d98, rimStr: 0.94, clearcoat: 0.48, sheen: 0.06, envMul: 0.90, emisMul: 1.35 },
      dragonite: { rim: 0xfde68a, ring: 0xf59e0b, flare: 0xfbbf24, shadowTint: 0x8a6d58, rimStr: 0.88, clearcoat: 0.34, sheen: 0.18, envMul: 0.82, emisMul: 0.90 },
      diancie:   { rim: 0xfbcfe8, ring: 0xec4899, flare: 0xf472b6, shadowTint: 0x8c688a, rimStr: 0.94, clearcoat: 0.56, sheen: 0.14, envMul: 0.98, emisMul: 1.15 },
      metagross: { rim: 0x93c5fd, ring: 0x0284c7, flare: 0x38bdf8, shadowTint: 0x526b8c, rimStr: 0.92, clearcoat: 0.52, sheen: 0.04, envMul: 0.96, emisMul: 1.10 },
      latios:    { rim: 0x93c5fd, ring: 0x3b82f6, flare: 0x60a5fa, shadowTint: 0x5c72a6, rimStr: 0.90, clearcoat: 0.42, sheen: 0.14, envMul: 0.84, emisMul: 0.95 },
      gengar:    { rim: 0xe9d5ff, ring: 0x9333ea, flare: 0xc084fc, shadowTint: 0x5b467a, rimStr: 0.92, clearcoat: 0.36, sheen: 0.20, envMul: 0.84, emisMul: 1.20 },
      mewtwo:    { rim: 0xc7d2fe, ring: 0x6366f1, flare: 0xa78bfa, shadowTint: 0x56548a, rimStr: 0.96, clearcoat: 0.44, sheen: 0.14, envMul: 0.90, emisMul: 1.15 },
      celebi:    { rim: 0xbbf7d0, ring: 0x22c55e, flare: 0x4ade80, shadowTint: 0x4b7d64, rimStr: 0.92, clearcoat: 0.34, sheen: 0.24, envMul: 0.80, emisMul: 1.05 }
    };

    let currentDexId = 'arceus';
    let currentFormIdx = 0;
    let loadToken = 0;
    let enginePromise = null;
    const modelCache = new Map();

    // Active WebGL state (allocated ONLY while modal shows an unlocked entry; disposed on close!)
    let renderer = null;
    let scene = null;
    let camera = null;
    let controls = null;
    let envRT = null;
    let hemiLight = null;
    let keyLight = null;
    let fillLight = null;
    let rimLight = null;
    let gameUniforms = null;
    let keyWorldDir = null;
    let keyViewDirTmp = null;
    let pedOuterMat = null;
    let pedTickGroup = null;
    let pedFloorGlowMat = null;
    let pulseRingMesh = null;
    let pulseRingMat = null;
    let heroHaloSprite = null;
    let heroHaloMat = null;
    let flarePoints = null;
    let flarePointsMat = null;
    let flareSeeds = null;
    let flareBurst = 0;
    let shadowCatcherMat = null;
    let rafId = 0;
    let resizeObs = null;
    let loadingDelayTimer = 0;
    let cleanupTrackpadGestures = null;
    let activeRoot = null;
    let pedestalRing = null;
    let mixer = null;
    let activeAction = null;
    let activeFinishHandler = null;
    let activeClips = [];
    let clock = null;
    let autoRotate = true;
    let spotlightMode = false;
    let cheerTimer = 0;
    let baseModelY = 0;
    let defaultCamPos = null;
    let defaultTarget = null;

    function getUnlockStatus(dexId) { return Catalog.getUnlockStatus(dexId); }

    function renderTypePill(typeName, mult) {
      const col = (TYPE_STYLE[typeName] && TYPE_STYLE[typeName].bg) || '#64748b';
      const is4 = mult && mult.indexOf('4×') === 0;
      const is0 = mult && mult.indexOf('0×') === 0;
      const cls = `ptype${is4 ? ' m4' : ''}${is0 ? ' m0' : ''}`;
      return `<span class="${cls}" style="background:${col}">${typeName}${mult ? `<span class="ptype-mult">${mult}</span>` : ''}</span>`;
    }

    function loadScriptOnce(src) {
      return new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = () => resolve(s);
        s.onerror = () => reject(new Error('Failed to load ' + src));
        document.head.appendChild(s);
      });
    }

    function ensureEngine() {
      if (window.Pokedex3DEngine) return Promise.resolve(window.Pokedex3DEngine);
      if (!enginePromise) {
        enginePromise = loadScriptOnce('assets/vendor/pokedex3d-engine.min.js').then(() => {
          if (!window.Pokedex3DEngine) throw new Error('Pokedex3DEngine missing');
          return window.Pokedex3DEngine;
        });
      }
      return enginePromise;
    }

    function base64ToArrayBuffer(b64) {
      const bin = atob(b64);
      const len = bin.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
      return bytes.buffer;
    }

    function loadModelBuffer(modelKey) {
      if (modelCache.has(modelKey)) return Promise.resolve(modelCache.get(modelKey));
      return loadScriptOnce(`assets/models/${modelKey}.glb.js`).then(scriptEl => {
        const b64 = window.__PKM_GLB__ && window.__PKM_GLB__[modelKey];
        if (scriptEl && scriptEl.parentNode) scriptEl.parentNode.removeChild(scriptEl);
        if (window.__PKM_GLB__) delete window.__PKM_GLB__[modelKey];
        if (!b64) throw new Error('Model data missing: ' + modelKey);
        const buf = base64ToArrayBuffer(b64);
        // Keep tiny LRU (max 3 models in memory) so switching back is instant without bloating iPad RAM
        if (modelCache.size >= 3) {
          const firstKey = modelCache.keys().next().value;
          modelCache.delete(firstKey);
        }
        modelCache.set(modelKey, buf);
        return buf;
      });
    }

    function disposeObject3D(obj) {
      if (!obj) return;
      obj.traverse(node => {
        if (node.geometry) node.geometry.dispose();
        if (node.material) {
          const mats = Array.isArray(node.material) ? node.material : [node.material];
          mats.forEach(m => {
            for (const k in m) {
              if (m[k] && m[k].isTexture) m[k].dispose();
            }
            m.dispose();
          });
        }
      });
    }

    function clearActiveModel() {
      if (mixer) {
        if (activeFinishHandler) {
          mixer.removeEventListener('finished', activeFinishHandler);
          activeFinishHandler = null;
        }
        mixer.stopAllAction();
        mixer = null;
      }
      activeAction = null;
      activeClips = [];
      if (activeRoot && scene) {
        scene.remove(activeRoot);
        disposeObject3D(activeRoot);
        activeRoot = null;
      }
    }

    function setAutoRotate(nextVal) {
      autoRotate = Boolean(nextVal);
      autoRotBtn.classList.toggle('active', autoRotate);
      autoRotBtn.textContent = autoRotate ? '🔄 自動旋轉' : '⏸️ 暫停旋轉';
    }

    function teardown3D() {
      loadToken++;
      if (loadingDelayTimer) { clearTimeout(loadingDelayTimer); loadingDelayTimer = 0; }
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (resizeObs) { resizeObs.disconnect(); resizeObs = null; }
      if (cleanupTrackpadGestures) { cleanupTrackpadGestures(); cleanupTrackpadGestures = null; }
      clearActiveModel();
      if (pedestalRing && scene) {
        scene.remove(pedestalRing);
        disposeObject3D(pedestalRing);
        pedestalRing = null;
      }
      if (heroHaloSprite && scene) {
        scene.remove(heroHaloSprite);
        disposeObject3D(heroHaloSprite);
        heroHaloSprite = null;
      }
      if (flarePoints && scene) {
        scene.remove(flarePoints);
        disposeObject3D(flarePoints);
        flarePoints = null;
      }
      pedOuterMat = null;
      pedTickGroup = null;
      pedFloorGlowMat = null;
      pulseRingMesh = null;
      pulseRingMat = null;
      heroHaloMat = null;
      flarePointsMat = null;
      flareSeeds = null;
      flareBurst = 0;
      shadowCatcherMat = null;
      hemiLight = null; keyLight = null; fillLight = null; rimLight = null;
      gameUniforms = null; keyWorldDir = null; keyViewDirTmp = null;
      if (envRT) { envRT.dispose(); envRT = null; }
      if (controls) { controls.dispose(); controls = null; }
      if (renderer) {
        const dom = renderer.domElement;
        renderer.dispose();
        if (dom && dom.parentNode) dom.parentNode.removeChild(dom);
        renderer = null;
      }
      scene = null;
      camera = null;
      clock = null;
    }

    function makeRadialGlowTex(THREE, innerHex, midHex, size = 128, starCross = false) {
      const c = document.createElement('canvas');
      c.width = size; c.height = size;
      const ctx = c.getContext('2d');
      const half = size / 2;
      const g = ctx.createRadialGradient(half, half, 0, half, half, half);
      g.addColorStop(0.0, innerHex);
      g.addColorStop(0.32, midHex);
      g.addColorStop(0.68, 'rgba(255,255,255,0.08)');
      g.addColorStop(1.0, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
      if (starCross) {
        ctx.save();
        ctx.translate(half, half);
        ctx.fillStyle = 'rgba(255,255,255,0.68)';
        for (let a = 0; a < 2; a++) {
          ctx.beginPath();
          ctx.ellipse(0, 0, half * 0.82, half * 0.075, a * Math.PI / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function triggerVisualFlare(strength = 1.0) {
      flareBurst = Math.max(flareBurst, strength);
    }

    function makeShinyVariantTexture(THREE, origTex, variant, maxAniso) {
      if (!origTex || !origTex.image) return origTex;
      const img = origTex.image;
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      if (!w || !h) return origTex;
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;
      const clamp01 = (x) => (x < 0 ? 0 : (x > 1 ? 1 : x));
      const sstep = (e0, e1, x) => {
        const t = clamp01((x - e0) / (e1 - e0));
        return t * t * (3 - 2 * t);
      };
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        const delta = max - min;
        const s = max > 0 ? delta / max : 0;
        let hue = 0;
        if (delta > 1e-5) {
          if (max === r) hue = 60 * (((g - b) / delta) % 6);
          else if (max === g) hue = 60 * (((b - r) / delta) + 2);
          else hue = 60 * (((r - g) / delta) + 4);
          if (hue < 0) hue += 360;
        }
        if (variant === 'rayquaza-mega-shiny') {
          // Emerald green body scales -> sleek obsidian charcoal black!
          const greenHue = sstep(82, 108, hue) * (1 - sstep(168, 194, hue));
          const greenMask = greenHue * sstep(0.14, 0.30, s);
          if (greenMask > 0.01) {
            const tr = 24 + max * 20;
            const tg = 26 + max * 22;
            const tb = 32 + max * 26;
            d[i]     = Math.round(d[i]     * (1 - greenMask) + tr * greenMask);
            d[i + 1] = Math.round(d[i + 1] * (1 - greenMask) + tg * greenMask);
            d[i + 2] = Math.round(d[i + 2] * (1 - greenMask) + tb * greenMask);
          } else if (hue >= 36 && hue <= 72 && s > 0.35 && max > 0.45) {
            d[i]     = Math.min(255, Math.round(d[i] * 1.06));
            d[i + 1] = Math.min(255, Math.round(d[i + 1] * 0.96));
            d[i + 2] = Math.round(d[i + 2] * 0.65);
          } else if ((hue <= 20 || hue >= 330) && s > 0.35 && max > 0.45) {
            d[i]     = Math.min(255, Math.round(d[i] * 1.06));
            d[i + 1] = Math.round(d[i + 1] * 0.80);
            d[i + 2] = Math.round(d[i + 2] * 0.80);
          }
        } else if (variant === 'mew-shiny') {
          // Soft pink fur (including low-sat UNITE pastel pink) -> official Shiny Mew vibrant pastel sky-blue!
          const pinkHue = (hue >= 275 || hue <= 32) ? 1 : 0;
          const pinkMask = pinkHue * sstep(0.015, 0.065, s) * sstep(0.28, 0.48, max);
          if (pinkMask > 0.01) {
            const lum = 0.3 * r + 0.59 * g + 0.11 * b;
            const tr = Math.min(255, Math.round((0.34 + lum * 0.18) * 255));
            const tg = Math.min(255, Math.round((0.72 + lum * 0.18) * 255));
            const tb = Math.min(255, Math.round((0.92 + lum * 0.08) * 255));
            d[i]     = Math.round(d[i]     * (1 - pinkMask) + tr * pinkMask);
            d[i + 1] = Math.round(d[i + 1] * (1 - pinkMask) + tg * pinkMask);
            d[i + 2] = Math.round(d[i + 2] * (1 - pinkMask) + tb * pinkMask);
          }
        } else if (variant === 'lucario-shiny') {
          // Steel-blue fur -> official Shiny Lucario vibrant golden-yellow!
          const blueHue = sstep(168, 188, hue) * (1 - sstep(232, 255, hue));
          const blueMask = blueHue * sstep(0.14, 0.28, s) * sstep(0.16, 0.28, max);
          if (blueMask > 0.01) {
            const shade = clamp01((max - 0.18) / 0.65);
            const tr = Math.min(255, Math.round((0.68 + shade * 0.31) * 255));
            const tg = Math.min(255, Math.round((0.52 + shade * 0.32) * 255));
            const tb = Math.min(255, Math.round((0.06 + shade * 0.10) * 255));
            d[i]     = Math.round(d[i]     * (1 - blueMask) + tr * blueMask);
            d[i + 1] = Math.round(d[i + 1] * (1 - blueMask) + tg * blueMask);
            d[i + 2] = Math.round(d[i + 2] * (1 - blueMask) + tb * blueMask);
          }
        } else if (variant === 'ogerpon-wellspring' || variant === 'ogerpon-hearthflame' || variant === 'ogerpon-cornerstone') {
          // Shift Ogerpon Teal Mask emerald/teal hues -> Wellspring Ocean Blue / Hearthflame Fiery Orange-Red / Cornerstone Slate Stone
          const tealMask = sstep(86, 114, hue) * (1 - sstep(184, 210, hue)) * sstep(0.14, 0.30, s);
          if (tealMask > 0.01) {
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            let tr, tg, tb;
            if (variant === 'ogerpon-wellspring') {
              tr = Math.min(255, Math.round((0.06 + lum * 0.34) * 255));
              tg = Math.min(255, Math.round((0.34 + lum * 0.52) * 255));
              tb = Math.min(255, Math.round((0.64 + lum * 0.36) * 255));
            } else if (variant === 'ogerpon-hearthflame') {
              tr = Math.min(255, Math.round((0.68 + lum * 0.32) * 255));
              tg = Math.min(255, Math.round((0.18 + lum * 0.36) * 255));
              tb = Math.min(255, Math.round((0.05 + lum * 0.14) * 255));
            } else {
              const st = 0.34 + lum * 0.44;
              tr = Math.min(255, Math.round(st * 246));
              tg = Math.min(255, Math.round(st * 248));
              tb = Math.min(255, Math.round(st * 255));
            }
            d[i]     = Math.round(d[i]     * (1 - tealMask) + tr * tealMask);
            d[i + 1] = Math.round(d[i + 1] * (1 - tealMask) + tg * tealMask);
            d[i + 2] = Math.round(d[i + 2] * (1 - tealMask) + tb * tealMask);
          }
        }
      }
      ctx.putImageData(imgData, 0, 0);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.flipY = origTex.flipY;
      tex.wrapS = origTex.wrapS;
      tex.wrapT = origTex.wrapT;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      origTex.dispose();
      return tex;
    }

    function applyStageLighting(dexId, formId) {
      if (!scene || !hemiLight || !keyLight || !fillLight || !rimLight) return;
      const baseProf = PBR_STAGE_PROFILE[dexId] || PBR_STAGE_PROFILE.arceus;
      let prof = baseProf;
      if (formId === 'rayquaza-shiny' || formId === 'rayquaza-mega-shiny') {
        prof = Object.assign({}, baseProf, { rim: 0xfde047, ring: 0xf59e0b, flare: 0xfbbf24, shadowTint: 0x3a4158, rimStr: 1.12 });
      } else if (formId === 'mew-shiny') {
        prof = Object.assign({}, baseProf, { rim: 0x7dd3fc, ring: 0x38bdf8, flare: 0x7dd3fc, shadowTint: 0x567ba8 });
      } else if (formId === 'lucario-shiny' || formId === 'latias-shiny') {
        prof = Object.assign({}, baseProf, { rim: 0xfde047, ring: 0xeab308, flare: 0xfacc15, shadowTint: 0x6b6040 });
      } else if (formId === 'gardevoir-mega-shiny') {
        prof = Object.assign({}, baseProf, { rim: 0x7dd3fc, ring: 0x38bdf8, flare: 0x93c5fd, shadowTint: 0x3b4868, rimStr: 1.05 });
      } else if (formId === 'latios-shiny' || formId === 'latios-mega-shiny' || formId === 'dragonite-shiny') {
        prof = Object.assign({}, baseProf, { rim: 0x6ee7b7, ring: 0x10b981, flare: 0x34d399, shadowTint: 0x45756c, rimStr: 1.02 });
      } else if (formId === 'latios-mega') {
        prof = Object.assign({}, baseProf, { rim: 0xddd6fe, ring: 0x7c3aed, flare: 0xa78bfa, shadowTint: 0x5c538c, rimStr: 0.98 });
      } else if (formId === 'kyogre-shiny') {
        prof = Object.assign({}, baseProf, { rim: 0xf9a8d4, ring: 0xec4899, flare: 0xf472b6, shadowTint: 0x7a4f78, rimStr: 1.02 });
      } else if (formId === 'kyogre-primal-shiny') {
        prof = Object.assign({}, baseProf, { rim: 0xfde047, ring: 0x38bdf8, flare: 0xfbbf24, shadowTint: 0x2d3a52, rimStr: 1.14 });
      } else if (formId === 'dragonite-mega-shiny') {
        prof = Object.assign({}, baseProf, { rim: 0x93c5fd, ring: 0x2563eb, flare: 0x60a5fa, shadowTint: 0x456091, rimStr: 1.02 });
      } else if (formId === 'ogerpon-wellspring') {
        prof = Object.assign({}, baseProf, { rim: 0x7dd3fc, ring: 0x0284c7, flare: 0x38bdf8, shadowTint: 0x4a6f96, rimStr: 0.94 });
      } else if (formId === 'ogerpon-hearthflame') {
        prof = Object.assign({}, baseProf, { rim: 0xfdba74, ring: 0xea580c, flare: 0xf97316, shadowTint: 0x875042, rimStr: 0.96 });
      } else if (formId === 'ogerpon-cornerstone') {
        prof = Object.assign({}, baseProf, { rim: 0xe2e8f0, ring: 0x64748b, flare: 0x94a3b8, shadowTint: 0x5d6778, rimStr: 0.94 });
      }
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      rimLight.color.setHex(prof.rim);
      if (pedOuterMat) pedOuterMat.color.setHex(prof.ring);
      if (pedFloorGlowMat) pedFloorGlowMat.color.setHex(prof.flare);
      if (pulseRingMat) pulseRingMat.color.setHex(prof.flare);
      if (heroHaloMat) {
        heroHaloMat.color.setHex(prof.flare);
        heroHaloMat.opacity = spotlightMode ? 0.50 : (isDark ? 0.42 : 0.34);
      }
      if (flarePointsMat) flarePointsMat.color.setHex(prof.rim);
      if (gameUniforms) {
        gameUniforms.uRimColor.value.setHex(prof.rim);
        gameUniforms.uShadowTint.value.setHex(prof.shadowTint);
        gameUniforms.uRimStrength.value = spotlightMode ? prof.rimStr * 1.32 : prof.rimStr;
      }
      if (spotlightMode) {
        hemiLight.intensity = 0.36;
        keyLight.intensity = 3.50;
        fillLight.intensity = 0.30;
        rimLight.intensity = 2.25;
        scene.environmentIntensity = 0.78;
        if (shadowCatcherMat) shadowCatcherMat.opacity = 0.44;
      } else {
        hemiLight.intensity = isDark ? 0.52 : 0.66;
        keyLight.intensity = isDark ? 3.25 : 3.30;
        fillLight.intensity = isDark ? 0.44 : 0.50;
        rimLight.intensity = isDark ? 1.75 : 1.55;
        scene.environmentIntensity = isDark ? 0.82 : 0.76;
        if (shadowCatcherMat) shadowCatcherMat.opacity = isDark ? 0.38 : 0.30;
      }
    }

    function ensureStage3D(eng) {
      if (renderer && scene && camera && controls) return;
      const { THREE, OrbitControls, RoomEnvironment } = eng;

      const w = Math.max(canvasWrap.clientWidth || 480, 260);
      const h = Math.max(canvasWrap.clientHeight || 360, 240);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.20;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      canvasWrap.insertBefore(renderer.domElement, canvasWrap.firstChild);

      scene = new THREE.Scene();

      // Crisp glossy studio IBL via PMREMGenerator + RoomEnvironment (sigma 0.055 gives sleek game-engine specular reflections!)
      if (RoomEnvironment) {
        const pmrem = new THREE.PMREMGenerator(renderer);
        const roomEnv = new RoomEnvironment();
        envRT = pmrem.fromScene(roomEnv, 0.055);
        scene.environment = envRT.texture;
        scene.environmentIntensity = 0.78;
        roomEnv.dispose();
        pmrem.dispose();
      }

      camera = new THREE.PerspectiveCamera(36, w / h, 0.05, 100);
      camera.position.set(0, 1.35, 4.1);

      // Sculptural Switch Game-Engine 3-Point Lighting (Bright Daytime Sun Key + Pastel-Cool Shadow Bounce + Fresnel Rim!)
      hemiLight = new THREE.HemisphereLight(0xffffff, 0x6c7eb8, 0.62);
      scene.add(hemiLight);

      keyLight = new THREE.DirectionalLight(0xfff9ee, 3.15);
      keyLight.position.set(5.4, 6.4, 3.6);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1.0;
      keyLight.shadow.camera.far = 22.0;
      const sCam = 2.7;
      keyLight.shadow.camera.left = -sCam;
      keyLight.shadow.camera.right = sCam;
      keyLight.shadow.camera.top = sCam;
      keyLight.shadow.camera.bottom = -sCam;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.025;
      keyLight.shadow.radius = 3.0;
      scene.add(keyLight);

      fillLight = new THREE.DirectionalLight(0xbae6fd, 0.46);
      fillLight.position.set(-5.0, 2.0, 2.4);
      scene.add(fillLight);

      rimLight = new THREE.DirectionalLight(0x93c5fd, 1.50);
      rimLight.position.set(-2.6, 4.4, -5.0);
      scene.add(rimLight);

      // Shared Switch Anime-PBR Game Shader Uniforms (Directional Fresnel Rim + Chromatic Shadow Terminator)
      keyWorldDir = keyLight.position.clone().normalize();
      keyViewDirTmp = new THREE.Vector3();
      gameUniforms = {
        uRimColor: { value: new THREE.Color(0x7dd3fc) },
        uRimStrength: { value: 0.78 },
        uShadowTint: { value: new THREE.Color(0x3b4d7a) },
        uKeyDirView: { value: new THREE.Vector3(0.5, 0.6, 0.4).normalize() }
      };

      // Grounded Contact Shadow Catcher + Dual Starlight Hologram Pedestal at y = 0
      const pedGroup = new THREE.Group();

      shadowCatcherMat = new THREE.ShadowMaterial({ opacity: 0.28 });
      const shadowPlane = new THREE.Mesh(new THREE.CircleGeometry(2.4, 48), shadowCatcherMat);
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = 0.001;
      shadowPlane.receiveShadow = true;
      pedGroup.add(shadowPlane);

      pedOuterMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.56, side: THREE.DoubleSide });
      const outerRing = new THREE.Mesh(new THREE.RingGeometry(1.12, 1.20, 72), pedOuterMat);
      outerRing.rotation.x = -Math.PI / 2;
      outerRing.position.y = 0.005;
      pedGroup.add(outerRing);

      const innerRing = new THREE.Mesh(
        new THREE.RingGeometry(0.92, 0.95, 64),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.34, side: THREE.DoubleSide })
      );
      innerRing.rotation.x = -Math.PI / 2;
      innerRing.position.y = 0.004;
      pedGroup.add(innerRing);

      // Subtle rotating hologram ticks around outer rim
      pedTickGroup = new THREE.Group();
      const tickGeo = new THREE.PlaneGeometry(0.05, 0.14);
      const tickMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, side: THREE.DoubleSide });
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const tk = new THREE.Mesh(tickGeo, tickMat);
        tk.rotation.x = -Math.PI / 2;
        tk.rotation.z = -ang;
        tk.position.set(Math.sin(ang) * 1.28, 0.006, Math.cos(ang) * 1.28);
        pedTickGroup.add(tk);
      }
      pedGroup.add(pedTickGroup);

      const innerDisk = new THREE.Mesh(
        new THREE.CircleGeometry(1.11, 48),
        new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.08, side: THREE.DoubleSide })
      );
      innerDisk.rotation.x = -Math.PI / 2;
      innerDisk.position.y = 0.002;
      pedGroup.add(innerDisk);

      // Luminous additive pedestal energy glow + periodic expanding wave ring (Visual Flare!)
      const floorGlowTex = makeRadialGlowTex(THREE, 'rgba(255,255,255,0.85)', 'rgba(255,255,255,0.34)', 128, false);
      pedFloorGlowMat = new THREE.MeshBasicMaterial({
        map: floorGlowTex, color: 0x38bdf8, transparent: true, opacity: 0.42,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
      });
      const floorGlowMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 3.1), pedFloorGlowMat);
      floorGlowMesh.rotation.x = -Math.PI / 2;
      floorGlowMesh.position.y = 0.003;
      pedGroup.add(floorGlowMesh);

      pulseRingMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8, transparent: true, opacity: 0.45,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
      });
      pulseRingMesh = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.04, 64), pulseRingMat);
      pulseRingMesh.rotation.x = -Math.PI / 2;
      pulseRingMesh.position.y = 0.008;
      pedGroup.add(pulseRingMesh);

      scene.add(pedGroup);
      pedestalRing = pedGroup;

      // Backlight Hero Starlight Halo Sprite (soft lens-flare glow behind Pokémon)
      const haloTex = makeRadialGlowTex(THREE, 'rgba(255,255,255,0.90)', 'rgba(255,255,255,0.30)', 128, true);
      heroHaloMat = new THREE.SpriteMaterial({
        map: haloTex, color: 0x38bdf8, transparent: true, opacity: 0.34,
        blending: THREE.AdditiveBlending, depthWrite: false
      });
      heroHaloSprite = new THREE.Sprite(heroHaloMat);
      heroHaloSprite.position.set(0.2, 1.15, -1.15);
      heroHaloSprite.scale.set(3.2, 3.2, 1);
      scene.add(heroHaloSprite);

      // 48 Rising Type-Colored Starlight Motes (60fps lightweight GPU Points)
      const sparkCount = 48;
      const posArr = new Float32Array(sparkCount * 3);
      flareSeeds = [];
      for (let i = 0; i < sparkCount; i++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = 0.55 + Math.random() * 1.15;
        const y = Math.random() * 2.5;
        const spd = 0.22 + Math.random() * 0.34;
        const spin = (Math.random() > 0.5 ? 1 : -1) * (0.25 + Math.random() * 0.45);
        flareSeeds.push({ ang, rad, y, spd, spin, phase: Math.random() * Math.PI * 2 });
        posArr[i * 3] = Math.cos(ang) * rad;
        posArr[i * 3 + 1] = y;
        posArr[i * 3 + 2] = Math.sin(ang) * rad;
      }
      const sparkGeo = new THREE.BufferGeometry();
      sparkGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      const sparkTex = makeRadialGlowTex(THREE, 'rgba(255,255,255,1)', 'rgba(255,255,255,0.45)', 64, true);
      flarePointsMat = new THREE.PointsMaterial({
        map: sparkTex, color: 0x93c5fd, size: 0.16, sizeAttenuation: true,
        transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false
      });
      flarePoints = new THREE.Points(sparkGeo, flarePointsMat);
      scene.add(flarePoints);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enableRotate = true;
      controls.enableZoom = true;
      controls.enablePan = true;
      controls.screenSpacePanning = true;
      controls.minDistance = 1.4;
      controls.maxDistance = 9.5;
      controls.maxPolarAngle = Math.PI * 0.88;
      controls.autoRotate = autoRotate;
      controls.autoRotateSpeed = 1.4;

      // Trackpad-friendly two-finger pan (screen-space) + two-finger pinch zoom (preserve discrete mouse wheel zoom)
      const stageDom = renderer.domElement;
      const panRight = new THREE.Vector3();
      const panUp = new THREE.Vector3();
      const panDelta = new THREE.Vector3();
      const clampedTarget = new THREE.Vector3();
      const zoomOffset = new THREE.Vector3();
      let trackpadActiveUntil = 0;
      let lastPinchWheelTs = 0;
      let gestureLastScale = 1;

      const applyZoomFactor = (scale) => {
        if (!camera || !controls) return;
        zoomOffset.copy(camera.position).sub(controls.target);
        const curDist = zoomOffset.length();
        if (curDist < 1e-4) return;
        const nextDist = THREE.MathUtils.clamp(curDist * scale, controls.minDistance, controls.maxDistance);
        zoomOffset.multiplyScalar(nextDist / curDist);
        camera.position.copy(controls.target).add(zoomOffset);
      };

      const applyScreenPan = (dxPx, dyPx) => {
        if (!camera || !controls) return;
        const viewH = Math.max(stageDom.clientHeight || 360, 1);
        const dist = camera.position.distanceTo(controls.target);
        const worldPerPx = (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5))) / viewH;
        camera.updateMatrix();
        panRight.setFromMatrixColumn(camera.matrix, 0);
        panUp.setFromMatrixColumn(camera.matrix, 1);
        panDelta.set(0, 0, 0)
          .addScaledVector(panRight, dxPx * worldPerPx)
          .addScaledVector(panUp, -dyPx * worldPerPx);

        const baseX = defaultTarget ? defaultTarget.x : 0;
        const baseY = defaultTarget ? defaultTarget.y : 1.0;
        const baseZ = defaultTarget ? defaultTarget.z : 0;
        clampedTarget.copy(controls.target).add(panDelta);
        clampedTarget.x = THREE.MathUtils.clamp(clampedTarget.x, baseX - 2.1, baseX + 2.1);
        clampedTarget.y = THREE.MathUtils.clamp(clampedTarget.y, Math.max(-0.6, baseY - 1.5), baseY + 1.9);
        clampedTarget.z = THREE.MathUtils.clamp(clampedTarget.z, baseZ - 2.1, baseZ + 2.1);

        panDelta.copy(clampedTarget).sub(controls.target);
        if (panDelta.lengthSq() > 1e-10) {
          controls.target.add(panDelta);
          camera.position.add(panDelta);
          if (autoRotate) setAutoRotate(false);
        }
      };

      const onTrackpadWheel = (e) => {
        if (!camera || !controls) return;
        const now = performance.now();
        if (e.ctrlKey) {
          e.preventDefault();
          e.stopImmediatePropagation();
          lastPinchWheelTs = now;
          const dy = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaY;
          const zoomScale = Math.exp(THREE.MathUtils.clamp(dy, -80, 80) * 0.011);
          applyZoomFactor(zoomScale);
          return;
        }
        const absX = Math.abs(e.deltaX);
        const absY = Math.abs(e.deltaY);
        const isDiscreteNotch = e.deltaMode !== 0 || (
          absX === 0 && absY >= 50 && (absY % 100 === 0 || absY % 120 === 0 || absY % 53 === 0)
        );
        const isTrackpad = (e.deltaMode === 0 && (absX > 0 || !Number.isInteger(e.deltaY) || !isDiscreteNotch))
          || (now < trackpadActiveUntil && e.deltaMode === 0);
        if (isTrackpad) {
          e.preventDefault();
          e.stopImmediatePropagation();
          trackpadActiveUntil = now + 380;
          applyScreenPan(e.deltaX, e.deltaY);
        }
      };

      const onGestureStart = (e) => {
        e.preventDefault();
        gestureLastScale = e.scale || 1;
      };
      const onGestureChange = (e) => {
        e.preventDefault();
        const sc = e.scale || 1;
        if (performance.now() - lastPinchWheelTs > 60 && gestureLastScale > 0 && sc > 0) {
          applyZoomFactor(THREE.MathUtils.clamp(gestureLastScale / sc, 0.7, 1.4));
        }
        gestureLastScale = sc;
      };

      stageDom.addEventListener('wheel', onTrackpadWheel, { passive: false, capture: true });
      stageDom.addEventListener('gesturestart', onGestureStart, { passive: false });
      stageDom.addEventListener('gesturechange', onGestureChange, { passive: false });
      cleanupTrackpadGestures = () => {
        stageDom.removeEventListener('wheel', onTrackpadWheel, { capture: true });
        stageDom.removeEventListener('gesturestart', onGestureStart);
        stageDom.removeEventListener('gesturechange', onGestureChange);
      };

      clock = new THREE.Clock();

      if (typeof ResizeObserver !== 'undefined') {
        let lastW = w, lastH = h;
        resizeObs = new ResizeObserver(() => {
          if (!renderer || !camera) return;
          const nw = canvasWrap.clientWidth;
          const nh = canvasWrap.clientHeight;
          if (nw > 10 && nh > 10 && (nw !== lastW || nh !== lastH)) {
            lastW = nw; lastH = nh;
            camera.aspect = nw / nh;
            camera.updateProjectionMatrix();
            renderer.setSize(nw, nh, false);
            if (scene) renderer.render(scene, camera);
          }
        });
        resizeObs.observe(canvasWrap);
      }

      const tick = () => {
        rafId = requestAnimationFrame(tick);
        if (!renderer || !scene || !camera) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;

        if (pedTickGroup) pedTickGroup.rotation.y = elapsed * 0.20;

        // Visual Flare animation: rising starlight motes + periodic expanding energy pulse + hero halo breathe
        if (flareBurst > 0) flareBurst = Math.max(0, flareBurst - dt * 1.35);

        if (pulseRingMesh && pulseRingMat) {
          const wavePhase = (elapsed * 0.38) % 1.0;
          const burstBoost = flareBurst * 0.35;
          const sc = 0.92 + wavePhase * 0.78 + burstBoost;
          pulseRingMesh.scale.setScalar(sc);
          pulseRingMat.opacity = (1.0 - wavePhase) * (0.42 + flareBurst * 0.45);
        }

        if (heroHaloSprite && heroHaloMat) {
          const breathe = 3.05 + Math.sin(elapsed * 1.9) * 0.22 + flareBurst * 0.95;
          heroHaloSprite.scale.set(breathe, breathe, 1);
        }

        if (flarePoints && flareSeeds) {
          const posAttr = flarePoints.geometry.getAttribute('position');
          const arr = posAttr.array;
          const speedMul = 1.0 + flareBurst * 2.8;
          for (let i = 0; i < flareSeeds.length; i++) {
            const s = flareSeeds[i];
            s.y += dt * s.spd * speedMul;
            if (s.y > 2.6) s.y -= 2.6;
            const a = s.ang + elapsed * s.spin;
            const r = s.rad * (1.0 - (s.y / 2.6) * 0.22 + flareBurst * 0.14);
            arr[i * 3] = Math.cos(a) * r;
            arr[i * 3 + 1] = s.y + 0.08;
            arr[i * 3 + 2] = Math.sin(a) * r;
          }
          posAttr.needsUpdate = true;
          if (flarePointsMat) flarePointsMat.size = 0.16 + flareBurst * 0.09;
        }

        if (mixer) {
          mixer.update(dt);
        } else if (activeRoot) {
          // Gentle playful idle hover for static 3D Pokémon
          activeRoot.position.y = baseModelY + Math.sin(elapsed * 2.2) * 0.04;
        }

        if (cheerTimer > 0 && activeRoot) {
          cheerTimer = Math.max(0, cheerTimer - dt);
          const p = 1 - (cheerTimer / 0.72);
          const hop = Math.sin(p * Math.PI) * 0.34;
          activeRoot.position.y = baseModelY + hop;
          activeRoot.rotation.y = p * Math.PI * 2;
          if (pedestalRing) pedestalRing.scale.setScalar(1 + Math.sin(p * Math.PI) * 0.12);
          if (cheerTimer === 0) {
            activeRoot.rotation.y = 0;
            if (pedestalRing) pedestalRing.scale.setScalar(1);
          }
        }

        if (controls) {
          controls.autoRotate = autoRotate && cheerTimer === 0;
          controls.update();
        }
        if (gameUniforms && keyWorldDir && keyViewDirTmp && camera) {
          camera.updateMatrixWorld();
          keyViewDirTmp.copy(keyWorldDir).transformDirection(camera.matrixWorldInverse).normalize();
          gameUniforms.uKeyDirView.value.copy(keyViewDirTmp);
        }
        renderer.render(scene, camera);
      };
      rafId = requestAnimationFrame(tick);
    }

    function buildProceduralClips(THREE, formId, dexId, model, motionGroup, existingClips) {
      // Native Z-A models already carry full 6-action game clips; preserve untouched
      if (existingClips && existingClips.length >= 2) return existingClips;

      // If model has 1 native clip (e.g. Miraidon), sample t=0 so extra skeletal clips start from live pose
      if (existingClips && existingClips.length === 1) {
        const tmpMixer = new THREE.AnimationMixer(motionGroup);
        const act = tmpMixer.clipAction(existingClips[0]);
        act.play();
        tmpMixer.update(0.016);
        tmpMixer.stopAllAction();
      }
      motionGroup.updateMatrixWorld(true);

      const nodes = [];
      const byLower = new Map();
      model.traverse(obj => {
        if (!obj.name) return;
        const qW0 = obj.getWorldQuaternion(new THREE.Quaternion());
        const pW0 = obj.getWorldPosition(new THREE.Vector3());
        const info = {
          obj,
          name: obj.name,
          q0: obj.quaternion.clone(),
          p0: obj.position.clone(),
          qW0,
          qW0Inv: qW0.clone().invert(),
          pW0
        };
        nodes.push(info);
        const low = obj.name.toLowerCase();
        if (!byLower.has(low)) byLower.set(low, info);
      });

      const find = (...patterns) => {
        for (const pat of patterns) {
          if (typeof pat === 'string') {
            const hit = byLower.get(pat.toLowerCase());
            if (hit) return hit;
          } else {
            const hit = nodes.find(n => pat.test(n.name));
            if (hit) return hit;
          }
        }
        return null;
      };

      const findChain = (regex) => {
        const matched = [];
        for (const n of nodes) {
          const m = n.name.match(regex);
          if (m) matched.push({ info: n, idx: parseInt(m[1], 10) || 0 });
        }
        matched.sort((a, b) => a.idx - b.idx);
        return matched.map(x => x.info);
      };

      // Detect model facing yaw offset (Miraidon faces -X in world space; others face +Z)
      let yawOffset = 0;
      if (dexId === 'miraidon') {
        const headN = find(/^head_/i, 'head');
        const hipsN = find(/^hips_/i, 'hips');
        if (headN && hipsN) {
          yawOffset = Math.atan2(headN.pW0.x - hipsN.pW0.x, headN.pW0.z - hipsN.pW0.z);
        } else {
          yawOffset = -Math.PI / 2;
        }
      }
      const qYawFwd = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yawOffset);
      const qYawInv = qYawFwd.clone().invert();

      const tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
      const tmpQWorld = new THREE.Quaternion();
      const tmpQLocal = new THREE.Quaternion();
      const tmpQRes = new THREE.Quaternion();
      const smoothBell = (u, a, b) => {
        if (u <= a || u >= b) return 0;
        return Math.sin(((u - a) / (b - a)) * Math.PI);
      };
      const smoothPulse = (u, a, b) => {
        const s = smoothBell(u, a, b);
        return s * s;
      };

      function buildClip(name, duration, samples, opts, poseFn) {
        const times = [];
        for (let i = 0; i <= samples; i++) times.push((i / samples) * duration);
        const boneQuats = new Map();
        const touchedBones = new Map();
        const mPos = new Float32Array((samples + 1) * 3);
        const mQuat = new Float32Array((samples + 1) * 4);
        let hasMotion = false;
        let prevMQ = null;

        for (let i = 0; i <= samples; i++) {
          const u = (!opts.isOneShot && i === samples) ? 0 : (i / samples);
          const frameRots = new Map();
          let mp = [0, 0, 0];
          let mr = [0, 0, 0];

          const api = {
            rot(info, rx = 0, ry = 0, rz = 0) {
              if (!info) return;
              const prev = frameRots.get(info.obj.uuid);
              if (prev) { prev[0] += rx; prev[1] += ry; prev[2] += rz; }
              else { frameRots.set(info.obj.uuid, [rx, ry, rz]); touchedBones.set(info.obj.uuid, info); }
            },
            motion(px = 0, py = 0, pz = 0, rx = 0, ry = 0, rz = 0) {
              hasMotion = true;
              mp = [px, py, pz];
              mr = [rx, ry, rz];
            }
          };

          poseFn(u, api);

          for (const [uuid, [rx, ry, rz]] of frameRots.entries()) {
            const info = touchedBones.get(uuid);
            tmpEuler.set(rx, ry, rz, 'YXZ');
            tmpQWorld.setFromEuler(tmpEuler);
            if (yawOffset !== 0) {
              tmpQWorld.premultiply(qYawFwd).multiply(qYawInv);
            }
            tmpQLocal.copy(info.qW0Inv).multiply(tmpQWorld).multiply(info.qW0);
            tmpQRes.copy(info.q0).multiply(tmpQLocal).normalize();

            let arr = boneQuats.get(uuid);
            if (!arr) {
              arr = new Float32Array((samples + 1) * 4);
              // Backfill earlier frames with bind pose q0 if bone appeared mid-clip
              for (let k = 0; k < i; k++) {
                arr[k * 4] = info.q0.x; arr[k * 4 + 1] = info.q0.y;
                arr[k * 4 + 2] = info.q0.z; arr[k * 4 + 3] = info.q0.w;
              }
              boneQuats.set(uuid, arr);
            }
            if (i > 0) {
              const px = arr[(i - 1) * 4], py = arr[(i - 1) * 4 + 1], pz = arr[(i - 1) * 4 + 2], pw = arr[(i - 1) * 4 + 3];
              if (px * tmpQRes.x + py * tmpQRes.y + pz * tmpQRes.z + pw * tmpQRes.w < 0) {
                tmpQRes.set(-tmpQRes.x, -tmpQRes.y, -tmpQRes.z, -tmpQRes.w);
              }
            }
            arr[i * 4] = tmpQRes.x;
            arr[i * 4 + 1] = tmpQRes.y;
            arr[i * 4 + 2] = tmpQRes.z;
            arr[i * 4 + 3] = tmpQRes.w;
          }
          // For any touched bone not set on this frame, keep bind pose
          for (const [uuid, arr] of boneQuats.entries()) {
            if (!frameRots.has(uuid)) {
              const info = touchedBones.get(uuid);
              arr[i * 4] = info.q0.x; arr[i * 4 + 1] = info.q0.y;
              arr[i * 4 + 2] = info.q0.z; arr[i * 4 + 3] = info.q0.w;
            }
          }

          mPos[i * 3] = mp[0]; mPos[i * 3 + 1] = mp[1]; mPos[i * 3 + 2] = mp[2];
          tmpEuler.set(mr[0], mr[1], mr[2], 'YXZ');
          tmpQWorld.setFromEuler(tmpEuler);
          if (prevMQ && prevMQ.dot(tmpQWorld) < 0) tmpQWorld.set(-tmpQWorld.x, -tmpQWorld.y, -tmpQWorld.z, -tmpQWorld.w);
          prevMQ = tmpQWorld.clone();
          mQuat[i * 4] = tmpQWorld.x; mQuat[i * 4 + 1] = tmpQWorld.y;
          mQuat[i * 4 + 2] = tmpQWorld.z; mQuat[i * 4 + 3] = tmpQWorld.w;
        }

        const tracks = [];
        for (const [uuid, arr] of boneQuats.entries()) {
          tracks.push(new THREE.QuaternionKeyframeTrack(`${uuid}.quaternion`, times, arr));
        }
        if (hasMotion) {
          tracks.push(new THREE.VectorKeyframeTrack(`${motionGroup.uuid}.position`, times, mPos));
          tracks.push(new THREE.QuaternionKeyframeTrack(`${motionGroup.uuid}.quaternion`, times, mQuat));
        }
        const clip = new THREE.AnimationClip(name, duration, tracks);
        clip.userData = Object.assign({ isOneShot: false, isSpecial: false, flare: 0.9 }, opts || {});
        return clip;
      }

      // ==================== 1. RAYQUAZA & MEGA RAYQUAZA (SKY DRAGON S-COIL!) ====================
      if (formId === 'rayquaza' || formId === 'rayquaza-mega' || formId === 'rayquaza-mega-shiny') {
        const waist = find(/^Waist(_\d+)?$/i);
        const hips = find(/^Hips(_\d+)?$/i);
        const spine1 = find(/^Spine1(_\d+)?$/i);
        const spine2 = find(/^Spine2(_\d+)?$/i);
        const neck1 = find(/^Neck1(_\d+)?$/i);
        const neck2 = find(/^Neck2(_\d+)?$/i);
        const head = find(/^Head(_\d+)?$/i);
        const jaw = find(/^Jaw(_\d+)?$/i);
        const lArm = find(/^LArm(_\d+)?$/i);
        const lFore = find(/^LForeArm(_\d+)?$/i);
        const rArm = find(/^RArm(_\d+)?$/i);
        const rFore = find(/^RForeArm(_\d+)?$/i);
        const tail = findChain(/^Tail(\d+)(?:_\d+)?$/i);
        const lFeelA = findChain(/^LFeelerA(\d+)(?:_\d+)?$/i);
        const rFeelA = findChain(/^RFeelerA(\d+)(?:_\d+)?$/i);
        const lFeelB = findChain(/^LFeelerB(\d+)(?:_\d+)?$/i);
        const rFeelB = findChain(/^RFeelerB(\d+)(?:_\d+)?$/i);
        const lFeelC = findChain(/^LFeelerC(\d+)(?:_\d+)?$/i);
        const rFeelC = findChain(/^RFeelerC(\d+)(?:_\d+)?$/i);
        const segScale = tail.length > 0 ? (13.5 / tail.length) : 1;

        const poseDragon = (api, w, p) => {
          const breathe = Math.sin(w);
          const sway = Math.cos(w);
          const roar = p.roar || 0;
          const coilTight = p.coilTight || 1.0;
          const surge = p.surge || 0;

          // Majestic iconic anime/story Sky Dragon S-Coil:
          // Tall proud neck & fierce head facing 3/4 forward, sinuous S-looping torso & coiled tail!
          api.rot(waist, -0.78 - roar * 0.16 + breathe * 0.04, -0.34 + sway * 0.05, sway * 0.04);
          api.rot(spine1, -0.36 - roar * 0.16 + breathe * 0.03, 0.22 + sway * 0.04, 0);
          api.rot(spine2, -0.14 - roar * 0.14 + breathe * 0.02, 0.24, 0);
          api.rot(neck1, 0.44 - roar * 0.24 - breathe * 0.04 + surge * 0.14, 0.06 + sway * 0.05, 0);
          api.rot(neck2, 0.48 - roar * 0.18 - breathe * 0.03 + surge * 0.10, -0.06, 0);
          api.rot(head, 0.34 - roar * 0.18 + surge * 0.08, -0.04 + Math.sin(w * 2) * 0.05, sway * 0.04);
          api.rot(jaw, 0.08 + Math.max(0, breathe) * 0.06 + roar * 0.64 + surge * 0.44, 0, 0);

          // Battle-ready tucked dragon claws (spread wide on Roar!)
          const spread = roar * 0.55;
          api.rot(lArm, 0.16 - spread * 0.28, -0.44 + spread * 0.58, -0.72 + spread * 0.52 + breathe * 0.06);
          api.rot(lFore, -0.22, -0.74 + spread * 0.4, -0.14);
          api.rot(rArm, 0.16 - spread * 0.28, 0.44 - spread * 0.58, 0.72 - spread * 0.52 - breathe * 0.06);
          api.rot(rFore, -0.22, 0.74 - spread * 0.4, 0.14);

          // Lower dragon body & tail: tight, tall 3D serpentine S-coil (classic coiled Sky Dragon!)
          api.rot(hips, -0.16 * coilTight, -0.28 * coilTight, 0);
          for (let k = 0; k < tail.length; k++) {
            const tNorm = k / Math.max(tail.length - 1, 1);
            const wave = Math.sin(w - k * 0.54) * (0.055 + tNorm * 0.055) * (1 + roar * 0.75 + surge * 1.1);
            let pitch = 0, yaw = 0;
            if (tNorm < 0.26) {
              // First bend: dips down and coils sharply around to viewer's left/behind
              pitch = (-0.06 + tNorm * 0.65) * segScale * coilTight;
              yaw = -0.34 * segScale * coilTight;
            } else if (tNorm < 0.58) {
              // Mid coil: curves smoothly upward & sweeps behind the back in a regal dragon loop
              const m = (tNorm - 0.26) / 0.32;
              pitch = (0.28 - m * 0.14) * segScale * coilTight;
              yaw = (-0.28 + m * 0.62) * segScale * coilTight;
            } else if (tNorm < 0.82) {
              // Upper S-reversal: arches gracefully across behind shoulder
              const m = (tNorm - 0.58) / 0.24;
              pitch = (-0.08 + m * 0.24) * segScale * coilTight;
              yaw = (0.34 - m * 0.18) * segScale * coilTight;
            } else {
              // Tail fin: flicks proudly up & outward with lively sky-wind wave!
              const m = (tNorm - 0.82) / 0.18;
              pitch = (0.18 - m * 0.14) * segScale * coilTight;
              yaw = (0.12 - m * 0.26) * segScale * coilTight;
            }
            api.rot(tail[k], pitch + wave * 0.6, yaw + wave, wave * 0.25);
          }

          // Mega Rayquaza's iconic flowing golden ribbons: graceful sinuous S-arcs draping alongside the coiled dragon!
          const animRibbon = (chain, side, amp, style) => {
            const n = chain.length;
            if (!n) return;
            const rScale = 14 / Math.max(n, 8);
            for (let k = 0; k < n; k++) {
              const u = k / Math.max(n - 1, 1);
              const rWave = Math.sin(w * 2 - k * 0.44 + side * 0.7) * amp * (0.28 + u * 0.85) * (1 + roar * 1.1 + surge * 1.3);
              let archPitch = 0, archYaw = 0;
              if (style === 'jaw') {
                // Sweeps gracefully outward -> curls tightly back along the dragon's S-coil -> flicks up at golden tips!
                if (u < 0.20) {
                  archPitch = -0.10 * rScale;
                  archYaw = side * 0.16 * rScale;
                } else if (u < 0.64) {
                  archPitch = -0.18 * rScale;
                  archYaw = -side * 0.17 * rScale;
                } else {
                  archPitch = 0.20 * rScale;
                  archYaw = side * 0.11 * rScale;
                }
              } else {
                // Streamer B / C: compact billowing S-curve framing the coiled tail
                archPitch = (u < 0.45 ? -0.09 : 0.14) * rScale;
                archYaw = side * (u < 0.5 ? 0.12 : -0.12) * rScale;
              }
              api.rot(chain[k], archPitch + rWave * 0.7, archYaw + rWave * 0.85, side * 0.03);
            }
          };
          animRibbon(lFeelA, 1, 0.055, 'jaw');
          animRibbon(rFeelA, -1, 0.055, 'jaw');
          animRibbon(lFeelB, 1, 0.055, 'stream');
          animRibbon(rFeelB, -1, 0.055, 'stream');
          animRibbon(lFeelC, 1, 0.065, 'stream');
          animRibbon(rFeelC, -1, 0.065, 'stream');
        };

        return [
          buildClip('雲端盤旋', 3.4, 34, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            poseDragon(api, w, { coilTight: 1.0 });
            api.motion(Math.sin(w) * 0.06, Math.sin(w * 2) * 0.07, 0, Math.sin(w) * 0.04, Math.cos(w) * 0.08, Math.sin(w) * 0.04);
          }),
          buildClip('天空咆哮', 2.0, 28, { isOneShot: true, isSpecial: true, flare: 1.25 }, (u, api) => {
            const roar = smoothBell(u, 0.12, 0.88);
            const w = u * Math.PI * 4;
            poseDragon(api, w, { roar, coilTight: 1.08 });
            api.motion(0, roar * 0.18, -roar * 0.08, -roar * 0.14, Math.sin(u * Math.PI * 6) * roar * 0.06, 0);
          }),
          buildClip('畫龍點睛', 2.2, 32, { isOneShot: true, isSpecial: true, flare: 1.45 }, (u, api) => {
            const charge = smoothBell(u, 0.0, 0.36);
            const strike = smoothBell(u, 0.32, 0.88);
            const w = u * Math.PI * 6;
            poseDragon(api, w, { roar: charge * 0.55 + strike * 0.75, surge: strike, coilTight: 1.0 + charge * 0.18 - strike * 0.16 });
            const spiralSpin = strike > 0 ? Math.sin(((u - 0.32) / 0.56) * Math.PI) * 0.42 : 0;
            api.motion(
              Math.sin(u * Math.PI * 4) * strike * 0.16,
              -charge * 0.14 + strike * 0.48,
              -charge * 0.18 + strike * 0.32,
              charge * 0.16 - strike * 0.28,
              spiralSpin,
              Math.sin(u * Math.PI * 2) * strike * 0.22
            );
          }),
          buildClip('盤繞蓄力', 2.8, 28, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            poseDragon(api, w, { coilTight: 1.16, roar: 0.18 + Math.sin(w) * 0.08 });
            api.motion(0, 0.14 + Math.sin(w) * 0.08, 0, -0.06 + Math.sin(w) * 0.04, Math.sin(w) * 0.12, 0);
          })
        ];
      }

      // ==================== 2. ARCEUS (CREATOR POKÉMON) ====================
      if (dexId === 'arceus') {
        const hips = find('Hips');
        const spine1 = find('Spine1');
        const spine2 = find('Spine2');
        const necks = findChain(/^Neck(\d+)$/i);
        const head = find('Head');
        const plume = findChain(/^Feeler(\d+)$/i);
        const tail = findChain(/^Tail(\d+)$/i);
        const lArm = find('LArm'), lFore = find('LForeArm'), lHand = find('LHand');
        const rArm = find('RArm'), rFore = find('RForeArm'), rHand = find('RHand');
        const lThigh = find('LThigh'), lLeg = find('LLeg'), lFoot = find('LFoot');
        const rThigh = find('RThigh'), rLeg = find('RLeg'), rFoot = find('RFoot');

        const swayFlow = (api, w, amp = 1) => {
          plume.forEach((b, k) => api.rot(b, Math.sin(w - k * 0.6) * 0.08 * amp, Math.cos(w - k * 0.5) * 0.09 * amp, 0));
          tail.forEach((b, k) => api.rot(b, 0.06 + Math.sin(w - k * 0.6) * 0.09 * amp, Math.cos(w - k * 0.5) * 0.10 * amp, 0));
        };

        return [
          buildClip('神殿佇立', 3.2, 28, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            const b = Math.sin(w);
            api.rot(spine2, b * 0.03, 0, 0);
            necks.forEach((n, k) => api.rot(n, -0.03 + b * 0.025, Math.sin(w * 0.5) * 0.03, 0));
            api.rot(head, 0.05 - b * 0.04, Math.sin(w) * 0.08, 0);
            swayFlow(api, w, 1.0);
            api.motion(0, b * 0.025, 0, 0, 0, 0);
          }),
          buildClip('神聖降臨', 3.0, 28, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            const b = Math.sin(w);
            api.rot(spine1, -0.10 + b * 0.04, 0, 0);
            necks.forEach(n => api.rot(n, -0.05, 0, 0));
            api.rot(head, 0.16, Math.sin(w) * 0.07, 0);
            // Royal celestial hover: tuck front hooves gracefully, extend hind legs
            api.rot(lArm, -0.35 + b * 0.08, 0, 0);
            api.rot(lFore, 0.72, 0, 0);
            api.rot(lHand, 0.35, 0, 0);
            api.rot(rArm, -0.22 - b * 0.08, 0, 0);
            api.rot(rFore, 0.58, 0, 0);
            api.rot(rHand, 0.30, 0, 0);
            api.rot(lThigh, 0.24 + b * 0.05, 0, 0);
            api.rot(rThigh, 0.24 - b * 0.05, 0, 0);
            swayFlow(api, w, 1.5);
            api.motion(0, 0.30 + b * 0.10, 0, -0.08 + b * 0.03, 0, 0);
          }),
          buildClip('制裁光礫', 2.2, 30, { isOneShot: true, isSpecial: true, flare: 1.5 }, (u, api) => {
            const rear = smoothBell(u, 0.10, 0.88);
            const apex = smoothPulse(u, 0.28, 0.74);
            const w = u * Math.PI * 4;
            // Majestic rearing Judgment pose!
            api.rot(spine1, -rear * 0.24, 0, 0);
            api.rot(spine2, -rear * 0.18, 0, 0);
            necks.forEach(n => api.rot(n, -rear * 0.12 - apex * 0.06, 0, 0));
            api.rot(head, -apex * 0.24, 0, 0);
            api.rot(lArm, -rear * 0.88, 0, -rear * 0.12);
            api.rot(lFore, rear * 0.95, 0, 0);
            api.rot(rArm, -rear * 0.76, 0, rear * 0.12);
            api.rot(rFore, rear * 0.85, 0, 0);
            api.rot(lThigh, rear * 0.32, 0, 0);
            api.rot(rThigh, rear * 0.32, 0, 0);
            swayFlow(api, w, 2.0);
            api.motion(0, rear * 0.26 + apex * 0.14, -rear * 0.08, -rear * 0.36, 0, 0);
          }),
          buildClip('神殿漫步', 1.6, 24, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            const sA = Math.sin(w), sB = Math.sin(w + Math.PI);
            api.rot(lArm, sA * 0.34, 0, 0);
            api.rot(lFore, Math.max(0, -sA) * 0.45, 0, 0);
            api.rot(rArm, sB * 0.34, 0, 0);
            api.rot(rFore, Math.max(0, -sB) * 0.45, 0, 0);
            api.rot(lThigh, sB * 0.32, 0, 0);
            api.rot(lLeg, Math.max(0, sB) * 0.36, 0, 0);
            api.rot(rThigh, sA * 0.32, 0, 0);
            api.rot(rLeg, Math.max(0, sA) * 0.36, 0, 0);
            necks.forEach(n => api.rot(n, Math.sin(w * 2) * 0.04, 0, 0));
            api.rot(head, -Math.sin(w * 2) * 0.08, Math.sin(w) * 0.05, 0);
            swayFlow(api, w, 1.3);
            api.motion(0, Math.abs(Math.sin(w)) * 0.06, 0, 0, 0, Math.sin(w) * 0.03);
          })
        ];
      }

      // ==================== 3. MEW (PLAYFUL FLOATING CURL + ICONIC TAIL!) ====================
      if (formId === 'mew' || formId === 'mew-shiny') {
        const hips = find('Hips');
        const spine1 = find('Spine1'), spine2 = find('Spine2');
        const neck = find('Neck'), head = find('Head');
        const lEar = find('LEar'), rEar = find('REar');
        const lArm = find('LArm'), lFore = find('LForeArm');
        const rArm = find('RArm'), rFore = find('RForeArm');
        const lThigh = find('LThigh'), lLeg = find('LLeg'), lFoot = find('LFoot');
        const rThigh = find('RThigh'), rLeg = find('RLeg'), rFoot = find('RFoot');
        const tail = findChain(/^Tail(\d+)$/i);

        const poseMewBase = (api, w, opts = {}) => {
          const b = Math.sin(w);
          const open = opts.open || 0;
          const curious = opts.curious || 0;
          // Cute floating curl pose!
          api.rot(hips, 0.14 + b * 0.06, 0, 0);
          api.rot(spine1, 0.10 - open * 0.22, 0, curious * Math.sin(w) * 0.12);
          api.rot(spine2, 0.08 - open * 0.16, 0, 0);
          api.rot(neck, -0.06 - open * 0.14, 0, 0);
          api.rot(head, -0.08 - open * 0.22, Math.sin(w) * (0.14 + curious * 0.22), 0.12 + curious * Math.sin(w) * 0.28);
          api.rot(lEar, Math.sin(w * 2) * 0.12, 0, Math.sin(w * 2) * 0.14);
          api.rot(rEar, Math.cos(w * 2) * 0.12, 0, -Math.cos(w * 2) * 0.14);

          // Cute tucked paws (spread wide during Psychic!)
          api.rot(lArm, 0.18 - open * 0.2, -0.58 + open * 0.85, -0.58 + open * 0.95 + b * 0.12);
          api.rot(lFore, -0.15, -0.52 + open * 0.4, 0);
          api.rot(rArm, 0.18 - open * 0.2, 0.58 - open * 0.85, 0.58 - open * 0.95 - b * 0.12 + curious * Math.sin(w * 2) * 0.35);
          api.rot(rFore, -0.15, 0.52 - open * 0.4, 0);

          // Cute tucked floating legs & paws
          api.rot(lThigh, -0.46 + b * 0.10, 0.10, -0.10);
          api.rot(lLeg, 0.64 + b * 0.08, 0, 0);
          api.rot(lFoot, 0.35, 0, 0);
          api.rot(rThigh, -0.34 - b * 0.10, -0.10, 0.10);
          api.rot(rLeg, 0.52 - b * 0.08, 0, 0);
          api.rot(rFoot, 0.35, 0, 0);

          // Iconic long pink tail curled UP & softly hooked at the fluffy tip!
          tail.forEach((tb, k) => {
            const tNorm = k / Math.max(tail.length - 1, 1);
            const swish = Math.sin(w - k * 0.65) * (0.11 + open * 0.12);
            const pitchUp = (tNorm < 0.55 ? 0.38 : -0.14) + swish * 0.55;
            const curlSide = (tNorm < 0.5 ? -0.28 : 0.22) + Math.cos(w - k * 0.55) * 0.13;
            api.rot(tb, pitchUp, curlSide, swish * 0.25);
          });
        };

        return [
          buildClip('漂浮玩耍', 2.8, 28, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            poseMewBase(api, w);
            api.motion(Math.sin(w) * 0.09, 0.22 + Math.sin(w * 2) * 0.08, 0, 0.06 + Math.sin(w) * 0.06, Math.sin(w) * 0.14, Math.cos(w) * 0.08);
          }),
          buildClip('開心翻滾', 1.6, 28, { isOneShot: true, isSpecial: true, flare: 1.15 }, (u, api) => {
            const w = u * Math.PI * 4;
            const flip = smoothBell(u, 0.08, 0.92);
            poseMewBase(api, w, { open: -0.25 * flip });
            const rotX = u >= 0.10 && u <= 0.88 ? ((u - 0.10) / 0.78) * Math.PI * 2 : 0;
            api.motion(0, 0.22 + flip * 0.45, Math.sin(u * Math.PI) * 0.12, rotX, Math.sin(u * Math.PI) * 0.22, 0);
          }),
          buildClip('精神強念', 2.0, 28, { isOneShot: true, isSpecial: true, flare: 1.45 }, (u, api) => {
            const p = smoothBell(u, 0.10, 0.90);
            const w = u * Math.PI * 4;
            poseMewBase(api, w, { open: p });
            api.motion(0, 0.22 + p * 0.34, 0, -p * 0.18, Math.sin(u * Math.PI * 2) * p * 0.25, 0);
          }),
          buildClip('好奇歪頭', 2.6, 28, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            poseMewBase(api, w, { curious: 1.0 });
            api.motion(Math.sin(w) * 0.06, 0.24 + Math.sin(w * 2) * 0.06, 0.06, 0, Math.sin(w) * 0.18, Math.sin(w) * 0.10);
          })
        ];
      }

      // ==================== 4. LUCARIO & MEGA LUCARIO (SOLVES T-POSE + AURA SPHERE!) ====================
      if (formId === 'lucario' || formId === 'lucario-mega' || formId === 'lucario-shiny') {
        const spine1 = find('Spine1', 'Spine');
        const spine2 = find('Spine2');
        const neck = find('Neck', 'PG_Neck');
        const head = find('Head');
        const jaw = find('Jaw');
        const lArm = find('LArm', 'L_UpperArm');
        const lFore = find('LForeArm', 'L_Forearm');
        const rArm = find('RArm', 'R_UpperArm');
        const rFore = find('RForeArm', 'R_Forearm');
        const tail = findChain(/^Tail(\d*)$/i);
        const lTassel = [...findChain(/^LFeelerA(\d+)$/i), ...findChain(/^L_Tail(\d*)$/i)];
        const rTassel = [...findChain(/^RFeelerA(\d+)$/i), ...findChain(/^R_Tail(\d*)$/i)];
        const lTasselB = findChain(/^LFeelerB(\d+)$/i);
        const rTasselB = findChain(/^RFeelerB(\d+)$/i);

        const swayAura = (api, w, boost = 1) => {
          lTassel.forEach((b, k) => api.rot(b, 0.12 + Math.sin(w - k * 0.5) * 0.10 * boost, Math.cos(w - k * 0.4) * 0.08 * boost, 0));
          rTassel.forEach((b, k) => api.rot(b, 0.12 + Math.cos(w - k * 0.5) * 0.10 * boost, -Math.sin(w - k * 0.4) * 0.08 * boost, 0));
          lTasselB.forEach((b, k) => api.rot(b, 0.10 + Math.sin(w - k * 0.5) * 0.09 * boost, 0, 0));
          rTasselB.forEach((b, k) => api.rot(b, 0.10 + Math.cos(w - k * 0.5) * 0.09 * boost, 0, 0));
          tail.forEach((b, k) => api.rot(b, Math.sin(w - k * 0.5) * 0.07 * boost, Math.cos(w - k * 0.5) * 0.12 * boost, 0));
        };

        return [
          buildClip('波導待機', 2.6, 26, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            const b = Math.sin(w);
            api.rot(spine1, 0.05 + b * 0.03, -0.14, 0);
            api.rot(spine2, 0.04 + b * 0.03, 0, 0);
            api.rot(head, -0.04, 0.16 + Math.sin(w) * 0.05, 0);
            // Martial-arts ready guard (arms lowered naturally, fists raised forward in front of chest!)
            api.rot(lArm, 0.14, -0.36, -0.78 + b * 0.05);
            api.rot(lFore, -0.18, -0.88, 0.56);
            api.rot(rArm, 0.12, 0.24, 0.86 - b * 0.05);
            api.rot(rFore, -0.14, 0.78, -0.46);
            swayAura(api, w, 1.0);
            api.motion(0, Math.abs(b) * 0.025, 0, 0, 0, 0);
          }),
          buildClip('波導彈', 2.0, 30, { isOneShot: true, isSpecial: true, flare: 1.45 }, (u, api) => {
            const charge = smoothBell(u, 0.0, 0.48);
            const blast = smoothBell(u, 0.44, 0.92);
            const w = u * Math.PI * 4;
            // Pull back to charge Aura Sphere at side -> thrust BOTH palms forward!
            api.rot(spine1, 0.12 * charge + 0.18 * blast, -0.58 * charge + 0.24 * blast, 0);
            api.rot(spine2, 0.08 * blast, -0.26 * charge + 0.18 * blast, 0);
            api.rot(head, -0.06 * blast, 0.50 * charge - 0.12 * blast, 0);
            api.rot(jaw, blast * 0.32, 0, 0);
            api.rot(lArm, 0.14, -0.36 - charge * 0.45 - blast * 0.92, -0.78 + charge * 0.16 + blast * 0.68);
            api.rot(lFore, -0.12, -0.88 - charge * 0.25 + blast * 0.72, 0.56 - blast * 0.45);
            api.rot(rArm, 0.12, 0.24 + charge * 0.62 + blast * 1.04, 0.86 - charge * 0.20 - blast * 0.74);
            api.rot(rFore, -0.12, 0.78 + charge * 0.25 - blast * 0.64, -0.46 + blast * 0.38);
            swayAura(api, w, 1.8);
            api.motion(0, blast * 0.06, -charge * 0.10 + blast * 0.18, 0, -charge * 0.18 + blast * 0.10, 0);
          }),
          buildClip('神速出拳', 1.7, 28, { isOneShot: true, isSpecial: true, flare: 1.2 }, (u, api) => {
            const p1 = smoothBell(u, 0.06, 0.48);
            const p2 = smoothBell(u, 0.44, 0.90);
            const w = u * Math.PI * 4;
            api.rot(spine1, 0.12 * (p1 + p2), -0.42 * p1 + 0.48 * p2, 0);
            api.rot(head, -0.04, 0.32 * p1 - 0.34 * p2, 0);
            api.rot(lArm, 0.10, -0.36 - p1 * 1.02 + p2 * 0.25, -0.78 + p1 * 0.72);
            api.rot(lFore, -0.12, -0.88 + p1 * 0.80, 0.56 - p1 * 0.48);
            api.rot(rArm, 0.10, 0.24 - p1 * 0.22 + p2 * 1.08, 0.86 - p2 * 0.78);
            api.rot(rFore, -0.12, 0.78 - p2 * 0.72, -0.46 + p2 * 0.40);
            swayAura(api, w, 1.9);
            api.motion(0, (p1 + p2) * 0.09, (p1 + p2) * 0.14, 0, 0, 0);
          }),
          buildClip('威風登場', 2.8, 26, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            const b = Math.sin(w);
            api.rot(spine1, -0.05 + b * 0.03, -0.26, 0);
            api.rot(head, -0.06, 0.28 + Math.sin(w) * 0.06, 0);
            api.rot(lArm, 0.06, -0.88, -0.58 + b * 0.06);
            api.rot(lFore, -0.15, -0.45, 0.32);
            api.rot(rArm, 0.14, -0.12, 0.92 - b * 0.05);
            api.rot(rFore, -0.18, 0.88, -0.50);
            swayAura(api, w, 1.3);
            api.motion(0, b * 0.025, 0, 0, 0, 0);
          })
        ];
      }

      // ==================== 5. GARDEVOIR & MEGA GARDEVOIR (SOLVES T-POSE + MOONBLAST!) ====================
      if (formId === 'gardevoir' || formId === 'gardevoir-mega') {
        const spine1 = find('Spine1', 'Spine');
        const spine2 = find('Spine2');
        const neck = find('Neck', 'PG_Neck');
        const head = find('Head');
        const lArm = find('LArm', 'L_UpperArm');
        const lFore = find('LForeArm', 'L_Forearm');
        const rArm = find('RArm', 'R_UpperArm');
        const rFore = find('RForeArm', 'R_Forearm');
        const lHair = findChain(/^LHair(\d+)$/i);
        const rHair = findChain(/^RHair(\d+)$/i);
        const gown = nodes.filter(n => /^(L|R)Feeler[ABC]\d+$/i.test(n.name) || /^Pelvis_ex\d+$/i.test(n.name));

        const swayElegance = (api, w, amp = 1) => {
          lHair.forEach((b, k) => api.rot(b, Math.sin(w - k * 0.5) * 0.06 * amp, 0, Math.cos(w) * 0.05 * amp));
          rHair.forEach((b, k) => api.rot(b, Math.cos(w - k * 0.5) * 0.06 * amp, 0, -Math.sin(w) * 0.05 * amp));
          gown.forEach((b, idx) => {
            const phase = w - (idx % 6) * 0.55;
            api.rot(b, Math.sin(phase) * 0.065 * amp, 0, Math.cos(phase) * 0.055 * amp);
          });
        };

        const isMegaGard = (formId === 'gardevoir-mega');
        const armDrop = isMegaGard ? 0.56 : 1.14;
        const foreDrop = isMegaGard ? -0.22 : 0.22;

        return [
          buildClip('優雅浮空', 3.4, 30, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            const b = Math.sin(w);
            api.rot(spine1, -0.02 + b * 0.03, Math.sin(w) * 0.06, 0);
            api.rot(head, 0.04, Math.sin(w) * 0.08, Math.cos(w) * 0.05);
            // Graceful relaxed fairy arms (Mega keeps arms elegantly poised above puffy ballgown!)
            api.rot(lArm, 0.06, -0.22, -armDrop + b * 0.07);
            api.rot(lFore, -0.08, -0.28, foreDrop);
            api.rot(rArm, 0.06, 0.22, armDrop - b * 0.07);
            api.rot(rFore, -0.08, 0.28, -foreDrop);
            swayElegance(api, w, 1.0);
            api.motion(0, 0.08 + b * 0.06, 0, 0, 0, Math.sin(w) * 0.02);
          }),
          buildClip('月亮之力', 2.2, 30, { isOneShot: true, isSpecial: true, flare: 1.45 }, (u, api) => {
            const p = smoothBell(u, 0.08, 0.90);
            const w = u * Math.PI * 4;
            api.rot(spine1, -p * 0.14, 0, 0);
            api.rot(head, -p * 0.22, 0, 0);
            // Raises both arms gracefully skyward to summon Moonblast!
            api.rot(lArm, -p * 0.18, -0.22 - p * 0.25, -armDrop + p * (armDrop + 0.78));
            api.rot(lFore, -0.08, -0.28 - p * 0.35, foreDrop + p * 0.25);
            api.rot(rArm, -p * 0.18, 0.22 + p * 0.25, armDrop - p * (armDrop + 0.78));
            api.rot(rFore, -0.08, 0.28 + p * 0.35, -foreDrop - p * 0.25);
            swayElegance(api, w, 1.8);
            api.motion(0, 0.08 + p * 0.30, 0, -p * 0.06, Math.sin(u * Math.PI) * 0.18, 0);
          }),
          buildClip('優雅行禮', 2.0, 28, { isOneShot: true, isSpecial: false, flare: 0.7 }, (u, api) => {
            const bow = smoothBell(u, 0.12, 0.88);
            const w = u * Math.PI * 2;
            api.rot(spine1, bow * 0.30, 0, 0);
            api.rot(spine2, bow * 0.14, 0, 0);
            api.rot(head, bow * 0.22, 0, bow * 0.08);
            api.rot(lArm, 0.08, -0.22 - bow * 0.55, -armDrop + bow * 0.28);
            api.rot(lFore, -0.10, -0.28 - bow * 0.55, foreDrop);
            api.rot(rArm, 0.06, 0.22 - bow * 0.18, armDrop - bow * 0.24);
            api.rot(rFore, -0.06, 0.28, -foreDrop);
            swayElegance(api, w, 1.2);
            api.motion(0, 0.06 - bow * 0.04, 0, 0, 0, 0);
          }),
          buildClip('星光圓舞', 3.0, 32, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            api.rot(spine1, -0.05, 0, 0.06);
            api.rot(head, -0.04, 0, -0.06);
            api.rot(lArm, 0.05, -0.30, -0.36 + Math.sin(w) * 0.14);
            api.rot(lFore, -0.08, -0.45, 0.22);
            api.rot(rArm, 0.05, 0.30, 0.52 - Math.sin(w) * 0.14);
            api.rot(rFore, -0.08, 0.48, -0.20);
            swayElegance(api, w * 2, 1.6);
            api.motion(0, 0.14 + Math.sin(w * 2) * 0.07, 0, 0, w, 0.04);
          })
        ];
      }

      // ==================== 6. SHINY MEGA GARDEVOIR (DRESS FRILLS + GRACEFUL MOTION) ====================
      if (formId === 'gardevoir-mega-shiny') {
        const frills = nodes.filter(n => /^Dress Frills /i.test(n.name) && !/_end_/i.test(n.name));
        const swayFrills = (api, w, amp = 1) => {
          frills.forEach((b, idx) => {
            if (idx % 2 !== 0) return; // animate every 2nd frill segment for crisp 60fps & silky flow
            const ph = w - (idx % 7) * 0.5;
            api.rot(b, Math.sin(ph) * 0.06 * amp, 0, Math.cos(ph) * 0.05 * amp);
          });
        };
        return [
          buildClip('優雅浮空', 3.2, 26, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            swayFrills(api, w, 1.0);
            api.motion(0, 0.06 + Math.sin(w) * 0.06, 0, Math.sin(w) * 0.02, Math.sin(w) * 0.08, Math.cos(w) * 0.025);
          }),
          buildClip('月亮之力', 2.0, 26, { isOneShot: true, isSpecial: true, flare: 1.45 }, (u, api) => {
            const p = smoothBell(u, 0.08, 0.90);
            swayFrills(api, u * Math.PI * 4, 2.0);
            api.motion(0, 0.06 + p * 0.34, 0, -p * 0.10, Math.sin(u * Math.PI) * 0.25, 0);
          }),
          buildClip('星光圓舞', 3.0, 30, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            swayFrills(api, w * 2, 1.6);
            api.motion(0, 0.12 + Math.sin(w * 2) * 0.06, 0, 0.03, w, 0.04);
          })
        ];
      }

      // ==================== 7. LATIAS & MEGA LATIAS (JET FLIGHT + MIST BALL!) ====================
      if (formId === 'latias' || formId === 'latias-mega') {
        const spine = find('Spine');
        const necks = [find('Neck1', 'PG_Neck'), find('Neck2'), find('Neck3')].filter(Boolean);
        const head = find('Head');
        const lWing = find('L_Wing', 'LFeeler1');
        const rWing = find('R_Wing', 'RFeeler1');
        const lArm = find('LArm', 'L_UpperArm');
        const rArm = find('RArm', 'R_UpperArm');
        const tail = find('Tail');

        const poseLatias = (api, w, p = {}) => {
          const b = Math.sin(w);
          const lift = p.lift || 0;
          const sweep = p.sweep || 0;
          api.rot(spine, -0.08 - lift * 0.12 + b * 0.04, 0, 0);
          necks.forEach((n, k) => api.rot(n, (-0.10 - lift * 0.10) / Math.max(necks.length, 1), Math.sin(w) * 0.04, 0));
          api.rot(head, 0.12 - lift * 0.12, Math.sin(w) * 0.10, Math.cos(w) * 0.08);
          // Gentle wing & fin flex
          api.rot(lWing, 0, sweep * 0.25, b * 0.12 - sweep * 0.16);
          api.rot(rWing, 0, -sweep * 0.25, -b * 0.12 + sweep * 0.16);
          api.rot(lArm, 0.10, sweep * 0.26, -0.06 + b * 0.10);
          api.rot(rArm, 0.10, -sweep * 0.26, 0.06 - b * 0.10);
          api.rot(tail, Math.sin(w) * 0.12, Math.cos(w) * 0.10, 0);
        };

        return [
          buildClip('晴空滑翔', 2.8, 28, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            poseLatias(api, w);
            api.motion(Math.sin(w) * 0.12, 0.18 + Math.sin(w * 2) * 0.07, 0, Math.sin(w * 2) * 0.05, Math.sin(w) * 0.10, -Math.cos(w) * 0.14);
          }),
          buildClip('薄霧球', 2.0, 28, { isOneShot: true, isSpecial: true, flare: 1.4 }, (u, api) => {
            const charge = smoothBell(u, 0.0, 0.45);
            const fire = smoothBell(u, 0.42, 0.92);
            const w = u * Math.PI * 4;
            poseLatias(api, w, { lift: charge * 0.8 + fire * 0.3, sweep: fire * 0.6 });
            api.motion(0, 0.18 + charge * 0.16 + fire * 0.08, -charge * 0.18 + fire * 0.26, -charge * 0.24 + fire * 0.10, 0, 0);
          }),
          buildClip('超音速俯衝', 1.8, 30, { isOneShot: true, isSpecial: true, flare: 1.3 }, (u, api) => {
            const p = smoothBell(u, 0.05, 0.95);
            poseLatias(api, u * Math.PI * 4, { sweep: p * 1.1 });
            const roll = u >= 0.12 && u <= 0.88 ? ((u - 0.12) / 0.76) * Math.PI * 2 : 0;
            api.motion(Math.sin(u * Math.PI * 2) * 0.18, 0.18 + p * 0.24, p * 0.24, -p * 0.16, 0, roll);
          }),
          buildClip('開心轉圈', 2.8, 30, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            poseLatias(api, w * 2, { lift: 0.25 });
            api.motion(Math.sin(w) * 0.18, 0.20 + Math.sin(w * 2) * 0.08, Math.cos(w) * 0.08, Math.sin(w) * 0.08, w, -0.22);
          })
        ];
      }

      // ==================== 8. MIRAIDON (KEEP NATIVE CRUISE + ADD 3 EXTRA ACTIONS!) ====================
      if (dexId === 'miraidon') {
        const waist = find(/^waist_/i);
        const spines = findChain(/^spine_0?(\d+)_/i);
        const necks = findChain(/^neck_0?(\d+)_/i);
        const head = find(/^head_/i);
        const jaw = find(/^jaw_/i);
        const tail = findChain(/^tail_b_0?(\d+)_/i);
        const lAnt = findChain(/^left_feeler_b_0?(\d+)_\d+$/i);
        const rAnt = findChain(/^right_feeler_b_0?(\d+)_\d+$/i);

        const extra = [
          buildClip('強子引擎', 2.0, 28, { isOneShot: true, isSpecial: true, flare: 1.5 }, (u, api) => {
            const roar = smoothBell(u, 0.10, 0.88);
            const w = u * Math.PI * 4;
            api.rot(waist, -roar * 0.12, 0, 0);
            spines.forEach(s => api.rot(s, -roar * 0.08, 0, 0));
            necks.forEach(n => api.rot(n, -roar * 0.16, 0, 0));
            api.rot(head, -roar * 0.18, Math.sin(w) * roar * 0.06, 0);
            api.rot(jaw, roar * 0.56, 0, 0);
            lAnt.forEach((b, k) => api.rot(b, -roar * 0.08, roar * 0.10, Math.sin(w - k * 0.5) * 0.08));
            rAnt.forEach((b, k) => api.rot(b, -roar * 0.08, -roar * 0.10, -Math.sin(w - k * 0.5) * 0.08));
            tail.forEach((b, k) => api.rot(b, Math.sin(w - k * 0.5) * 0.10, Math.cos(w - k * 0.5) * 0.10, 0));
            api.motion(0, roar * 0.18, 0, 0, 0, 0);
          }),
          buildClip('閃電猛衝', 1.8, 28, { isOneShot: true, isSpecial: true, flare: 1.45 }, (u, api) => {
            const charge = smoothBell(u, 0.0, 0.35);
            const dash = smoothBell(u, 0.32, 0.90);
            const w = u * Math.PI * 6;
            api.rot(waist, charge * 0.10 - dash * 0.14, 0, 0);
            necks.forEach(n => api.rot(n, charge * 0.12 - dash * 0.08, 0, 0));
            api.rot(jaw, dash * 0.32, 0, 0);
            tail.forEach((b, k) => api.rot(b, Math.sin(w - k * 0.5) * 0.12 * dash, 0, 0));
            // Dash forward along Miraidon's facing direction (-X)!
            const fwd = -charge * 0.14 + dash * 0.30;
            api.motion(Math.sin(yawOffset) * fwd, dash * 0.22 - charge * 0.05, Math.cos(yawOffset) * fwd, 0, Math.sin(u * Math.PI * 4) * dash * 0.14, -dash * 0.10);
          }),
          buildClip('漂浮轉向', 2.8, 28, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            const bank = Math.sin(w);
            necks.forEach(n => api.rot(n, 0, bank * 0.10, 0));
            api.rot(head, Math.sin(w * 2) * 0.05, bank * 0.18, bank * 0.08);
            tail.forEach((b, k) => api.rot(b, Math.sin(w - k * 0.4) * 0.06, -bank * 0.09, 0));
            lAnt.forEach((b, k) => api.rot(b, Math.sin(w - k * 0.4) * 0.06, 0, 0));
            rAnt.forEach((b, k) => api.rot(b, Math.cos(w - k * 0.4) * 0.06, 0, 0));
            api.motion(0, 0.14 + Math.sin(w * 2) * 0.06, bank * 0.14, bank * 0.14, bank * 0.12, 0);
          })
        ];
        return [...(existingClips || []), ...extra];
      }

      // ==================== 8.6. CELEBI (FAIRY HOVER, FLUTTERING WINGS & TIME-TRAVEL SPIN!) ====================
      if (dexId === 'celebi') {
        const waist = find(/^Waist(_\d+)?$/i);
        const spine1 = find(/^Spine1(_\d+)?$/i);
        const spine2 = find(/^Spine2(_\d+)?$/i);
        const neck = find(/^Neck(_\d+)?$/i);
        const head = find(/^Head(_\d+)?$/i);
        const lArm = find(/^LArm(_\d+)?$/i);
        const rArm = find(/^RArm(_\d+)?$/i);
        const lFore = find(/^LForeArm(_\d+)?$/i);
        const rFore = find(/^RForeArm(_\d+)?$/i);
        const lThigh = find(/^LThigh(_\d+)?$/i);
        const rThigh = find(/^RThigh(_\d+)?$/i);
        const lLeg = find(/^LLeg(_\d+)?$/i);
        const rLeg = find(/^RLeg(_\d+)?$/i);
        const lWing = find(/^LFeeler(_\d+)?$/i);
        const rWing = find(/^RFeeler(_\d+)?$/i);
        const lAnt = findChain(/^LFeeler(\d+)(?:_\d+)?$/i);
        const rAnt = findChain(/^RFeeler(\d+)(?:_\d+)?$/i);

        const poseCelebi = (api, w, p = {}) => {
          const b = Math.sin(w);
          const wingF = Math.sin(w * 6) * (0.28 + (p.flap || 0));
          const cheer = p.cheer || 0;
          const lean = p.lean || 0;
          api.rot(waist, 0.10 + lean * 0.14 + b * 0.04, Math.sin(w * 0.5) * 0.08, Math.cos(w) * 0.06);
          api.rot(spine1, -0.06 - cheer * 0.10, 0, 0);
          api.rot(spine2, -0.06 - cheer * 0.08, 0, 0);
          api.rot(neck, 0.04, 0, 0);
          api.rot(head, -0.06 - cheer * 0.08 + b * 0.05, Math.sin(w) * 0.12, Math.cos(w) * 0.08);
          // Relaxed floating fairy arms (zero T-pose!)
          api.rot(lArm, 0.22 - cheer * 0.35, 0.20, -0.42 + cheer * 0.55 + b * 0.08);
          api.rot(rArm, 0.22 - cheer * 0.35, -0.20, 0.42 - cheer * 0.55 - b * 0.08);
          api.rot(lFore, -0.18, 0.15, -0.18);
          api.rot(rFore, -0.18, -0.15, 0.18);
          // Cute floating tucked fairy feet
          api.rot(lThigh, -0.26 + b * 0.10, 0.06, -0.06);
          api.rot(rThigh, -0.14 - b * 0.10, -0.06, 0.06);
          api.rot(lLeg, 0.38, 0, 0);
          api.rot(rLeg, 0.26, 0, 0);
          // Rapid fairy wing flutter & gentle antenna sway
          api.rot(lWing, 0, -0.18 - wingF, wingF * 0.4);
          api.rot(rWing, 0, 0.18 + wingF, -wingF * 0.4);
          lAnt.forEach((n, k) => api.rot(n, Math.sin(w * 2 - k * 0.4) * 0.06, 0, Math.cos(w - k * 0.4) * 0.04));
          rAnt.forEach((n, k) => api.rot(n, Math.cos(w * 2 - k * 0.4) * 0.06, 0, -Math.sin(w - k * 0.4) * 0.04));
        };

        return [
          buildClip('森林輕舞', 2.6, 30, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            poseCelebi(api, w);
            api.motion(Math.sin(w) * 0.08, 0.24 + Math.sin(w * 2) * 0.08, Math.cos(w) * 0.05, 0.06, Math.sin(w) * 0.12, Math.cos(w) * 0.06);
          }),
          buildClip('時空穿梭', 2.0, 32, { isOneShot: true, isSpecial: true, flare: 1.6 }, (u, api) => {
            const p = smoothBell(u, 0.05, 0.95);
            poseCelebi(api, u * Math.PI * 4, { cheer: p * 0.7, flap: 0.28 });
            const spin = u >= 0.10 && u <= 0.90 ? ((u - 0.10) / 0.80) * Math.PI * 2 : 0;
            api.motion(Math.sin(spin) * 0.16, 0.24 + p * 0.34, Math.cos(spin) * 0.12 - 0.12, -p * 0.14, spin, p * 0.16);
          }),
          buildClip('魔法葉', 1.8, 28, { isOneShot: true, isSpecial: true, flare: 1.45 }, (u, api) => {
            const charge = smoothBell(u, 0.0, 0.42);
            const cast = smoothBell(u, 0.40, 0.92);
            poseCelebi(api, u * Math.PI * 4, { cheer: charge * 0.5 + cast * 0.9, lean: cast * 0.6, flap: 0.22 });
            api.motion(0, 0.24 + charge * 0.18 + cast * 0.12, -charge * 0.14 + cast * 0.22, -charge * 0.12 + cast * 0.18, 0, 0);
          }),
          buildClip('治癒之願', 2.4, 30, { isOneShot: false, flare: 1.3 }, (u, api) => {
            const w = u * Math.PI * 2;
            poseCelebi(api, w, { cheer: 0.55 + Math.sin(w * 2) * 0.20, flap: 0.16 });
            api.motion(Math.sin(w) * 0.10, 0.30 + Math.sin(w * 2) * 0.10, 0, -0.06, Math.sin(w) * 0.22, Math.sin(w) * 0.08);
          })
        ];
      }

      // ==================== 8.5. OGERPON (PLAYFUL MASK STANCE + IVY CUDGEL SWING!) ====================
      if (dexId === 'ogerpon') {
        const waist = find(/^waist_/i);
        const spine1 = find(/^spine_01_/i);
        const spine2 = find(/^spine_02_/i);
        const neck = find(/^neck_/i);
        const head = find(/^head_/i);
        const lSh = find(/^left_shoulder_/i);
        const rSh = find(/^right_shoulder_/i);
        const lArm1 = find(/^left_arm_01_/i);
        const lArm2 = find(/^left_arm_02_/i);
        const rArm1 = find(/^right_arm_01_/i);
        const rArm2 = find(/^right_arm_02_/i);
        const lHand = find(/^left_hand_/i);
        const rHand = find(/^right_hand_/i);
        const club = find(/^feeler_e_01_/i);
        const cloths = nodes.filter(n => /_cloth_/i.test(n.name));
        const feelers = nodes.filter(n => /^feeler_a_0[1-6]_/i.test(n.name));

        const swayOgerpon = (api, w, amp = 1) => {
          cloths.forEach((b, idx) => {
            const ph = w - (idx % 5) * 0.55;
            api.rot(b, Math.sin(ph) * 0.08 * amp, 0, Math.cos(ph) * 0.06 * amp);
          });
          feelers.forEach((b, idx) => {
            const ph = w - idx * 0.45;
            api.rot(b, Math.sin(ph) * 0.06 * amp, Math.cos(ph) * 0.05 * amp, 0);
          });
        };

        const baseStance = (api, w, extra = {}) => {
          const b = Math.sin(w);
          const cheer = extra.cheer || 0;
          const swing = extra.swing || 0;
          api.rot(waist, b * 0.03 - cheer * 0.08, Math.sin(w * 0.5) * 0.05 + swing * 0.28, 0);
          api.rot(spine1, 0.04 + b * 0.03 - cheer * 0.08, swing * 0.24, 0);
          api.rot(spine2, 0.02 + b * 0.02, swing * 0.18, 0);
          api.rot(neck, -0.02, -swing * 0.12, 0);
          api.rot(head, -0.04 + b * 0.04 - cheer * 0.10, Math.sin(w * 0.5) * 0.10 - swing * 0.18, Math.cos(w * 0.5) * 0.08);
          // Relaxed cute arm pose (replaces T-pose!) with kimono sleeves draped naturally downward
          api.rot(lSh, 0.06, 0, -0.14 + cheer * 0.28);
          api.rot(lArm1, 0.14 - cheer * 0.36, 0.18, -0.68 + cheer * 0.85 - b * 0.05);
          api.rot(lArm2, -0.18, 0.32, -0.16);
          api.rot(lHand, 0, 0, -0.08);
          api.rot(rSh, 0.04 - swing * 0.22, 0, 0.12 - cheer * 0.24);
          api.rot(rArm1, -0.14 - cheer * 0.32 + swing * 0.65, -0.20 + swing * 0.35, 0.60 - cheer * 0.78 + b * 0.05);
          api.rot(rArm2, -0.28 + swing * 0.28, -0.34, 0.16);
          api.rot(rHand, 0.08, 0, 0.10);
          api.rot(club, Math.sin(w) * 0.06 + swing * 0.28, 0, 0);
        };

        return [
          buildClip('待機', 2.8, 28, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            baseStance(api, w);
            swayOgerpon(api, w, 1.0);
            api.motion(0, Math.abs(Math.sin(w)) * 0.05, 0, 0, Math.sin(w * 0.5) * 0.05, 0);
          }),
          buildClip('活力登場', 2.0, 28, { isOneShot: true, isSpecial: true, flare: 1.35 }, (u, api) => {
            const hop = smoothBell(u, 0.08, 0.52);
            const wave = smoothBell(u, 0.40, 0.92);
            const w = u * Math.PI * 4;
            baseStance(api, w, { cheer: hop * 0.7 + wave * 0.9 });
            swayOgerpon(api, w, 1.7);
            api.motion(0, hop * 0.28 + wave * 0.06, 0, -hop * 0.08, Math.sin(u * Math.PI * 2) * 0.16, 0);
          }),
          buildClip('開心轉圈', 2.6, 30, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            baseStance(api, w * 2, { cheer: 0.55 });
            swayOgerpon(api, w * 2, 1.8);
            api.motion(0, 0.08 + Math.abs(Math.sin(w * 2)) * 0.10, 0, 0.03, w, Math.sin(w * 2) * 0.06);
          }),
          buildClip('棘藤棒揮擊', 1.8, 28, { isOneShot: true, isSpecial: true, flare: 1.5 }, (u, api) => {
            const windup = smoothBell(u, 0.0, 0.36);
            const smash = smoothBell(u, 0.34, 0.86);
            const w = u * Math.PI * 4;
            baseStance(api, w, { cheer: windup * 0.6, swing: -windup * 0.8 + smash * 1.35 });
            swayOgerpon(api, w, 2.0);
            api.motion(0, windup * 0.22 + smash * 0.08, -windup * 0.10 + smash * 0.22, -windup * 0.10 + smash * 0.14, -windup * 0.22 + smash * 0.30, 0);
          })
        ];
      }

      // ==================== 9. RIGID SCULPTED FORMS (TOGEKISS / SHINY FORMS) ====================
      if (dexId === 'togekiss') {
        return [
          buildClip('祝福滑翔', 2.8, 28, { isOneShot: false }, (u, api) => {
            const w = u * Math.PI * 2;
            api.motion(Math.sin(w) * 0.12, 0.16 + Math.sin(w * 2) * 0.07, 0, Math.sin(w * 2) * 0.06, Math.sin(w) * 0.12, -Math.cos(w) * 0.15);
          }),
          buildClip('空氣斬', 1.8, 28, { isOneShot: true, isSpecial: true, flare: 1.35 }, (u, api) => {
            const p = smoothBell(u, 0.08, 0.90);
            const w = u * Math.PI * 4;
            api.motion(Math.sin(w) * p * 0.22, 0.16 + p * 0.24, p * 0.22, -p * 0.18, Math.sin(w) * p * 0.28, Math.cos(w) * p * 0.35);
          }),
          buildClip('幸運翻飛', 1.7, 28, { isOneShot: true, isSpecial: true, flare: 1.25 }, (u, api) => {
            const p = smoothBell(u, 0.06, 0.94);
            const roll = u >= 0.10 && u <= 0.88 ? ((u - 0.10) / 0.78) * Math.PI * 2 : 0;
            api.motion(0, 0.16 + p * 0.32, 0, -p * 0.12, 0, roll);
          })
        ];
      }

      return existingClips || [];
    }

    function playClipByIndex(idx) {
      if (!mixer || !activeClips[idx]) return;
      if (activeFinishHandler) {
        mixer.removeEventListener('finished', activeFinishHandler);
        activeFinishHandler = null;
      }
      const clip = activeClips[idx];
      const nextAct = mixer.clipAction(clip);
      nextAct.reset();
      nextAct.enabled = true;
      const isLoopClip = /待機|行走|巡航|疾飛|奔跑|滑行|滑步|飛翔|飛行|動態/.test(clip.name);
      const isOneShot = (clip.userData && typeof clip.userData.isOneShot === 'boolean')
        ? clip.userData.isOneShot
        : !isLoopClip;
      if (isOneShot && activeClips.length > 1) {
        nextAct.setLoop(window.Pokedex3DEngine.THREE.LoopOnce, 1);
        nextAct.clampWhenFinished = false;
      } else {
        nextAct.setLoop(window.Pokedex3DEngine.THREE.LoopRepeat, Infinity);
      }
      if (activeAction && activeAction !== nextAct) {
        nextAct.crossFadeFrom(activeAction, 0.24, false);
      }
      nextAct.play();
      activeAction = nextAct;
      if (isOneShot) triggerVisualFlare((clip.userData && clip.userData.flare) || 1.0);

      clipsBtns.querySelectorAll('.clip-btn').forEach((b, i) => b.classList.toggle('active', i === idx));

      if (isOneShot && activeClips.length > 1) {
        const onFinish = (ev) => {
          if (ev.action === nextAct) {
            mixer.removeEventListener('finished', onFinish);
            if (activeFinishHandler === onFinish) activeFinishHandler = null;
            playClipByIndex(0);
          }
        };
        activeFinishHandler = onFinish;
        mixer.addEventListener('finished', onFinish);
      }
    }

    function loadForm3D(dexId, formIdx) {
      const d = DEX_DATA[dexId];
      if (!d) return;
      const form = d.forms[formIdx] || d.forms[0];
      currentFormIdx = formIdx;

      // Update form buttons & dynamic form attributes (size, types, matchups, ability, tip)
      formsBtns.querySelectorAll('.dex-chip-btn').forEach((b, i) => b.classList.toggle('active', i === formIdx));
      const sizeEl = document.getElementById('dexSize');
      if (sizeEl) sizeEl.textContent = form.size || d.size;
      if (form.types) document.getElementById('dexTypesRow').innerHTML = form.types.map(t => renderTypePill(t)).join('');
      if (form.weak) document.getElementById('dexWeakRow').innerHTML = form.weak.map(w => renderTypePill(w.t, w.m)).join('');
      if (form.resist) document.getElementById('dexResistRow').innerHTML = form.resist.map(r => renderTypePill(r.t, r.m)).join('');
      if (form.ability) document.getElementById('dexAbility').textContent = form.ability;
      if (form.formTip) {
        const tipEl = document.getElementById('dexFormTip');
        if (tipEl) { tipEl.textContent = form.formTip; tipEl.style.display = 'block'; }
      }
      if (form.glow) canvasWrap.style.setProperty('--dex-glow', form.glow);
      if (form.bg) canvasWrap.style.setProperty('--dex-bg', form.bg);
      if (form.glowDark) canvasWrap.style.setProperty('--dex-glow-dark', form.glowDark);

      // Illustrated Starlight Showcase mode for Episode 5+ partners (zero missing GLB errors!)
      if (form.illustrated || d.illustrated) {
        teardown3D();
        loadingEl.classList.remove('show');
        stageTools.style.display = 'none';
        gestureHint.textContent = '✨ 切換下方形態與招式按鈕，看看夥伴的星光檔案！';
        if (illusStageEl && illusImgEl && illusBadgeEl) {
          illusImgEl.src = form.img || d.avatar;
          illusImgEl.alt = d.name;
          illusBadgeEl.textContent = form.label;
          illusStageEl.classList.add('show');
          illusStageEl.classList.remove('hop');
          void illusStageEl.offsetWidth;
          illusStageEl.classList.add('hop');
          setTimeout(() => illusStageEl && illusStageEl.classList.remove('hop'), 360);
        }
        clipsRow.classList.remove('is-loading');
        const moves = d.moves || [];
        if (moves.length > 0) {
          clipsRow.classList.remove('hidden');
          clipsBtns.innerHTML = moves.map((mv, idx) =>
            `<button type="button" class="dex-chip-btn clip-btn${idx === 0 ? ' active' : ''}" data-illus-move="${mv}">${mv}</button>`
          ).join('');
        } else {
          clipsRow.classList.add('hidden');
          clipsBtns.innerHTML = '';
        }
        return;
      }

      if (illusStageEl) illusStageEl.classList.remove('show');
      stageTools.style.display = '';
      gestureHint.textContent = '🖱️ 拖曳旋轉・雙指滑動平移・捏合／滾輪縮放';

      const myToken = ++loadToken;
      if (loadingDelayTimer) { clearTimeout(loadingDelayTimer); loadingDelayTimer = 0; }
      loadingText.textContent = `正在召喚 ${d.name}（${form.label.replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '')}）…`;
      // Keep dock row mounted (never collapse height -> zero panel shrink/expand flicker!)
      clipsRow.classList.remove('hidden');
      clipsRow.classList.add('is-loading');

      const SHINY_BASE_MAP = {
        'rayquaza-shiny': 'rayquaza',
        'rayquaza-mega-shiny': 'rayquaza-mega',
        'mew-shiny': 'mew',
        'lucario-shiny': 'lucario',
        'gardevoir-mega-shiny': 'gardevoir-mega',
        'latias-shiny': 'latias',
        'latios-shiny': 'latios',
        'latios-mega-shiny': 'latios-mega',
        'kyogre-shiny': 'kyogre',
        'kyogre-primal-shiny': 'kyogre-primal',
        'dragonite-shiny': 'dragonite',
        'dragonite-mega-shiny': 'dragonite-mega',
        'diancie-shiny': 'diancie',
        'diancie-mega-shiny': 'diancie-mega',
        'metagross-shiny': 'metagross',
        'metagross-mega-shiny': 'metagross-mega',
        'gengar-shiny': 'gengar',
        'gengar-mega-shiny': 'gengar-mega',
        'mewtwo-shiny': 'mewtwo',
        'mewtwo-mega-x-shiny': 'mewtwo-mega-x',
        'mewtwo-mega-y-shiny': 'mewtwo-mega-y',
        'ogerpon-teal': 'ogerpon',
        'ogerpon-wellspring': 'ogerpon',
        'ogerpon-hearthflame': 'ogerpon',
        'ogerpon-cornerstone': 'ogerpon'
      };
      const modelFileKey = SHINY_BASE_MAP[form.id] || form.id;
      const wantsRareVariant = form.id.endsWith('-shiny');
      // Only show loading spinner overlay if fetch takes >110ms (instant zero-flash swap when cached!)
      if (!activeRoot) {
        loadingEl.classList.add('show');
      } else {
        loadingDelayTimer = setTimeout(() => {
          loadingDelayTimer = 0;
          if (myToken === loadToken && modal.classList.contains('open')) {
            loadingEl.classList.add('show');
          }
        }, 110);
      }
      Promise.all([ensureEngine(), loadModelBuffer(modelFileKey)]).then(([eng, arrayBuf]) => {
        if (myToken !== loadToken || !modal.classList.contains('open')) return;
        ensureStage3D(eng);
        applyStageLighting(dexId, form.id);
        const { THREE, GLTFLoader, mergeVertices } = eng;
        const loader = new GLTFLoader();
        const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy() || 4, 8);
        const prof = PBR_STAGE_PROFILE[dexId] || PBR_STAGE_PROFILE.arceus;

        loader.parse(arrayBuf.slice(0), '', async (gltf) => {
          if (myToken !== loadToken || !modal.classList.contains('open')) {
            disposeObject3D(gltf.scene);
            return;
          }
          clearActiveModel();

          // Apply official KHR_materials_variants ('rare' Shiny) natively when present in Legends Z-A GLB!
          let appliedOfficialRare = false;
          if (wantsRareVariant && gltf.parser && gltf.parser.json && gltf.parser.json.extensions && gltf.parser.json.extensions.KHR_materials_variants) {
            const variants = gltf.parser.json.extensions.KHR_materials_variants.variants || [];
            const rareIdx = variants.findIndex(v => v && v.name === 'rare');
            if (rareIdx >= 0) {
              const swapTasks = [];
              gltf.scene.traverse(obj => {
                const ext = obj.userData && obj.userData.gltfExtensions && obj.userData.gltfExtensions.KHR_materials_variants;
                if (!ext || !Array.isArray(ext.mappings)) return;
                const hit = ext.mappings.find(mp => Array.isArray(mp.variants) && mp.variants.includes(rareIdx));
                if (hit && typeof hit.material === 'number') {
                  swapTasks.push(gltf.parser.getDependency('material', hit.material).then(rareMat => {
                    if (rareMat) {
                      obj.material = rareMat;
                      appliedOfficialRare = true;
                    }
                  }));
                }
              });
              if (swapTasks.length > 0) await Promise.all(swapTasks);
              if (myToken !== loadToken || !modal.classList.contains('open')) {
                disposeObject3D(gltf.scene);
                return;
              }
            }
          }

          const root = new THREE.Group();
          const motionGroup = new THREE.Group();
          const model = gltf.scene;
          model.traverse(obj => {
            if (!obj.isMesh && !obj.isSkinnedMesh) return;
            obj.frustumCulled = false;
            obj.castShadow = true;
            obj.receiveShadow = true;

            // Fix missing vertex normals (Z-A / SV rips) and smooth faceted low-poly non-skinned meshes (e.g. Togekiss)
            if (obj.geometry) {
              if (!obj.isSkinnedMesh && mergeVertices && (!obj.geometry.index || form.id === 'togekiss')) {
                try {
                  const gNoNorm = obj.geometry.clone();
                  gNoNorm.deleteAttribute('normal');
                  const welded = mergeVertices(gNoNorm, 1e-4);
                  welded.computeVertexNormals();
                  obj.geometry.dispose();
                  gNoNorm.dispose();
                  obj.geometry = welded;
                } catch (e) {
                  obj.geometry.computeVertexNormals();
                }
              } else if (!obj.geometry.attributes.normal) {
                obj.geometry.computeVertexNormals();
              }
            }

            // Upgrade materials to calibrated MeshPhysicalMaterial + sharp anisotropic PBR textures
            // Universal Legacy-Phong Auto-Calibration: prevents washed-out pale colors on ALL 3DS/FBX non-PBR Pokémon (current & future)!
            const upgradeMat = (m) => {
              if (!m) return m;
              const isBeamUnlit = /^beam_[ab]/i.test(m.name || '');
              if (isBeamUnlit) {
                // Faithful Unlit glowing golden energy streamers for Mega Rayquaza (prevents keyLight white clipping!)
                const beamMat = new THREE.MeshBasicMaterial({
                  name: m.name,
                  color: new THREE.Color(0xffe07d),
                  map: m.map || null,
                  transparent: m.transparent,
                  opacity: m.opacity,
                  alphaTest: m.alphaTest || 0,
                  side: THREE.DoubleSide
                });
                if (beamMat.map) {
                  beamMat.map.anisotropy = maxAniso;
                  beamMat.map.needsUpdate = true;
                }
                m.dispose();
                return beamMat;
              }

              const isLegacyPhong = Boolean(
                (m.userData && m.userData.fromFBX && m.userData.fromFBX.isTruePBR === false)
                || m.isMeshBasicMaterial
              );
              const isBakedZA = Boolean(!isLegacyPhong && !m.roughnessMap && !m.metalnessMap && m.map);
              const isSoftPastel = (dexId === 'mew');
              let mat = m;
              if (m.isMeshBasicMaterial) {
                mat = new THREE.MeshPhysicalMaterial({
                  name: m.name,
                  color: m.color ? m.color.clone() : new THREE.Color(0xffffff),
                  map: m.map || null,
                  transparent: m.transparent,
                  opacity: m.opacity,
                  alphaTest: m.alphaTest,
                  side: m.side,
                  roughness: 0.58,
                  metalness: 0.08
                });
                m.dispose();
              } else if (m.isMeshStandardMaterial && !m.isMeshPhysicalMaterial) {
                mat = new THREE.MeshPhysicalMaterial({
                  name: m.name,
                  color: m.color ? m.color.clone() : new THREE.Color(0xffffff),
                  map: m.map || null,
                  normalMap: m.normalMap || null,
                  normalScale: m.normalScale ? m.normalScale.clone() : new THREE.Vector2(0.95, 0.95),
                  roughnessMap: m.roughnessMap || null,
                  metalnessMap: m.metalnessMap || null,
                  aoMap: m.aoMap || null,
                  aoMapIntensity: m.aoMapIntensity || 0.45,
                  emissive: m.emissive ? m.emissive.clone() : new THREE.Color(0x000000),
                  emissiveMap: m.emissiveMap || null,
                  emissiveIntensity: m.emissiveMap ? prof.emisMul : 0,
                  roughness: (isLegacyPhong || isBakedZA) ? Math.max(m.roughness || 0.56, 0.62) : m.roughness,
                  metalness: (isLegacyPhong || isBakedZA) ? Math.min(m.metalness || 0, 0.06) : m.metalness,
                  transparent: m.transparent,
                  opacity: m.opacity,
                  alphaTest: m.alphaTest,
                  vertexColors: m.vertexColors,
                  side: m.side
                });
                m.dispose();
              }

              const texName = (mat.map && mat.map.name) || '';
              const isEye = /eye|pupil|iris|mouth/i.test(`${mat.name || ''} ${texName}`);
              if (!appliedOfficialRare) {
                if (form.id === 'rayquaza-mega-shiny' && mat.map && /BodyA/i.test(mat.name || '')) {
                  mat.map = makeShinyVariantTexture(THREE, mat.map, 'rayquaza-mega-shiny', maxAniso);
                } else if (form.id === 'mew-shiny' && mat.map && !isEye) {
                  mat.map = makeShinyVariantTexture(THREE, mat.map, 'mew-shiny', maxAniso);
                } else if (form.id === 'lucario-shiny' && mat.map) {
                  mat.map = makeShinyVariantTexture(THREE, mat.map, 'lucario-shiny', maxAniso);
                } else if ((form.id === 'ogerpon-wellspring' || form.id === 'ogerpon-hearthflame' || form.id === 'ogerpon-cornerstone') && mat.map && !isEye) {
                  mat.map = makeShinyVariantTexture(THREE, mat.map, form.id, maxAniso);
                }
              }

              const calMode = isEye ? 'none' : (isLegacyPhong ? 'legacy' : (isBakedZA ? 'za' : (isSoftPastel ? 'pastel' : 'pbr')));
              const isTamedCal = (calMode !== 'none' && calMode !== 'pbr');
              mat.envMapIntensity = isEye ? 1.05 : (isTamedCal ? prof.envMul * 0.56 : prof.envMul);
              if (mat.isMeshPhysicalMaterial) {
                // Sleek Switch PBR sheen — automatically tames clearcoat & white glare on non-ORM / legacy / pastel rips!
                mat.clearcoat = isEye ? 0.85 : (isTamedCal ? prof.clearcoat * 0.42 : prof.clearcoat);
                mat.clearcoatRoughness = isEye ? 0.10 : (isTamedCal ? 0.30 : 0.18);
                mat.specularIntensity = isEye ? 1.0 : (isTamedCal ? 0.55 : 0.86);
                if (!isEye && prof.sheen > 0) {
                  mat.sheen = isTamedCal ? prof.sheen * 0.60 : prof.sheen;
                  mat.sheenRoughness = 0.62;
                  mat.sheenColor = new THREE.Color(0xffffff);
                }
                if (!isEye && gameUniforms) {
                  const cacheKey = `pkm-switch-game-v4-${calMode}`;
                  mat.customProgramCacheKey = () => cacheKey;
                  mat.onBeforeCompile = (shader) => {
                    shader.uniforms.uRimColor = gameUniforms.uRimColor;
                    shader.uniforms.uRimStrength = gameUniforms.uRimStrength;
                    shader.uniforms.uShadowTint = gameUniforms.uShadowTint;
                    shader.uniforms.uKeyDirView = gameUniforms.uKeyDirView;
                    let fs = 'uniform vec3 uRimColor;\nuniform float uRimStrength;\nuniform vec3 uShadowTint;\nuniform vec3 uKeyDirView;\n' + shader.fragmentShader;
                    if (calMode === 'legacy') {
                      // Universal pre-lighting albedo depth & chroma calibration (preserves pure whites/blacks, enriches pale 3DS midtones!)
                      fs = fs.replace(
                        '#include <map_fragment>',
                        `#include <map_fragment>
                        {
                          vec3 cLin = pow(max(diffuseColor.rgb, vec3(0.0)), vec3(1.28));
                          float cLum = dot(cLin, vec3(0.2126, 0.7152, 0.0722));
                          diffuseColor.rgb = max(vec3(0.0), mix(vec3(cLum), cLin, 1.42));
                        }`
                      );
                    } else if (calMode === 'za') {
                      // Legends Z-A baked-albedo calibration: restores deep blacks, rich emerald/crimson/cobalt without over-saturating!
                      fs = fs.replace(
                        '#include <map_fragment>',
                        `#include <map_fragment>
                        {
                          vec3 cLin = pow(max(diffuseColor.rgb, vec3(0.0)), vec3(1.36));
                          float cLum = dot(cLin, vec3(0.2126, 0.7152, 0.0722));
                          diffuseColor.rgb = max(vec3(0.0), mix(vec3(cLum), cLin, 1.32));
                        }`
                      );
                    } else if (calMode === 'pastel') {
                      // Soft pastel calibration (UNITE Mew): keeps blush pink & sky blue vivid under bright studio key light!
                      fs = fs.replace(
                        '#include <map_fragment>',
                        `#include <map_fragment>
                        {
                          vec3 cLin = pow(max(diffuseColor.rgb, vec3(0.0)), vec3(1.22));
                          float cLum = dot(cLin, vec3(0.2126, 0.7152, 0.0722));
                          diffuseColor.rgb = max(vec3(0.0), mix(vec3(cLum), cLin, 1.65));
                        }`
                      );
                    }
                    const litTint = calMode === 'pbr' ? 'vec3(1.14, 1.11, 1.06)' : (calMode === 'za' ? 'vec3(0.92, 0.91, 0.90)' : 'vec3(0.98, 0.97, 0.96)');
                    const specAmt = isTamedCal ? '0.10' : '0.26';
                    const rimScale = isTamedCal ? '0.62' : '1.00';
                    shader.fragmentShader = fs.replace(
                      '#include <opaque_fragment>',
                      `
                      {
                        // 1. Switch Game-Engine Soft-Stepped Terminator + Bright Pastel-Cool Shadow Bounce
                        float gDirectLum = dot(reflectedLight.directDiffuse, vec3(0.299, 0.587, 0.114));
                        float gLitBand = smoothstep(0.03, 0.36, gDirectLum);
                        vec3 gTint = mix(uShadowTint, ${litTint}, gLitBand);
                        outgoingLight = outgoingLight * mix(vec3(1.0), gTint, 0.40);

                        // 2. Crisp Stylized Game Glossy Glint (tight specular crest, sleek Switch polish!)
                        vec3 gN = normalize(geometryNormal);
                        vec3 gV = normalize(geometryViewDir);
                        vec3 gL = normalize(uKeyDirView);
                        vec3 gH = normalize(gL + gV);
                        float gSpec = pow(max(dot(gN, gH), 0.0), 34.0) * smoothstep(0.02, 0.25, gDirectLum);
                        outgoingLight += mix(vec3(1.0), uRimColor, 0.25) * gSpec * ${specAmt};

                        // 3. Crisp Directional Fresnel Rim Light (Switch silhouette pop!)
                        float gNdotV = clamp(dot(gN, gV), 0.0, 1.0);
                        float gFresnel = pow(1.0 - gNdotV, 2.55);
                        float gKeyAlign = dot(gN, gL);
                        float gRimMask = smoothstep(-0.35, 0.55, gKeyAlign * 0.62 + gN.y * 0.58);
                        vec3 gRim = uRimColor * gFresnel * (0.30 + 0.96 * gRimMask) * uRimStrength * ${rimScale};
                        outgoingLight += gRim * mix(vec3(0.75), diffuseColor.rgb + vec3(0.25), 0.45);
                      }
                      #include <opaque_fragment>
                      `
                    );
                  };
                }
              }
              if (mat.normalScale) mat.normalScale.set(0.55, 0.55);
              if (mat.emissiveMap) mat.emissiveIntensity = prof.emisMul;

              ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap'].forEach(slot => {
                if (mat[slot]) {
                  mat[slot].anisotropy = maxAniso;
                  mat[slot].needsUpdate = true;
                }
              });
              mat.needsUpdate = true;
              return mat;
            };

            obj.material = Array.isArray(obj.material) ? obj.material.map(upgradeMat) : upgradeMat(obj.material);
          });
          motionGroup.add(model);
          root.add(motionGroup);

          // Build procedural skeletal / flight clips (fixes Rayquaza stick pose, T-poses & gives all Pokémon action buttons!)
          const allClips = buildProceduralClips(THREE, form.id, dexId, model, motionGroup, gltf.animations || []);

          // Bind animations first so bounding box measures actual coiled / idle pose!
          if (allClips.length > 0) {
            mixer = new THREE.AnimationMixer(motionGroup);
            activeClips = allClips;
            const firstAct = mixer.clipAction(activeClips[0]);
            firstAct.play();
            activeAction = firstAct;
            mixer.update(0.016);
            motionGroup.updateMatrixWorld(true);
          }

          // Recompute skinned bounding boxes from the posed skeleton!
          // For Mega Rayquaza, measure core dragon skeleton (Waist/Spine/Neck/Head/Tail) so long whiskers/ribbons NEVER shrink the dragon!
          const computePosedBox = (target, coreBonesOnly = false) => {
            target.updateMatrixWorld(true);
            if (coreBonesOnly) {
              const bBox = new THREE.Box3();
              const tmpV = new THREE.Vector3();
              let count = 0;
              target.traverse(o => {
                if (/^(Waist|Hips|Spine_?\d+|Neck_?\d+|Head|Jaw|Tail_?\d+|LArm|RArm|l_arm|r_arm)(?:_\d+)?$/i.test(o.name || '')) {
                  o.getWorldPosition(tmpV);
                  bBox.expandByPoint(tmpV);
                  count++;
                }
              });
              if (count >= 6 && !bBox.isEmpty()) {
                // Pad slightly for dragon body thickness / head crest
                const pad = bBox.getSize(new THREE.Vector3()).length() * 0.11;
                bBox.expandByScalar(pad);
                return bBox;
              }
            }
            target.traverse(o => {
              if (o.isSkinnedMesh && o.skeleton) {
                o.skeleton.update();
                o.boundingBox = null;
              }
            });
            return new THREE.Box3().setFromObject(target);
          };

          // Hero Evolution Scale Progression: Mega / Complete forms feel genuinely BIGGER & more majestic on the pedestal!
          const FORM_FRAME_PROFILE = {
            'rayquaza':             { targetDim: 2.02, camDistMul: 1.06, yLift: 0.16, fitWMul: 1.32 },
            'rayquaza-shiny':       { targetDim: 2.02, camDistMul: 1.06, yLift: 0.16, fitWMul: 1.32 },
            'rayquaza-mega':        { targetDim: 2.58, camDistMul: 0.94, yLift: 0.16, xShift: 0.10, fitWMul: 1.14, coreBonesOnly: true },
            'rayquaza-mega-shiny':  { targetDim: 2.58, camDistMul: 0.94, yLift: 0.16, xShift: 0.10, fitWMul: 1.14, coreBonesOnly: true },
            'zygarde-10':           { targetDim: 1.44, camDistMul: 1.18, fitWMul: 1.42 },
            'zygarde-50':           { targetDim: 2.12, camDistMul: 1.00, fitWMul: 1.36 },
            'zygarde-100':          { targetDim: 2.40, camDistMul: 0.94, fitWMul: 1.32 },
            'zygarde-mega':         { targetDim: 2.62, camDistMul: 0.88, fitWMul: 1.24 },
            'latias':               { targetDim: 1.88, camDistMul: 1.04, fitWMul: 1.36 },
            'latias-shiny':         { targetDim: 1.88, camDistMul: 1.04, fitWMul: 1.36 },
            'latias-mega':          { targetDim: 2.86, camDistMul: 0.86, fitWMul: 1.08 },
            'lucario':              { targetDim: 1.98, camDistMul: 1.02, fitWMul: 1.36 },
            'lucario-shiny':        { targetDim: 1.98, camDistMul: 1.02, fitWMul: 1.36 },
            'lucario-mega':         { targetDim: 2.18, camDistMul: 0.96, fitWMul: 1.34 },
            'lucario-za':           { targetDim: 2.26, camDistMul: 0.94, fitWMul: 1.34 },
            'gardevoir':            { targetDim: 2.02, camDistMul: 1.02, fitWMul: 1.36 },
            'gardevoir-mega':       { targetDim: 2.24, camDistMul: 0.96, fitWMul: 1.32 },
            'gardevoir-mega-shiny': { targetDim: 2.24, camDistMul: 0.96, fitWMul: 1.32 },
            'latios':               { targetDim: 1.98, camDistMul: 1.02, fitWMul: 1.36 },
            'latios-shiny':         { targetDim: 1.98, camDistMul: 1.02, fitWMul: 1.36 },
            'latios-mega':          { targetDim: 2.86, camDistMul: 0.86, fitWMul: 1.08 },
            'latios-mega-shiny':    { targetDim: 2.86, camDistMul: 0.86, fitWMul: 1.08 },
            'kyogre':               { targetDim: 2.08, camDistMul: 1.06, yLift: 0.14, fitWMul: 1.34 },
            'kyogre-shiny':         { targetDim: 2.08, camDistMul: 1.06, yLift: 0.14, fitWMul: 1.34 },
            'kyogre-primal':        { targetDim: 2.52, camDistMul: 1.06, yLift: 0.16, fitWMul: 1.38 },
            'kyogre-primal-shiny':  { targetDim: 2.52, camDistMul: 1.06, yLift: 0.16, fitWMul: 1.38 },
            'dragonite':            { targetDim: 2.02, camDistMul: 1.02, fitWMul: 1.36 },
            'dragonite-shiny':      { targetDim: 2.02, camDistMul: 1.02, fitWMul: 1.36 },
            'dragonite-mega':       { targetDim: 2.40, camDistMul: 0.94, yLift: 0.12, fitWMul: 1.28 },
            'dragonite-mega-shiny': { targetDim: 2.40, camDistMul: 0.94, yLift: 0.12, fitWMul: 1.28 },
            'ogerpon-teal':         { targetDim: 1.96, camDistMul: 1.02, fitWMul: 1.36 },
            'ogerpon-wellspring':   { targetDim: 1.96, camDistMul: 1.02, fitWMul: 1.36 },
            'ogerpon-hearthflame':  { targetDim: 1.96, camDistMul: 1.02, fitWMul: 1.36 },
            'ogerpon-cornerstone':  { targetDim: 1.96, camDistMul: 1.02, fitWMul: 1.36 }
          };
          const fProf = FORM_FRAME_PROFILE[form.id] || {};

          // Normalize scale & center cleanly on pedestal (y = 0)
          const box = computePosedBox(model, Boolean(fProf.coreBonesOnly));
          const size = box.getSize(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z, 0.001);
          const isLongSoarer = size.z > size.y * 2.4 && size.z > size.x * 1.4;
          const isCoiledRay = (form.id === 'rayquaza' || form.id === 'rayquaza-shiny' || form.id === 'rayquaza-mega' || form.id === 'rayquaza-mega-shiny');
          const targetDim = isLongSoarer ? 3.1 : (fProf.targetDim || 2.15);
          const scale = targetDim / maxDim;
          model.scale.setScalar(scale);
          if (isLongSoarer) {
            model.rotation.y = Math.PI * 0.28;
            model.rotation.x = -0.22;
          } else if (isCoiledRay) {
            model.rotation.y = -0.18;
          }
          model.updateMatrixWorld(true);

          const scaledBox = computePosedBox(model, Boolean(fProf.coreBonesOnly));
          const center = scaledBox.getCenter(new THREE.Vector3());
          model.position.x -= center.x;
          if (fProf.xShift) model.position.x += fProf.xShift;
          model.position.z -= center.z;
          model.position.y -= scaledBox.min.y;
          if (isLongSoarer) model.position.y += 0.26;
          else if (fProf.yLift) model.position.y += fProf.yLift;
          baseModelY = 0;

          scene.add(root);
          activeRoot = root;

          const finalSize = scaledBox.getSize(new THREE.Vector3());
          const finalH = Math.max(finalSize.y, 0.6);
          const finalW = Math.max(finalSize.x, finalSize.z, 0.6);
          const fovRad = THREE.MathUtils.degToRad(camera.fov);
          const aspect = Math.max(camera.aspect || 1.2, 0.75);
          const fitH = (finalH * 1.46) / (2 * Math.tan(fovRad / 2));
          const fitW = (finalW * (isLongSoarer ? 1.15 : (fProf.fitWMul || 1.40))) / (2 * Math.tan(fovRad / 2) * aspect);
          const dist = Math.max(fitH, fitW, isLongSoarer ? 3.1 : 3.45) * (fProf.camDistMul || 1.0);
          const targetY = finalH * 0.46 + (isLongSoarer ? 0.24 : (fProf.yLift ? fProf.yLift * 0.75 : 0));
          defaultTarget = new THREE.Vector3(0, targetY, 0);
          defaultCamPos = new THREE.Vector3(dist * 0.14, targetY + dist * 0.16, dist);
          camera.position.copy(defaultCamPos);
          controls.target.copy(defaultTarget);
          controls.update();
          triggerVisualFlare(1.0);

          // Render Animation Clip Buttons atomically without collapsing dock height
          clipsRow.classList.remove('is-loading');
          if (activeClips.length > 0) {
            clipsRow.classList.remove('hidden');
            clipsBtns.innerHTML = activeClips.map((c, idx) => {
              const nice = c.name.indexOf('原版') === 0 ? '巡航姿態' : c.name;
              return `<button type="button" class="dex-chip-btn clip-btn${idx === 0 ? ' active' : ''}" data-clip-idx="${idx}">${nice}</button>`;
            }).join('');
          } else {
            clipsRow.classList.add('hidden');
            clipsBtns.innerHTML = '';
          }
          if (loadingDelayTimer) { clearTimeout(loadingDelayTimer); loadingDelayTimer = 0; }
          renderer.render(scene, camera);
          loadingEl.classList.remove('show');
        }, () => {
          if (myToken !== loadToken) return;
          if (loadingDelayTimer) { clearTimeout(loadingDelayTimer); loadingDelayTimer = 0; }
          clipsRow.classList.remove('is-loading');
          loadingEl.classList.add('show');
          loadingText.textContent = '無法讀取寶可夢模型資料';
        });
      }).catch(() => {
        if (myToken !== loadToken) return;
        if (loadingDelayTimer) { clearTimeout(loadingDelayTimer); loadingDelayTimer = 0; }
        clipsRow.classList.remove('is-loading');
        loadingEl.classList.add('show');
        loadingText.textContent = '本機未安裝此寶可夢模型檔（assets/models/）';
      });
    }

    function openDexModal(dexId) {
      const d = DEX_DATA[dexId];
      if (!d) return;
      if (hooks.onOpen) hooks.onOpen(dexId);
      currentDexId = dexId;
      currentFormIdx = 0;
      const st = getUnlockStatus(dexId);

      // Theme stage radial backdrop
      canvasWrap.style.setProperty('--dex-glow', d.glow);
      canvasWrap.style.setProperty('--dex-bg', d.bg);
      canvasWrap.style.setProperty('--dex-glow-dark', d.glowDark);

      document.getElementById('dexNo').textContent = d.no;
      document.getElementById('dexTitle').innerHTML = `${d.name} <span class="dex-en">${d.en}</span>`;
      document.getElementById('dexCat').textContent = d.cat;
      document.getElementById('dexTypesRow').innerHTML = d.types.map(t => renderTypePill(t)).join('');
      document.getElementById('dexWeakRow').innerHTML = d.weak.map(w => renderTypePill(w.t, w.m)).join('');
      document.getElementById('dexResistRow').innerHTML = d.resist.map(r => renderTypePill(r.t, r.m)).join('');

      const tipEl = document.getElementById('dexFormTip');
      if (d.formTip) { tipEl.textContent = d.formTip; tipEl.style.display = 'block'; }
      else { tipEl.style.display = 'none'; }

      document.getElementById('dexAbility').textContent = d.ability;
      document.getElementById('dexMove').textContent = d.move;
      document.getElementById('dexSize').textContent = d.size;
      document.getElementById('dexEpText').textContent = d.epName;
      document.getElementById('dexStoryBox').innerHTML = d.story;
      const epLink = document.getElementById('dexEpLink');
      epLink.href = d.epUrl;
      epLink.textContent = `🗺️ 前往遇見地點：${d.epName} →`;

      modal.classList.add('open');

      if (st.unlocked) {
        lockedEl.classList.remove('show');
        stageDock.style.display = '';
        stageTools.style.display = '';
        gestureHint.style.display = '';
        formsBtns.innerHTML = d.forms.map((f, idx) =>
          `<button type="button" class="dex-chip-btn${idx === 0 ? ' active' : ''}" data-form-idx="${idx}">${f.label}</button>`
        ).join('');
        loadForm3D(dexId, 0);
      } else {
        teardown3D();
        if (illusStageEl) illusStageEl.classList.remove('show');
        loadingEl.classList.remove('show');
        stageDock.style.display = 'none';
        stageTools.style.display = 'none';
        gestureHint.style.display = 'none';
        lockedImg.src = d.avatar;
        lockedTitle.textContent = `🔒 還沒收服「${d.name}」喔！`;
        lockedDesc.textContent = d.illustrated
          ? `只要完成「${d.epName}」最後的全部 ${st.qTot} 題練習（目前完成 ${st.qAns}/${st.qTot} 題），就能把 ${d.name} 的星光圖鑑正式點亮，切換不同形態與專屬招式！`
          : `只要完成「${d.epName}」最後的全部 ${st.qTot} 題練習（目前完成 ${st.qAns}/${st.qTot} 題），就能把 ${d.name} 的星光圖鑑正式點亮並自由轉動欣賞！`;
        lockedGoBtn.href = d.epUrl;
        lockedGoBtn.textContent = `🗺️ 去「${d.epName}」遇見 ${d.name} →`;
        lockedEl.classList.add('show');
      }
    }

    function closeDexModal() {
      modal.classList.remove('open');
      teardown3D();
      if (hooks.onClose) hooks.onClose();
    }

    formsBtns.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-form-idx]');
      if (!btn) return;
      const idx = Number(btn.dataset.formIdx);
      if (idx !== currentFormIdx) loadForm3D(currentDexId, idx);
    });

    clipsBtns.addEventListener('click', (e) => {
      const mvBtn = e.target.closest('[data-illus-move]');
      if (mvBtn) {
        clipsBtns.querySelectorAll('.clip-btn').forEach(b => b.classList.toggle('active', b === mvBtn));
        if (illusBadgeEl) illusBadgeEl.textContent = mvBtn.dataset.illusMove;
        if (illusStageEl) {
          illusStageEl.classList.remove('hop');
          void illusStageEl.offsetWidth;
          illusStageEl.classList.add('hop');
          setTimeout(() => illusStageEl && illusStageEl.classList.remove('hop'), 380);
        }
        return;
      }
      const btn = e.target.closest('[data-clip-idx]');
      if (!btn) return;
      playClipByIndex(Number(btn.dataset.clipIdx));
    });

    const _origOpenDexModal = openDexModal;
    openDexModal = function (dexId, openOpts) {
      _origOpenDexModal(dexId);
      const st = Catalog.getUnlockStatus(dexId);
      if (st.earned) {
        const wasUnseen = Catalog.getUnseenNewIds().includes(dexId);
        Catalog.markPartnerSeen(dexId);
        if (wasUnseen && hooks.onPartyChange) hooks.onPartyChange(Catalog.getDisplayParty());
      }
      syncPartyButton(dexId);
      if (openOpts && openOpts.autoCheer) {
        setTimeout(() => {
          if (modal.classList.contains("open") && currentDexId === dexId) {
            triggerCheerNow();
          }
        }, 650);
      }
    };

    function triggerCheerNow() {
      triggerVisualFlare(1.2);
      if (activeClips.length > 1) {
        const specialIdx = activeClips.findIndex(c => (c.userData && c.userData.isSpecial) || /登場|咆哮|遠程|近戰|穿梭|星光|精神|暗影/.test(c.name));
        playClipByIndex(specialIdx >= 0 ? specialIdx : 1);
      } else {
        cheerTimer = 0.72;
      }
    }

    if (partyBtn) {
      partyBtn.addEventListener("click", () => {
        const d = DEX_DATA[currentDexId];
        if (!d) return;
        const res = Catalog.toggleParty(currentDexId);
        if (res.ok) {
          syncPartyButton(currentDexId);
          showToast(res.action === "added"
            ? `❤️ ${d.name} 加入你的同行隊伍囉！（${res.party.length}/${Catalog.MAX_PARTY}）`
            : `已將 ${d.name} 放回星光牧場（${res.party.length}/${Catalog.MAX_PARTY}）`);
          if (hooks.onPartyChange) hooks.onPartyChange(res.party);
        } else if (res.reason === "full") {
          showToast(`同行隊伍已滿 ${Catalog.MAX_PARTY} 隻！先移出一隻再讓 ${d.name} 加入喔～`);
        }
      });
    }

    autoRotBtn.addEventListener("click", () => {
      setAutoRotate(!autoRotate);
    });

    if (lightModeBtn) {
      lightModeBtn.addEventListener("click", () => {
        spotlightMode = !spotlightMode;
        lightModeBtn.classList.toggle("active", spotlightMode);
        lightModeBtn.textContent = spotlightMode ? "🔦 聚光燈" : "💡 影棚光";
        const curForm = DEX_DATA[currentDexId] && DEX_DATA[currentDexId].forms[currentFormIdx];
        applyStageLighting(currentDexId, curForm && curForm.id);
      });
    }

    resetCamBtn.addEventListener("click", () => {
      if (camera && controls && defaultCamPos && defaultTarget) {
        camera.position.copy(defaultCamPos);
        controls.target.copy(defaultTarget);
        controls.update();
      }
    });

    cheerBtn.addEventListener("click", triggerCheerNow);

    function stepDex(dir) {
      const list = navOrder.length ? navOrder : Catalog.DEX_ORDER;
      const idx = list.indexOf(currentDexId);
      const nextIdx = idx >= 0 ? (idx + dir + list.length) % list.length : 0;
      openDexModal(list[nextIdx]);
    }
    prevBtn.addEventListener("click", () => stepDex(-1));
    nextBtn.addEventListener("click", () => stepDex(1));
    closeBtn.addEventListener("click", closeDexModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeDexModal(); });
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") closeDexModal();
      else if (e.key === "ArrowLeft") stepDex(-1);
      else if (e.key === "ArrowRight") stepDex(1);
    });

    api = {
      open: (dexId, openOpts) => openDexModal(dexId, openOpts),
      close: closeDexModal,
      setNavOrder: (ids) => {
        navOrder = (Array.isArray(ids) && ids.length) ? ids.slice() : Catalog.DEX_ORDER.slice();
      },
      configure: (opts) => {
        if (!opts) return;
        if ("onOpen" in opts) hooks.onOpen = opts.onOpen;
        if ("onClose" in opts) hooks.onClose = opts.onClose;
        if ("onPartyChange" in opts) hooks.onPartyChange = opts.onPartyChange;
        if (Array.isArray(opts.navOrder) && opts.navOrder.length) navOrder = opts.navOrder.slice();
      },
      showToast
    };
    initialized = true;

    global.__openPokedex3D = (dexId, openOpts) => openDexModal(dexId, openOpts);
    global.__getPokedex3DCam = () => (camera && controls ? {
      pos: camera.position.toArray(),
      target: controls.target.toArray(),
      dist: camera.position.distanceTo(controls.target),
      autoRotate
    } : null);
    return api;
  }

  global.PokedexViewer = { init };
})(window);
