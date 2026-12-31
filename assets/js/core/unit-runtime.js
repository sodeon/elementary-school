/* ==========================================================================
   Storyhouse Core: Subject-Agnostic Unit Wizard Runtime (Layer 1)
   Drives Story Scenes -> Warmups -> Quiz Gate -> Quiz (with Variants Retry)
   -> Summary + Permanent Codex Unlock.
   Zero subject conditionals! All rendering delegates to Storyhouse.beats
   and Storyhouse.widgets registries.
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

  function buildStepIndex(scenes) {
    const steps = [];
    scenes.forEach(function (sc, sIdx) {
      const beats = sc.beats || [];
      beats.forEach(function (_, bIdx) {
        steps.push({ kind: 'story', sceneIdx: sIdx, beatIdx: bIdx, beatCount: beats.length });
      });
    });
    return steps;
  }

  function renderHintBlock(key, hintText, isOpen) {
    if (!hintText) return '';
    return '<div class="wiz-hint-row">' +
      '<button type="button" class="hint-toggle-btn" data-hint-key="' + key + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
        (isOpen ? '🙈 收起小提示' : '💡 卡住了？點我看小提示') +
      '</button>' +
      '<div class="wiz-hint-box' + (isOpen ? ' show' : '') + '" data-hint-box="' + key + '">💡 <strong>小提示：</strong>' + hintText + '</div>' +
    '</div>';
  }

  function boot(unit) {
    const scenes = unit.scenes || [];
    const warmups = unit.warmups || [];
    const quiz = unit.quiz || [];
    const storySteps = buildStepIndex(scenes);

    const TOTAL_STORY_STEPS = storySteps.length;
    const WARMUP_START = TOTAL_STORY_STEPS;
    const QUIZ_GATE_STEP = WARMUP_START + warmups.length;
    const QUIZ_START_STEP = QUIZ_GATE_STEP + 1;
    const QUIZ_END_STEP = QUIZ_START_STEP + quiz.length;

    // 1. Theme & Persistent Store
    const themeCtrl = SH.storage.initThemeSync(
      document.getElementById('themeToggleBtn'),
      unit.meta.themeColor
    );

    const defaultUnitState = {
      schemaVer: unit.meta.schemaVer || 0,
      scenesVisited: [],
      storyScenesSeen: 0,
      storyTotal: scenes.length,
      storyFinished: false,
      stages: warmups.map(function () { return false; }),
      stagesDone: 0,
      stagesTotal: warmups.length,
      loreSolved: ((unit.journal && unit.journal.lore) || []).map(function () { return false; }),
      partnerUnlocked: false,
      quizVer: unit.meta.quizVer || 1,
      quizPicks: {},
      quizVariants: {},
      quizRetried: {},
      quizAnswered: 0,
      quizScore: 0,
      quizTotal: quiz.length
    };

    const store = SH.storage.createUnitStore(unit.meta.unitKey, defaultUnitState, quiz.length);
    const state = store.state;
    if (!Array.isArray(state.scenesVisited)) state.scenesVisited = [];
    if (!Array.isArray(state.stages) || state.stages.length !== warmups.length) {
      state.stages = warmups.map(function () { return false; });
    }
    const loreLen = ((unit.journal && unit.journal.lore) || []).length;
    if (!Array.isArray(state.loreSolved) || state.loreSolved.length !== loreLen) {
      state.loreSolved = Array.from({ length: loreLen }, function () { return false; });
    }
    if (!state.quizPicks || typeof state.quizPicks !== 'object') state.quizPicks = {};
    if (!state.quizVariants || typeof state.quizVariants !== 'object') state.quizVariants = {};
    if (!state.quizRetried || typeof state.quizRetried !== 'object') state.quizRetried = {};

    // 2. DOM References
    const railNav = document.getElementById('railNav');
    const storyView = document.getElementById('storyView');
    const storyStageBox = document.getElementById('storyStageBox');
    const wizardCardView = document.getElementById('wizardCardView');
    const wizPrevBtn = document.getElementById('wizPrevBtn');
    const wizNextBtn = document.getElementById('wizNextBtn');
    const beatDotsEl = document.getElementById('beatDots');
    const kbdHint = document.getElementById('kbdHint');
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const liveAnimToggleBtn = document.getElementById('liveAnimToggleBtn');

    // Populate Sidebar Header & Nav Declaratively
    const epChipEl = document.getElementById('unitEpChip');
    const titleEl = document.getElementById('unitTitle');
    const subEl = document.getElementById('unitSubtitle');
    if (epChipEl) epChipEl.textContent = unit.meta.epChip;
    if (titleEl) titleEl.textContent = unit.meta.title;
    if (subEl) subEl.textContent = unit.meta.subtitle;

    const firstStepOfScene = [];
    scenes.forEach(function (_, sIdx) {
      firstStepOfScene[sIdx] = storySteps.findIndex(function (st) { return st.sceneIdx === sIdx; });
    });

    if (railNav) {
      const sceneButtons = scenes.map(function (sc, idx) {
        return '<button type="button" class="rail-item' + (idx === 0 ? ' active' : '') + '" data-step="story-' + idx + '"><span>' + sc.navLabel + '</span></button>';
      }).join('');
      railNav.innerHTML =
        sceneButtons +
        '<div class="rail-group-label" style="margin-top:4px;">動手試試看</div>' +
        '<button type="button" class="rail-item" data-step="warmup-0"><span>✨ 暖身挑戰（' + warmups.length + ' 題）</span><span class="rail-check" id="railWarmupStatus">0/' + warmups.length + '</span></button>' +
        '<button type="button" class="rail-item" data-step="quiz-gate"><span>' + (unit.meta.quizNavLabel || '🌟 單元任務') + '（' + quiz.length + ' 題）</span><span class="rail-check" id="railQuizStatus">0/' + quiz.length + '</span></button>';
    }
    const railItems = Array.from(document.querySelectorAll('.rail-item'));

    // 3. Stage Media Controller
    const hasAnyVideo = scenes.some(function (s) { return Boolean(s.vidBeforeLoop); });
    const media = SH.createStageMedia({
      stageFrame: document.getElementById('storyStageFrame'),
      storyImg: document.getElementById('storyImg'),
      storyImgAfter: document.getElementById('storyImgAfter'),
      stageVids: [document.getElementById('stageVidA'), document.getElementById('stageVidB')],
      compVidMap: unit.compVidMap || {},
      hasAnyVideo: hasAnyVideo,
      liveAnim: typeof themeCtrl.prefs.liveAnim === 'boolean' ? themeCtrl.prefs.liveAnim : true
    });
    if (liveAnimToggleBtn) {
      if (!hasAnyVideo) {
        liveAnimToggleBtn.classList.add('hidden');
      } else {
        const updateLiveUI = function () {
          liveAnimToggleBtn.textContent = media.isLiveAnim() ? '🖼️ 改看靜態圖片' : '✨ 開啟微動繪本';
        };
        updateLiveUI();
        liveAnimToggleBtn.addEventListener('click', function () {
          const next = !media.isLiveAnim();
          media.setLiveAnim(next);
          themeCtrl.prefs.liveAnim = next;
          themeCtrl.savePrefs();
          updateLiveUI();
          const panel = wizardCardView.querySelector('.wiz-panel');
          if (panel) panel.removeAttribute('data-comp-mode');
          renderWizard();
          liveAnimToggleBtn.blur();
        });
      }
    }
    media.preloadImages(scenes);

    // 4. Quiz Variant & Scoring Helpers
    function getActiveQuizVariant(item) {
      const idx = state.quizVariants[item.id] || 0;
      if (idx === 0 || !Array.isArray(item.variants) || !item.variants.length) {
        return Object.assign({}, item, { _vIdx: 0 });
      }
      const v = item.variants[(idx - 1) % item.variants.length];
      return Object.assign({}, item, v, {
        id: item.id,
        widget: v.widget || item.widget,
        tier: item.tier,
        advIdx: item.advIdx,
        comp: Object.assign({}, item.comp, v.comp || {}),
        _vIdx: idx
      });
    }

    function getWidgetFor(item) {
      return SH.widgets.get(item.widget || 'mcq') || SH.widgets.get('mcq');
    }

    function getQuizStats() {
      let ansCount = 0;
      let score = 0;
      quiz.forEach(function (q) {
        const cur = getActiveQuizVariant(q);
        const picked = state.quizPicks[q.id];
        if (picked !== undefined && picked !== null) {
          ansCount++;
          const w = getWidgetFor(cur);
          if (w && w.isCorrect(cur, picked)) score++;
        }
      });
      return { ansCount: ansCount, score: score };
    }

    function updateRailBadges() {
      const wDone = state.stages.filter(Boolean).length;
      const wEl = document.getElementById('railWarmupStatus');
      if (wEl) wEl.textContent = wDone === warmups.length ? '✅ ' + wDone + '/' + warmups.length : wDone + '/' + warmups.length;
      const stats = getQuizStats();
      const qEl = document.getElementById('railQuizStatus');
      if (qEl) qEl.textContent = stats.ansCount === quiz.length ? '🏆 ' + stats.score + '/' + quiz.length : stats.ansCount + '/' + quiz.length;
    }

    function persistUnit() {
      state.stagesDone = state.stages.filter(Boolean).length;
      state.stagesTotal = warmups.length;
      const stats = getQuizStats();
      state.quizAnswered = stats.ansCount;
      state.quizScore = stats.score;
      state.quizTotal = quiz.length;
      store.syncPermanentCodex(stats.ansCount, stats.score);
      store.save();
      updateRailBadges();
    }

    // 5. Runtime Transient State
    let wizStep = 0;
    let immersion = false;
    let hintOpenMap = {};
    let warmupLastTry = {};
    let warmupStepADone = {};
    let warmupSubLastTry = {};
    let quizStreak = 0;
    let activeCleanup = null;

    function runCleanup() {
      if (typeof activeCleanup === 'function') {
        try { activeCleanup(); } catch (e) {}
      }
      activeCleanup = null;
    }

    function setImmersion(on) {
      immersion = Boolean(on);
      document.body.classList.toggle('immersion', immersion);
      if (immersion) {
        const drawer = document.getElementById('askDrawer');
        if (drawer) drawer.classList.remove('open');
      }
      if (menuToggleBtn) {
        menuToggleBtn.classList.toggle('is-open', !immersion);
        menuToggleBtn.setAttribute('aria-expanded', String(!immersion));
        menuToggleBtn.setAttribute('aria-label', immersion ? '打開側邊選單' : '收合側邊選單');
      }
      kbdHint.textContent = immersion ? '⌨️ ← / → 切換・Tab 開選單' : '⌨️ 按 → 看故事・Tab 收選單';
    }

    function renderDots(count, currentIndex) {
      beatDotsEl.innerHTML = Array.from({ length: count }, function (_, i) {
        const cls = i === currentIndex ? 'beat-dot on' : (i < currentIndex ? 'beat-dot done' : 'beat-dot');
        return '<span class="' + cls + '"></span>';
      }).join('');
    }

    function syncRailActive() {
      let activeKey = 'story-0';
      if (wizStep < TOTAL_STORY_STEPS) {
        activeKey = 'story-' + storySteps[wizStep].sceneIdx;
      } else if (wizStep < QUIZ_GATE_STEP) {
        activeKey = 'warmup-0';
      } else {
        activeKey = 'quiz-gate';
      }
      railItems.forEach(function (btn) {
        btn.classList.toggle('active', btn.dataset.step === activeKey);
      });
    }

    // 6. Modals & Ask-Gemini Drawer
    const modalCtrl = SH.initModalsAndGemini({
      unit: unit,
      state: state,
      onPersist: persistUnit,
      onEnsureMobileImmersion: function () {
        if (global.innerWidth <= 759 && !immersion) setImmersion(true);
      },
      describeStep: function () {
        if (wizStep < TOTAL_STORY_STEPS) {
          const st = storySteps[wizStep];
          return scenes[st.sceneIdx].title + '（第 ' + (st.beatIdx + 1) + ' / ' + st.beatCount + ' 步）';
        }
        if (wizStep < QUIZ_GATE_STEP) {
          return '暖身挑戰 第 ' + (wizStep - WARMUP_START + 1) + ' / ' + warmups.length + ' 題';
        }
        if (wizStep === QUIZ_GATE_STEP) return '完成繪本與暖身，準備進入任務關卡';
        if (wizStep < QUIZ_END_STEP) {
          return (unit.meta.quizTitle || '單元任務') + ' 第 ' + (wizStep - QUIZ_START_STEP + 1) + ' / ' + quiz.length + ' 關';
        }
        return '完成本話挑戰成績頁';
      },
      collectWrongAnswers: function () {
        const wrongs = [];
        quiz.forEach(function (q) {
          const cur = getActiveQuizVariant(q);
          const picked = state.quizPicks[q.id];
          if (picked === undefined || picked === null) return;
          const w = getWidgetFor(cur);
          if (w && !w.isCorrect(cur, picked)) {
            const plainQ = String(cur.q || '').replace(/<[^>]+>/g, '');
            const pickDesc = w.describePick ? w.describePick(cur, picked) : String(picked);
            wrongs.push(plainQ + '（小語選了：' + pickDesc + '）');
          }
        });
        return wrongs;
      }
    });

    // 7. Story Step Renderer (delegates 100% to Storyhouse.beats registry)
    function renderStoryStep(stepInfo) {
      runCleanup();
      if (!wizardCardView.classList.contains('hidden')) {
        media.clearCompanion(wizardCardView);
        wizardCardView.innerHTML = '';
      }
      storyView.classList.remove('hidden');
      wizardCardView.classList.add('hidden');

      const sc = scenes[stepInfo.sceneIdx];
      const beat = sc.beats[stepInfo.beatIdx];
      media.syncScene(sc, stepInfo.sceneIdx, stepInfo.beatIdx);

      const renderer = SH.beats.get(beat.kind);
      if (renderer) {
        const ctx = {
          unit: unit,
          scene: sc,
          sceneIdx: stepInfo.sceneIdx,
          sceneCount: scenes.length,
          beatIdx: stepInfo.beatIdx,
          beatCount: stepInfo.beatCount
        };
        storyStageBox.innerHTML = renderer.render(beat, ctx);
        if (typeof renderer.bind === 'function') {
          activeCleanup = renderer.bind(storyStageBox, beat, ctx) || null;
        }
      } else {
        storyStageBox.innerHTML = '<div class="chat-card">找不到對應的舞台渲染器：' + beat.kind + '</div>';
      }

      wizPrevBtn.disabled = (wizStep === 0);
      wizPrevBtn.textContent = '◀ 上一步';
      renderDots(stepInfo.beatCount, stepInfo.beatIdx);
      wizNextBtn.classList.remove('soft-skip');

      const isLastBeat = stepInfo.beatIdx === stepInfo.beatCount - 1;
      const isLastScene = stepInfo.sceneIdx === scenes.length - 1;
      wizNextBtn.classList.toggle('done', isLastBeat);
      if (beat.nextLabel) {
        wizNextBtn.textContent = beat.nextLabel;
      } else if (!isLastBeat) {
        wizNextBtn.textContent = '下一步 (→) ▶';
      } else if (!isLastScene) {
        wizNextBtn.textContent = '✅ 懂了！按 → 去下一站 ▶';
      } else {
        wizNextBtn.textContent = '✅ ' + scenes.length + ' 站全破！按 → 玩小暖身 ▶';
      }

      if (global.StoryhousePartyCameo && typeof global.StoryhousePartyCameo.maybeStoryCheer === 'function') {
        const myStep = wizStep;
        setTimeout(function () {
          if (wizStep === myStep && global.StoryhousePartyCameo) {
            global.StoryhousePartyCameo.maybeStoryCheer(stepInfo.sceneIdx, stepInfo.beatIdx, stepInfo.beatCount);
          }
        }, 420);
      }
    }

    // 8. Warmup Slide Renderer (supports both single-step & declarative two-step chained warmups!)
    function renderWarmupSlide(wIdx) {
      runCleanup();
      media.clearSceneState();
      storyView.classList.add('hidden');
      wizardCardView.classList.remove('hidden');

      const item = warmups[wIdx];
      const sub = item.substep || null;
      const solved = Boolean(state.stages[wIdx]);
      const stepADone = solved || Boolean(sub && warmupStepADone[wIdx]);
      const lastTry = warmupLastTry[wIdx];
      const hasTriedWrong = !stepADone && lastTry !== undefined && lastTry !== null;
      const subLastTry = warmupSubLastTry[wIdx];
      const hasSubTriedWrong = Boolean(sub && stepADone && !solved && subLastTry !== undefined && subLastTry !== null);
      const widget = getWidgetFor(item);
      const subWidget = sub ? getWidgetFor(sub) : null;
      const hintKey = 'w-' + wIdx;

      const compLine = solved
        ? item.comp.ok
        : (sub && stepADone
            ? (hasSubTriedWrong && sub.compTry ? sub.compTry : (sub.compAsk || item.comp.ask))
            : (hasTriedWrong ? item.comp.try : item.comp.ask));
      const comp = Object.assign({}, item.comp, {
        line: compLine,
        poster: (sub && stepADone && sub.compPoster) ? sub.compPoster : item.comp.poster,
        vid: (sub && stepADone && sub.compVid) ? sub.compVid : item.comp.vid
      });

      const widgetCtx = {
        qid: 'warmup-' + wIdx,
        locked: stepADone,
        picked: stepADone ? item.ans : (hasTriedWrong ? lastTry : null),
        isCorrect: stepADone,
        mode: 'warmup'
      };

      const tryMsg = hasTriedWrong
        ? ((item.tryHints && item.tryHints[lastTry]) || item.tryFallback || '💭 再看一次畫面和語氣喔，試試看另一個！')
        : '';

      let substepHtml = '';
      let subCtx = null;
      if (sub && subWidget) {
        subCtx = {
          qid: 'warmup-' + wIdx + '-b',
          locked: solved,
          picked: solved ? sub.ans : (hasSubTriedWrong ? subLastTry : null),
          isCorrect: solved,
          mode: 'warmup'
        };
        const subTryMsg = hasSubTriedWrong
          ? ((sub.tryHints && sub.tryHints[subLastTry]) || sub.tryFallback || '💭 再看清楚條件喔，試試看另一個！')
          : '';
        substepHtml =
          '<div class="wiz-substep' + (stepADone ? ' show' : '') + '">' +
            '<p class="wiz-prompt" style="margin-bottom:8px;">' + sub.q + '</p>' +
            (stepADone && !solved && sub.hint ? renderHintBlock(hintKey + '-b', sub.hint, Boolean(hintOpenMap[hintKey + '-b'])) : '') +
            '<div class="wiz-widget-slot" data-substep-slot="1">' + subWidget.render(sub, subCtx) + '</div>' +
            '<div class="wiz-fb ' + (solved ? 'show ok' : (hasSubTriedWrong ? 'show try' : '')) + '">' +
              (solved ? sub.okExp : subTryMsg) +
            '</div>' +
          '</div>';
      }

      const helperBtnHtml = item.helperBtn
        ? '<div class="wiz-helper-row"><button type="button" class="ghost-btn" data-open-modal="' + item.helperBtn.modal + '"' + (item.helperBtn.tab ? (' data-open-tab="' + item.helperBtn.tab + '"') : '') + '>' + item.helperBtn.label + '</button></div>'
        : (wIdx === warmups.length - 1
            ? '<div class="wiz-helper-row"><button type="button" class="ghost-btn" data-open-modal="journalModal">📖 翻開' + ((unit.journal && unit.journal.shortLabel) || '冒險手札') + '</button></div>'
            : '');

      const bodyHtml =
        '<span class="wiz-kicker">' + (item.kicker || ('✨ 小暖身 ' + (wIdx + 1) + ' / ' + warmups.length + '（不計分）')) + '</span>' +
        '<p class="wiz-prompt"' + (sub ? ' style="margin-bottom:8px;"' : '') + '>' + item.q + '</p>' +
        (!stepADone ? renderHintBlock(hintKey, item.hint, Boolean(hintOpenMap[hintKey])) : '') +
        '<div class="wiz-widget-slot" data-widget-slot="1">' + widget.render(item, widgetCtx) + '</div>' +
        '<div class="wiz-fb ' + (stepADone ? 'show ok' : (hasTriedWrong ? 'show try' : '')) + '">' +
          (stepADone ? item.okExp : tryMsg) +
        '</div>' +
        substepHtml +
        helperBtnHtml;

      media.mountCompanionCard(wizardCardView, { solved: solved, companion: comp, bodyHtml: bodyHtml });

      const cleanups = [];
      const slotEl = wizardCardView.querySelector('[data-widget-slot]');
      if (slotEl) {
        const onPick = function (val) {
          if (stepADone) return;
          if (widget.isCorrect(item, val)) {
            if (sub) {
              warmupStepADone[wIdx] = true;
            } else {
              state.stages[wIdx] = true;
              persistUnit();
            }
            delete warmupLastTry[wIdx];
            hintOpenMap[hintKey] = false;
          } else {
            warmupLastTry[wIdx] = val;
          }
          renderWarmupSlide(wIdx);
        };
        if (typeof widget.bind === 'function') {
          const fn = widget.bind(slotEl, item, Object.assign({}, widgetCtx, { onPick: onPick }));
          if (typeof fn === 'function') cleanups.push(fn);
        } else {
          const handler = function (e) {
            const btn = e.target.closest('[data-widget-pick]');
            if (!btn || btn.disabled) return;
            const raw = btn.dataset.widgetPick;
            onPick(/^\d+$/.test(raw) ? Number(raw) : raw);
            btn.blur();
          };
          slotEl.addEventListener('click', handler);
          cleanups.push(function () { slotEl.removeEventListener('click', handler); });
        }
      }

      const subSlotEl = sub ? wizardCardView.querySelector('[data-substep-slot]') : null;
      if (sub && subWidget && subSlotEl && stepADone) {
        const onSubPick = function (val) {
          if (solved) return;
          if (subWidget.isCorrect(sub, val)) {
            state.stages[wIdx] = true;
            delete warmupSubLastTry[wIdx];
            hintOpenMap[hintKey + '-b'] = false;
            persistUnit();
          } else {
            warmupSubLastTry[wIdx] = val;
          }
          renderWarmupSlide(wIdx);
        };
        if (typeof subWidget.bind === 'function') {
          const fnB = subWidget.bind(subSlotEl, sub, Object.assign({}, subCtx, { onPick: onSubPick }));
          if (typeof fnB === 'function') cleanups.push(fnB);
        } else {
          const handlerB = function (e) {
            const btn = e.target.closest('[data-widget-pick]');
            if (!btn || btn.disabled) return;
            const raw = btn.dataset.widgetPick;
            onSubPick(/^\d+$/.test(raw) ? Number(raw) : raw);
            btn.blur();
          };
          subSlotEl.addEventListener('click', handlerB);
          cleanups.push(function () { subSlotEl.removeEventListener('click', handlerB); });
        }
      }
      if (cleanups.length) {
        activeCleanup = function () { cleanups.forEach(function (fn) { try { fn(); } catch (e) {} }); };
      }

      wizPrevBtn.disabled = false;
      wizPrevBtn.textContent = '◀ 上一步';
      renderDots(warmups.length, wIdx);
      wizNextBtn.classList.toggle('done', solved);
      wizNextBtn.classList.toggle('soft-skip', !solved);
      wizNextBtn.textContent = solved
        ? (wIdx < warmups.length - 1 ? '🎉 下一題小暖身 (→) ▶' : '🎉 完成小暖身 (→) ▶')
        : '先跳過這題 (→) ▶';
    }

    // 9. Quiz Gate
    function renderQuizGate() {
      runCleanup();
      media.clearSceneState();
      storyView.classList.add('hidden');
      wizardCardView.classList.remove('hidden');

      const stats = getQuizStats();
      const gate = unit.gate || {};
      const bodyHtml =
        '<span class="wiz-kicker">' + (gate.kicker || '🎉 故事全部看完囉！') + '</span>' +
        '<h2 class="wiz-title">' + (gate.title || '準備好出發挑戰了嗎？') + '</h2>' +
        '<p class="wiz-prompt" style="margin-bottom:8px;">' +
          (gate.prompt || ('接下來共有 ' + quiz.length + ' 關任務，卡住可點小提示，答錯也能換個情境再挑戰！')) +
          (stats.ansCount > 0
            ? '<br /><span style="color:var(--primary);font-size:0.92rem;">📌 目前紀錄：已完成 ' + stats.ansCount + ' / ' + quiz.length + ' 關，答對 ' + stats.score + ' 關</span>'
            : '') +
        '</p>' +
        (global.StoryhousePartyCameo ? global.StoryhousePartyCameo.renderSquadStrip('gate') : '') +
        '<div class="gate-actions">' +
          '<button type="button" class="next-btn" id="startQuizBtn">' + (gate.startLabel || ('🚀 開始 ' + quiz.length + ' 關任務 (→) ▶')) + '</button>' +
          '<button type="button" class="action-pill" id="gateOpenLoreBtn">⚡ 先玩冒險手札＆秘密任務</button>' +
          '<button type="button" class="ghost-btn" id="gateAskBtn">💬 還有點模糊？問 Gemini 老師</button>' +
        '</div>';

      media.mountCompanionCard(wizardCardView, {
        solved: false,
        companion: gate.comp || { who: '💜 小語', ep: unit.meta.epChip, poster: scenes[0].img, line: '準備好一起挑戰了嗎？' },
        bodyHtml: bodyHtml
      });

      wizPrevBtn.disabled = false;
      wizPrevBtn.textContent = '◀ 回小暖身';
      renderDots(1, 0);
      wizNextBtn.classList.remove('done', 'soft-skip');
      wizNextBtn.textContent = gate.nextLabel || ('開始 ' + quiz.length + ' 關任務 (→) ▶');
    }

    // 10. Quiz Slide Renderer (delegates 100% to Storyhouse.widgets registry)
    function renderQuizSlide(qIdx) {
      runCleanup();
      media.clearSceneState();
      storyView.classList.add('hidden');
      wizardCardView.classList.remove('hidden');

      const baseItem = quiz[qIdx];
      const item = getActiveQuizVariant(baseItem);
      const widget = getWidgetFor(item);
      const picked = state.quizPicks[item.id];
      const answered = (picked !== undefined && picked !== null);
      const isCorrect = answered && widget.isCorrect(item, picked);
      const wasRetried = Boolean(state.quizRetried && state.quizRetried[item.id]);
      const isAdv = item.tier === 'adv';
      const c = item.comp;
      const retryWord = unit.meta.retryWord || '換個情境';

      const ansLabel = widget.describeAnswer ? widget.describeAnswer(item) : '';
      const fbLead = isCorrect
        ? (wasRetried ? '🌟 ' + retryWord + '挑戰成功！完全摸透囉！' : '🎉 答對了！')
        : ('💭 差一點點！' + (ansLabel ? ('正確答案是 ' + ansLabel + '。') : ''));

      const retryHtml = (answered && !isCorrect)
        ? '<div class="quiz-retry-row">' +
            '<button type="button" class="retry-fresh-btn" data-retry-qid="' + item.id + '">🔄 ' + retryWord + '再挑戰一次！</button>' +
            '<button type="button" class="retry-next-btn" data-retry-next="1">▶ ' + (qIdx < quiz.length - 1 ? '先看下一關' : '先看本次成績') + '</button>' +
          '</div>'
        : '';

      const widgetCtx = {
        qid: item.id,
        locked: answered,
        picked: picked,
        isCorrect: isCorrect,
        mode: 'quiz'
      };

      const bodyHtml =
        '<div class="wiz-kicker-row">' +
          '<span class="wiz-kicker">' + (unit.meta.quizTitle || '🌟 單元任務') + ' 第 ' + (qIdx + 1) + ' / ' + quiz.length + ' 關</span>' +
          (isAdv ? '<span class="wiz-kicker adv">⚡ 進階挑戰 ' + item.advIdx + '/3</span>' : '') +
          (item._vIdx > 0
            ? (isCorrect
                ? '<span class="wiz-kicker retry-tag">🌟 ' + retryWord + '已破解</span>'
                : '<span class="wiz-kicker retry-tag">🔄 ' + retryWord + '挑戰中</span>')
            : '') +
        '</div>' +
        '<p class="wiz-prompt">' + item.q + '</p>' +
        (!answered ? renderHintBlock(item.id, item.hint, Boolean(hintOpenMap[item.id])) : '') +
        '<div class="wiz-widget-slot" data-widget-slot="1">' + widget.render(item, widgetCtx) + '</div>' +
        '<div class="wiz-fb ' + (answered ? ('show ' + (isCorrect ? 'ok' : 'try')) : '') + '">' +
          (answered ? (fbLead + item.exp) : '') +
          retryHtml +
        '</div>';

      media.mountCompanionCard(wizardCardView, {
        solved: isCorrect,
        companion: Object.assign({}, c, {
          line: !answered ? c.ask : (isCorrect ? c.ok : c.try)
        }),
        bodyHtml: bodyHtml
      });

      const slotEl = wizardCardView.querySelector('[data-widget-slot]');
      if (slotEl) {
        const onPick = function (val) {
          if (answered) return;
          state.quizPicks[item.id] = val;
          hintOpenMap[item.id] = false;
          const gotRight = Boolean(widget.isCorrect(item, val));
          if (gotRight) {
            quizStreak++;
          } else {
            quizStreak = 0;
          }
          persistUnit();
          renderWizard();
          if (gotRight && global.StoryhousePartyCameo) {
            const cheerCtx = { qIdx: qIdx, total: quiz.length, streak: quizStreak, isAdv: isAdv, wasRetried: wasRetried };
            const cheerReason = wasRetried ? 'comeback' : (isAdv ? 'adv' : (quizStreak >= 2 ? 'streak' : ''));
            if (cheerReason) {
              if (typeof global.StoryhousePartyCameo.maybeQuizCheer === 'function') {
                global.StoryhousePartyCameo.maybeQuizCheer(cheerReason, cheerCtx);
              } else {
                global.StoryhousePartyCameo.cheer(cheerReason);
              }
            }
          }
        };
        if (typeof widget.bind === 'function') {
          activeCleanup = widget.bind(slotEl, item, Object.assign({}, widgetCtx, { onPick: onPick })) || null;
        } else {
          const handler = function (e) {
            const btn = e.target.closest('[data-widget-pick]');
            if (!btn || btn.disabled) return;
            const raw = btn.dataset.widgetPick;
            onPick(/^\d+$/.test(raw) ? Number(raw) : raw);
            btn.blur();
          };
          slotEl.addEventListener('click', handler);
          activeCleanup = function () { slotEl.removeEventListener('click', handler); };
        }
      }

      wizPrevBtn.disabled = false;
      wizPrevBtn.textContent = qIdx === 0 ? '◀ 回準備頁' : '◀ 上一關';
      renderDots(quiz.length, qIdx);
      wizNextBtn.classList.toggle('done', answered);
      wizNextBtn.classList.toggle('soft-skip', !answered);
      wizNextBtn.textContent = answered
        ? (qIdx < quiz.length - 1 ? '🎉 下一關 (→) ▶' : '🏆 看本次成績 (→) ▶')
        : '先跳過這關 (→) ▶';
    }

    // 11. Summary Page
    function renderQuizSummary() {
      runCleanup();
      media.clearSceneState();
      storyView.classList.add('hidden');
      wizardCardView.classList.remove('hidden');

      const stats = getQuizStats();
      const allDone = stats.ansCount >= quiz.length || Boolean(state.partnerUnlocked);
      const remain = Math.max(0, quiz.length - stats.ansCount);
      const wrongIdx = quiz.findIndex(function (q) {
        const cur = getActiveQuizVariant(q);
        const picked = state.quizPicks[q.id];
        if (picked === undefined || picked === null) return false;
        const w = getWidgetFor(cur);
        return w && !w.isCorrect(cur, picked);
      });

      const sum = unit.summary || {};
      const partners = unit.meta.partners || [];
      const namesBold = partners.map(function (p) { return '<strong>' + p.name + '</strong>'; }).join('、');
      const retryWord = unit.meta.retryWord || '換個情境';

      const headline = stats.score === quiz.length
        ? '🏆 太強了！' + stats.score + ' / ' + quiz.length + ' 關全部過關！'
        : (stats.ansCount === 0
            ? '🌟 還沒作答喔，完成全部 ' + quiz.length + ' 關就能收服夥伴！'
            : '🌟 已完成 ' + stats.ansCount + ' / ' + quiz.length + ' 關，答對 ' + stats.score + ' 關！');

      const bodyHtml =
        '<span class="wiz-kicker">' + (allDone ? (sum.doneKicker || '🎊 本話全部完成！') : ('🔒 還差 ' + remain + ' 關就能點亮寶可夢圖鑑')) + '</span>' +
        '<h2 class="wiz-title">' + headline + '</h2>' +
        '<div class="unlock-strip">' +
          '<span class="unlock-avs">' +
            partners.map(function (p) {
              return '<img src="' + p.avatar + '" alt="' + p.name + '" style="' + (allDone ? '' : 'filter:grayscale(0.8);opacity:0.65;') + '" />';
            }).join('') +
          '</span>' +
          '<span>' + (allDone
            ? '🌟 已點亮星光寶可夢圖鑑：' + namesBold + '！'
            : '🔒 做完本話全部 ' + quiz.length + ' 關問題（還剩 <strong>' + remain + '</strong> 關），即可點亮 ' + namesBold + '！') +
          '</span>' +
        '</div>' +
        (allDone && global.StoryhousePartyCameo ? global.StoryhousePartyCameo.renderSquadStrip('summary') : '') +
        (sum.nextTeaser ? '<div class="next-ep-box">' + sum.nextTeaser + '</div>' : '') +
        '<div class="gate-actions">' +
          (allDone
            ? '<a class="next-btn done" href="index.html" style="text-decoration:none;display:inline-flex;align-items:center;">🌟 回故事屋看寶可夢圖鑑 ▶</a>'
            : '<button type="button" class="next-btn" id="summaryJumpUnansweredBtn">✏️ 去完成剩下的 ' + remain + ' 關點亮夥伴 ▶</button>') +
          (wrongIdx >= 0 ? '<button type="button" class="retry-fresh-btn" id="summaryRetryWrongBtn">🔄 把答錯的關卡' + retryWord + '再挑戰！</button>' : '') +
          '<button type="button" class="action-pill" id="summaryRestartStoryBtn">🔁 重看本話故事</button>' +
          '<button type="button" class="action-pill" id="summaryResetQuizBtn">🔄 重新挑戰 ' + quiz.length + ' 關</button>' +
          '<button type="button" class="ghost-btn" id="summaryLoreBtn">⚡ 玩寶可夢秘密任務</button>' +
          (allDone ? '' : '<a class="back-link" href="index.html" style="padding:8px 14px;font-size:0.86rem;">🏠 先回故事屋</a>') +
        '</div>';

      media.mountCompanionCard(wizardCardView, {
        solved: stats.score === quiz.length,
        companion: Object.assign({}, sum.comp || {}, {
          ep: allDone ? (sum.doneEp || unit.meta.epChip) : ('還差 ' + remain + ' 關即可收服點亮'),
          line: allDone ? (sum.doneLine || '恭喜全數完成！') : (sum.remainLine ? sum.remainLine(remain) : ('再完成剩下的 ' + remain + ' 關就能點亮圖鑑囉！'))
        }),
        bodyHtml: bodyHtml
      });

      wizPrevBtn.disabled = false;
      wizPrevBtn.textContent = '◀ 回第 ' + quiz.length + ' 關';
      renderDots(1, 0);
      wizNextBtn.classList.remove('soft-skip');
      wizNextBtn.classList.toggle('done', allDone);
      wizNextBtn.textContent = allDone ? '🏠 回故事屋 ▶' : ('✏️ 補完 ' + remain + ' 關 ▶');
    }

    // 12. Progress Tracking & Main Dispatcher
    function recordStoryProgress() {
      if (wizStep < 0 || wizStep >= TOTAL_STORY_STEPS) return;
      const st = storySteps[wizStep];
      let changed = false;
      if (!state.scenesVisited.includes(st.sceneIdx)) {
        state.scenesVisited.push(st.sceneIdx);
        changed = true;
      }
      const seen = state.scenesVisited.length;
      if (state.storyScenesSeen !== seen) { state.storyScenesSeen = seen; changed = true; }
      if (state.storyTotal !== scenes.length) { state.storyTotal = scenes.length; changed = true; }
      if (seen >= scenes.length && st.beatIdx === st.beatCount - 1 && !state.storyFinished) {
        state.storyFinished = true;
        changed = true;
      }
      if (changed) persistUnit();
    }

    let lastRenderedStep = -1;
    function renderWizard() {
      if (global.speechSynthesis && typeof global.speechSynthesis.cancel === 'function') {
        try { global.speechSynthesis.cancel(); } catch (e) {}
      }
      if (wizStep !== lastRenderedStep && global.StoryhousePartyCameo && typeof global.StoryhousePartyCameo.hide === 'function') {
        global.StoryhousePartyCameo.hide();
      }
      lastRenderedStep = wizStep;
      recordStoryProgress();
      syncRailActive();
      if (wizStep < TOTAL_STORY_STEPS) {
        renderStoryStep(storySteps[wizStep]);
      } else if (wizStep < QUIZ_GATE_STEP) {
        renderWarmupSlide(wizStep - WARMUP_START);
      } else if (wizStep === QUIZ_GATE_STEP) {
        renderQuizGate();
      } else if (wizStep < QUIZ_END_STEP) {
        renderQuizSlide(wizStep - QUIZ_START_STEP);
      } else {
        renderQuizSummary();
      }
    }

    function isUnansweredQuestionStep() {
      if (wizStep >= WARMUP_START && wizStep < QUIZ_GATE_STEP) {
        return !state.stages[wizStep - WARMUP_START];
      }
      if (wizStep >= QUIZ_START_STEP && wizStep < QUIZ_END_STEP) {
        const q = quiz[wizStep - QUIZ_START_STEP];
        const p = state.quizPicks[q.id];
        return p === undefined || p === null;
      }
      return false;
    }

    function stepForward(opts) {
      const fromKeyboard = Boolean(opts && opts.fromKeyboard);
      if (fromKeyboard && isUnansweredQuestionStep()) {
        const isWarmup = wizStep >= WARMUP_START && wizStep < QUIZ_GATE_STEP;
        const fbs = wizardCardView.querySelectorAll('.wiz-fb');
        const wIdx = isWarmup ? (wizStep - WARMUP_START) : -1;
        const fb = (isWarmup && warmupStepADone[wIdx] && fbs[1]) ? fbs[1] : fbs[0];
        if (fb && !fb.classList.contains('show')) {
          fb.className = 'wiz-fb show try';
          fb.textContent = isWarmup
            ? '💡 先試著選一個答案，或點下方「先跳過這題」喔！'
            : '💡 先試著選一個答案，或點下方「先跳過這關」喔！';
        }
        return;
      }
      if (!immersion && wizStep < QUIZ_END_STEP) setImmersion(true);

      if (wizStep < QUIZ_END_STEP) {
        wizStep += 1;
        renderWizard();
      } else {
        const stats = getQuizStats();
        const allDone = stats.ansCount >= quiz.length || Boolean(state.partnerUnlocked);
        if (allDone) {
          if (!fromKeyboard) global.location.href = 'index.html';
        } else {
          const missIdx = quiz.findIndex(function (q) {
            const p = state.quizPicks[q.id];
            return p === undefined || p === null;
          });
          wizStep = QUIZ_START_STEP + (missIdx >= 0 ? missIdx : 0);
          renderWizard();
        }
      }
    }

    function stepBackward() {
      if (wizStep > 0) {
        wizStep -= 1;
        renderWizard();
      }
    }

    // 13. Event Wiring
    wizNextBtn.addEventListener('click', function () { stepForward(); wizNextBtn.blur(); });
    wizPrevBtn.addEventListener('click', function () { stepBackward(); wizPrevBtn.blur(); });
    if (menuToggleBtn) {
      menuToggleBtn.addEventListener('click', function () {
        setImmersion(!immersion);
        renderWizard();
        menuToggleBtn.blur();
      });
    }

    railItems.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.dataset.step;
        if (key.startsWith('story-')) {
          const sIdx = Number(key.replace('story-', ''));
          wizStep = firstStepOfScene[sIdx] >= 0 ? firstStepOfScene[sIdx] : 0;
        } else if (key === 'warmup-0') {
          wizStep = WARMUP_START;
        } else if (key === 'quiz-gate') {
          wizStep = QUIZ_GATE_STEP;
        }
        if (global.innerWidth <= 759) setImmersion(true);
        renderWizard();
        btn.blur();
      });
    });

    document.querySelector('.wizard-main').addEventListener('click', function (e) {
      if (global.innerWidth <= 759 && !immersion) {
        e.stopPropagation();
        e.preventDefault();
        setImmersion(true);
      }
    }, true);

    wizardCardView.addEventListener('click', function (e) {
      const hintBtn = e.target.closest('.hint-toggle-btn[data-hint-key]');
      if (hintBtn) {
        const hk = hintBtn.dataset.hintKey;
        const nextOpen = !hintOpenMap[hk];
        hintOpenMap[hk] = nextOpen;
        hintBtn.textContent = nextOpen ? '🙈 收起小提示' : '💡 卡住了？點我看小提示';
        hintBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        const box = wizardCardView.querySelector('[data-hint-box="' + hk + '"]');
        if (box) box.classList.toggle('show', nextOpen);
        hintBtn.blur();
        return;
      }

      const retryBtn = e.target.closest('.retry-fresh-btn[data-retry-qid]');
      if (retryBtn) {
        const qid = retryBtn.dataset.retryQid;
        const item = quiz.find(function (q) { return q.id === qid; });
        const totalV = 1 + ((item && item.variants) ? item.variants.length : 0);
        state.quizVariants[qid] = (((state.quizVariants[qid] || 0) + 1) % totalV);
        delete state.quizPicks[qid];
        state.quizRetried[qid] = true;
        hintOpenMap[qid] = false;
        persistUnit();
        renderWizard();
        return;
      }

      if (e.target.closest('.retry-next-btn[data-retry-next]')) {
        stepForward();
        return;
      }
      if (e.target.closest('#startQuizBtn')) {
        e.target.closest('#startQuizBtn').blur();
        stepForward();
        return;
      }
      if (e.target.closest('#gateOpenLoreBtn, #summaryLoreBtn')) {
        e.target.closest('#gateOpenLoreBtn, #summaryLoreBtn').blur();
        modalCtrl.openModal('journalModal', 'lore');
        return;
      }
      if (e.target.closest('#gateAskBtn')) {
        e.target.closest('#gateAskBtn').blur();
        modalCtrl.openAskDrawer();
        return;
      }
      if (e.target.closest('#summaryJumpUnansweredBtn')) {
        e.target.closest('#summaryJumpUnansweredBtn').blur();
        const missIdx = quiz.findIndex(function (q) {
          const p = state.quizPicks[q.id];
          return p === undefined || p === null;
        });
        wizStep = QUIZ_START_STEP + (missIdx >= 0 ? missIdx : 0);
        renderWizard();
        return;
      }
      if (e.target.closest('#summaryRestartStoryBtn')) {
        e.target.closest('#summaryRestartStoryBtn').blur();
        wizStep = 0;
        setImmersion(true);
        renderWizard();
        return;
      }
      if (e.target.closest('#summaryRetryWrongBtn')) {
        e.target.closest('#summaryRetryWrongBtn').blur();
        const wi = quiz.findIndex(function (q) {
          const cur = getActiveQuizVariant(q);
          const p = state.quizPicks[q.id];
          if (p === undefined || p === null) return false;
          const w = getWidgetFor(cur);
          return w && !w.isCorrect(cur, p);
        });
        if (wi >= 0) {
          const item = quiz[wi];
          const totalV = 1 + (item.variants ? item.variants.length : 0);
          state.quizVariants[item.id] = (((state.quizVariants[item.id] || 0) + 1) % totalV);
          delete state.quizPicks[item.id];
          state.quizRetried[item.id] = true;
          hintOpenMap[item.id] = false;
          persistUnit();
          wizStep = QUIZ_START_STEP + wi;
          renderWizard();
        }
        return;
      }
      if (e.target.closest('#summaryResetQuizBtn')) {
        e.target.closest('#summaryResetQuizBtn').blur();
        state.quizPicks = {};
        state.quizVariants = {};
        state.quizRetried = {};
        hintOpenMap = {};
        persistUnit();
        wizStep = QUIZ_START_STEP;
        renderWizard();
        return;
      }
      const modalTrig = e.target.closest('[data-open-modal]');
      if (modalTrig) {
        modalCtrl.openModal(modalTrig.dataset.openModal, modalTrig.dataset.openTab || 'log');
        modalTrig.blur();
      }
    });

    // Global Keyboard Navigation
    document.addEventListener('keydown', function (e) {
      const drawer = document.getElementById('askDrawer');
      const hasModal = Boolean(document.querySelector('.modal-backdrop.open'));

      if (e.key === 'Escape') {
        if (hasModal) { modalCtrl.closeAllModals(); return; }
        if (drawer && drawer.classList.contains('open')) {
          drawer.classList.remove('open');
          if (document.activeElement && typeof document.activeElement.blur === 'function') document.activeElement.blur();
          return;
        }
        if (immersion) { setImmersion(false); renderWizard(); }
        return;
      }
      if (hasModal || (drawer && drawer.classList.contains('open'))) return;

      const tag = ((e.target && e.target.tagName) || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Tab') {
        e.preventDefault();
        setImmersion(!immersion);
        if (document.activeElement && typeof document.activeElement.blur === 'function') document.activeElement.blur();
        renderWizard();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepForward({ fromKeyboard: true });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepBackward();
      } else if (e.key === ' ' || e.code === 'Space') {
        if (tag === 'button' || tag === 'a') return;
        e.preventDefault();
        stepForward({ fromKeyboard: true });
      }
    });

    // Clear Save (preserves permanent Pokédex unlock!)
    const clearBtn = document.getElementById('clearSaveBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function (e) {
        e.currentTarget.blur();
        if (!global.confirm('確定要重玩這一本故事、把暖身和任務清成全新的嗎？（已收服進圖鑑的夥伴和晴天／星空背景都會保留喔）')) return;
        store.resetPreservingCodex();
        hintOpenMap = {};
        warmupLastTry = {};
        warmupStepADone = {};
        warmupSubLastTry = {};
        wizStep = 0;
        setImmersion(true);
        modalCtrl.applyLoreStateUI();
        updateRailBadges();
        renderWizard();
      });
    }

    // Initial Boot (sidebar closed by default!)
    updateRailBadges();
    setImmersion(true);
    renderWizard();
  }

  SH.boot = boot;
})(window);
