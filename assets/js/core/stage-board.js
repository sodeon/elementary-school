/* ==========================================================================
   Storyhouse Core: Scheme A Full-Width Crisp Vector Whiteboard Engine
   Shared by stage-media.js (modular units) & math-4a-charts-boards.js.
   ========================================================================== */
(function (global) {
  'use strict';

  const DECOR = {
    oak:
      '<svg class="st-board-decor" viewBox="0 0 880 495" preserveAspectRatio="none" aria-hidden="true">' +
        '<g opacity="0.22" fill="none" stroke="var(--bd-mint)" stroke-width="3" stroke-linecap="round">' +
          '<path d="M24,470 Q58,448 92,462 M40,460 Q46,436 62,438 M64,458 Q74,438 88,444"/>' +
          '<path d="M856,470 Q822,448 788,462 M840,460 Q834,436 818,438 M816,458 Q806,438 792,444"/>' +
        '</g>' +
        '<g transform="translate(816,406) rotate(-14)" fill="var(--bd-rose)" opacity="0.16">' +
          '<ellipse cx="18" cy="22" rx="9" ry="7"/><circle cx="8" cy="11" r="3.8"/><circle cx="17" cy="7" r="3.8"/><circle cx="26" cy="10" r="3.8"/><circle cx="31" cy="18" r="3.4"/>' +
        '</g>' +
        '<g transform="translate(26,410) rotate(12)" fill="var(--bd-amber)" opacity="0.18">' +
          '<circle cx="14" cy="14" r="5"/><circle cx="24" cy="10" r="4"/><circle cx="22" cy="20" r="4"/><circle cx="10" cy="22" r="4"/><circle cx="16" cy="16" r="3" fill="#fff"/>' +
        '</g>' +
      '</svg>',
    rose:
      '<svg class="st-board-decor" viewBox="0 0 880 495" preserveAspectRatio="none" aria-hidden="true">' +
        '<g fill="var(--bd-rose)" opacity="0.15">' +
          '<polygon points="36,440 52,418 68,440 52,468"/>' +
          '<polygon points="62,456 72,442 82,456 72,474" opacity="0.7"/>' +
          '<polygon points="844,438 828,414 812,438 828,468"/>' +
          '<polygon points="816,456 806,442 796,456 806,474" opacity="0.7"/>' +
        '</g>' +
        '<g fill="var(--bd-amber)" opacity="0.26">' +
          '<path d="M52,392 L55,400 L63,403 L55,406 L52,414 L49,406 L41,403 L49,400 Z"/>' +
          '<path d="M826,388 L829,396 L837,399 L829,402 L826,410 L823,402 L815,399 L823,396 Z"/>' +
          '<path d="M778,446 L780,452 L786,454 L780,456 L778,462 L776,456 L770,454 L776,452 Z"/>' +
        '</g>' +
        '<rect x="14" y="14" width="852" height="467" rx="14" fill="none" stroke="var(--bd-rose)" stroke-width="1.6" stroke-dasharray="6,6" opacity="0.22"/>' +
      '</svg>',
    workshop:
      '<svg class="st-board-decor" viewBox="0 0 880 495" preserveAspectRatio="none" aria-hidden="true">' +
        '<g fill="var(--bd-amber)" opacity="0.45">' +
          '<circle cx="22" cy="22" r="5"/><circle cx="858" cy="22" r="5"/><circle cx="22" cy="473" r="5"/><circle cx="858" cy="473" r="5"/>' +
        '</g>' +
        '<g stroke="var(--bd-amber)" stroke-width="2" opacity="0.24">' +
          '<line x1="60" y1="486" x2="820" y2="486"/>' +
          '<line x1="80" y1="486" x2="80" y2="474"/><line x1="120" y1="486" x2="120" y2="479"/><line x1="160" y1="486" x2="160" y2="474"/><line x1="200" y1="486" x2="200" y2="479"/>' +
          '<line x1="240" y1="486" x2="240" y2="474"/><line x1="280" y1="486" x2="280" y2="479"/><line x1="320" y1="486" x2="320" y2="474"/><line x1="360" y1="486" x2="360" y2="479"/>' +
          '<line x1="400" y1="486" x2="400" y2="474"/><line x1="440" y1="486" x2="440" y2="479"/><line x1="480" y1="486" x2="480" y2="474"/><line x1="520" y1="486" x2="520" y2="479"/>' +
          '<line x1="560" y1="486" x2="560" y2="474"/><line x1="600" y1="486" x2="600" y2="479"/><line x1="640" y1="486" x2="640" y2="474"/><line x1="680" y1="486" x2="680" y2="479"/>' +
          '<line x1="720" y1="486" x2="720" y2="474"/><line x1="760" y1="486" x2="760" y2="479"/><line x1="800" y1="486" x2="800" y2="474"/>' +
        '</g>' +
        '<g transform="translate(812,412) rotate(-10)" fill="var(--bd-amber)" opacity="0.18">' +
          '<ellipse cx="18" cy="22" rx="9" ry="7"/><circle cx="8" cy="11" r="3.8"/><circle cx="17" cy="7" r="3.8"/><circle cx="26" cy="10" r="3.8"/><circle cx="31" cy="18" r="3.4"/>' +
        '</g>' +
      '</svg>',
    sky:
      '<svg class="st-board-decor" viewBox="0 0 880 495" preserveAspectRatio="none" aria-hidden="true">' +
        '<g opacity="0.28">' +
          '<path d="M0,36 Q95,72 195,12" fill="none" stroke="var(--bd-sky)" stroke-width="2"/>' +
          '<polygon points="18,41 44,47 26,68" fill="var(--bd-rose)"/>' +
          '<polygon points="56,48 84,48 70,71" fill="var(--bd-amber)"/>' +
          '<polygon points="96,46 122,40 113,65" fill="var(--bd-mint)"/>' +
          '<polygon points="134,36 158,26 153,51" fill="var(--bd-sky)"/>' +
          '<path d="M880,36 Q785,72 685,12" fill="none" stroke="var(--bd-sky)" stroke-width="2"/>' +
          '<polygon points="862,41 836,47 854,68" fill="var(--bd-sky)"/>' +
          '<polygon points="824,48 796,48 810,71" fill="var(--bd-rose)"/>' +
          '<polygon points="784,46 758,40 767,65" fill="var(--bd-amber)"/>' +
          '<polygon points="746,36 722,26 727,51" fill="var(--bd-mint)"/>' +
        '</g>' +
        '<g fill="var(--bd-amber)" opacity="0.28">' +
          '<path d="M46,432 L49,441 L58,444 L49,447 L46,456 L43,447 L34,444 L43,441 Z"/>' +
          '<path d="M834,430 L837,439 L846,442 L837,445 L834,454 L831,445 L822,442 L831,439 Z"/>' +
        '</g>' +
      '</svg>',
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

  function registerDecor(map) {
    if (!map) return;
    Object.keys(map).forEach(function (k) { DECOR[k] = map[k]; });
  }

  function createController(stageFrame) {
    let layerEl = null;
    let toggleEl = null;
    let renderedIdx = -1;
    let override = null; // null | 'scene' | 'board'
    let lastOpts = null;

    function ensureNodes() {
      if (!stageFrame) return;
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
          if (!lastOpts || !lastOpts.board) return;
          const currentlyBoard = layerEl && layerEl.classList.contains('active');
          override = currentlyBoard ? 'scene' : 'board';
          if (typeof lastOpts.onToggle === 'function') {
            lastOpts.onToggle(override);
          } else {
            sync(lastOpts);
          }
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
    }

    function reset() {
      hide();
      renderedIdx = -1;
      override = null;
      lastOpts = null;
    }

    function willShow(board, beatNum, sceneChanged) {
      if (sceneChanged) override = null;
      return Boolean(board && board.svg && beatNum >= 2 && override !== 'scene');
    }

    function sync(opts) {
      const board = opts && opts.board;
      const sceneIdx = opts ? opts.sceneIdx : -1;
      const beatNum = opts ? opts.beatNum : 1;
      const steppedFromBeat2 = Boolean(opts && opts.steppedFromBeat2);
      const defaultTone = (opts && opts.defaultTone) || 'oak';
      const toggleTitleBoard = (opts && opts.toggleTitleBoard) || '切回滿版高清教學白板';

      if (!stageFrame || !board || !board.svg) {
        hide();
        return false;
      }

      const sceneChanged = renderedIdx !== sceneIdx;
      if (sceneChanged) override = null;
      lastOpts = opts;
      ensureNodes();

      if (sceneChanged) {
        renderedIdx = sceneIdx;
        const guidesHtml = Array.isArray(board.guides) && board.guides.length
          ? '<span class="st-board-guides">' + board.guides.map(function (g) {
              return '<img src="' + g.img + '" alt="' + (g.name || '') + '" title="' + (g.name || '') + '" />';
            }).join('') + '</span>'
          : '';
        const headHtml = (guidesHtml || board.badge)
          ? '<div class="st-board-head">' + guidesHtml + (board.badge ? '<span class="st-board-badge">' + board.badge + '</span>' : '') + '</div>'
          : '';
        const tone = board.woodTone || defaultTone;
        const decorHtml = board.decor || DECOR[tone] || DECOR.oak;
        const backdropUrl = board.backdrop || (opts && opts.backdropUrl) || '';
        layerEl.dataset.wood = tone;
        layerEl.classList.remove('solved');
        layerEl.innerHTML =
          (backdropUrl ? '<div class="st-board-backdrop" style="background-image:url(\'' + backdropUrl + '\')" aria-hidden="true"></div>' : '') +
          '<div class="st-board-easel">' +
            '<div class="st-board-surface">' +
              decorHtml +
              headHtml +
              '<div class="st-board-canvas">' + board.svg + '</div>' +
            '</div>' +
          '</div>';
      }

      const showBoardNow = beatNum >= 2 && override !== 'scene';
      if (beatNum >= 2) {
        toggleEl.classList.add('show');
        toggleEl.textContent = showBoardNow ? '🎨 看全景' : '📐 看大白板';
        toggleEl.title = showBoardNow ? '切回繪本全景畫面' : toggleTitleBoard;
      } else {
        toggleEl.classList.remove('show');
      }

      if (showBoardNow) {
        layerEl.classList.add('active');
        layerEl.setAttribute('aria-hidden', 'false');
        if (beatNum >= 3) {
          if (steppedFromBeat2 && !layerEl.classList.contains('solved')) {
            requestAnimationFrame(function () {
              if (layerEl && lastOpts && lastOpts.sceneIdx === sceneIdx && lastOpts.beatNum >= 3) {
                layerEl.classList.add('solved');
              }
            });
          } else {
            layerEl.classList.add('solved');
          }
        } else {
          layerEl.classList.remove('solved');
        }
        if (typeof opts.onActive === 'function') opts.onActive();
        return true;
      } else {
        layerEl.classList.remove('active');
        layerEl.setAttribute('aria-hidden', 'true');
        if (typeof opts.onHidden === 'function') opts.onHidden();
        return false;
      }
    }

    return { sync: sync, hide: hide, reset: reset, willShow: willShow };
  }

  global.StoryhouseStageBoard = {
    DECOR: DECOR,
    registerDecor: registerDecor,
    createController: createController
  };
})(window);
