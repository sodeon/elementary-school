/* ==========================================================================
   Mandarin Chinese Plugin: Offline zh-TW Speech Utility (Layer 2)
   Optional audio-tone preview using browser built-in Web Speech API.
   Zero API key, zero network dependency; hides cleanly when unsupported.
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};
  SH.zh = SH.zh || {};

  function isSupported() {
    return Boolean(global.speechSynthesis && typeof global.SpeechSynthesisUtterance === 'function');
  }

  function pickTwVoice() {
    if (!isSupported()) return null;
    const voices = global.speechSynthesis.getVoices() || [];
    return voices.find(function (v) { return /zh[-_]TW/i.test(v.lang); })
      || voices.find(function (v) { return /^zh/i.test(v.lang); })
      || null;
  }

  function speak(text, btnEl) {
    if (!isSupported() || !text) return;
    const synth = global.speechSynthesis;
    try {
      if (btnEl && btnEl.classList.contains('speaking')) {
        synth.cancel();
        btnEl.classList.remove('speaking');
        return;
      }
      synth.cancel();
      document.querySelectorAll('.zh-mini-btn.speaking').forEach(function (b) {
        b.classList.remove('speaking');
      });
      const utt = new global.SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, ''));
      utt.lang = 'zh-TW';
      utt.rate = 0.96;
      const v = pickTwVoice();
      if (v) utt.voice = v;
      if (btnEl) btnEl.classList.add('speaking');
      const done = function () {
        if (btnEl) btnEl.classList.remove('speaking');
      };
      utt.onend = done;
      utt.onerror = done;
      synth.speak(utt);
    } catch (e) {}
  }

  function renderSpeakBtn(text, label) {
    if (!isSupported() || !text) return '';
    const safe = String(text).replace(/"/g, '&quot;');
    return '<button type="button" class="zh-mini-btn" data-zh-speak="' + safe + '" aria-label="聽聽看語氣">🔊 ' + (label || '聽聽語氣') + '</button>';
  }

  SH.zh.speech = {
    isSupported: isSupported,
    speak: speak,
    renderSpeakBtn: renderSpeakBtn
  };
})(window);
