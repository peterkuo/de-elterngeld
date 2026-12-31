'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "de-elterngeld",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "DE",
    "jurisdiction": "Germany (BMFSFJ / Familienportal)",
    "taxYear": 2026,
    "effectiveFrom": "2025-04-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "BMFSFJ / Bundeselterngeld- und Elternzeitgesetz (BEEG § 1 Abs. 8, § 2, § 2a, § 4a)",
    "officialUrl": "https://familienportal.de/familienportal/familienleistungen/elterngeld",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Berlin",
    "sources": [
      "BMFSFJ Familienportal — Elterngeld Einkommensgrenze €175.000 zvE ab 01.04.2025 (Paare & Alleinerziehende).",
      "BEEG § 1 Abs. 8, § 2, § 2a, § 4, § 4a — 65 %–100 % Ersatzrate, €300 Min / €1.800 Max Basiselterngeld, €150 Min / €900 Max ElterngeldPlus, Geschwisterbonus (+10 %, min €75 Basis / €37,50 Plus)."
    ],
    "exclusions": [
      "Does not compute statutory payroll-tax-to-Elterngeld-Netto conversion from gross salary or Mehrlingszuschlag for multiple births.",
      "Does not model Partnerschaftsbonus 24–32 h/week simultaneous work-hour audits or Progressionsvorbehalt income tax effects."
    ],
    "assumptions": [
      "All EUR amounts are rounded half-up to 2 decimal places (cents).",
      "Applies uniformly to births from 2025-04-01 through 2026-12-31 under the €175,000 zvE ceiling (BEEG § 1 Abs. 8)."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "de-elterngeld-beeg-2026",
      "from": "2025-04-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "de2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "priorYearTaxableIncomeEur",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "80000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "preBirthElterngeldNetEur",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "2000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "partTimeNetEur",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "basisMonths",
      "type": "integer",
      "min": "0",
      "max": "14",
      "default": "12",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "plusMonths",
      "type": "integer",
      "min": "0",
      "max": "28",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "siblingBonus",
      "type": "enum",
      "options": [
        "no",
        "yes"
      ],
      "default": "no",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "de2026": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "ten": "10",
      "twenty": "20",
      "twentyEight": "28",
      "hundred": "100",
      "zveCapCents": "17500000",
      "netCapCents": "277000",
      "lowThresholdCents": "100000",
      "midLowThresholdCents": "120000",
      "midHighThresholdCents": "124000",
      "rateDenom": "200000",
      "rate65Num": "130000",
      "rate67Num": "134000",
      "rate100Num": "200000",
      "lowRateConst": "234000",
      "midRateConst": "254000",
      "basisMinCents": "30000",
      "basisMaxCents": "180000",
      "plusMinCents": "15000",
      "siblingBasisMinCents": "7500",
      "siblingPlusMinCents": "3750",
      "validSiblingTable": {
        "no": "1",
        "yes": "1"
      },
      "isSiblingTable": {
        "no": "0",
        "yes": "1"
      }
    }
  },
  "nodes": [
    {
      "id": "guardZve",
      "op": "round.clamp",
      "args": [
        "$in.priorYearTaxableIncomeEur"
      ],
      "hardMin": "0",
      "hardMax": "100000000",
      "errorField": "priorYearTaxableIncomeEur"
    },
    {
      "id": "guardPreNet",
      "op": "round.clamp",
      "args": [
        "$in.preBirthElterngeldNetEur"
      ],
      "hardMin": "0",
      "hardMax": "100000000",
      "errorField": "preBirthElterngeldNetEur"
    },
    {
      "id": "guardPartTime",
      "op": "round.clamp",
      "args": [
        "$in.partTimeNetEur"
      ],
      "hardMin": "0",
      "hardMax": "100000000",
      "errorField": "partTimeNetEur"
    },
    {
      "id": "guardBasisMonths",
      "op": "round.clamp",
      "args": [
        "$in.basisMonths"
      ],
      "hardMin": "0",
      "hardMax": "14",
      "errorField": "basisMonths"
    },
    {
      "id": "guardPlusMonths",
      "op": "round.clamp",
      "args": [
        "$in.plusMonths"
      ],
      "hardMin": "0",
      "hardMax": "28",
      "errorField": "plusMonths"
    },
    {
      "id": "siblingValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validSiblingTable",
        "$in.siblingBonus"
      ]
    },
    {
      "id": "guardSibling",
      "op": "round.clamp",
      "args": [
        "$n.siblingValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "siblingBonus"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "rate65Val",
      "op": "math.add",
      "args": [
        "$p.rate65Num",
        "$p.zero"
      ]
    },
    {
      "id": "rate67Val",
      "op": "math.add",
      "args": [
        "$p.rate67Num",
        "$p.zero"
      ]
    },
    {
      "id": "eligible",
      "op": "logic.lte",
      "args": [
        "$in.priorYearTaxableIncomeEur",
        "$p.zveCapCents"
      ],
      "requires": [
        "$n.guardZve"
      ]
    },
    {
      "id": "isLowNet",
      "op": "logic.lt",
      "args": [
        "$in.preBirthElterngeldNetEur",
        "$p.lowThresholdCents"
      ],
      "requires": [
        "$n.guardPreNet"
      ]
    },
    {
      "id": "isMidPlateau",
      "op": "logic.lte",
      "args": [
        "$in.preBirthElterngeldNetEur",
        "$p.midLowThresholdCents"
      ],
      "requires": [
        "$n.guardPreNet"
      ]
    },
    {
      "id": "isMidStepDown",
      "op": "logic.lt",
      "args": [
        "$in.preBirthElterngeldNetEur",
        "$p.midHighThresholdCents"
      ],
      "requires": [
        "$n.guardPreNet"
      ]
    },
    {
      "id": "lowRateRaw",
      "op": "math.sub",
      "args": [
        "$p.lowRateConst",
        "$in.preBirthElterngeldNetEur"
      ],
      "requires": [
        "$n.guardPreNet"
      ]
    },
    {
      "id": "lowRateCapped",
      "op": "math.min",
      "args": [
        "$p.rate100Num",
        "$n.lowRateRaw"
      ]
    },
    {
      "id": "midStepRate",
      "op": "math.sub",
      "args": [
        "$p.midRateConst",
        "$in.preBirthElterngeldNetEur"
      ],
      "requires": [
        "$n.guardPreNet"
      ]
    },
    {
      "id": "rateStepOrHigh",
      "op": "logic.if",
      "args": [
        "$n.isMidStepDown",
        "$n.midStepRate",
        "$n.rate65Val"
      ]
    },
    {
      "id": "ratePlateauOrAbove",
      "op": "logic.if",
      "args": [
        "$n.isMidPlateau",
        "$n.rate67Val",
        "$n.rateStepOrHigh"
      ]
    },
    {
      "id": "rateNum200k",
      "op": "logic.if",
      "args": [
        "$n.isLowNet",
        "$n.lowRateCapped",
        "$n.ratePlateauOrAbove"
      ]
    },
    {
      "id": "replacementRateBps",
      "op": "math.divRound",
      "args": [
        "$n.rateNum200k",
        "$p.twenty"
      ]
    },
    {
      "id": "cappedPreNet",
      "op": "math.min",
      "args": [
        "$in.preBirthElterngeldNetEur",
        "$p.netCapCents"
      ],
      "requires": [
        "$n.guardPreNet"
      ]
    },
    {
      "id": "rawBasisCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.cappedPreNet",
        "$n.rateNum200k",
        "$p.rateDenom"
      ]
    },
    {
      "id": "basisFloored",
      "op": "math.max",
      "args": [
        "$p.basisMinCents",
        "$n.rawBasisCents"
      ]
    },
    {
      "id": "basisBaseCents",
      "op": "math.min",
      "args": [
        "$p.basisMaxCents",
        "$n.basisFloored"
      ]
    },
    {
      "id": "plusCapCents",
      "op": "math.divRound",
      "args": [
        "$n.basisBaseCents",
        "$p.two"
      ]
    },
    {
      "id": "hasPartTime",
      "op": "logic.gt",
      "args": [
        "$in.partTimeNetEur",
        "$p.zero"
      ],
      "requires": [
        "$n.guardPartTime"
      ]
    },
    {
      "id": "rawNetDiff",
      "op": "math.sub",
      "args": [
        "$n.cappedPreNet",
        "$in.partTimeNetEur"
      ],
      "requires": [
        "$n.guardPartTime"
      ]
    },
    {
      "id": "incomeDiff",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.rawNetDiff"
      ]
    },
    {
      "id": "rawPlusWork",
      "op": "math.mulDivRound",
      "args": [
        "$n.incomeDiff",
        "$n.rateNum200k",
        "$p.rateDenom"
      ]
    },
    {
      "id": "plusWorkFloored",
      "op": "math.max",
      "args": [
        "$p.plusMinCents",
        "$n.rawPlusWork"
      ]
    },
    {
      "id": "plusWorkCapped",
      "op": "math.min",
      "args": [
        "$n.plusCapCents",
        "$n.plusWorkFloored"
      ]
    },
    {
      "id": "plusBaseCents",
      "op": "logic.if",
      "args": [
        "$n.hasPartTime",
        "$n.plusWorkCapped",
        "$n.plusCapCents"
      ]
    },
    {
      "id": "isSiblingNum",
      "op": "lookup.exact",
      "args": [
        "$p.isSiblingTable",
        "$in.siblingBonus"
      ],
      "requires": [
        "$n.guardSibling"
      ]
    },
    {
      "id": "hasSiblingBonus",
      "op": "logic.eq",
      "args": [
        "$n.isSiblingNum",
        "$p.one"
      ]
    },
    {
      "id": "basisBonus10Pct",
      "op": "math.mulDivRound",
      "args": [
        "$n.basisBaseCents",
        "$p.ten",
        "$p.hundred"
      ]
    },
    {
      "id": "basisBonusRaw",
      "op": "math.max",
      "args": [
        "$p.siblingBasisMinCents",
        "$n.basisBonus10Pct"
      ]
    },
    {
      "id": "siblingBonusBasisIf",
      "op": "logic.if",
      "args": [
        "$n.hasSiblingBonus",
        "$n.basisBonusRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "plusBonus10Pct",
      "op": "math.mulDivRound",
      "args": [
        "$n.plusBaseCents",
        "$p.ten",
        "$p.hundred"
      ]
    },
    {
      "id": "plusBonusRaw",
      "op": "math.max",
      "args": [
        "$p.siblingPlusMinCents",
        "$n.plusBonus10Pct"
      ]
    },
    {
      "id": "siblingBonusPlusIf",
      "op": "logic.if",
      "args": [
        "$n.hasSiblingBonus",
        "$n.plusBonusRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "basisWithBonus",
      "op": "math.add",
      "args": [
        "$n.basisBaseCents",
        "$n.siblingBonusBasisIf"
      ]
    },
    {
      "id": "plusWithBonus",
      "op": "math.add",
      "args": [
        "$n.plusBaseCents",
        "$n.siblingBonusPlusIf"
      ]
    },
    {
      "id": "siblingBonusBasisEur",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.siblingBonusBasisIf",
        "$n.zeroVal"
      ]
    },
    {
      "id": "monthlyBasiselterngeldEur",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.basisWithBonus",
        "$n.zeroVal"
      ]
    },
    {
      "id": "monthlyElterngeldPlusEur",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.plusWithBonus",
        "$n.zeroVal"
      ]
    },
    {
      "id": "totalBasisEur",
      "op": "math.mul",
      "args": [
        "$in.basisMonths",
        "$n.monthlyBasiselterngeldEur"
      ],
      "requires": [
        "$n.guardBasisMonths"
      ]
    },
    {
      "id": "totalPlusEur",
      "op": "math.mul",
      "args": [
        "$in.plusMonths",
        "$n.monthlyElterngeldPlusEur"
      ],
      "requires": [
        "$n.guardPlusMonths"
      ]
    },
    {
      "id": "totalElterngeldEur",
      "op": "math.add",
      "args": [
        "$n.totalBasisEur",
        "$n.totalPlusEur"
      ]
    },
    {
      "id": "basisHalfMonths",
      "op": "math.mul",
      "args": [
        "$in.basisMonths",
        "$p.two"
      ],
      "requires": [
        "$n.guardBasisMonths"
      ]
    },
    {
      "id": "totalEquivHalfMonths",
      "op": "math.add",
      "args": [
        "$n.basisHalfMonths",
        "$in.plusMonths"
      ],
      "requires": [
        "$n.guardPlusMonths"
      ]
    },
    {
      "id": "within14MonthCap",
      "op": "logic.lte",
      "args": [
        "$n.totalEquivHalfMonths",
        "$p.twentyEight"
      ]
    }
  ],
  "outputs": [
    {
      "id": "monthlyBasiselterngeldEur",
      "ref": "$n.monthlyBasiselterngeldEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "monthlyElterngeldPlusEur",
      "ref": "$n.monthlyElterngeldPlusEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalElterngeldEur",
      "ref": "$n.totalElterngeldEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "replacementRateBps",
      "ref": "$n.replacementRateBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "siblingBonusBasisEur",
      "ref": "$n.siblingBonusBasisEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "eligible",
      "ref": "$n.eligible",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "within14MonthCap",
      "ref": "$n.within14MonthCap",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
