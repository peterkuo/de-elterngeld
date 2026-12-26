'use strict';

const el = id => document.getElementById(id);
const langStorageKey = 'de-elterngeld.language';
const stateStorageKey = 'de-elterngeld.state';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastMsg = el('toastMsg');
const toastUndo = el('toastUndo');

let toastTimer = 0;
let pendingUndoSnapshot = null;

function hideToast() {
  clearTimeout(toastTimer);
  toast.classList.remove('show');
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
  toastUndo.hidden = true;
}

function showToast(message, options = {}) {
  if (!toast || !toastMsg) return;
  const durationMs = options.durationMs ?? (options.undo ? 4500 : 1800);
  clearTimeout(toastTimer);
  toastMsg.textContent = String(message ?? '');
  pendingUndoSnapshot = options.undo || null;
  toastUndo.hidden = !pendingUndoSnapshot;
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    pendingUndoSnapshot = null;
    hideToast();
  }, durationMs);
}

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  mode: 'couple',
  aPre: 2400,
  aPart: 1100,
  bPre: 2800,
  bPart: 1400,
  aBasis: 6,
  aPlus: 12,
  bBasis: 2,
  bPlus: 0,
  partnerBonus: 0
});

function sanitizeState(raw) {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_STATE };
  const mode = raw.mode === 'single' ? 'single' : 'couple';
  const num = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
  };
  const int = (v, min, max, def) => Math.round(num(v, min, max, def));
  const pb = [0, 2, 3, 4].includes(Number(raw.partnerBonus)) ? Number(raw.partnerBonus) : 0;
  return {
    schemaVersion: 1,
    mode,
    aPre: num(raw.aPre, 0, 20000, DEFAULT_STATE.aPre),
    aPart: num(raw.aPart, 0, 20000, DEFAULT_STATE.aPart),
    bPre: num(raw.bPre, 0, 20000, DEFAULT_STATE.bPre),
    bPart: num(raw.bPart, 0, 20000, DEFAULT_STATE.bPart),
    aBasis: int(raw.aBasis, 0, 14, DEFAULT_STATE.aBasis),
    aPlus: int(raw.aPlus, 0, 28, DEFAULT_STATE.aPlus),
    bBasis: mode === 'single' ? 0 : int(raw.bBasis, 0, 14, DEFAULT_STATE.bBasis),
    bPlus: mode === 'single' ? 0 : int(raw.bPlus, 0, 28, DEFAULT_STATE.bPlus),
    partnerBonus: mode === 'single' ? 0 : pb
  };
}

function loadState() {
  let state = { ...DEFAULT_STATE };
  let corrupted = false;
  try {
    const saved = localStorage.getItem(stateStorageKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = sanitizeState(parsed);
    }
  } catch {
    corrupted = true;
    try { localStorage.removeItem(stateStorageKey); } catch {}
  }
  // Apply non-identifying split parameters from URL hash if present
  if (location.hash && location.hash.length > 1) {
    const params = new URLSearchParams(location.hash.slice(1));
    if (params.has('mode') || params.has('ab') || params.has('ap')) {
      state = sanitizeState({
        ...state,
        mode: params.get('mode') === 'single' ? 'single' : (params.get('mode') === 'couple' ? 'couple' : state.mode),
        aBasis: params.has('ab') ? params.get('ab') : state.aBasis,
        aPlus: params.has('ap') ? params.get('ap') : state.aPlus,
        bBasis: params.has('bb') ? params.get('bb') : state.bBasis,
        bPlus: params.has('bp') ? params.get('bp') : state.bPlus,
        partnerBonus: params.has('pb') ? params.get('pb') : state.partnerBonus
      });
    }
  }
  return { state, corrupted };
}

