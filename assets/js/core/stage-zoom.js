/* ==========================================================================
   Storyhouse Core: Tap-to-Zoom Lightbox & Smart Whiteboard Close-Up (Layer 1)
   Works identically across all modular & legacy units (100% offline file://).
   - Tap stage image or bottom-right 🔍 pill to view full-resolution 1280x720
   - Automatic "📋 白板特寫" preset for whiteboard/chart scenes (auto-focused
     on mobile portrait so numbers/diagrams jump from 6px to 24px+ instantly!)
   - 60fps GPU transform pan, mouse wheel, double-tap & 2-finger pinch zoom
   ========================================================================== */
(function (global) {
  'use strict';

  // Exact normalized focal box (fx, fy in 0..1, zoom multiplier) for scenes with in-image boards
  const BOARD_FOCUS = [
    { re: /math-tri-s1/i,  fx: 0.34, fy: 0.50, zoom: 2.15 },
    { re: /math-tri-s2/i,  fx: 0.68, fy: 0.48, zoom: 2.05 },
    { re: /math-tri-s3/i,  fx: 0.31, fy: 0.48, zoom: 2.10 },
    { re: /math-tri-s4/i,  fx: 0.50, fy: 0.54, zoom: 2.25 },
    { re: /chart-story-1/i, fx: 0.73, fy: 0.46, zoom: 2.25 },
    { re: /chart-story-2/i, fx: 0.75, fy: 0.49, zoom: 2.15 },
    { re: /chart-story-3/i, fx: 0.73, fy: 0.46, zoom: 2.25 },
    { re: /chart-story-4/i, fx: 0.73, fy: 0.46, zoom: 2.05 },
    { re: /chart-story-5/i, fx: 0.74, fy: 0.46, zoom: 2.15 }
  ];

  function findBoardFocus(src) {
    if (!src) return null;
    for (let i = 0; i < BOARD_FOCUS.length; i++) {
      if (BOARD_FOCUS[i].re.test(src)) return BOARD_FOCUS[i];
    }
    return null;
  }

  function getActiveStageImage() {
    const imgBefore = document.getElementById('storyImg');
    const imgAfter = document.getElementById('storyImgAfter');
    const vids = Array.from(document.querySelectorAll('#storyStageFrame video'));
    const hasAfterOrTransClip = vids.some(function (v) {
      if (!v.classList.contains('show') && !v.classList.contains('top-vid')) return false;
      const clip = v.dataset.clip || v.getAttribute('src') || '';
      return /after-loop|after\.mp4|-trans\.mp4/i.test(clip);
    });
    const isAfterShowing = Boolean(
      (imgAfter && imgAfter.classList.contains('show') && imgAfter.getAttribute('src')) ||
      (imgAfter && imgAfter.getAttribute('src') && hasAfterOrTransClip)
    );
    const chosen = (isAfterShowing && imgAfter && imgAfter.getAttribute('src')) ? imgAfter : imgBefore;
    return chosen ? { src: chosen.getAttribute('src') || chosen.src || '', alt: chosen.alt || '繪本放大圖' } : null;
  }

  function injectStyles() {
    if (document.getElementById('stageZoomStyles')) return;
    const style = document.createElement('style');
    style.id = 'stageZoomStyles';
    style.textContent =
      '.img-stage-slot{position:relative;}' +
      '.st-stage-frame{cursor:zoom-in;}' +
      '.stage-zoom-fab{position:absolute;right:8px;bottom:8px;z-index:12;display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.42);background:rgba(15,23,42,0.62);color:#fff;font-size:0.74rem;font-weight:900;cursor:pointer;box-shadow:0 4px 12px rgba(15,23,42,0.28);transition:transform 0.14s ease,background 0.14s ease;}' +
      '.stage-zoom-fab:hover{background:rgba(15,23,42,0.84);transform:scale(1.04);}' +
      '@media (max-width:759px){.stage-zoom-fab{right:6px;bottom:6px;padding:4px 8px;font-size:0.72rem;}}' +
      '.sz-modal{position:fixed;inset:0;z-index:140;display:none;flex-direction:column;background:rgba(9,13,26,0.92);touch-action:none;user-select:none;-webkit-user-select:none;}' +
      '.sz-modal.open{display:flex;animation:szFadeIn 0.15s ease-out both;}' +
      '@keyframes szFadeIn{from{opacity:0;}to{opacity:1;}}' +
      '.sz-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;padding-top:max(10px,env(safe-area-inset-top,10px));background:rgba(15,23,42,0.78);border-bottom:1px solid rgba(255,255,255,0.14);flex-shrink:0;z-index:2;flex-wrap:wrap;}' +
      '.sz-bar-group{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}' +
      '.sz-btn{border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.12);color:#fff;height:34px;padding:0 12px;border-radius:999px;font-size:0.80rem;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;gap:4px;white-space:nowrap;transition:background 0.14s,transform 0.12s;}' +
      '.sz-btn:hover{background:rgba(255,255,255,0.24);}' +
      '.sz-btn.active{background:linear-gradient(135deg,#ec4899 0%,#8b5cf6 100%);border-color:transparent;box-shadow:0 4px 12px rgba(236,72,153,0.38);}' +
      '.sz-btn.close{background:#ef4444;border-color:#ef4444;}' +
      '.sz-btn.close:hover{background:#dc2626;}' +
      '.sz-btn.hidden{display:none;}' +
      '.sz-scale-pill{font-size:0.76rem;font-weight:900;color:#e2e8f0;min-width:44px;text-align:center;}' +
      '.sz-viewport{position:relative;flex:1;min-height:0;overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:grab;touch-action:none;}' +
      '.sz-viewport:active{cursor:grabbing;}' +
      '.sz-img{max-width:96vw;max-height:84dvh;width:auto;height:auto;border-radius:12px;box-shadow:0 16px 48px rgba(0,0,0,0.55);transform-origin:center center;will-change:transform;pointer-events:none;display:block;}' +
      '.sz-img.smooth{transition:transform 0.24s cubic-bezier(0.22,1,0.36,1);}' +
      '.sz-hint{position:absolute;left:50%;bottom:max(12px,env(safe-area-inset-bottom,12px));transform:translateX(-50%);padding:5px 12px;border-radius:999px;background:rgba(15,23,42,0.72);color:#e2e8f0;font-size:0.74rem;font-weight:800;white-space:nowrap;pointer-events:none;border:1px solid rgba(255,255,255,0.16);}' +
      '@media (max-width:759px){.sz-bar{padding:7px 8px;padding-top:max(7px,env(safe-area-inset-top,7px));flex-wrap:nowrap;gap:4px;}.sz-bar-group{gap:4px;flex-wrap:nowrap;}.sz-btn{height:30px;padding:0 8px;font-size:0.73rem;}.sz-scale-pill{display:none;}.sz-btn .sz-txt-hide{display:none;}.sz-img{max-width:100vw;max-height:86dvh;border-radius:6px;}}';
    document.head.appendChild(style);
  }

  function initStageZoom() {
    const slot = document.querySelector('.img-stage-slot');
    const frame = document.getElementById('storyStageFrame');
    if (!slot || !frame) return;

    injectStyles();

    // Create subtle corner zoom button
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'stage-zoom-fab';
    fab.setAttribute('aria-label', '放大檢視繪本大圖');
    fab.textContent = '🔍 放大';
    slot.appendChild(fab);

    // Create modal lightbox once
    const modal = document.createElement('div');
    modal.className = 'sz-modal';
    modal.id = 'stageZoomModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', '放大檢視繪本');
    modal.innerHTML =
      '<div class="sz-bar">' +
        '<div class="sz-bar-group">' +
          '<button type="button" class="sz-btn hidden" id="szBoardBtn">📋 白板特寫</button>' +
          '<button type="button" class="sz-btn" id="szFullBtn">🖼️ 完整<span class="sz-txt-hide">大圖</span></button>' +
        '</div>' +
        '<div class="sz-bar-group">' +
          '<button type="button" class="sz-btn" id="szOutBtn" aria-label="縮小">－</button>' +
          '<span class="sz-scale-pill" id="szScalePill">100%</span>' +
          '<button type="button" class="sz-btn" id="szInBtn" aria-label="放大">＋</button>' +
          '<button type="button" class="sz-btn close" id="szCloseBtn" aria-label="關閉放大視窗">✕<span class="sz-txt-hide"> 關閉</span></button>' +
        '</div>' +
      '</div>' +
      '<div class="sz-viewport" id="szViewport">' +
        '<img class="sz-img" id="szImg" src="" alt="" />' +
        '<div class="sz-hint" id="szHint">雙指縮放或拖曳移動・點空白處關閉</div>' +
      '</div>';
    document.body.appendChild(modal);

    const boardBtn = document.getElementById('szBoardBtn');
    const fullBtn = document.getElementById('szFullBtn');
    const outBtn = document.getElementById('szOutBtn');
    const inBtn = document.getElementById('szInBtn');
    const scalePill = document.getElementById('szScalePill');
    const closeBtn = document.getElementById('szCloseBtn');
    const viewport = document.getElementById('szViewport');
    const imgEl = document.getElementById('szImg');

    let scale = 1;
    let tx = 0;
    let ty = 0;
    let currentFocus = null;
    let boardMode = false;

    function clampPan() {
      const vw = viewport.clientWidth || window.innerWidth;
      const vh = viewport.clientHeight || window.innerHeight;
      const iw = (imgEl.clientWidth || vw) * scale;
      const ih = (imgEl.clientHeight || vh) * scale;
      const maxX = Math.max(0, (iw - vw) / 2 + 24);
      const maxY = Math.max(0, (ih - vh) / 2 + 24);
      if (tx > maxX) tx = maxX;
      if (tx < -maxX) tx = -maxX;
      if (ty > maxY) ty = maxY;
      if (ty < -maxY) ty = -maxY;
    }

    function applyTransform(smooth) {
      clampPan();
      imgEl.classList.toggle('smooth', Boolean(smooth));
      imgEl.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) scale(' + scale.toFixed(3) + ')';
      scalePill.textContent = Math.round(scale * 100) + '%';
      boardBtn.classList.toggle('active', Boolean(boardMode && currentFocus));
      fullBtn.classList.toggle('active', !boardMode && scale <= 1.05);
    }

    function setFullView(smooth) {
      boardMode = false;
      scale = 1;
      tx = 0;
      ty = 0;
      applyTransform(smooth);
    }

    function setBoardView(smooth) {
      if (!currentFocus) { setFullView(smooth); return; }
      boardMode = true;
      const isMob = window.innerWidth <= 759;
      scale = isMob ? Math.min(2.6, currentFocus.zoom * 1.12) : currentFocus.zoom;
      const iw = imgEl.clientWidth || Math.min(window.innerWidth * 0.96, 1000);
      const ih = imgEl.clientHeight || (iw * 9 / 16);
      tx = (0.5 - currentFocus.fx) * iw * scale;
      ty = (0.5 - currentFocus.fy) * ih * scale;
      applyTransform(smooth);
    }

    function openZoom() {
      const info = getActiveStageImage();
      if (!info || !info.src) return;
      currentFocus = findBoardFocus(info.src);
      boardBtn.classList.toggle('hidden', !currentFocus);
      imgEl.alt = info.alt;
      imgEl.src = info.src;
      modal.classList.add('open');

      const enter = function () {
        if (currentFocus && window.innerWidth <= 759) {
          setBoardView(false);
        } else {
          setFullView(false);
        }
      };
      if (imgEl.complete && imgEl.naturalWidth > 0) {
        requestAnimationFrame(enter);
      } else {
        imgEl.onload = function () { requestAnimationFrame(enter); };
      }
    }

    function closeZoom() {
      modal.classList.remove('open');
    }

    // Keep FAB label smartly synced when scene changes
    function syncFabLabel() {
      const info = getActiveStageImage();
      const hasBoard = Boolean(info && findBoardFocus(info.src));
      fab.textContent = hasBoard
        ? (window.innerWidth <= 759 ? '🔍 白板' : '🔍 放大白板')
        : (window.innerWidth <= 759 ? '🔍' : '🔍 放大');
    }
    const imgObs = new MutationObserver(syncFabLabel);
    const sImg = document.getElementById('storyImg');
    const sImgA = document.getElementById('storyImgAfter');
    if (sImg) imgObs.observe(sImg, { attributes: true, attributeFilter: ['src', 'class'] });
    if (sImgA) imgObs.observe(sImgA, { attributes: true, attributeFilter: ['src', 'class'] });
    window.addEventListener('resize', syncFabLabel);
    syncFabLabel();

    fab.addEventListener('click', function (e) { e.stopPropagation(); openZoom(); });
    frame.addEventListener('click', function () { openZoom(); });
    boardBtn.addEventListener('click', function () { setBoardView(true); });
    fullBtn.addEventListener('click', function () { setFullView(true); });
    inBtn.addEventListener('click', function () {
      boardMode = false;
      scale = Math.min(3.4, scale + 0.45);
      applyTransform(true);
    });
    outBtn.addEventListener('click', function () {
      boardMode = false;
      scale = Math.max(1, scale - 0.45);
      if (scale <= 1.02) { scale = 1; tx = 0; ty = 0; }
      applyTransform(true);
    });
    closeBtn.addEventListener('click', closeZoom);

    // Mouse wheel zoom
    viewport.addEventListener('wheel', function (e) {
      e.preventDefault();
      boardMode = false;
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      scale = Math.max(1, Math.min(3.4, scale + delta));
      if (scale <= 1.02) { scale = 1; tx = 0; ty = 0; }
      applyTransform(false);
    }, { passive: false });

    // Pointer pan & 2-finger pinch zoom + double-tap toggle
    const activePtrs = new Map();
    let dragStart = null;
    let pinchStart = null;
    let movedDist = 0;
    let lastTapTime = 0;

    viewport.addEventListener('pointerdown', function (e) {
      viewport.setPointerCapture(e.pointerId);
      activePtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      movedDist = 0;
      if (activePtrs.size === 1) {
        dragStart = { x: e.clientX, y: e.clientY, tx: tx, ty: ty };
        pinchStart = null;
      } else if (activePtrs.size === 2) {
        const pts = Array.from(activePtrs.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        pinchStart = { dist: dist, scale: scale };
        dragStart = null;
      }
    });

    viewport.addEventListener('pointermove', function (e) {
      if (!activePtrs.has(e.pointerId)) return;
      activePtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePtrs.size === 2 && pinchStart) {
        const pts = Array.from(activePtrs.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        boardMode = false;
        scale = Math.max(1, Math.min(3.4, pinchStart.scale * (dist / pinchStart.dist)));
        applyTransform(false);
      } else if (activePtrs.size === 1 && dragStart && scale > 1.02) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        movedDist = Math.max(movedDist, Math.hypot(dx, dy));
        tx = dragStart.tx + dx;
        ty = dragStart.ty + dy;
        applyTransform(false);
      }
    });

    function endPtr(e) {
      const wasSingle = activePtrs.size === 1;
      activePtrs.delete(e.pointerId);
      if (activePtrs.size < 2) pinchStart = null;
      if (activePtrs.size === 0) dragStart = null;
      if (wasSingle && movedDist < 8) {
        const now = Date.now();
        if (now - lastTapTime < 280) {
          lastTapTime = 0;
          if (scale > 1.15) setFullView(true);
          else if (currentFocus) setBoardView(true);
          else { scale = 2.0; applyTransform(true); }
        } else {
          lastTapTime = now;
          // Tap dark backdrop outside image at 1x closes lightbox cleanly
          if (scale <= 1.05 && e.target === viewport) {
            const rect = imgEl.getBoundingClientRect();
            const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
            if (!inside) closeZoom();
          }
        }
      }
    }
    viewport.addEventListener('pointerup', endPtr);
    viewport.addEventListener('pointercancel', endPtr);

    // Escape closes zoom without leaking to unit sidebar toggle
    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeZoom();
      }
    }, true);

    global.StoryhouseStageZoom = { open: openZoom, close: closeZoom };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStageZoom);
  } else {
    initStageZoom();
  }
})(window);
