/* ==========================================================================
   Storyhouse Core: Built-in Universal Beat & Question Widgets (Layer 1)
   Provides subject-agnostic 'dialogue' beat and 'mcq' question widget.
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

  function escapeHtml(s) {
    return String(s == null ? '' : s);
  }

  /* ---- Universal Beat: 'dialogue' (Big-Avatar Natural Conversation) ---- */
  SH.beats.register('dialogue', {
    render: function (beat, ctx) {
      const avatars = ctx.unit.avatars || {};
      const chats = beat.chats || [];
      const rowsHtml = chats.map(function (c, idx) {
        const av = avatars[c.who] || { name: c.who, img: '', align: 'left' };
        const rightCls = av.align === 'right' ? ' align-right' : '';
        const styleVars = [
          av.ring ? '--sp-ring:' + av.ring : '',
          av.tagBg ? '--sp-tag-bg:' + av.tagBg : '',
          av.tagInk ? '--sp-tag-ink:' + av.tagInk : '',
          av.bubbleBg ? '--sp-bubble-bg:' + av.bubbleBg : '',
          av.bubbleBorder ? '--sp-bubble-border:' + av.bubbleBorder : ''
        ].filter(Boolean).join(';');
        return '<div class="chat-row' + rightCls + '" style="animation-delay:' + (idx * 70) + 'ms;' + styleVars + '">' +
          '<div class="chat-avatar-box">' +
            '<img class="chat-avatar" src="' + av.img + '" alt="' + av.name + '" />' +
            '<span class="chat-name">' + av.name + '</span>' +
          '</div>' +
          '<div class="chat-bubble">' + escapeHtml(c.text) + '</div>' +
        '</div>';
      }).join('');
      return '<div class="chat-card"><div class="chat-list">' + rowsHtml + '</div></div>';
    }
  });

  /* ---- Universal Question Widget: 'mcq' (Multiple-Choice Cards) ---- */
  SH.widgets.register('mcq', {
    render: function (variant, ctx) {
      const colsCls = variant.cols === 1 ? ' cols-1' : (variant.cols === 3 ? ' cols-3' : '');
      const centerCls = variant.center ? ' center' : '';
      const opts = variant.opts || [];
      const passageHtml = variant.passage
        ? '<div class="wiz-passage-card">' +
            (variant.passageTitle ? '<div class="wiz-passage-head"><span>' + variant.passageTitle + '</span></div>' : '') +
            '<div>' + variant.passage + '</div>' +
          '</div>'
        : '';
      const extraHtml = variant.extraHtml || '';

      return passageHtml + extraHtml + '<div class="wiz-opts' + colsCls + '">' +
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
