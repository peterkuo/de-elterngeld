# LAW-SPEC: Germany 2026 Basiselterngeld (€175,000 Cap, 65%–67%, €300–€1,800) (`de-elterngeld`)

## 1. Metadata & Effective Window
- **App Slug**: `de-elterngeld`
- **Jurisdiction**: Germany (DE — BMFSFJ / Familienportal)
- **Statute / Scheme**: BEEG (Amended Effective 1 April 2025 — €175,000 Taxable Income Cap for Couples & Single Parents, 65%–67% Net Replacement Rate, €300 Min / €1,800 Max, 12+2 Partner Months)
- **Active Law Window**: `2025-04-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Bundesministerium für Familie, Senioren, Frauen und Jugend (Familienportal.de) | Elterngeld — Einkommensgrenze €175.000 ab 1. April 2025 (Paare & Alleinerziehende) | https://familienportal.de/familienportal/familienleistungen/elterngeld |
| S2 | Bundesregierung / Gesetze im Internet | Bundeselterngeld- und Elternzeitgesetz (BEEG § 1 Abs. 8, § 2 — 65 %–67 %, €300 Min / €1.800 Max, 14 Monate) | https://www.gesetze-im-internet.de/beeg/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `priorYearTaxableIncomeEur` | number | `>= 0` | `80000` | Household *zu versteuerndes Einkommen* (zvE) in calendar year before birth (`> €175,000` -> `€0` ineligible). |
| `preBirthElterngeldNetEur` | number | `>= 0` | `2000` | Monthly Elterngeld-Netto before birth (with zero post-birth income for Basiselterngeld). |

### 3.2 Core Statutory Constants (Births >= 1 April 2025, S1, S2)
1. **Income Ceiling**: **`€175,000`** zvE (applies uniformly to couples and single parents from `2025-04-01`).
2. **Replacement Rate (`preBirthElterngeldNetEur >= 1000`)**:
   - `€1,000 – €1,200`: **`67%`**
   - `€1,200 – €1,240`: steps down `0.1%` per `€2` from `67%` to `65%`
   - `>= €1,240`: **`65%`**
3. **Floor & Ceiling**: Min **`€300.00/mo`**, Max **`€1,800.00/mo`** (for Basiselterngeld; 12 months single / 14 months with partner).

### 3.3 Exact Calculation Algorithm
```text
if priorYearTaxableIncomeEur > 175000:
  eligible = false; monthlyBasiselterngeldEur = 0
else:
  eligible = true
  rate = (net >= 1240) ? 0.65 : (net <= 1200 ? 0.67 : (0.67 - ((net - 1200) / 2) * 0.001))
  monthlyBasiselterngeldEur = round2(min(1800, max(300, preBirthElterngeldNetEur * rate)))
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (zvE €175,001 > €175,000 cap -> ineligible €0.00)**: `priorYearTaxableIncomeEur=175001, preBirthElterngeldNetEur=2500, eligible=false, monthlyBasiselterngeldEur=0` (S1).
2. **Case 2 (Net €2,000, zvE €80,000 -> 65% = €1,300.00/mo)**: `priorYearTaxableIncomeEur=80000, preBirthElterngeldNetEur=2000, monthlyBasiselterngeldEur=1300` (S2).
3. **Case 3 (Net €3,000, zvE €100,000 -> 65% = €1,950 -> capped at €1,800.00/mo)**: `priorYearTaxableIncomeEur=100000, preBirthElterngeldNetEur=3000, monthlyBasiselterngeldEur=1800` (S2).
4. **Case 4 (Net €0, zvE €40,000 -> statutory minimum €300.00/mo)**: `priorYearTaxableIncomeEur=40000, preBirthElterngeldNetEur=0, monthlyBasiselterngeldEur=300` (S2).
5. **Case 5 (Net €1,200, zvE €50,000 -> 67% = €804.00/mo)**: `priorYearTaxableIncomeEur=50000, preBirthElterngeldNetEur=1200, monthlyBasiselterngeldEur=804` (S2).

## 5. Uncertainties & Open Questions
- Runtime discrepancy (`MISMATCH`, `HIGH`): `calc.js:7-52` matches 2026 replacement rates and Cases 2–5 (`€1,300 / €1,800 / €300 / €804`), but `ZVE_LIMIT: 175000` (`calc.js:17`) is never evaluated in `evaluatePlan` (`calc.js:87-201`) and no zvE input exists in `index.html:167-189`, failing Case 1 (`€175,001` zvE -> `€0`).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Germany 2026 Basiselterngeld (€175,000 zvE cap eff. 1 Apr 2025, 65%-67% replacement, €300 min / €1,800 max) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T3-B6 CH-DE | `implementation-bug` | MISMATCH (HIGH): calc.js matches Cases 2-5, but ZVE_LIMIT 175000 is unused in evaluatePlan and no zvE input exists, failing Case 1. | S1, S2 |
