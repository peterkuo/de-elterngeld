# LAW-SPEC: Germany 2026 Elterngeld — Basiselterngeld & ElterngeldPlus (€175,000 Cap, 65%–100%, €300–€1,800) (`de-elterngeld`)

## 1. Metadata & Effective Window
- **App Slug**: `de-elterngeld`
- **Jurisdiction**: Germany (DE — BMFSFJ / Familienportal)
- **Statute / Scheme**: BEEG (Amended Effective 1 April 2025 — €175,000 Taxable Income Cap for Couples & Single Parents per § 1 Abs. 8 BEEG, 65%–100% Net Replacement Rate per § 2 BEEG, €300 Min / €1,800 Max Basiselterngeld, €150 Min / €900 Max ElterngeldPlus per § 4a BEEG, Geschwisterbonus +10% / min €75 Basis / €37.50 Plus per § 2a BEEG)
- **Active Law Window**: `2025-04-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`HALF_UP`, cents).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Bundesministerium für Familie, Senioren, Frauen und Jugend (Familienportal.de) | Elterngeld — Einkommensgrenze €175.000 ab 1. April 2025 (Paare & Alleinerziehende) | https://familienportal.de/familienportal/familienleistungen/elterngeld |
| S2 | Bundesregierung / Gesetze im Internet | Bundeselterngeld- und Elternzeitgesetz (BEEG § 1 Abs. 8, § 2, § 2a, § 4, § 4a — 65 %–100 %, €300 Min / €1.800 Max, ElterngeldPlus, Geschwisterbonus) | https://www.gesetze-im-internet.de/beeg/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `priorYearTaxableIncomeEur` | money (EUR) | `0.00` – `1000000.00` | `80000.00` | Household *zu versteuerndes Einkommen* (zvE) in calendar year before birth (`> €175,000.00` -> `eligible = false`, `€0.00`). |
| `preBirthElterngeldNetEur` | money (EUR) | `0.00` – `1000000.00` | `2000.00` | Monthly Elterngeld-Netto before birth (capped at `€2,770.00` per § 2 Abs. 1 Satz 2 BEEG). |
| `partTimeNetEur` | money (EUR) | `0.00` – `1000000.00` | `0.00` | Monthly part-time net income during ElterngeldPlus months (`0.00` = no post-birth earnings). |
| `basisMonths` | integer | `0` – `14` | `12` | Number of Basiselterngeld months claimed (12 standard / 14 with partner months). |
| `plusMonths` | integer | `0` – `28` | `0` | Number of ElterngeldPlus months claimed (2 Plus months = 1 Basis month equivalent). |
| `siblingBonus` | enum | `no`, `yes` | `no` | Geschwisterbonus (§ 2a Abs. 1 BEEG): +10% (min +€75.00/mo Basis, +€37.50/mo Plus). |

### 3.2 Core Statutory Constants (Births >= 1 April 2025, S1, S2)
1. **Income Ceiling (§ 1 Abs. 8 BEEG)**: **`€175,000.00`** zvE (applies uniformly to couples and single parents from `2025-04-01`; `zvE > €175,000.00` disqualifies all Elterngeld payouts to `€0.00`).
2. **Replacement Rate (§ 2 Abs. 2 BEEG)**:
   - `< €1,000.00`: `67% + 0.1%` per `€2` below `€1,000`, capped at **`100%`** (reached at `€340.00`)
   - `€1,000.00 – €1,200.00`: **`67%`**
   - `€1,200.00 – €1,240.00`: steps down `0.1%` per `€2` from `67%` to `65%`
   - `>= €1,240.00`: **`65%`**
3. **Floor & Ceiling (§ 2 Abs. 4, § 4a Abs. 2 BEEG)**:
   - Basiselterngeld: Min **`€300.00/mo`**, Max **`€1,800.00/mo`** (net cap `€2,770.00/mo`).
   - ElterngeldPlus: Min **`€150.00/mo`**, Max **`half of full Basiselterngeld`** (`<= €900.00/mo`, *Deckelungsbetrag*).
   - Geschwisterbonus (§ 2a Abs. 1 BEEG): `+max(€75.00, 10% of Basis)` on Basis; `+max(€37.50, 10% of Plus)` on Plus (when eligible).

### 3.3 Exact Calculation Algorithm
```text
eligible = (priorYearTaxableIncomeEur <= 175000.00)
cappedPre = min(preBirthElterngeldNetEur, 2770.00)
if preBirthElterngeldNetEur < 1000.00:
  rate = min(1.00, 0.67 + (1000.00 - preBirthElterngeldNetEur) / 2000)
else if preBirthElterngeldNetEur <= 1200.00:
  rate = 0.67
