/* ==========================================================================
   Mandarin Chinese Plugin: Beat Renderers (Layer 2)
   Registers 'zh-lens' (Before ━━➔ After Language Lens) &
   'zh-insight' (Insight Reveal + Counter-Example + Xiaoyu Aha Quote)
   into Storyhouse.beats without modifying core runtime.
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};
  const speech = SH.zh && SH.zh.speech;

  function renderXiaoyuAha(quote) {
    return '<span class="aha-wrap">' +
      '<img class="aha-av" src="assets/avatar-xiaomei.jpg" alt="小語" />' +
      '<span><strong class="aha-who">小語：</strong>' + quote + '</span>' +
    '</span>';
  }

  function renderLensCard(beat, ctx, isInsight) {
    const speakBtn = speech ? speech.renderSpeakBtn(beat.speakText || beat.vividPlain || beat.vivid, '聽聽語氣') : '';
    const toggleBtn = beat.allowToggle !== false
      ? '<button type="button" class="zh-mini-btn" data-zh-toggle-plain="1">🔁 只看原句比一比</button>'
      : '';

    const tagsHtml = Array.isArray(beat.tags) && beat.tags.length
      ? '<div class="zh-tag-strip">' + beat.tags.map(function (t) {
          return '<span class="zh-tech-chip' + (t.warn ? ' warn' : '') + '">' + t.label + '</span>';
        }).join('') + '</div>'
      : '';

    const counterHtml = (isInsight && beat.counterExample)
      ? '<div class="zh-counter-box">' + beat.counterExample + '</div>'
      : '';

    const footerHtml = isInsight
      ? '<div class="zh-aha-strip">' + renderXiaoyuAha(beat.aha) + '</div>'
      : (beat.why ? '<div class="zh-aha-strip">' + beat.why + '</div>' : '');

    return '<div class="zh-lens-box' + (isInsight ? ' insight-mode' : '') + '" data-zh-lens="1">' +
      '<div class="zh-lens-head">' +
        '<span>' + (beat.headTitle || (isInsight ? '✨ 畫面升級成功！看出文字的魔法了嗎？' : '🔎 拉帝歐斯的畫面透視鏡：平淡句 ━━➔ 畫面升級句')) + '</span>' +
        '<span class="zh-head-tools">' + toggleBtn + speakBtn + '</span>' +
      '</div>' +
      '<div class="zh-compare-grid">' +
        '<div class="zh-card-plain">' +
          '<div class="zh-card-label"><span>' + (beat.plainLabel || '⬜ 平淡紀錄版') + '</span></div>' +
          '<p class="zh-card-text">' + beat.plain + '</p>' +
        '</div>' +
        '<div class="zh-arrow-col" aria-hidden="true">━━➔</div>' +
        '<div class="zh-card-vivid">' +
          '<div class="zh-card-label"><span>' + (beat.vividLabel || '🎨 畫面升級版') + '</span></div>' +
          '<p class="zh-card-text">' + beat.vivid + '</p>' +
        '</div>' +
      '</div>' +
      tagsHtml +
      counterHtml +
      footerHtml +
    '</div>';
  }

  function bindLensCard(rootEl) {
    const handler = function (e) {
      const spBtn = e.target.closest('[data-zh-speak]');
      if (spBtn && speech) {
        speech.speak(spBtn.dataset.zhSpeak, spBtn);
        spBtn.blur();
        return;
      }
      const togBtn = e.target.closest('[data-zh-toggle-plain]');
      if (togBtn) {
        const box = rootEl.querySelector('[data-zh-lens]');
        if (box) {
          const showingPlain = box.classList.toggle('show-plain-only');
          togBtn.classList.toggle('active', showingPlain);
          togBtn.textContent = showingPlain ? '✨ 切回升級版對照' : '🔁 只看原句比一比';
        }
        togBtn.blur();
      }
    };
    rootEl.addEventListener('click', handler);
    return function () { rootEl.removeEventListener('click', handler); };
  }

  SH.beats.register('zh-lens', {
    render: function (beat, ctx) { return renderLensCard(beat, ctx, false); },
    bind: bindLensCard
  });

  SH.beats.register('zh-insight', {
    render: function (beat, ctx) { return renderLensCard(beat, ctx, true); },
    bind: bindLensCard
  });
})(window);
