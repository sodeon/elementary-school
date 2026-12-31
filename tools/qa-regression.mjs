#!/usr/bin/env node
/**
 * Offline Multi-Viewport Chrome CDP Regression Suite
 * Verifies all 10 learning units + index.html + pokedex.html + admin/index.html
 * directly over file:// with zero external dependencies.
 *
 * Usage:
 *   node tools/qa-regression.mjs [--mode baseline|post] [--screenshots /tmp/qa-shots]
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE_URL = 'file://' + ROOT;

const args = process.argv.slice(2);
const modeIdx = args.indexOf('--mode');
const MODE = modeIdx >= 0 ? args[modeIdx + 1] : 'post';
const shotIdx = args.indexOf('--screenshots');
const SHOT_DIR = shotIdx >= 0 ? args[shotIdx + 1] : '';
if (SHOT_DIR) fs.mkdirSync(SHOT_DIR, { recursive: true });

const UNITS = [
  { file: 'math-fractions.html', key: 'el_unit_math_fractions_v1', hasBoard: false, modular: true, schemaVer: 2 },
  { file: 'math-fraction-ops.html', key: 'el_unit_math_fraction_ops_v1', hasBoard: false, modular: true, schemaVer: 2 },
  { file: 'math-four-ops.html', key: 'el_unit_math_four_ops_v1', hasBoard: false, modular: true, schemaVer: 2 },
  { file: 'math-decimals.html', key: 'el_unit_math_decimals_v1', hasBoard: false, modular: true, schemaVer: 2 },
  { file: 'math-charts.html', key: 'el_unit_math_charts_v1', hasBoard: true, modular: true, schemaVer: 2 },
  { file: 'math-triangles.html', key: 'el_unit_triangles_v1', hasBoard: true, modular: true },
  { file: 'chinese-rhetoric.html', key: 'el_unit_zh_rhetoric_v1', hasBoard: false, modular: true },
  { file: 'chinese-words.html', key: 'el_unit_zh_words_v1', hasBoard: false, modular: true },
  { file: 'chinese-sentences.html', key: 'el_unit_zh_sentences_v1', hasBoard: false, modular: true },
  { file: 'chinese-reading.html', key: 'el_unit_zh_reading_v1', hasBoard: false, modular: true },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method) {
        const list = this.listeners.get(msg.method) || [];
        for (const fn of list) fn(msg.params);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

async function launchChrome() {
  const port = 19222 + Math.floor(Math.random() * 500);
  const userDataDir = `/tmp/qa-chrome-${Date.now()}-${Math.floor(Math.random() * 9999)}`;
  fs.mkdirSync(userDataDir, { recursive: true });
  const proc = spawn(CHROME, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--enable-webgl',
    '--use-gl=angle',
    '--use-angle=metal',
    '--allow-file-access-from-files',
    'about:blank',
  ], { stdio: 'ignore' });

  let targets = null;
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      targets = await res.json();
      if (Array.isArray(targets) && targets.length) break;
    } catch {}
    await sleep(150);
  }
  if (!targets || !targets.length) {
    proc.kill('SIGKILL');
    throw new Error('Failed to start headless Chrome CDP');
  }
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
  const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Log.enable');

  const cleanup = () => {
    cdp.close();
    try { proc.kill('SIGKILL'); } catch {}
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  };
  return { cdp, cleanup };
}

async function setViewport(cdp, width, height, mobile = false) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
  });
}

async function navigate(cdp, url) {
  let loaded = false;
  const loadPromise = new Promise((resolve) => {
    const handler = () => { loaded = true; resolve(); };
    cdp.on('Page.loadEventFired', handler);
  });
  const curUrl = await evalJs(cdp, 'return window.location.href;').catch(() => '');
  if (curUrl === url) {
    await cdp.send('Page.reload', { ignoreCache: true });
  } else {
    await cdp.send('Page.navigate', { url });
  }
  await Promise.race([loadPromise, sleep(4000)]);
  await sleep(180);
  return loaded;
}

async function evalJs(cdp, expr) {
  const res = await cdp.send('Runtime.evaluate', {
    expression: `(async () => { ${expr} })()`,
    returnByValue: true,
    awaitPromise: true,
  });
  if (res.exceptionDetails) {
    throw new Error('Eval exception: ' + JSON.stringify(res.exceptionDetails.exception?.description || res.exceptionDetails));
  }
  return res.result?.value;
}

async function screenshot(cdp, filename) {
  if (!SHOT_DIR) return;
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(SHOT_DIR, filename), Buffer.from(data, 'base64'));
}

const failures = [];
const metrics = {};

function assert(cond, msg) {
  if (!cond) {
    failures.push(msg);
    console.error(`  ❌ FAIL: ${msg}`);
  }
}

async function verifyUnit(cdp, unit, errBuf) {
  console.log(`\n📘 Unit: ${unit.file}`);
  errBuf.length = 0;

  // 1. Desktop 1280x860 Light
  await setViewport(cdp, 1280, 860, false);
  await navigate(cdp, `${BASE_URL}/${unit.file}`);
  if (unit.schemaVer) {
    // Verify legacy v1 stale save auto-invalidates safely while preserving permanent Pokédex unlocks
    await evalJs(cdp, `
      localStorage.clear();
      localStorage.setItem('el_prefs_v1', JSON.stringify({theme:'light'}));
      localStorage.setItem('el_codex_unlocked_v1', JSON.stringify({ '${unit.key}': { unlocked: true, bestScore: 8, quizTotal: 8 } }));
      localStorage.setItem('${unit.key}', JSON.stringify({ stages: [true, true, true], stagesDone: 3, quizPicks: { q1: 99, stale: 'x' }, quizAnswered: 4, quizScore: 4 }));
    `);
    await navigate(cdp, `${BASE_URL}/${unit.file}`);
    const inv = await evalJs(cdp, `
      const st = JSON.parse(localStorage.getItem('${unit.key}') || '{}');
      const cx = JSON.parse(localStorage.getItem('el_codex_unlocked_v1') || '{}');
      return { schemaVer: st.schemaVer, picks: Object.keys(st.quizPicks || {}).length, stagesDone: st.stagesDone, unlocked: Boolean(st.partnerUnlocked && cx['${unit.key}']?.unlocked) };
    `);
    assert(inv.schemaVer === unit.schemaVer && inv.picks === 0 && inv.stagesDone === 0 && inv.unlocked, `${unit.file} schemaVer invalidation check failed: ${JSON.stringify(inv)}`);
  }
  await evalJs(cdp, `localStorage.clear(); localStorage.setItem('el_prefs_v1', JSON.stringify({theme:'light'}));`);
  await navigate(cdp, `${BASE_URL}/${unit.file}`);

  const init = await evalJs(cdp, `
    const body = document.body;
    const footer = document.querySelector('.wiz-footer');
    const deck = document.querySelector('.info-deck');
    const fRect = footer ? footer.getBoundingClientRect() : null;
    const dRect = deck ? deck.getBoundingClientRect() : null;
    const imgs = [...document.querySelectorAll('img')].filter(i => i.offsetWidth > 0);
    const brokenImgs = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src'));
    return {
      immersion: body.classList.contains('immersion'),
      scrollH: document.documentElement.scrollHeight,
      innerH: window.innerHeight,
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      overlap: (fRect && dRect) ? (dRect.bottom > fRect.top + 2) : false,
      brokenImgs,
      hasNext: Boolean(document.getElementById('wizNextBtn')),
    };
  `);
  assert(init.immersion, `${unit.file} desktop should start in immersion mode`);
  assert(init.scrollH <= init.innerH + 2, `${unit.file} 1280x860 Beat 1 overflow (${init.scrollH} > ${init.innerH})`);
  assert(init.scrollW <= init.innerW + 2, `${unit.file} 1280x860 horiz overflow (${init.scrollW} > ${init.innerW})`);
  assert(!init.overlap, `${unit.file} 1280x860 Beat 1 info-deck overlaps footer`);
  assert(init.brokenImgs.length === 0, `${unit.file} broken images: ${init.brokenImgs.join(', ')}`);

  // Step through Beat 1 -> Beat 2 -> Beat 3
  const beatChecks = await evalJs(cdp, `
    const nextBtn = document.getElementById('wizNextBtn');
    const getBoard = () => {
      const layer = document.querySelector('.st-board-layer');
      const toggle = document.querySelector('.st-board-toggle');
      return {
        exists: Boolean(layer),
        active: Boolean(layer && layer.classList.contains('active')),
        solved: Boolean(layer && layer.classList.contains('solved')),
        toggleShown: Boolean(toggle && toggle.classList.contains('show')),
        toggleText: toggle ? toggle.textContent.trim() : '',
      };
    };
    const b1 = getBoard();
    nextBtn.click();
    await new Promise(r => setTimeout(r, 120));
    const b2 = getBoard();
    const b2Scroll = { h: document.documentElement.scrollHeight, ih: window.innerHeight };
    let toggleTest = null;
    if (b2.toggleShown) {
      const tg = document.querySelector('.st-board-toggle');
      tg.click();
      await new Promise(r => setTimeout(r, 60));
      const afterScene = getBoard();
      tg.click();
      await new Promise(r => setTimeout(r, 60));
      const afterBack = getBoard();
      toggleTest = { afterSceneActive: afterScene.active, afterBackActive: afterBack.active };
    }
    nextBtn.click();
    await new Promise(r => setTimeout(r, 160));
    const b3 = getBoard();
    const b3Scroll = { h: document.documentElement.scrollHeight, ih: window.innerHeight };
    return { b1, b2, b3, b2Scroll, b3Scroll, toggleTest };
  `);
  assert(beatChecks.b2Scroll.h <= beatChecks.b2Scroll.ih + 2, `${unit.file} 1280x860 Beat 2 overflow (${beatChecks.b2Scroll.h} > ${beatChecks.b2Scroll.ih})`);
  assert(beatChecks.b3Scroll.h <= beatChecks.b3Scroll.ih + 2, `${unit.file} 1280x860 Beat 3 overflow (${beatChecks.b3Scroll.h} > ${beatChecks.b3Scroll.ih})`);
  if (unit.hasBoard) {
    assert(!beatChecks.b1.active, `${unit.file} Beat 1 board should be hidden`);
    assert(beatChecks.b2.active && !beatChecks.b2.solved, `${unit.file} Beat 2 board should be active & unsolved`);
    assert(beatChecks.b3.active && beatChecks.b3.solved, `${unit.file} Beat 3 board should be active & solved`);
    assert(beatChecks.toggleTest && !beatChecks.toggleTest.afterSceneActive && beatChecks.toggleTest.afterBackActive, `${unit.file} board toggle failed`);
  }
  if (SHOT_DIR && (unit.file === 'math-triangles.html' || unit.file === 'math-charts.html')) {
    await screenshot(cdp, `${unit.file.replace('.html', '')}-beat3-desktop.png`);
  }

  // Test Sidebar + Modals (Journal, Lore, Skip, Ask Gemini)
  const modalRes = await evalJs(cdp, `
    const menuBtn = document.getElementById('menuToggleBtn');
    if (menuBtn) menuBtn.click();
    await new Promise(r => setTimeout(r, 80));
    const menuOpened = !document.body.classList.contains('immersion');

    const checkModal = async (triggerSel, modalId) => {
      const trig = document.querySelector(triggerSel);
      if (!trig) return { skipped: true };
      trig.click();
      await new Promise(r => setTimeout(r, 80));
      const m = document.getElementById(modalId);
      const open = Boolean(m && m.classList.contains('open'));
      const txt = m ? m.innerText : '';
      const hasUndef = /\\bundefined\\b/.test(txt);
      const broken = m ? [...m.querySelectorAll('img')].filter(i => i.offsetWidth > 0 && (!i.complete || i.naturalWidth === 0)).length : 0;
      const closeBtn = m && m.querySelector('.modal-close, [data-close-modal]');
      if (closeBtn) closeBtn.click();
      await new Promise(r => setTimeout(r, 50));
      return { open, hasUndef, broken, len: txt.trim().length };
    };
    const journal = await checkModal('[data-open-modal="journalModal"]', 'journalModal');
    const skip = await checkModal('[data-open-modal="skipModal"]', 'skipModal');
    if (menuBtn) menuBtn.click();
    await new Promise(r => setTimeout(r, 60));
    return { menuOpened, journal, skip };
  `);
  assert(modalRes.menuOpened, `${unit.file} sidebar menu toggle failed`);
  if (!modalRes.journal.skipped) {
    assert(modalRes.journal.open && !modalRes.journal.hasUndef && modalRes.journal.broken === 0 && modalRes.journal.len > 20, `${unit.file} journalModal issue: ${JSON.stringify(modalRes.journal)}`);
  }
  if (!modalRes.skip.skipped) {
    assert(modalRes.skip.open && !modalRes.skip.hasUndef && modalRes.skip.broken === 0 && modalRes.skip.len > 20, `${unit.file} skipModal issue: ${JSON.stringify(modalRes.skip)}`);
  }

  // Test Quiz Q1 (hint toggle, answering, localStorage persistence) + Summary Screen (incomplete & allDone)
  const quizRes = await evalJs(cdp, `
    const menuBtn = document.getElementById('menuToggleBtn');
    if (menuBtn && document.body.classList.contains('immersion')) menuBtn.click();
    await new Promise(r => setTimeout(r, 60));
    const gateBtn = document.querySelector('[data-step="quiz-gate"]');
    gateBtn.click();
    await new Promise(r => setTimeout(r, 80));
    const nextBtn = document.getElementById('wizNextBtn');
    // Go to Quiz Q1
    nextBtn.click();
    await new Promise(r => setTimeout(r, 100));

    // Hint toggle
    const hintBtn = document.querySelector('.hint-toggle-btn');
    let hintOk = true;
    if (hintBtn) {
      hintBtn.click();
      await new Promise(r => setTimeout(r, 40));
      const box = document.querySelector('.wiz-hint-box');
      hintOk = Boolean(box && box.classList.contains('show'));
    }

    // Answer Q1 by clicking first interactive option button
    const optBtn = document.querySelector('.wiz-opts button, .zh-cmp-grid button, .zh-token-grid button');
    if (optBtn) optBtn.click();
    await new Promise(r => setTimeout(r, 100));
    const savedRaw = localStorage.getItem('${unit.key}');
    const saved1 = savedRaw ? JSON.parse(savedRaw) : null;

    // Advance through remaining 7 questions to reach Summary (incomplete: 1/8 answered)
    for (let i = 0; i < 8; i++) {
      nextBtn.click();
      await new Promise(r => setTimeout(r, 40));
    }
    const summaryIncompleteText = nextBtn.textContent.trim();
    const isSummaryIncomplete = Boolean(document.querySelector('.unlock-strip'));

    // In post mode, clicking next on incomplete summary should jump back to an unanswered quiz question (NOT story scene 1)
    nextBtn.click();
    await new Promise(r => setTimeout(r, 80));
    const afterIncompleteNextIsStory = !document.getElementById('storyView').classList.contains('hidden');
    const afterIncompleteNextKicker = (document.querySelector('.wiz-kicker')?.textContent || '').trim();

    // Now answer ALL 8 quiz questions cleanly
    if (menuBtn && document.body.classList.contains('immersion')) menuBtn.click();
    await new Promise(r => setTimeout(r, 50));
    gateBtn.click();
    await new Promise(r => setTimeout(r, 60));
    for (let q = 0; q < 8; q++) {
      nextBtn.click();
      await new Promise(r => setTimeout(r, 50));
      const opts = [...document.querySelectorAll('.wiz-opts button, .zh-cmp-grid button, .zh-token-grid button')];
      const clickable = opts.find(b => !b.disabled);
      if (clickable) clickable.click();
      await new Promise(r => setTimeout(r, 50));
    }
    nextBtn.click(); // Enter Summary (allDone!)
    await new Promise(r => setTimeout(r, 100));
    const summaryDoneText = nextBtn.textContent.trim();
    const isSummaryDone = Boolean(document.querySelector('.unlock-strip'));
    const codexRaw = localStorage.getItem('el_codex_unlocked_v1');
    const codex = codexRaw ? JSON.parse(codexRaw) : null;

    // Press ArrowRight on allDone summary - in post mode should NOT reset to storyView!
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await new Promise(r => setTimeout(r, 80));
    const arrowRightResetToStory = !document.getElementById('storyView').classList.contains('hidden');

    return {
      hintOk,
      hasSaved: Boolean(saved1 && saved1.quizPicks && Object.keys(saved1.quizPicks).length >= 1),
      isSummaryIncomplete,
      summaryIncompleteText,
      afterIncompleteNextIsStory,
      afterIncompleteNextKicker,
      isSummaryDone,
      summaryDoneText,
      codexUnlockedCount: codex ? Object.keys(codex).length : 0,
      arrowRightResetToStory,
    };
  `);
  assert(quizRes.hintOk, `${unit.file} hint toggle failed`);
  assert(quizRes.hasSaved, `${unit.file} quiz answer not persisted to ${unit.key}`);
  assert(quizRes.isSummaryIncomplete, `${unit.file} failed to reach incomplete Summary`);
  assert(quizRes.isSummaryDone, `${unit.file} failed to reach allDone Summary`);
  assert(quizRes.codexUnlockedCount >= 1, `${unit.file} completing 8/8 did not unlock partner in el_codex_unlocked_v1`);
  if (MODE === 'post') {
    assert(!quizRes.afterIncompleteNextIsStory, `${unit.file} clicking Next on incomplete Summary jumped back to Story instead of unanswered quiz!`);
    assert(!quizRes.arrowRightResetToStory, `${unit.file} ArrowRight on allDone Summary reset back to Story!`);
    assert(quizRes.summaryDoneText.includes('故事屋'), `${unit.file} allDone Summary Next btn should say 回故事屋, got "${quizRes.summaryDoneText}"`);
  }

  // 2. Desktop 1280x650 (compact laptop height) Dark
  await setViewport(cdp, 1280, 650, false);
  await evalJs(cdp, `localStorage.setItem('el_prefs_v1', JSON.stringify({theme:'dark'}));`);
  await navigate(cdp, `${BASE_URL}/${unit.file}`);
  const d650 = await evalJs(cdp, `
    return {
      theme: document.documentElement.getAttribute('data-theme'),
      scrollH: document.documentElement.scrollHeight,
      innerH: window.innerHeight,
    };
  `);
  assert(d650.theme === 'dark', `${unit.file} dark theme did not sync`);
  assert(d650.scrollH <= d650.innerH + 2, `${unit.file} 1280x650 Beat 1 overflow (${d650.scrollH} > ${d650.innerH})`);

  // 3. Mobile 390x844 Light Single Vertical Screen
  await setViewport(cdp, 390, 844, true);
  await evalJs(cdp, `localStorage.setItem('el_prefs_v1', JSON.stringify({theme:'light'}));`);
  await navigate(cdp, `${BASE_URL}/${unit.file}`);
  const mob = await evalJs(cdp, `
    const nextBtn = document.getElementById('wizNextBtn');
    const measure = () => {
      const f = document.querySelector('.wiz-footer');
      const slot = document.querySelector('.img-stage-slot');
      return {
        scrollH: document.documentElement.scrollHeight,
        innerH: window.innerHeight,
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
        footerH: f ? Math.round(f.getBoundingClientRect().height) : 0,
        nextBtnH: nextBtn ? Math.round(nextBtn.getBoundingClientRect().height) : 0,
        slotH: slot ? Math.round(slot.getBoundingClientRect().height) : 0,
      };
    };
    const m1 = measure();
    nextBtn.click(); await new Promise(r => setTimeout(r, 90));
    const m2 = measure();
    nextBtn.click(); await new Promise(r => setTimeout(r, 90));
    const m3 = measure();
    return { m1, m2, m3 };
  `);
  for (const [k, m] of Object.entries(mob)) {
    assert(m.scrollH <= m.innerH + 2, `${unit.file} mobile 390x844 ${k} overflow (${m.scrollH} > ${m.innerH})`);
    assert(m.scrollW <= m.innerW + 2, `${unit.file} mobile 390x844 ${k} horiz overflow (${m.scrollW} > ${m.innerW})`);
    assert(m.footerH <= 60, `${unit.file} mobile ${k} footer too tall (${m.footerH}px)`);
    assert(m.nextBtnH <= 42, `${unit.file} mobile ${k} nextBtn wrapped (${m.nextBtnH}px)`);
  }

  assert(errBuf.length === 0, `${unit.file} console/page errors: ${errBuf.join(' | ')}`);
  console.log(`  ✅ Checked (${errBuf.length} errors, summaryDone="${quizRes.summaryDoneText}", mobileFooter=${mob.m1.footerH}px)`);
}

async function verifyPortal(cdp, errBuf) {
  console.log('\n🏠 Portal: index.html');
  errBuf.length = 0;

  await setViewport(cdp, 1280, 860, false);
  await navigate(cdp, `${BASE_URL}/index.html`);
  await evalJs(cdp, `
    localStorage.setItem('el_prefs_v1', JSON.stringify({theme:'light'}));
    localStorage.setItem('el_admin_settings_v1', JSON.stringify({previewAllCodex:true}));
    localStorage.setItem('el_pokedex_party_v1', JSON.stringify(['rayquaza', 'arceus', 'mew', 'lucario', 'diancie', 'celebi']));
  `);
  await navigate(cdp, `${BASE_URL}/index.html`);

  const dRes = await evalJs(cdp, `
    const bar = document.getElementById('codexPartyGrid')?.closest('section, .codex-strip, .party-strip') || document.getElementById('codexPartyGrid');
    const barRect = bar ? bar.getBoundingClientRect() : null;
    const cards = document.querySelectorAll('.ep-card, .unit-card').length;
    const broken = [...document.querySelectorAll('img')].filter(i => i.offsetWidth > 0 && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'));
    // Test filter toggle
    const mathBtn = [...document.querySelectorAll('[data-subj], .subj-tab')].find(b => /數學/.test(b.textContent));
    let mathCount = -1;
    if (mathBtn) {
      mathBtn.click();
      await new Promise(r => setTimeout(r, 60));
      mathCount = [...document.querySelectorAll('.ep-card, .unit-card')].filter(c => c.offsetParent !== null).length;
    }
    const allBtn = [...document.querySelectorAll('[data-subj], .subj-tab')].find(b => /全部/.test(b.textContent));
    if (allBtn) allBtn.click();
    return {
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      barH: barRect ? Math.round(barRect.height) : 0,
      cards,
      mathCount,
      broken,
    };
  `);
  assert(dRes.scrollW <= dRes.innerW + 2, `index.html desktop horiz overflow (${dRes.scrollW} > ${dRes.innerW})`);
  assert(dRes.broken.length === 0, `index.html broken imgs: ${dRes.broken.join(', ')}`);
  assert(dRes.cards >= 10, `index.html expected >=10 unit cards, got ${dRes.cards}`);
  assert(dRes.barH > 0 && dRes.barH <= 72, `index.html desktop party bar height unexpected: ${dRes.barH}px`);
  metrics.portalDesktopBarH = dRes.barH;
  if (SHOT_DIR) await screenshot(cdp, 'index-desktop.png');

  // Mobile 390x844
  await setViewport(cdp, 390, 844, true);
  await navigate(cdp, `${BASE_URL}/index.html`);
  const mRes = await evalJs(cdp, `
    const bar = document.getElementById('codexPartyGrid')?.closest('section, .codex-strip, .party-strip') || document.getElementById('codexPartyGrid');
    const barRect = bar ? bar.getBoundingClientRect() : null;
    return {
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      barH: barRect ? Math.round(barRect.height) : 0,
    };
  `);
  assert(mRes.scrollW <= mRes.innerW + 2, `index.html mobile horiz overflow (${mRes.scrollW} > ${mRes.innerW})`);
  assert(mRes.barH > 0 && mRes.barH <= 105, `index.html mobile party bar height unexpected: ${mRes.barH}px`);
  metrics.portalMobileBarH = mRes.barH;
  if (SHOT_DIR) await screenshot(cdp, 'index-mobile.png');

  assert(errBuf.length === 0, `index.html errors: ${errBuf.join(' | ')}`);
  console.log(`  ✅ Checked (desktopBar=${dRes.barH}px, mobileBar=${mRes.barH}px, cards=${dRes.cards})`);
}

async function verifyPokedex(cdp, errBuf) {
  console.log('\n⚡ Pokédex: pokedex.html');
  errBuf.length = 0;

  await setViewport(cdp, 1280, 860, false);
  await navigate(cdp, `${BASE_URL}/pokedex.html`);
  await evalJs(cdp, `
    localStorage.setItem('el_prefs_v1', JSON.stringify({theme:'light'}));
    localStorage.setItem('el_admin_settings_v1', JSON.stringify({previewAllCodex:true}));
    localStorage.setItem('el_pokedex_party_v1', JSON.stringify(['rayquaza', 'arceus', 'mew', 'lucario', 'diancie', 'celebi']));
  `);
  await navigate(cdp, `${BASE_URL}/pokedex.html`);

  const dRes = await evalJs(cdp, `
    const dock = document.querySelector('.party-dock');
    const dockRect = dock ? dock.getBoundingClientRect() : null;
    const hero = document.querySelector('.rotom-hero');
    const heroRect = hero ? hero.getBoundingClientRect() : null;
    const cards = document.querySelectorAll('.pkm-card').length;
    const broken = [...document.querySelectorAll('img')].filter(i => i.offsetWidth > 0 && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'));

    // Test party reorder button (move slot 0 -> 1)
    const beforeFirst = document.querySelector('.party-slot.filled')?.dataset.openId || '';
    const editBtn = document.getElementById('partyEditBtn');
    if (editBtn) editBtn.click();
    await new Promise(r => setTimeout(r, 40));
    const mvBtn = document.querySelector('.party-mv[data-move-from="0"][data-move-to="1"]');
    if (mvBtn) mvBtn.click();
    await new Promise(r => setTimeout(r, 60));
    const afterFirst = document.querySelector('.party-slot.filled')?.dataset.openId || '';
    // Move back so state stays clean
    const mvBack = document.querySelector('.party-mv[data-move-from="1"][data-move-to="0"]');
    if (mvBack) mvBack.click();
    await new Promise(r => setTimeout(r, 40));
    if (editBtn) editBtn.click();

    // Test height mode switch
    const heightTab = document.querySelector('.mode-tab[data-mode="height"]');
    heightTab.click();
    await new Promise(r => setTimeout(r, 60));
    const heightShown = !document.getElementById('heightArena').classList.contains('hidden');
    document.querySelector('.mode-tab[data-mode="grid"]').click();
    await new Promise(r => setTimeout(r, 60));

    // Test opening 3D modal
    const firstCard = document.querySelector('.pkm-card[data-open-id]');
    firstCard.click();
    await new Promise(r => setTimeout(r, 150));
    const modalOpen = Boolean(document.querySelector('#dexModal.open, .dex-modal.open'));
    const closeM = document.querySelector('#dexCloseBtn, .dex-close');
    if (closeM) closeM.click();
    await new Promise(r => setTimeout(r, 80));

    return {
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      dockH: dockRect ? Math.round(dockRect.height) : 0,
      heroH: heroRect ? Math.round(heroRect.height) : 0,
      cards,
      broken,
      reordered: Boolean(beforeFirst && afterFirst && beforeFirst !== afterFirst),
      heightShown,
      modalOpen,
    };
  `);
  assert(dRes.scrollW <= dRes.innerW + 2, `pokedex.html desktop horiz overflow (${dRes.scrollW} > ${dRes.innerW})`);
  assert(dRes.broken.length === 0, `pokedex.html broken imgs: ${dRes.broken.join(', ')}`);
  assert(dRes.cards === 18, `pokedex.html expected 18 cards, got ${dRes.cards}`);
  assert(dRes.reordered, `pokedex.html party reorder failed`);
  assert(dRes.heightShown, `pokedex.html height mode failed`);
  assert(dRes.modalOpen, `pokedex.html 3D viewer modal failed to open`);
  metrics.pokedexDesktopDockH = dRes.dockH;
  if (MODE === 'post') {
    assert(dRes.dockH <= 78, `pokedex.html desktop party-dock should be compact (<=78px), got ${dRes.dockH}px`);
  }
  if (SHOT_DIR) await screenshot(cdp, 'pokedex-desktop.png');

  // Mobile 390x844
  await setViewport(cdp, 390, 844, true);
  await navigate(cdp, `${BASE_URL}/pokedex.html`);
  const mRes = await evalJs(cdp, `
    const dock = document.querySelector('.party-dock');
    const dockRect = dock ? dock.getBoundingClientRect() : null;
    const slots = document.getElementById('partySlots');
    const slotsOverflowX = slots ? (slots.scrollWidth > slots.clientWidth + 4) : false;
    return {
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      dockH: dockRect ? Math.round(dockRect.height) : 0,
      slotsOverflowX,
    };
  `);
  assert(mRes.scrollW <= mRes.innerW + 2, `pokedex.html mobile horiz overflow (${mRes.scrollW} > ${mRes.innerW})`);
  metrics.pokedexMobileDockH = mRes.dockH;
  if (MODE === 'post') {
    assert(mRes.dockH <= 96, `pokedex.html mobile party-dock should be compact (<=96px), got ${mRes.dockH}px`);
  }
  if (SHOT_DIR) {
    await screenshot(cdp, 'pokedex-mobile.png');
    await evalJs(cdp, `document.getElementById('partyEditBtn')?.click();`);
    await sleep(80);
    await screenshot(cdp, 'pokedex-mobile-edit.png');
  }

  // Dark mode screenshot
  if (SHOT_DIR) {
    await evalJs(cdp, `localStorage.setItem('el_prefs_v1', JSON.stringify({theme:'dark'}));`);
    await setViewport(cdp, 1280, 860, false);
    await navigate(cdp, `${BASE_URL}/pokedex.html`);
    await screenshot(cdp, 'pokedex-desktop-dark.png');
  }

  assert(errBuf.length === 0, `pokedex.html errors: ${errBuf.join(' | ')}`);
  console.log(`  ✅ Checked (desktopDock=${dRes.dockH}px, mobileDock=${mRes.dockH}px, cards=${dRes.cards}, reorder=${dRes.reordered})`);
}

async function verifyAdmin(cdp, errBuf) {
  console.log('\n🛠️ Admin: admin/index.html');
  errBuf.length = 0;
  await setViewport(cdp, 1280, 860, false);
  await navigate(cdp, `${BASE_URL}/admin/index.html`);
  const res = await evalJs(cdp, `
    const txt = document.body.innerText;
    return { len: txt.length, hasUndef: /\\bundefined\\b/.test(txt) };
  `);
  assert(res.len > 100 && !res.hasUndef, `admin/index.html content issue: ${JSON.stringify(res)}`);
  assert(errBuf.length === 0, `admin/index.html errors: ${errBuf.join(' | ')}`);
  console.log(`  ✅ Checked (${errBuf.length} errors)`);
}

async function main() {
  console.log(`🚀 Running Offline Regression Suite (mode=${MODE})...`);
  const { cdp, cleanup } = await launchChrome();
  const errBuf = [];
  cdp.on('Runtime.exceptionThrown', (p) => {
    errBuf.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'Runtime exception');
  });
  cdp.on('Log.entryAdded', (p) => {
    if (p.entry?.level === 'error') errBuf.push(p.entry.text);
  });

  try {
    for (const u of UNITS) {
      await verifyUnit(cdp, u, errBuf);
    }
    await verifyPortal(cdp, errBuf);
    await verifyPokedex(cdp, errBuf);
    await verifyAdmin(cdp, errBuf);
  } finally {
    cleanup();
  }

  console.log('\n📊 Key Metrics:', JSON.stringify(metrics, null, 2));
  if (failures.length) {
    console.error(`\n❌ FAILED (${failures.length} issues):`);
    for (const f of failures) console.error('  - ' + f);
    process.exit(1);
  }
  console.log('\n🎉 ALL 13 PAGES PASSED WITH ZERO REGRESSIONS!');
}

main().catch((err) => {
  console.error('Fatal QA error:', err);
  process.exit(1);
});
