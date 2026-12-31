/* ==========================================================================
   Storyhouse Core: Stage Media & Companion Controller (Layer 1)
   Handles crisp 2D picturebook staging + optional double-buffered zero-flicker
   <video> loops (requestVideoFrameCallback) + dynamic companion focal framing.
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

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
          boardLayerEl.dataset.wood = bd.woodTone || 'oak';
          boardLayerEl.classList.remove('solved');
          boardLayerEl.innerHTML =
            '<div class="st-board-surface">' +
              headHtml +
              '<div class="st-board-canvas">' + bd.svg + '</div>' +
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
