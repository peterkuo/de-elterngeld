/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.deElterngeldCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('de-elterngeld: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "de-elterngeld-beeg-2026",
    region: "DE",
    taxYear: 2026,
    effectiveFrom: "2025-04-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-15",
    authority: "BMFSFJ / Bundeselterngeld- und Elternzeitgesetz (BEEG § 1 Abs. 8, § 2, § 2a, § 4a)",
    officialUrl: "https://familienportal.de/familienportal/familienleistungen/elterngeld",
    currency: "EUR",
    timeZone: "Europe/Berlin"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'de-elterngeld-state-v2',
    mirrorV2: 'de-elterngeld-mirror-v2',
    optIn: 'de-elterngeld-optin-v2',
    optInGen: 'de-elterngeld-optingen-v2',
    lang: 'de-elterngeld-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "priorYearTaxableIncomeEur": "80000.00",
  "preBirthElterngeldNetEur": "2000.00",
  "partTimeNetEur": "0.00",
  "basisMonths": "12",
  "plusMonths": "0",
  "siblingBonus": "no"
});

  const PRESETS = Object.freeze({
  "basis12": {
    "priorYearTaxableIncomeEur": "80000.00",
    "preBirthElterngeldNetEur": "2000.00",
    "partTimeNetEur": "0.00",
    "basisMonths": "12",
    "plusMonths": "0",
    "siblingBonus": "no"
  },
  "maxCap": {
    "priorYearTaxableIncomeEur": "100000.00",
    "preBirthElterngeldNetEur": "3000.00",
    "partTimeNetEur": "0.00",
    "basisMonths": "14",
    "plusMonths": "0",
    "siblingBonus": "no"
  },
  "plusMix": {
    "priorYearTaxableIncomeEur": "80000.00",
    "preBirthElterngeldNetEur": "2000.00",
    "partTimeNetEur": "1100.00",
    "basisMonths": "6",
    "plusMonths": "12",
    "siblingBonus": "no"
  },
  "overZve": {
    "priorYearTaxableIncomeEur": "175001.00",
    "preBirthElterngeldNetEur": "2500.00",
    "partTimeNetEur": "0.00",
    "basisMonths": "12",
    "plusMonths": "0",
    "siblingBonus": "no"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeDeElterngeld: evaluate,
    evaluateRuntimeWithDrafts
  });
});
