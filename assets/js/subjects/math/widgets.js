/* ==========================================================================
   Math Subject Plugin: Interactive Question Widgets (Layer 2)
   Registers 'math-figure-mcq' (Crisp Inline SVG Geometric Diagram + MCQ)
   into Storyhouse.widgets without modifying core runtime.
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

  SH.widgets.register('math-figure-mcq', {
    render: function (variant, ctx) {
      const colsCls = variant.cols === 1 ? ' cols-1' : (variant.cols === 3 ? ' cols-3' : '');
      const centerCls = variant.center ? ' center' : '';
      const opts = variant.opts || [];

      const figHtml = variant.figureSvg
        ? '<div class="math-fig-card">' +
            '<div class="math-fig-svg-wrap">' + variant.figureSvg + '</div>' +
            (variant.figureCaption ? '<div class="math-fig-cap">' + variant.figureCaption + '</div>' : '') +
          '</div>'
        : '';

      return figHtml + '<div class="wiz-opts' + colsCls + '">' +
        opts.map(function (opt, idx) {
          let cls = 'wiz-opt-btn' + centerCls;
          if (ctx.locked) {
            if (idx === variant.ans) cls += ' ok';
            else if (idx === ctx.picked) cls += ' try';
          } else if (idx === ctx.picked) {
            cls += ' try';
          }
          const prefix = variant.hideLetters ? '' : (String.fromCharCode(65 + idx) + '. ');
          return '<button type="button" class="' + cls + '" data-widget-pick="' + idx + '"' + (ctx.locked ? ' disabled' : '') + '>' +
            prefix + opt +
          '</button>';
        }).join('') +
      '</div>';
    },
    isCorrect: function (variant, picked) {
      return typeof picked === 'number' && picked === variant.ans;
    },
    describeAnswer: function (variant) {
      return String.fromCharCode(65 + variant.ans);
    },
    describePick: function (variant, picked) {
      return (variant.opts && variant.opts[picked]) ? variant.opts[picked] : String(picked);
    }
  });
})(window);
