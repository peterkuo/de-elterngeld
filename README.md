# Elterngeld Split (`de-elterngeld`)

> **Region-locked (DE)** · **Beta (`v001 · Beta`)** · [Public Directory](https://peterkuo.github.io/webApps/)

A 100% local, zero-upload static Web App that compares German **Basiselterngeld (12+2 months)** against **ElterngeldPlus** and **Partnerschaftsbonus** combinations with part-time income (`Elterngeld-Netto`), running completely offline in the browser.

## Core features

- **Local BEEG calculation (2025/2026 rules)**: Computes the 65%–100% replacement rate (67% for €1,000–€1,200, sliding 67%→65% up to €1,240, 65% above, capped at €2,770 pre-birth net), monthly Basiselterngeld (€300–€1,800), and ElterngeldPlus (€150–€900, capped at half the full Basis amount with part-time income).
- **Couple (12+2) & Single-parent (14) modes**: Instant presets (*Classic Basis*, *Mix Basis + Plus*, *Max Plus + Bonus*) plus fine-grained steppers for Parent A/B Basis & Plus months and Partnerschaftsbonus (+2/+3/+4 months each at 24–32 h/week).
- **Statutory guardrails**: Live Basis-equivalent budget meter (`12` or `14`), warning if one parent exceeds 12 Basis-equivalents, and reminder for the April 2024 simultaneous Basiselterngeld limit (max 1 month in months 1–12).
- **Privacy by design**: Salaries and plans stay in your browser (`localStorage`). The **Share split** action exports a readable summary and split-only URL hash (`#mode=...&ab=...`) without embedding salary numbers.
- **Languages**: Native German (`de`) and English (`en`), with automatic fallback to `en` for other browser languages.

## Disclaimer

This tool provides non-binding model calculations based on BEEG 2025/2026 parameters (taxable income cap €175,000/year from April 2025). It is **not** legal or tax advice.

## Page views

On the official site (`https://peterkuo.github.io/de-elterngeld/`), [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/de-elterngeld/`. Local previews, offline launches and downloaded HTML files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy; use **? → Check for updates and install** in the installed app to upgrade it. Use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`).

## Development

Use Node.js 22.15+ or 24+ and Git from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
