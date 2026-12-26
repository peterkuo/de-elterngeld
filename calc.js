'use strict';

/**
 * Pure BEEG (Bundeselterngeld- und Elternzeitgesetz) calculation engine (2025/2026 rules).
 * Zero DOM dependencies; runs identically in Browser, Offline HTML, and Node tests.
 */
const BEEG = Object.freeze({
  NET_CAP: 2770,
  BASIS_MIN: 300,
  BASIS_MAX: 1800,
  PLUS_MIN: 150,
  PLUS_MAX: 900,
  COUPLE_BASE_BUDGET: 12,
  COUPLE_MAX_BUDGET: 14,
  SINGLE_MAX_BUDGET: 14,
  PARTNER_BONUS_OPTIONS: [0, 2, 3, 4],
  ZVE_LIMIT: 175000,
  PARALLEL_BASIS_LIMIT: 1
});

function clampNumber(val, min, max, fallback = min) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function clampInt(val, min, max, fallback = min) {
  return Math.round(clampNumber(val, min, max, fallback));
}

/**
 * § 2 Abs. 2 BEEG replacement rate based on pre-birth Elterngeld-Netto.
 * - < 1,000 €: 67% + 0.1 pp per 2 € below 1,000 €, capped at 100%
 * - 1,000 – 1,200 €: 67%
 * - 1,200 – 1,240 €: 67% − 0.1 pp per 2 € above 1,200 € (down to 65%)
 * - >= 1,240 €: 65%
 */
function replacementRate(preNet) {
  const net = Math.max(0, Number(preNet) || 0);
  if (net < 1000) {
    return Math.min(1, 0.67 + (1000 - net) / 2000);
  }
  if (net <= 1200) {
    return 0.67;
  }
  if (net < 1240) {
    return 0.67 - (net - 1200) / 2000;
  }
  return 0.65;
}

/**
 * Compute monthly Basiselterngeld and ElterngeldPlus for one parent.
 */
function computeParentRates(preNetInput, partTimeNetInput) {
  const preNet = clampNumber(preNetInput, 0, 20000, 0);
  const partTimeNet = clampNumber(partTimeNetInput, 0, 20000, 0);
  const rate = replacementRate(preNet);
  const cappedPre = Math.min(preNet, BEEG.NET_CAP);

  // Full Basiselterngeld without post-birth earnings
  const basisFull = clampNumber(cappedPre * rate, BEEG.BASIS_MIN, BEEG.BASIS_MAX, BEEG.BASIS_MIN);
  const plusCap = basisFull / 2;

  // Basiselterngeld during part-time (if someone claims Basis while working part-time <= 32h)
  const diff = Math.max(0, cappedPre - partTimeNet);
  const basisWithPartTime = partTimeNet > 0
    ? clampNumber(diff * rate, BEEG.BASIS_MIN, BEEG.BASIS_MAX, BEEG.BASIS_MIN)
    : basisFull;

  // ElterngeldPlus without vs with part-time (§ 4a Abs. 2 BEEG Deckelungsbetrag = half of full Basis)
  const plusNoWork = plusCap;
  const plusWithPartTime = partTimeNet > 0
    ? Math.min(plusCap, clampNumber(diff * rate, BEEG.PLUS_MIN, BEEG.PLUS_MAX, BEEG.PLUS_MIN))
    : plusNoWork;

  return {
    preNet,
    partTimeNet,
    rate,
    basisFull,
    basisWithPartTime,
    plusNoWork,
    plusWithPartTime
  };
}

/**
 * Evaluate a split plan and compare it against a pure Basis (12+2 or 14) baseline.
 */
