# de-elterngeld 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

## 地區限定與語系例外

- **分類**：**(A) 硬法規／硬格式地區限定 App**
- **地區代碼（ISO 3166-1 alpha-2）**：`DE`（德國，公開清單 `webApps` 標記 `data-region="DE"`）。
- **法規依據**：德國《聯邦育兒津貼與育兒假法》（Bundeselterngeld- und Elternzeitgesetz, **BEEG**，2025/2026 基準：最高計薪淨額 2,770 €、Basiselterngeld 300–1,800 €、ElterngeldPlus 150–900 €、2025/04 起家庭年應稅所得上限 zvE 175,000 €、2024/04 起出生第 1–12 月最多同時領 1 個月 Basiselterngeld、Partnerschaftsbonus 每人額外 2–4 個月且雙方每週工時 24–32 小時）。
- **介面語系例外（Beta 期豁免）**：依 `../webapp-kit/languages.md` 與本次專案規格，產品內文 UI **僅提供目標國母語（`de`）與英文（`en`）**，其餘語系安全回退至 `en`；公開清單用的 `tools/directory-names.json` 仍完整填齊 18 語系簡短名稱並標註 `(DE)`。未來轉正式版（移除 `Beta`）時再依需要評估是否補齊 18 語系。
- **發行標記**：目前為 `v001 · Beta`（僅在頁首版號旁顯示低調 `Beta`，`version.js` 保持標準格式 `v001`）。

## 開發與驗證指令

- `node tools/prepare-preview.mjs`：編版並重建 `offline.html`
- `node --test tools/verify.mjs`：單元、離線單檔、SW、GoatCounter、語系與孤兒控件驗證
- `node tools/preview.mjs`：本機預覽伺服器
- `node ../webapp-kit/tools/stability-lint.mjs de-elterngeld`：靜態穩定性與 SW 一致性檢查
- `node ../webapp-kit/tools/stability-smoke.mjs de-elterngeld`：無頭瀏覽器 5 關混沌煙霧測試
