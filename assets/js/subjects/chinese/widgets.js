/* ==========================================================================
   Mandarin Chinese Plugin: Interactive Question Widgets (Layer 2)
   Registers 3 specialized Chinese widgets into Storyhouse.widgets:
     1. 'compare-pick'     - Visual dual/quad card nuance comparison
     2. 'rhetoric-slot'    - Interactive fill-in-the-blank sentence slot chips
     3. 'sentence-bug-tap' - Direct tap-a-token / tap-the-imposter block
   Zero edits required in core runtime!
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};
  const speech = SH.zh && SH.zh.speech;

  function bindSpeechAndPick(rootEl, variant, ctx) {
    const handler = function (e) {
      const spBtn = e.target.closest('[data-zh-speak]');
      if (spBtn && speech) {
        e.stopPropagation();
        speech.speak(spBtn.dataset.zhSpeak, spBtn);
        spBtn.blur();
        return;
      }
      const btn = e.target.closest('[data-widget-pick]');
      if (!btn || btn.disabled) return;
      const raw = btn.dataset.widgetPick;
      ctx.onPick(/^\d+$/.test(raw) ? Number(raw) : raw);
      btn.blur();
    };
    rootEl.addEventListener('click', handler);
    return function () { rootEl.removeEventListener('click', handler); };
  }

  /* ---- Widget 1: 'compare-pick' (視覺化對比挑選卡) ---- */
  SH.widgets.register('compare-pick', {
    render: function (variant, ctx) {
      const cards = variant.cards || [];
      return '<div class="zh-cmp-grid">' +
        cards.map(function (card, idx) {
          let cls = 'zh-cmp-card';
          if (ctx.locked) {
            if (idx === variant.ans) cls += ' ok';
            else if (idx === ctx.picked) cls += ' try';
          } else if (idx === ctx.picked) {
            cls += ' try';
          }
          const letter = String.fromCharCode(65 + idx);
          return '<button type="button" class="' + cls + '" data-widget-pick="' + idx + '"' + (ctx.locked ? ' disabled' : '') + '>' +
            '<span class="zh-cmp-badge">' + (card.badge || ('選項 ' + letter)) + '</span>' +
            '<span class="zh-cmp-quote">' + card.text + '</span>' +
          '</button>';
        }).join('') +
      '</div>';
    },
    bind: bindSpeechAndPick,
    isCorrect: function (variant, picked) {
      return typeof picked === 'number' && picked === variant.ans;
    },
    describeAnswer: function (variant) {
      return String.fromCharCode(65 + variant.ans);
    },
    describePick: function (variant, picked) {
      return (variant.cards && variant.cards[picked]) ? variant.cards[picked].text : String(picked);
    }
  });

  /* ---- Widget 2: 'rhetoric-slot' (修辭／句型空槽拼貼) ---- */
  SH.widgets.register('rhetoric-slot', {
    render: function (variant, ctx) {
      const opts = variant.opts || [];
      const hasPick = typeof ctx.picked === 'number' && opts[ctx.picked];
      const filledText = hasPick
        ? opts[ctx.picked]
        : (variant.blankPlaceholder || '點下方詞卡貼上');
      const blankCls = ctx.locked
        ? (ctx.isCorrect ? 'zh-slot-blank filled-ok' : 'zh-slot-blank filled-try')
        : (hasPick ? 'zh-slot-blank filled-try' : 'zh-slot-blank');

      // Support single or dual slots via '___' marker in template
      const parts = String(variant.template || '').split('___');
      let sentenceHtml = '';
      if (parts.length === 2) {
        sentenceHtml = parts[0] + '<span class="' + blankCls + '">' + filledText + '</span>' + parts[1];
      } else if (parts.length === 3 && hasPick && opts[ctx.picked].indexOf('……') >= 0) {
        const pair = opts[ctx.picked].split('……');
        sentenceHtml = parts[0] + '<span class="' + blankCls + '">' + pair[0] + '</span>' + parts[1] + '<span class="' + blankCls + '">' + pair[1] + '</span>' + parts[2];
      } else if (parts.length === 3) {
        sentenceHtml = parts[0] + '<span class="' + blankCls + '">（　）</span>' + parts[1] + '<span class="' + blankCls + '">（　）</span>' + parts[2];
      } else {
        sentenceHtml = variant.template || '';
      }

      const fullReadText = ctx.locked && variant.fullSpeak ? variant.fullSpeak : '';
      const speakLabel = ctx.isCorrect ? '聽完整句子' : '聽正確唸法';
      const speakHtml = (speech && fullReadText) ? speech.renderSpeakBtn(fullReadText, speakLabel) : '';
      const colsCls = opts.length === 3 ? ' cols-3' : '';

      return '<div class="zh-slot-box">' +
          '<div style="flex:1;">' + sentenceHtml + '</div>' +
          speakHtml +
        '</div>' +
        '<div class="wiz-opts' + colsCls + '">' +
          opts.map(function (opt, idx) {
            let cls = 'wiz-opt-btn center';
            if (ctx.locked) {
              if (idx === variant.ans) cls += ' ok';
              else if (idx === ctx.picked) cls += ' try';
            } else if (idx === ctx.picked) {
              cls += ' try';
            }
            return '<button type="button" class="' + cls + '" data-widget-pick="' + idx + '"' + (ctx.locked ? ' disabled' : '') + '>' +
              String.fromCharCode(65 + idx) + '. ' + opt +
            '</button>';
          }).join('') +
        '</div>';
    },
    bind: bindSpeechAndPick,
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

  /* ---- Widget 3: 'sentence-bug-tap' (點積木抓冗詞／抓假譬喻) ---- */
  SH.widgets.register('sentence-bug-tap', {
    render: function (variant, ctx) {
      const tokens = variant.tokens || [];
      const isVertical = variant.layout === 'vertical';
      const isStrikeMode = Boolean(variant.strikeOnFix);

      const tokensHtml = tokens.map(function (tok, idx) {
        let cls = 'zh-token-btn';
        if (ctx.locked) {
          if (idx === variant.ans) {
            cls += ' ok' + (isStrikeMode ? ' removed-bug' : '');
          } else if (idx === ctx.picked) {
            cls += ' try';
          }
        } else if (idx === ctx.picked) {
          cls += ' try';
        }
        const prefix = isVertical ? (String.fromCharCode(65 + idx) + '. ') : '';
        return '<button type="button" class="' + cls + '" data-widget-pick="' + idx + '"' + (ctx.locked ? ' disabled' : '') + '>' +
          prefix + tok +
        '</button>';
      }).join('');

      const fixedHtml = (ctx.locked && variant.fixedSentence)
        ? '<div class="zh-fixed-preview">✨ 修好後的順暢句子：' + variant.fixedSentence + '</div>'
        : '';

      return '<div class="zh-bug-wrap">' +
        '<div class="zh-bug-instruction">' + (variant.tapPrompt || '👆 直接點出怪怪的那一塊積木：') + '</div>' +
        '<div class="zh-token-grid' + (isVertical ? ' vertical' : '') + '">' + tokensHtml + '</div>' +
        fixedHtml +
      '</div>';
    },
    bind: bindSpeechAndPick,
    isCorrect: function (variant, picked) {
      return typeof picked === 'number' && picked === variant.ans;
    },
    describeAnswer: function (variant) {
      if (variant.layout === 'vertical') return String.fromCharCode(65 + variant.ans);
      return (variant.tokens && variant.tokens[variant.ans]) ? '「' + variant.tokens[variant.ans] + '」' : '';
    },
    describePick: function (variant, picked) {
      return (variant.tokens && variant.tokens[picked]) ? variant.tokens[picked] : String(picked);
    }
  });
})(window);