function evaluatePlan(rawInput) {
  const mode = rawInput?.mode === 'single' ? 'single' : 'couple';
  const isSingle = mode === 'single';

  const aPre = clampNumber(rawInput?.aPre, 0, 20000, 2400);
  const aPart = clampNumber(rawInput?.aPart, 0, 20000, 1100);
  const bPre = isSingle ? 0 : clampNumber(rawInput?.bPre, 0, 20000, 2800);
  const bPart = isSingle ? 0 : clampNumber(rawInput?.bPart, 0, 20000, 1400);

  const aBasis = clampInt(rawInput?.aBasis, 0, 14, 6);
  const aPlus = clampInt(rawInput?.aPlus, 0, 28, 12);
  const bBasis = isSingle ? 0 : clampInt(rawInput?.bBasis, 0, 14, 2);
  const bPlus = isSingle ? 0 : clampInt(rawInput?.bPlus, 0, 28, 0);
  const partnerBonus = isSingle
    ? 0
    : (BEEG.PARTNER_BONUS_OPTIONS.includes(Number(rawInput?.partnerBonus)) ? Number(rawInput.partnerBonus) : 0);

  const aRates = computeParentRates(aPre, aPart);
  const bRates = computeParentRates(bPre, bPart);

  const aEquiv = aBasis + aPlus / 2;
  const bEquiv = isSingle ? 0 : (bBasis + bPlus / 2);
  const totalBasisEquiv = aEquiv + bEquiv;

  // In couple mode, 14 Basis-equivalents are unlocked once both parents claim >= 2 Basis-equivalents
  // (assuming income reduction in at least 2 months, standard BEEG § 4 Abs. 4).
  const bothQualified = !isSingle && aEquiv >= 2 && bEquiv >= 2;
  const allowedBaseBudget = isSingle
    ? BEEG.SINGLE_MAX_BUDGET
    : (bothQualified ? BEEG.COUPLE_MAX_BUDGET : BEEG.COUPLE_BASE_BUDGET);

  const overBudget = totalBasisEquiv > allowedBaseBudget + 1e-9;
  const singleParentOver12 = !isSingle && (aEquiv > 12 + 1e-9 || bEquiv > 12 + 1e-9);
  const parallelBasisWarning = !isSingle && aBasis > 0 && bBasis > 0 && Math.min(aBasis, bBasis) > 1;
  const bothTakeBasis = !isSingle && aBasis > 0 && bBasis > 0;

  // Plan Elterngeld totals: Basis months assume full care (0 part-time); Plus & Bonus months use part-time income
  const aElterngeld = aBasis * aRates.basisFull + (aPlus + partnerBonus) * aRates.plusWithPartTime;
  const bElterngeld = isSingle ? 0 : (bBasis * bRates.basisFull + (bPlus + partnerBonus) * bRates.plusWithPartTime);
  const totalElterngeld = aElterngeld + bElterngeld;

  const aPartIncomeTotal = (aPlus + partnerBonus) * aRates.partTimeNet;
  const bPartIncomeTotal = isSingle ? 0 : ((bPlus + partnerBonus) * bRates.partTimeNet);
  const totalPartTimeIncome = aPartIncomeTotal + bPartIncomeTotal;
  const totalHousehold = totalElterngeld + totalPartTimeIncome;

  const aCalendarMonths = aBasis + aPlus + partnerBonus;
  const bCalendarMonths = isSingle ? 0 : (bBasis + bPlus + partnerBonus);
  // Estimate timeline span: Basis months mostly sequential (except up to 1 parallel month) + Plus/Bonus can overlap
  const sequentialBasis = isSingle ? aBasis : Math.max(aBasis, aBasis + bBasis - 1);
  const maxParentSpan = Math.max(aCalendarMonths, bCalendarMonths);
  const timelineMonths = Math.max(maxParentSpan, sequentialBasis + Math.max(aPlus, bPlus) + partnerBonus);
  const totalClaimMonths = aCalendarMonths + bCalendarMonths;

  // Baseline comparison: Pure Basis (Couple: 12 A + 2 B = 14 months; Single: 14 A months), no part-time
  const baseABasis = isSingle ? 14 : 12;
  const baseBBasis = isSingle ? 0 : 2;
  const baselineElterngeld = baseABasis * aRates.basisFull + baseBBasis * bRates.basisFull;
  const baselineMonths = baseABasis + baseBBasis;

  return {
    mode,
    a: {
      ...aRates,
      basisMonths: aBasis,
      plusMonths: aPlus,
      bonusMonths: partnerBonus,
      equivMonths: aEquiv,
      elterngeldTotal: aElterngeld,
      partTimeTotal: aPartIncomeTotal,
      calendarMonths: aCalendarMonths
    },
    b: {
      ...bRates,
      basisMonths: bBasis,
      plusMonths: bPlus,
      bonusMonths: partnerBonus,
      equivMonths: bEquiv,
      elterngeldTotal: bElterngeld,
      partTimeTotal: bPartIncomeTotal,
      calendarMonths: bCalendarMonths
    },
    totals: {
      elterngeld: totalElterngeld,
      partTimeIncome: totalPartTimeIncome,
      household: totalHousehold,
      basisEquivUsed: totalBasisEquiv,
      allowedBaseBudget,
      partnerBonusEach: partnerBonus,
      totalClaimMonths,
      timelineMonths
    },
    baseline: {
      aBasis: baseABasis,
      bBasis: baseBBasis,
      elterngeld: baselineElterngeld,
      household: baselineElterngeld,
      months: baselineMonths
    },
    delta: {
      elterngeld: totalElterngeld - baselineElterngeld,
      household: totalHousehold - baselineElterngeld,
      months: timelineMonths - baselineMonths
    },
    checks: {
      bothQualified,
      overBudget,
      singleParentOver12,
      bothTakeBasis,
      parallelBasisWarning
    }
  };
}

if (typeof module !== 'undefined') {
  module.exports = { BEEG, replacementRate, computeParentRates, evaluatePlan };
}