function saveState(next) {
  try {
    localStorage.setItem(stateStorageKey, JSON.stringify(next));
  } catch {}
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langStorageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatEur(val, lang) {
  const num = Math.round(val);
  return num.toLocaleString(lang === 'de' ? 'de-DE' : 'en-US') + ' €';
}

function formatDeltaEur(val, lang, suffix) {
  const rounded = Math.round(val);
  if (rounded === 0) return '±0 € · ' + suffix;
  const sign = rounded > 0 ? '+' : '−';
  return sign + Math.abs(rounded).toLocaleString(lang === 'de' ? 'de-DE' : 'en-US') + ' € · ' + suffix;
}

const loaded = loadState();
let state = loaded.state;

function syncInputsFromState() {
  el('aPre').value = String(state.aPre);
  el('aPart').value = String(state.aPart);
  el('bPre').value = String(state.bPre);
  el('bPart').value = String(state.bPart);
}

function renderTimeline(res, t) {
  const chart = el('timelineChart');
  chart.replaceChildren();
  const maxSpan = Math.max(1, res.a.calendarMonths, res.b.calendarMonths, 14);

  const buildRow = (label, person) => {
    const row = document.createElement('div');
    row.className = 'tl-row';
    const lbl = document.createElement('span');
    lbl.className = 'tl-label';
    lbl.textContent = label;
    const track = document.createElement('div');
    track.className = 'tl-track';
    const parts = [
      ['basis', person.basisMonths],
      ['plus', person.plusMonths],
      ['bonus', person.bonusMonths]
    ];
    for (const [cls, count] of parts) {
      if (count <= 0) continue;
      const seg = document.createElement('div');
      seg.className = 'tl-seg ' + cls;
      seg.style.width = ((count / maxSpan) * 100).toFixed(2) + '%';
      seg.title = String(count);
      track.append(seg);
    }
    row.append(lbl, track);
    return row;
  };

  chart.append(buildRow(t.parentA, res.a));
  if (res.mode === 'couple') {
    chart.append(buildRow(t.parentB, res.b));
  }
}

function updatePresetHighlight() {
  const isBasis = state.mode === 'couple'
    ? (state.aBasis === 12 && state.aPlus === 0 && state.bBasis === 2 && state.bPlus === 0 && state.partnerBonus === 0)
    : (state.aBasis === 14 && state.aPlus === 0 && state.partnerBonus === 0);
  const isMix = state.mode === 'couple'
    ? (state.aBasis === 6 && state.aPlus === 12 && state.bBasis === 2 && state.bPlus === 0 && state.partnerBonus === 0)
    : (state.aBasis === 6 && state.aPlus === 16 && state.partnerBonus === 0);
  const isMaxPlus = state.mode === 'couple'
    ? (state.aBasis === 0 && state.aPlus === 20 && state.bBasis === 0 && state.bPlus === 8 && state.partnerBonus === 4)
    : (state.aBasis === 0 && state.aPlus === 28 && state.partnerBonus === 0);

  el('presetBasis').classList.toggle('is-active', isBasis);
  el('presetMix').classList.toggle('is-active', isMix);
  el('presetMaxPlus').classList.toggle('is-active', isMaxPlus);
}

function render() {
  const lang = currentLang();
  const t = messages[lang];
  const res = evaluatePlan(state);
  const isSingle = res.mode === 'single';

  el('modeCouple').classList.toggle('is-active', !isSingle);
  el('modeCouple').setAttribute('aria-pressed', String(!isSingle));
  el('modeSingle').classList.toggle('is-active', isSingle);
  el('modeSingle').setAttribute('aria-pressed', String(isSingle));

  el('splitBBlock').hidden = isSingle;
  el('incomeBBlock').hidden = isSingle;
  el('bonusBlock').hidden = isSingle;
  el('rateBWrap').hidden = isSingle;

  el('aBasisVal').textContent = String(res.a.basisMonths);
  el('aPlusVal').textContent = String(res.a.plusMonths);
  el('bBasisVal').textContent = String(res.b.basisMonths);
  el('bPlusVal').textContent = String(res.b.plusMonths);

  for (const [b, btn] of Object.entries({ 0: el('bonus0'), 2: el('bonus2'), 3: el('bonus3'), 4: el('bonus4') })) {
    const active = state.partnerBonus === Number(b);
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }

  updatePresetHighlight();

  el('outElterngeld').textContent = formatEur(res.totals.elterngeld, lang);
  el('outHousehold').textContent = formatEur(res.totals.household, lang);
  el('outDuration').textContent = res.totals.timelineMonths + ' ' + t.monthsUnit;

  const dEl = el('outElterngeldDelta');
  dEl.textContent = formatDeltaEur(res.delta.elterngeld, lang, t.vsBasis);
  dEl.className = 'delta num ' + (res.delta.elterngeld > 1 ? 'is-pos' : res.delta.elterngeld < -1 ? 'is-neg' : '');

  const dHh = el('outHouseholdDelta');
  dHh.textContent = formatDeltaEur(res.delta.household, lang, t.vsBasis);
  dHh.className = 'delta num ' + (res.delta.household > 1 ? 'is-pos' : res.delta.household < -1 ? 'is-neg' : '');

  const dDur = res.delta.months;
  el('outDurationDelta').textContent = (dDur > 0 ? '+' : dDur < 0 ? '−' : '±') + Math.abs(dDur) + ' ' + t.monthsUnit + ' · ' + t.vsBasis;
  el('outDurationDelta').className = 'delta num ' + (dDur > 0 ? 'is-pos' : '');

  el('rateA').textContent = `${t.basisRate} ${formatEur(res.a.basisFull, lang)} · ${t.plusRate} ${formatEur(res.a.plusWithPartTime, lang)}`;
  el('rateB').textContent = `${t.basisRate} ${formatEur(res.b.basisFull, lang)} · ${t.plusRate} ${formatEur(res.b.plusWithPartTime, lang)}`;

  const budgetPill = el('budgetStatus');
  const usedStr = Number.isInteger(res.totals.basisEquivUsed)
    ? String(res.totals.basisEquivUsed)
    : res.totals.basisEquivUsed.toFixed(1);
  budgetPill.textContent = (res.checks.overBudget ? t.budgetOver : t.budgetOk)
    .replace('{used}', usedStr)
    .replace('{max}', String(res.totals.allowedBaseBudget));
  budgetPill.classList.toggle('is-over', res.checks.overBudget);

  renderTimeline(res, t);

  const notes = [];
  if (res.checks.singleParentOver12) notes.push(t.singleParentOver12);
  if (res.checks.bothTakeBasis) notes.push(t.parallelBasisNote);
  if (!isSingle && !res.checks.bothQualified) notes.push(t.unlock14Hint);

  const warnBox = el('warningsBox');
  warnBox.replaceChildren();
  warnBox.hidden = notes.length === 0;
  for (const text of notes) {
    const line = document.createElement('div');
    line.textContent = text;
    warnBox.append(line);
  }
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appTitle + ' · ' + t.appSubtitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'de-elterngeld', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

function updateState(patch, syncInputs = false) {
  state = sanitizeState({ ...state, ...patch });
  saveState(state);
  if (syncInputs) syncInputsFromState();
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(langStorageKey, choice);
    else localStorage.removeItem(langStorageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

// Mode toggles
el('modeCouple').onclick = () => updateState({ mode: 'couple', bBasis: state.bBasis || 2 });
el('modeSingle').onclick = () => updateState({ mode: 'single' });

// Presets
el('presetBasis').onclick = () => updateState(
  state.mode === 'single'
    ? { aBasis: 14, aPlus: 0, partnerBonus: 0 }
    : { aBasis: 12, aPlus: 0, bBasis: 2, bPlus: 0, partnerBonus: 0 }
);
el('presetMix').onclick = () => updateState(
  state.mode === 'single'
    ? { aBasis: 6, aPlus: 16, partnerBonus: 0 }
    : { aBasis: 6, aPlus: 12, bBasis: 2, bPlus: 0, partnerBonus: 0 }
);
el('presetMaxPlus').onclick = () => updateState(
  state.mode === 'single'
    ? { aBasis: 0, aPlus: 28, partnerBonus: 0 }
    : { aBasis: 0, aPlus: 20, bBasis: 0, bPlus: 8, partnerBonus: 4 }
);

// Steppers
const wireStepper = (decId, incId, key, min, max, step = 1) => {
  el(decId).onclick = () => updateState({ [key]: Math.max(min, state[key] - step) });
  el(incId).onclick = () => updateState({ [key]: Math.min(max, state[key] + step) });
};
wireStepper('aBasisDec', 'aBasisInc', 'aBasis', 0, 14, 1);
wireStepper('aPlusDec', 'aPlusInc', 'aPlus', 0, 28, 1);
wireStepper('bBasisDec', 'bBasisInc', 'bBasis', 0, 14, 1);
wireStepper('bPlusDec', 'bPlusInc', 'bPlus', 0, 28, 1);

el('bonus0').onclick = () => updateState({ partnerBonus: 0 });
el('bonus2').onclick = () => updateState({ partnerBonus: 2 });
el('bonus3').onclick = () => updateState({ partnerBonus: 3 });
el('bonus4').onclick = () => updateState({ partnerBonus: 4 });

// Income inputs
for (const key of ['aPre', 'aPart', 'bPre', 'bPart']) {
  el(key).addEventListener('input', event => {
    const raw = event.target.value.trim();
    if (raw === '') {
      updateState({ [key]: 0 });
      return;
    }
    const num = Number(raw);
    if (Number.isFinite(num) && num >= 0) {
      updateState({ [key]: Math.min(20000, num) });
    }
  });
  el(key).addEventListener('blur', () => {
    el(key).value = String(state[key]);
  });
}

// Sample & Reset with Undo (R099)
el('sampleBtn').onclick = () => {
  const prev = { ...state };
  updateState({ ...DEFAULT_STATE }, true);
  showToast(messages[currentLang()].resetDone, {
    undo: prev
  });
};

el('reset').onclick = () => {
  const prev = { ...state };
  updateState({ ...DEFAULT_STATE }, true);
  showToast(messages[currentLang()].resetDone, {
    undo: prev
  });
};

toastUndo.onclick = () => {
  if (!pendingUndoSnapshot) return;
  const restored = pendingUndoSnapshot;
  pendingUndoSnapshot = null;
  hideToast();
  updateState(restored, true);
  showToast(messages[currentLang()].undoApplied);
};

// Share split (R053 + R102: readable summary + privacy-safe split hash without salary amounts)
el('shareBtn').onclick = async () => {
  const lang = currentLang();
  const t = messages[lang];
  const res = evaluatePlan(state);
  const hashParams = new URLSearchParams({
    mode: state.mode,
    ab: String(state.aBasis),
    ap: String(state.aPlus),
    bb: String(state.bBasis),
    bp: String(state.bPlus),
    pb: String(state.partnerBonus)
  });
  const baseUrl = location.protocol === 'file:'
    ? 'https://peterkuo.github.io/de-elterngeld/'
    : location.origin + location.pathname;
  const shareUrl = baseUrl + '#' + hashParams.toString();
  const summary = `${t.appTitle} (${t.regionBadge}): ${formatEur(res.totals.elterngeld, lang)} · ${res.totals.timelineMonths} ${t.monthsUnit} (${formatDeltaEur(res.delta.elterngeld, lang, t.vsBasis)})`;

  if (navigator.share) {
    try {
      await navigator.share({ title: t.appTitle, text: summary, url: shareUrl });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  const clipText = summary + '\n' + shareUrl;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(clipText);
      showToast(t.shareCopied);
      return;
    }
  } catch {}
  showToast(summary);
};

// Global error safety fallback
window.addEventListener('error', () => {
  try { showToast(messages[currentLang()].storageError, { durationMs: 3200 }); } catch {}
});
window.addEventListener('unhandledrejection', () => {
  try { showToast(messages[currentLang()].storageError, { durationMs: 3200 }); } catch {}
});

syncInputsFromState();
translate();
if (loaded.corrupted) {
  showToast(messages[currentLang()].storageError, { durationMs: 3200 });
}
