/* ==========================================================================
   Storyhouse Core: Stage Media & Companion Controller (Layer 1)
   Handles crisp 2D picturebook staging + optional double-buffered zero-flicker
   <video> loops (requestVideoFrameCallback) + dynamic companion focal framing.
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

  const BOARD_DECOR = {
    oak:
      '<svg class="st-board-decor" viewBox="0 0 880 495" preserveAspectRatio="none" aria-hidden="true">' +
        /* Top-right & bottom-left gentle rooftop botanical vines + bunny paw print */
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
        /* Diancie sparkling crystal facets & delicate rose-gold inner corner filigree */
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
        /* Cozy carpenter blueprint: brass corner tack pins + faint bottom wooden ruler ticks + Shiba paw */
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
        /* Starlight Plaza festive pastel bunting flags along top corners + gentle stars */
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
      '</svg>'
  };

  function createStageMedia(opts) {
    const stageFrame = opts.stageFrame;
    const storyImg = opts.storyImg;
    const storyImgAfter = opts.storyImgAfter;
    const stageVids = opts.stageVids || [];
    const compVidMap = opts.compVidMap || {};
    const hasAnyVideo = Boolean(opts.hasAnyVideo);

    let liveAnim = Boolean(opts.liveAnim && hasAnyVideo);
    let activeVidSlot = 0;
    let videoReqToken = 0;
    let lastShownImgUrl = '';
    let renderedScene = -1;
    let renderedBeat = -1;
    let sceneAnimRaf1 = 0;
    let sceneAnimRaf2 = 0;
    let boardLayerEl = null;
    let boardToggleEl = null;
    let boardSceneIdx = -1;
    let boardOverride = null; // null | 'scene' | 'board'
    let lastSyncedSc = null;
    let lastSyncedSceneIdx = -1;
    let lastSyncedBeatIdx = -1;

    function ensureBoardNodes() {
      if (!stageFrame) return;
      if (!boardLayerEl) {
        boardLayerEl = document.createElement('div');
        boardLayerEl.className = 'st-board-layer';
        boardLayerEl.setAttribute('aria-hidden', 'true');
        stageFrame.appendChild(boardLayerEl);
      }
      if (!boardToggleEl) {
        boardToggleEl = document.createElement('button');
        boardToggleEl.type = 'button';
        boardToggleEl.className = 'st-board-toggle';
        boardToggleEl.addEventListener('click', function (e) {
          e.stopPropagation();
          if (!lastSyncedSc || !lastSyncedSc.board) return;
          const currentlyBoard = boardLayerEl && boardLayerEl.classList.contains('active');
          boardOverride = currentlyBoard ? 'scene' : 'board';
          syncScene(lastSyncedSc, lastSyncedSceneIdx, lastSyncedBeatIdx);
          boardToggleEl.blur();
        });
        stageFrame.appendChild(boardToggleEl);
      }
    }

    function hideBoardLayer() {
      if (boardLayerEl) {
        boardLayerEl.classList.remove('active', 'solved');
        boardLayerEl.setAttribute('aria-hidden', 'true');
      }
      if (boardToggleEl) {
        boardToggleEl.classList.remove('show');
      }
    }

    function cleanupVidListeners(v) {
      if (v && v._cleanupReveal) {
        v._cleanupReveal();
        v._cleanupReveal = null;
      }
    }

    function releaseVideoEl(v) {
      if (!v) return;
      cleanupVidListeners(v);
      v.onended = null;
      v.classList.remove('show', 'top-vid');
      try { v.pause(); } catch (e) {}
      if (v.hasAttribute('src') || v.dataset.clip) {
        delete v.dataset.clip;
        v.removeAttribute('src');
        try { v.load(); } catch (e) {}
      }
    }

    function pauseStageVideos(releaseDecoders) {
      videoReqToken++;
      stageVids.forEach(function (v) {
        if (!v) return;
        v.classList.remove('top-vid');
        if (releaseDecoders) {
          releaseVideoEl(v);
        } else {
          cleanupVidListeners(v);
          v.onended = null;
          v.classList.remove('show');
          try { v.pause(); } catch (e) {}
        }
      });
    }

    function warmStandbyClip(slotIdx, clipUrl, loopFlag) {
      const v = stageVids[slotIdx];
      if (!v || !clipUrl) return;
      if (v.dataset.clip === clipUrl) {
        v.loop = Boolean(loopFlag);
        return;
      }
      cleanupVidListeners(v);
      v.onended = null;
      v.classList.remove('show');
      try { v.pause(); } catch (e) {}
      v.dataset.clip = clipUrl;
      v.preload = 'auto';
      v.loop = Boolean(loopFlag);
      v.muted = true;
      v.src = clipUrl;
      try { v.load(); } catch (e) {}
    }

    function playClipInStage(desiredClip, desiredLoop, chainAfterClip, preloadNextClip, hooks) {
      if (!liveAnim || !desiredClip || stageVids.length < 2) {
        pauseStageVideos(true);
        return;
      }
      const curVid = stageVids[activeVidSlot];
      const otherSlot = 1 - activeVidSlot;
      const otherVid = stageVids[otherSlot];

      if (desiredLoop && curVid.dataset.clip === desiredClip && curVid.classList.contains('show') && !curVid.paused) {
        curVid.loop = true;
        curVid.onended = null;
        if (preloadNextClip && preloadNextClip !== desiredClip) {
          warmStandbyClip(otherSlot, preloadNextClip, !preloadNextClip.endsWith('-trans.mp4'));
        }
        return;
      }

      let targetSlot = activeVidSlot;
      if (otherVid.dataset.clip === desiredClip) targetSlot = otherSlot;
      else if (curVid.dataset.clip === desiredClip && !curVid.classList.contains('show')) targetSlot = activeVidSlot;
      else if (curVid.classList.contains('show')) targetSlot = otherSlot;

      activeVidSlot = targetSlot;
      const nextVid = stageVids[targetSlot];
      const prevSlot = 1 - targetSlot;
      const prevVid = stageVids[prevSlot];
      const tok = ++videoReqToken;

      cleanupVidListeners(nextVid);
      nextVid.onended = null;
      nextVid.loop = Boolean(desiredLoop);
      nextVid.muted = true;
      nextVid.classList.add('top-vid');
      if (prevVid && prevVid !== nextVid) prevVid.classList.remove('top-vid');

      if (nextVid.dataset.clip !== desiredClip) {
        nextVid.classList.remove('show');
        nextVid.dataset.clip = desiredClip;
        nextVid.preload = 'auto';
        nextVid.src = desiredClip;
        try { nextVid.load(); } catch (e) {}
      } else if (!desiredLoop && nextVid.currentTime > 0.02) {
        try { nextVid.currentTime = 0; } catch (e) {}
      }

      const reveal = function () {
        if (tok !== videoReqToken || nextVid.paused) return;
        nextVid.classList.add('show');
        requestAnimationFrame(function () {
          if (tok !== videoReqToken) return;
          if (prevVid && prevVid !== nextVid) {
            cleanupVidListeners(prevVid);
            prevVid.classList.remove('show', 'top-vid');
            prevVid.onended = null;
            try { prevVid.pause(); } catch (e) {}
          }
          if (preloadNextClip && preloadNextClip !== desiredClip) {
            warmStandbyClip(prevSlot, preloadNextClip, !preloadNextClip.endsWith('-trans.mp4'));
          }
        });
      };

      if (!desiredLoop && chainAfterClip) {
        nextVid.onended = function () {
          if (tok !== videoReqToken) return;
          if (hooks && typeof hooks.onTransEnded === 'function') hooks.onTransEnded();
          playClipInStage(chainAfterClip, true, null, null);
        };
      }

      let revealed = false;
      let rvfcId = 0;
      const finishReveal = function () {
        if (revealed) return;
        revealed = true;
        cleanupVidListeners(nextVid);
        reveal();
      };
      const waitFirstPaintedFrame = function () {
        if (revealed || tok !== videoReqToken) return;
        if (typeof nextVid.requestVideoFrameCallback === 'function') {
          rvfcId = nextVid.requestVideoFrameCallback(function () {
            rvfcId = 0;
            finishReveal();
          });
        } else {
          requestAnimationFrame(finishReveal);
        }
      };
      const onPlaying = function () { waitFirstPaintedFrame(); };
      nextVid._cleanupReveal = function () {
        nextVid.removeEventListener('playing', onPlaying);
        if (rvfcId && typeof nextVid.cancelVideoFrameCallback === 'function') {
          try { nextVid.cancelVideoFrameCallback(rvfcId); } catch (e) {}
          rvfcId = 0;
        }
      };
      nextVid.addEventListener('playing', onPlaying);

      const p = nextVid.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          if (!nextVid.paused) waitFirstPaintedFrame();
        }).catch(function () {
          cleanupVidListeners(nextVid);
          if (tok === videoReqToken) {
            if (hooks && typeof hooks.onFallback2D === 'function') hooks.onFallback2D();
            pauseStageVideos(false);
          }
        });
      }
    }

    function syncScene(sc, sceneIdx, beatIdx) {
      lastSyncedSc = sc;
      lastSyncedSceneIdx = sceneIdx;
      lastSyncedBeatIdx = beatIdx;

      const beatNum = beatIdx + 1;
      const sceneChanged = (renderedScene !== sceneIdx);
      if (sceneChanged) boardOverride = null;

      const hasBoard = Boolean(sc && sc.board && sc.board.svg);
      const showBoardNow = hasBoard && beatNum >= 2 && (boardOverride !== 'scene');
      const steppedFromBeat2 = (!sceneChanged && renderedBeat === 2 && beatNum === 3);
      const willPlayTransVid = Boolean(liveAnim && !showBoardNow && steppedFromBeat2 && sc.vidTrans);
      const showAfterNow = Boolean(sc.imgAfter && beatNum >= 3 && !willPlayTransVid);
      const nextVisibleUrl = (sc.imgAfter && beatNum >= 3) ? sc.imgAfter : sc.img;
      renderedBeat = beatNum;

      if (sceneChanged) {
        if (liveAnim) pauseStageVideos(false);
        renderedScene = sceneIdx;
        const isSameVisibleImg = (lastShownImgUrl === nextVisibleUrl);
        if (sceneAnimRaf1) cancelAnimationFrame(sceneAnimRaf1);
        if (sceneAnimRaf2) cancelAnimationFrame(sceneAnimRaf2);
        stageFrame.classList.remove('anim-scene-in');

        storyImgAfter.style.transition = 'none';
        storyImg.src = sc.img;
        if (sc.alt) storyImg.alt = sc.alt;
        if (sc.imgAfter) {
          storyImgAfter.src = sc.imgAfter;
          storyImgAfter.style.display = 'block';
          storyImgAfter.classList.toggle('show', showAfterNow);
        } else {
          storyImgAfter.classList.remove('show');
          storyImgAfter.style.display = 'none';
        }
        void storyImgAfter.offsetWidth;
        storyImgAfter.style.transition = '';

        if (!isSameVisibleImg && lastShownImgUrl !== '') {
          sceneAnimRaf1 = requestAnimationFrame(function () {
            sceneAnimRaf2 = requestAnimationFrame(function () {
              stageFrame.classList.add('anim-scene-in');
            });
          });
        }
      } else {
        storyImgAfter.classList.toggle('show', showAfterNow);
      }
      lastShownImgUrl = nextVisibleUrl;

      // Scheme A: Beat-Driven Cinematic Cut to Full-Width Crisp Vector Whiteboard
      if (hasBoard) {
        ensureBoardNodes();
        if (boardSceneIdx !== sceneIdx) {
          boardSceneIdx = sceneIdx;
          const bd = sc.board;
          const guidesHtml = Array.isArray(bd.guides) && bd.guides.length
            ? '<span class="st-board-guides">' + bd.guides.map(function (g) {
                return '<img src="' + g.img + '" alt="' + (g.name || '') + '" title="' + (g.name || '') + '" />';
              }).join('') + '</span>'
            : '';
          const headHtml = (guidesHtml || bd.badge)
            ? '<div class="st-board-head">' + guidesHtml + (bd.badge ? '<span class="st-board-badge">' + bd.badge + '</span>' : '') + '</div>'
            : '';
          const tone = bd.woodTone || 'oak';
          const decorHtml = bd.decor || BOARD_DECOR[tone] || BOARD_DECOR.oak;
          const backdropUrl = bd.backdrop || sc.img || '';
          boardLayerEl.dataset.wood = tone;
          boardLayerEl.classList.remove('solved');
          boardLayerEl.innerHTML =
            (backdropUrl ? '<div class="st-board-backdrop" style="background-image:url(\'' + backdropUrl + '\')" aria-hidden="true"></div>' : '') +
            '<div class="st-board-easel">' +
              '<div class="st-board-surface">' +
                decorHtml +
                headHtml +
                '<div class="st-board-canvas">' + bd.svg + '</div>' +
              '</div>' +
            '</div>';
        }

        if (beatNum >= 2) {
          boardToggleEl.classList.add('show');
          boardToggleEl.textContent = showBoardNow ? '🎨 看全景' : '📐 看大白板';
          boardToggleEl.title = showBoardNow ? '切回繪本全景畫面' : '切回滿版高清教學白板';
        } else {
          boardToggleEl.classList.remove('show');
        }

        if (showBoardNow) {
          boardLayerEl.classList.add('active');
          boardLayerEl.setAttribute('aria-hidden', 'false');
          if (beatNum >= 3) {
            if (steppedFromBeat2 && !boardLayerEl.classList.contains('solved')) {
              requestAnimationFrame(function () {
                if (boardLayerEl && renderedScene === sceneIdx && renderedBeat >= 3) {
                  boardLayerEl.classList.add('solved');
                }
              });
            } else {
              boardLayerEl.classList.add('solved');
            }
          } else {
            boardLayerEl.classList.remove('solved');
          }
          // Pause hidden background video while crisp vector whiteboard owns the stage
          pauseStageVideos(false);
          return;
        } else {
          boardLayerEl.classList.remove('active');
          boardLayerEl.setAttribute('aria-hidden', 'true');
        }
      } else {
        hideBoardLayer();
      }

      if (!liveAnim || !sc.vidBeforeLoop) {
        pauseStageVideos(true);
        return;
      }

      const curVid = stageVids[activeVidSlot];
      if (beatNum <= 2) {
        playClipInStage(sc.vidBeforeLoop, true, null, sc.vidTrans || null);
      } else if (steppedFromBeat2 && sc.vidTrans) {
        playClipInStage(sc.vidTrans, false, sc.vidAfterLoop || sc.vidBeforeLoop, sc.vidAfterLoop || null, {
          onTransEnded: function () {
            if (sc.imgAfter && renderedScene === sceneIdx && renderedBeat >= 3) {
              storyImgAfter.classList.add('show');
            }
          },
          onFallback2D: function () {
            if (sc.imgAfter && renderedScene === sceneIdx && renderedBeat >= 3) {
              storyImgAfter.classList.add('show');
            }
          }
        });
      } else if (sc.vidTrans && curVid.dataset.clip === sc.vidTrans && curVid.classList.contains('show') && !curVid.paused && !curVid.ended) {
        return;
      } else {
        if (sc.imgAfter) storyImgAfter.classList.add('show');
        playClipInStage(sc.vidAfterLoop || sc.vidBeforeLoop, true, null, null);
      }
    }

    function clearSceneState() {
      pauseStageVideos(true);
      hideBoardLayer();
      renderedScene = -1;
      renderedBeat = -1;
      boardSceneIdx = -1;
      boardOverride = null;
    }

    function clearCompanion(cardView) {
      const oldVid = cardView ? cardView.querySelector('video.comp-vid') : null;
      if (oldVid) releaseVideoEl(oldVid);
    }

    function buildCompanionStyle(comp) {
      const pos = comp.pos || 'center center';
      const origin = comp.origin || '50% 42%';
      const scale = comp.scale || '1.28';
      return '--comp-pos:' + pos + ';--comp-origin:' + origin + ';--comp-scale:' + scale + ';';
    }

    function mountCompanionCard(cardView, payload) {
      const comp = payload.companion;
      const compVidUrl = comp.vid || compVidMap[comp.poster] || '';
      const modeTag = (liveAnim && compVidUrl) ? 'vid' : 'img';
      const existingPanel = cardView.querySelector('.wiz-panel');
      const styleStr = buildCompanionStyle(comp);

      if (existingPanel && existingPanel.getAttribute('data-comp-mode') === modeTag) {
        existingPanel.className = 'wiz-panel' + (payload.solved ? ' solved' : '');
        const wrapEl = existingPanel.querySelector('.comp-media-wrap');
        if (wrapEl) wrapEl.setAttribute('style', styleStr);
        const whoEl = existingPanel.querySelector('.comp-who-pill');
        const epEl = existingPanel.querySelector('.comp-ep-tag');
        const lineEl = existingPanel.querySelector('.comp-line');
        const bodyEl = existingPanel.querySelector('.wiz-card-body');
        if (whoEl) whoEl.textContent = comp.who;
        if (epEl) epEl.textContent = comp.ep || '';
        if (lineEl) lineEl.textContent = comp.line;
        if (bodyEl) bodyEl.innerHTML = payload.bodyHtml;
        if (modeTag === 'vid') {
          const v = existingPanel.querySelector('video.comp-vid');
          if (v) {
            if (v.dataset.clip !== compVidUrl) {
              v.dataset.clip = compVidUrl;
              v.poster = comp.poster;
              v.src = compVidUrl;
              try { v.load(); } catch (e) {}
            }
            if (v.paused) {
              const p = v.play();
              if (p && typeof p.catch === 'function') p.catch(function () {});
            }
          }
        } else {
          const im = existingPanel.querySelector('.comp-media-wrap img');
          if (im && im.getAttribute('src') !== comp.poster) {
            im.setAttribute('src', comp.poster);
            im.setAttribute('alt', comp.who);
          }
        }
        return;
      }

      clearCompanion(cardView);
      const mediaHtml = modeTag === 'vid'
        ? '<video class="comp-vid" data-clip="' + compVidUrl + '" src="' + compVidUrl + '" poster="' + comp.poster + '" muted loop playsinline webkit-playsinline autoplay preload="auto" aria-hidden="true"></video>'
        : '<img src="' + comp.poster + '" alt="' + comp.who + '" />';

      cardView.innerHTML =
        '<div class="wiz-panel' + (payload.solved ? ' solved' : '') + '" data-comp-mode="' + modeTag + '">' +
          '<div class="companion-stage">' +
            '<div class="comp-media-wrap" style="' + styleStr + '">' + mediaHtml + '</div>' +
            '<div class="comp-talk">' +
              '<div class="comp-who-row">' +
                '<span class="comp-who-pill">' + comp.who + '</span>' +
                '<span class="comp-ep-tag">' + (comp.ep || '') + '</span>' +
              '</div>' +
              '<p class="comp-line">' + comp.line + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="wiz-card-body">' + payload.bodyHtml + '</div>' +
        '</div>';

      const newVid = cardView.querySelector('video.comp-vid');
      if (newVid && modeTag === 'vid') {
        const p = newVid.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
    }

    function preloadImages(scenes) {
      const idle = global.requestIdleCallback || function (fn) { setTimeout(fn, 250); };
      idle(function () {
        const urls = new Set();
        scenes.forEach(function (s) {
          if (s.img) urls.add(s.img);
          if (s.imgAfter) urls.add(s.imgAfter);
        });
        urls.forEach(function (u) {
          const im = new Image();
          im.decoding = 'async';
          im.src = u;
          if (im.decode) im.decode().catch(function () {});
        });
      });
    }

    return {
      syncScene: syncScene,
      clearSceneState: clearSceneState,
      clearCompanion: clearCompanion,
      mountCompanionCard: mountCompanionCard,
      preloadImages: preloadImages,
      setLiveAnim: function (on) {
        liveAnim = Boolean(on && hasAnyVideo);
        if (!liveAnim) pauseStageVideos(true);
      },
      isLiveAnim: function () { return liveAnim; },
      hasAnyVideo: function () { return hasAnyVideo; }
    };
  }

  SH.createStageMedia = createStageMedia;
})(window);
