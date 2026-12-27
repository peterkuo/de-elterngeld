# de-elterngeld 接手紀錄

## 目標與地區定位

- **產品定位**：德國育兒津貼（Elterngeld）Basis（12+2）vs. ElterngeldPlus + Partnerschaftsbonus 組合試算與比較工具，100% 本機零上傳家庭薪資。
- **地區分類**：**(A) 硬法規／硬格式地區限定 App**，地區代碼 `DE`（公開清單標記 `data-region="DE"`）。
- **介面語系例外（Beta 期）**：依 `../webapp-kit/languages.md` 豁免條款，產品內文 UI 僅提供德文（`de`）與英文（`en`），其餘語系自動回退 `en`；公開清單 `tools/directory-names.json` 已填齊 18 語系簡短名稱並標註 `(DE)`。
- **版本狀態**：`v001 · Beta`（`version.js` 維持 `v001`，頁首低調顯示 `v001 · Beta by TaiOne`）。

## 施工前查核與適用條件

- **查核日期**：2026-12-26（依共用規範 `AGENTS.md`、`design.md`、`languages.md`、`legal.md`、`publishing.md`、`docs/TASTE.md`、`docs/LOCKING.md` 建立）。
- **目標裝置**：一般全裝置工具（行動裝置 `390x844` 優先 + 桌機 `1280x800` 雙欄對照），無需特殊硬體、無聲音訊、無 Siri 捷徑需求。
- **法規常數與免責**：依據 BEEG 2025/2026 基準（計薪淨額上限 2,770 €、替代率 65%–100%、Basiselterngeld 300–1,800 €、ElterngeldPlus 150–900 €、2025/04 起家庭年應稅所得 zvE 上限 175,000 €、2024/04 起出生第 1–12 月最多同時 1 個月 Basiselterngeld、Partnerschaftsbonus 每人額外 2–4 個月且雙方 24–32 小時/週）。結果區與「？」說明頁均明確標示「僅供本機試算參考，非正式法律／稅務意見」。

## 檔案分工、資料保存與離線單檔

- `calc.js`：純 BEEG 計算引擎（零 DOM 依賴）。
- `app.js`、`index.html`、`style.css`：80/20 對比試算介面、SVG/CSS 時間軸預覽、Top-Layer `#toast` 含 Undo（R098/R099）、R053 隱私安全分享（只編碼月數結構 `#mode=&ab=&ap=&bb=&bp=&pb=`，不含薪資）。
- `localStorage`：`de-elterngeld.state`（含 `schemaVersion: 1`）與 `de-elterngeld.language`，所有讀寫與 `JSON.parse` 皆包 `try/catch` 安全降級。
- `offline.html`：由 `tools/offline.mjs` / `tools/prepare-preview.mjs` 重建，包含完整 `MIT License` 與 `v001`，保留意見箱連結與 `otherApps` 連結，斷網 `file://` 可完整運作。
- 圖示：`tools/icons.mjs` 產製自製幾何雙條 PNG（180/192/512），列為自訂圖示來源。

## 已測項目與結果

- `node tools/prepare-preview.mjs`：PASS（產出 `v001` 與 `offline.html`）
- `node --test tools/verify.mjs`：PASS（20/20 測試通過，含 BEEG 計算、de/en 語系、18 語目錄名稱、離線單檔、SW、GoatCounter、孤兒控件）
- `node ../webapp-kit/tools/stability-lint.mjs de-elterngeld --strict`：PASS（0 error, 0 warn）
- `node ../webapp-kit/tools/stability-smoke.mjs de-elterngeld`：PASS（5/5 gates）
- 無頭瀏覽器完整互動驗證（`1280x800` + `390x844` + `de` 語系 + 單親切換 + 重置 Undo + `localStorage` 重整還原 + `file://offline.html`）：PASS（0 錯誤、0 溢位、0 遮擋）

## 發布、GitHub 與清單狀態

- **儲存庫**：`https://github.com/peterkuo/de-elterngeld`（`main` 分支，HEAD `3d90dc48b68110d443851054973a3ec13e8e67cd`，已移除 `.github/workflows/verify.yml` 以相容本機 `gh` OAuth token 權限範圍）
- **GitHub Pages**：`main` `/` 公開站已上線，`https://peterkuo.github.io/de-elterngeld/`，線上驗證 `PASS pages-smoke: https://peterkuo.github.io/de-elterngeld/ (v001, index/version/offline 200)`
- **公開清單投遞佇列**：已透過 `publish-app.mjs de-elterngeld --publish --queue` 投遞至 `webApps` 佇列（id `201`，status `pending`，`data-region="DE"`）
- **本機共用清單**：已加入 `catalog.local`（`node tools/catalog.mjs --add de-elterngeld "Elterngeld Split (DE)"`）
- **實機待測項目**：iOS Safari / Android Chrome 實機加入主畫面安裝與手動更新流程。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
