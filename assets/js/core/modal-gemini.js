/* ==========================================================================
   Storyhouse Core: Modals (Journal, Lore, Scope) & Ask-Gemini Drawer (Layer 1)
   Purely data-driven from unit manifest. Zero subject hardcoding.
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

  function initModalsAndGemini(config) {
    const unit = config.unit;
    const state = config.state;
    const onPersist = config.onPersist;
    const describeStep = config.describeStep;
    const collectWrongAnswers = config.collectWrongAnswers;
    const onEnsureMobileImmersion = config.onEnsureMobileImmersion;

    const journalModal = document.getElementById('journalModal');
    const skipModal = document.getElementById('skipModal');
    const askDrawer = document.getElementById('askDrawer');

    const partners = (unit.meta && Array.isArray(unit.meta.partners)) ? unit.meta.partners : [];

    // Render Journal & Lore & Skip modals declaratively from unit manifest (supports both entries/logs & scopeNote/skip schemas!)
    if (journalModal && unit.journal) {
      const titleEl = journalModal.querySelector('[data-slot="journal-title"]');
      if (titleEl && unit.journal.title) titleEl.textContent = unit.journal.title;
      const tabLogBtn = journalModal.querySelector('[data-tab="log"]');
      if (tabLogBtn && unit.journal.logTabLabel) tabLogBtn.textContent = unit.journal.logTabLabel;
      const tabLoreBtn = journalModal.querySelector('[data-tab="lore"]');
      if (tabLoreBtn && unit.journal.loreTabLabel) tabLoreBtn.textContent = unit.journal.loreTabLabel;

      const paneLog = document.getElementById('paneLog');
      const logEntries = Array.isArray(unit.journal.entries)
        ? unit.journal.entries
        : (Array.isArray(unit.journal.logs) ? unit.journal.logs : []);
      if (paneLog && logEntries.length) {
        paneLog.innerHTML = '<div class="grid-2">' + logEntries.map(function (e) {
          const tagHtml = e.tag ? '<span class="journal-tag">' + e.tag + '</span>' : '';
          const bodyHtml = e.body || e.text || '';
          return '<div class="journal-card">' +
            tagHtml +
            '<h3>' + (e.title || '') + '</h3>' +
            '<p>' + bodyHtml + '</p>' +
          '</div>';
        }).join('') + '</div>';
      }

      const paneLore = document.getElementById('paneLore');
      const hasLore = Array.isArray(unit.journal.lore) && unit.journal.lore.length > 0;
      const tabsWrap = journalModal.querySelector('.modal-tabs');
      if (tabsWrap && !hasLore) tabsWrap.style.display = 'none';
      if (paneLore && hasLore) {
        paneLore.innerHTML = '<div class="lore-list">' + unit.journal.lore.map(function (item, qi) {
          const fallbackPartner = partners.length ? partners[qi % partners.length] : null;
          const avSrc = item.avatar || (fallbackPartner && fallbackPartner.avatar) || '';
          const whoName = item.who || (fallbackPartner && fallbackPartner.name) || '夥伴';
          const qText = item.q || item.story || item.prompt || '';
          const badgeHtml = item.badge ? '<span class="lore-badge">' + item.badge + '</span>' : '';
          const avHtml = avSrc ? '<img class="lore-av" src="' + avSrc + '" alt="' + whoName + '" />' : '';
          return '<div class="lore-card" data-lore="' + qi + '">' +
            '<div class="lore-head">' +
              avHtml +
              '<div class="lore-head-text">' +
                badgeHtml +
                '<p class="lore-q">' + qText + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="lore-opts">' +
              (item.opts || []).map(function (opt, oi) {
                return '<button type="button" class="lore-opt-btn" data-lore-q="' + qi + '" data-ok="' + (oi === item.ans ? '1' : '0') + '">' + opt + '</button>';
              }).join('') +
            '</div>' +
            '<div class="lore-reply" id="loreReply' + qi + '"></div>' +
          '</div>';
        }).join('') + '</div>';
      }
    }

    const scopeObj = unit.scopeNote || unit.skip;
    if (skipModal && scopeObj) {
      const st = skipModal.querySelector('[data-slot="skip-title"]');
      if (st && scopeObj.title) st.textContent = scopeObj.title;
      const body = document.getElementById('skipModalBody');
      const scopeCards = Array.isArray(scopeObj.cards)
        ? scopeObj.cards
        : (Array.isArray(scopeObj.items) ? scopeObj.items : []);
      if (body && scopeCards.length) {
        const introHtml = scopeObj.intro ? '<p class="skip-intro">' + scopeObj.intro + '</p>' : '';
        body.innerHTML = introHtml + '<div class="grid-3">' + scopeCards.map(function (c) {
          const descHtml = c.body || c.desc || '';
          const noteHtml = c.note ? '<div class="skip-note">' + c.note + '</div>' : '';
          return '<div class="skip-card">' +
            '<h3>' + (c.title || '') + '</h3>' +
            '<p>' + descHtml + '</p>' +
            noteHtml +
          '</div>';
        }).join('') + '</div>';
      }
    }

    function switchJournalTab(tabKey) {
      document.querySelectorAll('.modal-tab-btn').forEach(function (b) {
        const on = b.dataset.tab === tabKey;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      const pLog = document.getElementById('paneLog');
      const pLore = document.getElementById('paneLore');
      if (pLog) pLog.classList.toggle('active', tabKey === 'log');
      if (pLore) pLore.classList.toggle('active', tabKey === 'lore');
    }

    function applyLoreStateUI() {
      const loreItems = (unit.journal && unit.journal.lore) || [];
      document.querySelectorAll('.lore-card').forEach(function (card) {
        const qi = Number(card.dataset.lore);
        const solved = Boolean(state.loreSolved && state.loreSolved[qi]);
        const reply = document.getElementById('loreReply' + qi);
        card.querySelectorAll('.lore-opt-btn').forEach(function (b) {
          b.disabled = solved;
          b.classList.remove('ok', 'try');
          if (solved && b.dataset.ok === '1') b.classList.add('ok');
        });
        if (reply && loreItems[qi]) {
          if (solved) {
            reply.className = 'lore-reply show ok';
            reply.innerHTML = loreItems[qi].okReply || loreItems[qi].ok || '';
          } else {
            reply.className = 'lore-reply';
            reply.textContent = '';
          }
        }
      });
    }

    document.querySelectorAll('.modal-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchJournalTab(btn.dataset.tab);
        btn.blur();
      });
    });

    if (journalModal) {
      journalModal.addEventListener('click', function (e) {
        const btn = e.target.closest('.lore-opt-btn');
        if (!btn || btn.disabled) return;
        const qi = Number(btn.dataset.loreQ);
        const isOk = btn.dataset.ok === '1';
        const card = btn.closest('.lore-card');
        const reply = document.getElementById('loreReply' + qi);
        const loreItem = unit.journal.lore[qi];
        if (!loreItem) return;
        if (isOk) {
          state.loreSolved[qi] = true;
          onPersist();
          card.querySelectorAll('.lore-opt-btn').forEach(function (b) {
            b.disabled = true;
            b.classList.remove('try');
          });
          btn.classList.add('ok');
          reply.className = 'lore-reply show ok';
          reply.innerHTML = loreItem.okReply || loreItem.ok || '';
        } else {
          btn.classList.add('try');
          reply.className = 'lore-reply show try';
          reply.innerHTML = loreItem.tryReply || loreItem.try || '';
        }
        btn.blur();
      });
    }

    function openModal(id, tab) {
      if (askDrawer) askDrawer.classList.remove('open');
      const el = document.getElementById(id);
      if (el) el.classList.add('open');
      if (id === 'journalModal' && tab) switchJournalTab(tab);
    }

    function closeAllModals() {
      document.querySelectorAll('.modal-backdrop.open').forEach(function (m) {
        m.classList.remove('open');
      });
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
    }

    const openJournalBtn = document.getElementById('openJournalModalBtn');
    const openSkipBtn = document.getElementById('openSkipModalBtn');
    if (openJournalBtn) {
      openJournalBtn.addEventListener('click', function (e) {
        openModal('journalModal', 'log');
        e.currentTarget.blur();
      });
    }
    if (openSkipBtn) {
      openSkipBtn.addEventListener('click', function (e) {
        openModal('skipModal');
        e.currentTarget.blur();
      });
    }
    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', closeAllModals);
    });
    document.querySelectorAll('.modal-backdrop').forEach(function (bd) {
      bd.addEventListener('click', function (e) {
        if (e.target === bd) closeAllModals();
      });
    });

    // Ask Gemini Drawer
    const askFab = document.getElementById('askFab');
    const askCloseBtn = document.getElementById('askCloseBtn');
    const askInput = document.getElementById('askInput');
    const askToast = document.getElementById('askToast');
    const askFallbackBox = document.getElementById('askFallbackBox');
    const askFallbackText = document.getElementById('askFallbackText');
    const askQuickWrap = document.getElementById('askQuickWrap');

    if (askQuickWrap && unit.gemini && Array.isArray(unit.gemini.quickPrompts)) {
      askQuickWrap.innerHTML = unit.gemini.quickPrompts.map(function (qp) {
        return '<button type="button" class="ask-quick-btn" data-quick="' + qp.prompt.replace(/"/g, '&quot;') + '">' + qp.label + '</button>';
      }).join('');
      askQuickWrap.addEventListener('click', function (e) {
        const b = e.target.closest('.ask-quick-btn');
        if (!b || !askInput) return;
        askInput.value = b.dataset.quick;
        askInput.focus();
      });
    }

    function openAskDrawer() {
      if (onEnsureMobileImmersion) onEnsureMobileImmersion();
      if (askDrawer) {
        askDrawer.classList.add('open');
        if (askInput) askInput.focus();
      }
    }

    if (askFab && askDrawer) {
      askFab.addEventListener('click', function () {
        const wasOpen = askDrawer.classList.contains('open');
        if (onEnsureMobileImmersion) onEnsureMobileImmersion();
        askDrawer.classList.toggle('open', !wasOpen);
        if (!wasOpen && askInput) askInput.focus();
        else askFab.blur();
      });
    }
    if (askCloseBtn && askDrawer) {
      askCloseBtn.addEventListener('click', function () {
        askDrawer.classList.remove('open');
        askCloseBtn.blur();
      });
    }

    function buildGeminiPrompt() {
      const g = unit.gemini || {};
      const userQ = (askInput && askInput.value || '').trim() || g.defaultQuestion || '請用生活例子再幫我講一次這個單元的重點！';
      const lines = [
        '【角色設定】' + (g.persona || '你是一位親切有耐心的台灣國小四年級老師，正在陪 10 歲的小語一起學習。'),
        '【教學原則】' + (g.guidelines || '嚴格遵守台灣 108 課綱國小四年級範圍，不超綱，一步一步溫柔引導。'),
        '【目前單元】' + (g.unitLabel || unit.meta.title)
      ];
      const incLab = document.getElementById('askIncLab');
      if (incLab && incLab.checked && describeStep) {
        lines.push('【目前看到的畫面】' + describeStep());
      }
      const incWrong = document.getElementById('askIncWrong');
      if (incWrong && incWrong.checked && collectWrongAnswers) {
        const wrongs = collectWrongAnswers();
        if (wrongs.length > 0) {
          lines.push('【剛剛答錯的練習題】');
          wrongs.forEach(function (w) { lines.push('- ' + w); });
        }
      }
      lines.push('【小語想問的問題】' + userQ);
      return lines.join('\n');
    }

    function copySafe(text, openAfter) {
      const finish = function (ok) {
        if (askToast) {
          askToast.classList.add('show');
          if (ok) {
            askToast.textContent = openAfter
              ? '✅ 已複製提問！正在為你打開 Gemini，進去直接貼上（⌘V / Ctrl+V）就行囉～'
              : '✅ 已複製提問！可以貼到 Gemini 提問囉～';
            if (askFallbackBox) askFallbackBox.classList.remove('show');
          } else {
            askToast.textContent = '📋 瀏覽器限制自動複製，請直接複製下方框框內的文字喔～';
            if (askFallbackText) askFallbackText.value = text;
            if (askFallbackBox) askFallbackBox.classList.add('show');
            if (askFallbackText) askFallbackText.select();
          }
        }
        if (openAfter) global.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { finish(true); }).catch(function () {
          try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            finish(ok);
          } catch (e) { finish(false); }
        });
      } else {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(ta);
          finish(ok);
        } catch (e) { finish(false); }
      }
    }

    const sendBtn = document.getElementById('askSendBtn');
    const copyBtn = document.getElementById('askCopyBtn');
    if (sendBtn) sendBtn.addEventListener('click', function () { copySafe(buildGeminiPrompt(), true); });
    if (copyBtn) copyBtn.addEventListener('click', function () { copySafe(buildGeminiPrompt(), false); });

    applyLoreStateUI();

    return {
      openModal: openModal,
      closeAllModals: closeAllModals,
      openAskDrawer: openAskDrawer,
      applyLoreStateUI: applyLoreStateUI
    };
  }

  SH.initModalsAndGemini = initModalsAndGemini;
})(window);
