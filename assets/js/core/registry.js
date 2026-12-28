/* ==========================================================================
   Storyhouse Core: IoC Plugin Registries (Layer 1)
   Open/Closed Principle: Core delegates beat rendering & question widgets
   to registered pure strategies. Zero subject-specific branches in core!
   ========================================================================== */
(function (global) {
  'use strict';

  const SH = global.Storyhouse = global.Storyhouse || {};

  function createRegistry(name) {
    const map = Object.create(null);
    return {
      register: function (kind, impl) {
        if (!kind || typeof impl !== 'object') {
          throw new Error('[Storyhouse.' + name + '] Invalid registration for: ' + kind);
        }
        map[kind] = impl;
      },
      get: function (kind) {
        return map[kind] || null;
      },
      has: function (kind) {
        return Boolean(map[kind]);
      },
      list: function () {
        return Object.keys(map);
      }
    };
  }

  SH.beats = createRegistry('beats');
  SH.widgets = createRegistry('widgets');
})(window);
