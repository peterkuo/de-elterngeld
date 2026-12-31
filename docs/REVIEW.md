# de-elterngeld 多觀點產品評審報告（v2.0）

- **評審日期**：2026-12-27｜**批次**：B7-A（DE）｜**版本**：`v001 · Beta`
- **總分**：**85 / 100**（🟡 **堪用待打磨 `polish`**｜修補 6 顆 38px 過小按鈕與 `R105 !important` 後可挑戰 90+）

## 五維評分表

| 維度 | 分數 | 核心評語 |
|---|---:|---|
| 價值與痛點定位 | 92 | 100% 本機零上傳試算德國 Elterngeld Basis vs Plus＋Partnerschaftsbonus，極具家庭剛需 |
| 視覺美學與克制 | 90 | 首屏三格總額比較卡＋雙親時間軸條清楚直觀，暖白＋墨綠配色克制耐看 |
| 雙端佈局與互動 | 78 | 雙端零溢位零重疊，但實測抓出 6 顆高度僅 38px 按鈕（低於 44px 單手底線），且探針預設未觸發互動 |
| 規範與隱私底線 | 84 | `R110`、零 CDN、零錯誤、薪資不寫入分享 URL 全 PASS；缺 `R105 !important`（live `hidViol=0`） |
| 在地法規完整度 | 88 | 涵蓋 BEEG 2025/2026 上下限、€175k 收入門檻與 2024 年 4 月起 Basis 並行最多 1 個月新規 |

## 合規與底線核查

- **R105 全域 `[hidden]`**：⚠️ 缺 `!important`（靜態 `R105=N`，實機 `hidViol=0`）
- **R110 雙導流與分享**：✅ PASS（`#otherApps` 僅置於「？」底部；`#shareBtn` 放主頁結果區且僅編碼月數不含薪資）
- **R042 / 穩定度**：✅ PASS（`console=0`、`page=0`、`failReq=0`、`extReq=0`、`CDN=0`、`NativeDlg=[]`、`Offline=Y`）
- **地區法規與免責**：✅ 標示 `Germany · BEEG`、2025/2026 基準常數與非法律／稅務意見免責

## 尊重 `KNOWLEDGE.md` 定位確認

- 尊重其採用「已算出的 Elterngeld-Netto」作為輸入的 80/20 克制邊界，不要求塞入複雜稅級表。
- 肯定其隱私鐵律：分享連結僅帶月數組合，絕不將父母薪資寫入 URL 或統計。

## 實機截圖觀察（桌機 1280×800 ＋ 手機 390×844）

- **桌機**：首屏直接呈現 `Total Elterngeld 22,320 €`、`Elterngeld + Part-time 35,520 €`、`Coverage Span 19 mo` 與雙親時間軸條，視覺層次清楚；但下方 `Couple (12+2) / Single parent (14)` 與 `Partnerschaftsbonus` 區有 6 顆按鈕高度僅 38px。
- **手機**：`hdrH=104` 換行自然，三格比較卡改為單欄堆疊閱讀順暢，`shRatio=2.81` 略偏長，同批 6 顆按鈕在手機端亦為 38px 偏矮。

## Top 3 高槓桿建議

1. **加大 6 顆小按鈕至 ≥ 44px**：將 `modeCouple`、`modeSingle`、`bonus0/2/3/4` 的 `min-height` 由 `38px` 提高至 `44px`，完全符合手機單手操作底線。
2. **補齊 R105 底線（1 行 CSS）**：於 `style.css` 加入 `[hidden] { display: none !important; }`。
3. **精簡手機垂直捲動**：手機版 `shRatio=2.81`，可考慮將雙親月數輸入採分頁或緊湊對齊，縮短滑動距離。
