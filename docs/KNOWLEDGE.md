# de-elterngeld 專案知識庫

> 最後壓縮日期：2026-12-26
> 本檔為 `de-elterngeld` 專案專屬知識（純標準 Markdown、隨專案 Git 保存）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 為德國育兒家庭提供 **100% 本機零上傳** 的 Elterngeld Basis（12+2）與 ElterngeldPlus + Partnerschaftsbonus 組合試算器，協助父母在不把家庭薪資上傳給第三方網站的前提下，直觀比較不同請假與兼職組合的總補助與現金流。

### 🏛️ 不可動憲法原則
- **(A) 類硬地區限定（`DE`）**：綁定德國 BEEG 法規（2025/2026 基準），介面清楚標示「Germany · BEEG」與非法律／稅務意見免責聲明。
- **隱私零外洩**：薪資數字絕不寫入分享 URL（僅編碼月數組合 `#mode=&ab=&ap=&bb=&bp=&pb=`）、絕不寫入統計或伺服器。
- **語系規格**：產品內文 UI 僅提供 `de`（德文母語）與 `en`（英文），其他語系回退 `en`；`tools/directory-names.json` 維持 18 語系並標註 `(DE)`。

## 💡 第二層：給人看的技術真相與決策依據

- `2026-12-26`｜計算模型邊界｜本工具採用「已算出的 Elterngeld-Netto」作為輸入（簡化掉稅級 Steuertabelle I–VI 與 Kirchensteuer 粗估），以維持 80/20 極簡介面與高準確度｜未來若需擴充，可於「？」或選用面板提供 Brutto→Elterngeld-Netto 速算輔助。
- `2026-12-26`｜Beta 期雙語架構｜因屬 `(A)` 類德國限定 Beta 工具，介面與 `verify.mjs` 固定驗證 `de` 與 `en`；`stability-smoke.mjs` 與 `tools/smoke.mjs` 會測 `de` 最長字串換行且自動略過不存在的 `ar`。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-26`｜將計算純邏輯抽離至 `calc.js`｜使 BEEG 核心規則可在 Node `verify.mjs`、Browser 與 `offline.html` 共用同一份程式，並列入 `sw.js` 預快取清單。

### 🚫 故意不做／已否決方案
- 不在分享連結內塞入父母薪資（`aPre`、`aPart`、`bPre`、`bPart`），避免家庭薪資隨瀏覽紀錄或通訊軟體外流。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無）
