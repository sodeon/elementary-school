/* ==========================================================================
   Math Subject Plugin: Beat Renderers (Layer 2)
   Registers 'math-translate' (Beat 2: Left Life ━━➔ Right Math) and
   'math-solve' (Beat 3: Row 3 In-Place Solve + Xiaoyu Aha Quote)
   into Storyhouse.beats without modifying core runtime.
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

  /* Shared Taiwan 108 Standard Fraction Formatting Helpers (Layer 2) */
  function fracHtml(n, d) {
    return '<span class="frac"><span class="n">' + n + '</span><span class="d">' + d + '</span></span>';
  }
  function fmtValHtml(w, n, d) {
    if (Number(n) === 0) return '<strong>' + w + '</strong>';
    if (Number(w) === 0) return fracHtml(n, d);
    return '<span class="mixed"><span class="w">' + w + '</span>' + fracHtml(n, d) + '</span>';
  }
  function richFrac(str) {
    return String(str == null ? '' : str)
      .replace(/(\d+)又(\d+)\/(\d+)/g, function (_, w, n, d) { return fmtValHtml(w, n, d); })
      .replace(/(\d+)\/(\d+)/g, function (_, n, d) { return fracHtml(n, d); });
  }
  SH.math = {
    fracHtml: fracHtml,
    fmtValHtml: fmtValHtml,
    richFrac: richFrac
  };

  function renderXiaoyuAha(quote) {
    return '<span class="aha-wrap">' +
      '<img class="aha-av" src="assets/avatar-xiaomei.jpg" alt="小語" />' +
      '<span><strong class="aha-who">小語：</strong>' + quote + '</span>' +
    '</span>';
  }

  function renderUnified(beat, ctx, isSolved) {
    const avatars = ctx.unit.avatars || {};
    const rows = beat.rows || [];
    const tones = ['tone-a', 'tone-b', 'tone-c'];
    const isCheck = Boolean(isSolved && beat.isCheck);

    const rowsHtml = rows.map(function (row, idx) {
      const av = avatars[row.who] || { img: 'assets/avatar-xiaomei.jpg', name: '小語', ring: '#ec4899' };
      const isFinalRow = isSolved && (row.solved || idx === rows.length - 1);
      const solvedRowCls = isFinalRow ? (isCheck ? ' row-check' : ' row-solved') : '';
      const toneCls = solvedRowCls ? '' : (' ' + (row.tone || tones[idx % tones.length]));
      const pillHtml = row.pill ? '<span class="math-calc-pill">' + row.pill + '</span>' : '';
      const lifeContent = row.hideAvatar
        ? '<span>' + row.life + '</span>'
        : '<img class="math-mini-av" style="--av-ring:' + (av.ring || '#ec4899') + '" src="' + av.img + '" alt="' + av.name + '" /><span>' + row.life + '</span>';
      return '<div class="math-align-row' + toneCls + solvedRowCls + '" style="--dly:' + (idx * 65) + 'ms;">' +
        '<div class="math-life-cell">' + lifeContent + '</div>' +
        '<div class="math-conn" aria-hidden="true">' + (row.conn || '━━➔') + '</div>' +
        '<div class="math-expr-cell">' + pillHtml + '<span>' + row.math + '</span></div>' +
      '</div>';
    }).join('');

    const footerHtml = isSolved
      ? '<div class="math-why-strip ' + (isCheck ? 'check-strip' : 'solved-strip') + '">' + renderXiaoyuAha(beat.aha) + '</div>'
      : (beat.why ? '<div class="math-why-strip">' + beat.why + '</div>' : '');

    return '<div class="math-unified-box' + (isSolved ? ' solved-mode' : '') + '">' +
      '<div class="math-bridge-head">' +
        '<span>' + (beat.headTitle || (isSolved ? '🎉 答案回到生活囉！' : '🔄 翻譯成數學：左邊生活線索 ━━➔ 右邊數學眼光')) + '</span>' +
        (beat.headChip ? '<span class="math-bridge-ep">' + beat.headChip + '</span>' : '') +
      '</div>' +
      '<div class="math-align-rows">' + rowsHtml + '</div>' +
      footerHtml +
    '</div>';
  }

  SH.beats.register('math-translate', {
    render: function (beat, ctx) { return renderUnified(beat, ctx, false); }
  });

  SH.beats.register('math-solve', {
    render: function (beat, ctx) { return renderUnified(beat, ctx, true); }
  });
})(window);