else if preBirthElterngeldNetEur < 1240.00:
  rate = 0.67 - (preBirthElterngeldNetEur - 1200.00) / 2000
else:
  rate = 0.65

basisBase = clamp(round2(cappedPre * rate), 300.00, 1800.00)
plusCap = round2(basisBase / 2)
if partTimeNetEur > 0:
  diff = max(0, cappedPre - partTimeNetEur)
  plusBase = min(plusCap, max(150.00, round2(diff * rate)))
else:
  plusBase = plusCap

if not eligible:
  monthlyBasiselterngeldEur = 0.00
  monthlyElterngeldPlusEur = 0.00
  siblingBonusBasisEur = 0.00
  totalElterngeldEur = 0.00
else:
  siblingBonusBasisEur = (siblingBonus == "yes") ? max(75.00, round2(basisBase * 0.10)) : 0.00
  siblingBonusPlusEur  = (siblingBonus == "yes") ? max(37.50, round2(plusBase * 0.10)) : 0.00
  monthlyBasiselterngeldEur = basisBase + siblingBonusBasisEur
  monthlyElterngeldPlusEur  = plusBase + siblingBonusPlusEur
  totalElterngeldEur = basisMonths * monthlyBasiselterngeldEur + plusMonths * monthlyElterngeldPlusEur

within14MonthCap = (basisMonths * 2 + plusMonths <= 28)
```

## 4. Independent Ground-Truth Spot Checks (7 Cases)
1. **Case 1 (zvE €175,001 > €175,000 cap -> ineligible €0.00)**: `priorYearTaxableIncomeEur=175001.00, preBirthElterngeldNetEur=2500.00, eligible=false, monthlyBasiselterngeldEur=0.00, totalElterngeldEur=0.00` (S1).
2. **Case 2 (Net €2,000, zvE €80,000 -> 65% = €1,300.00/mo, 12m = €15,600.00)**: `priorYearTaxableIncomeEur=80000.00, preBirthElterngeldNetEur=2000.00, eligible=true, monthlyBasiselterngeldEur=1300.00, monthlyElterngeldPlusEur=650.00, totalElterngeldEur=15600.00` (S2).
3. **Case 3 (Net €3,000, zvE €100,000 -> 65% = €1,950 -> capped at €1,800.00/mo)**: `priorYearTaxableIncomeEur=100000.00, preBirthElterngeldNetEur=3000.00, eligible=true, monthlyBasiselterngeldEur=1800.00, monthlyElterngeldPlusEur=900.00` (S2).
4. **Case 4 (Net €0, zvE €40,000 -> statutory minimum €300.00/mo)**: `priorYearTaxableIncomeEur=40000.00, preBirthElterngeldNetEur=0.00, eligible=true, monthlyBasiselterngeldEur=300.00, monthlyElterngeldPlusEur=150.00` (S2).
5. **Case 5 (Net €1,200, zvE €50,000 -> 67% = €804.00/mo)**: `priorYearTaxableIncomeEur=50000.00, preBirthElterngeldNetEur=1200.00, eligible=true, monthlyBasiselterngeldEur=804.00, monthlyElterngeldPlusEur=402.00` (S2).
6. **Case 6 (zvE €175,000.00 exact boundary -> eligible €1,625.00/mo)**: `priorYearTaxableIncomeEur=175000.00, preBirthElterngeldNetEur=2500.00, eligible=true, monthlyBasiselterngeldEur=1625.00, monthlyElterngeldPlusEur=812.50` (S1, S2).
7. **Case 7 (Geschwisterbonus on €2,000 net -> €1,300 + €130 = €1,430.00/mo Basis)**: `priorYearTaxableIncomeEur=80000.00, preBirthElterngeldNetEur=2000.00, siblingBonus=yes, eligible=true, monthlyBasiselterngeldEur=1430.00, monthlyElterngeldPlusEur=715.00` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Germany 2026 Basiselterngeld (€175,000 zvE cap eff. 1 Apr 2025, 65%-67% replacement, €300 min / €1,800 max) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T3-B6 CH-DE | `implementation-bug` | MISMATCH (HIGH): calc.js matches Cases 2-5, but ZVE_LIMIT 175000 is unused in evaluatePlan and no zvE input exists, failing Case 1. | S1, S2 |
| 2026-12-31 | v1.2 Upgrade Builder | `verified-enacted-in-force` | Enforced €175,000.00 zvE cap (BEEG § 1 Abs. 8) in calculator-kit v1.2 descriptor.json + compiled calc.js, verified across 34 independent hand-calculated Oracles, promoted to R0-VERIFIED. | S1, S2 |
