'use strict';

const messages = {
  de: {
    title: 'Elterngeld Basis & Plus Rechner Deutschland (2026)',
    skipToMain: 'Zum Rechner springen',
    appName: 'Elterngeld 2026 (DE)',
    appSub: 'Deutschland · BEEG 2026 · €175.000 zvE-Grenze · Basis & Plus',
    langLabel: 'Sprache',
    offlineSave: 'Offline-Version',
    offlineTitle: 'Eigenständige Offline-HTML-Datei herunterladen',
    about: 'Info',
    close: 'Schließen',
    lawBadge: 'BEEG ab 01.04.2025: €175.000 zvE-Grenze · 65 %–100 % Ersatzrate · €300–€1.800 Basis · €150–€900 Plus',
    msBasis: 'Basis / Mon.',
    msPlus: 'Plus / Mon.',
    msTotal: 'Gesamt',
    inputsHeading: 'Einkommen, Monate & Bonus (2026)',
    resetBtn: 'Zurücksetzen',
    presetBasis12: 'Basis 12 Mon. (€2.000)',
    presetMaxCap: 'Höchstsatz 14 Mon.',
    presetPlusMix: 'Mix 6 Basis + 12 Plus',
    presetOverZve: 'Über €175.000 zvE',
    lblZve: 'Vorjahres-zvE Haushalt (EUR/Jahr)',
    hintZve: 'Zu versteuerndes Einkommen im Kalenderjahr vor Geburt (Grenze €175.000 ab 01.04.2025, ohne Tausenderpunkte).',
    lblPreNet: 'Elterngeld-Netto vor Geburt (EUR)',
    hintPreNet: 'Monatliches Netto vor Geburt (gedeckelt bei €2.770 für Höchstsatz €1.800).',
    lblPartTime: 'Teilzeit-Netto im Plus (EUR/Mon.)',
    hintPartTime: 'Optionales Teilzeit-Netto während ElterngeldPlus-Monaten (0 = kein Zuverdienst).',
    lblBasisMonths: 'Basiselterngeld-Monate (0–14)',
    hintBasisMonths: '12 Monate regulär, bis 14 mit Partnermonaten.',
    lblPlusMonths: 'ElterngeldPlus-Monate (0–28)',
    hintPlusMonths: '2 Plus-Monate entsprechen 1 Basis-Monat.',
    lblSibling: 'Geschwisterbonus (§ 2a BEEG)',
    sibNo: 'Kein Geschwisterbonus',
    sibYes: 'Geschwisterbonus (+10 %)',
    hintSibling: '+10 % Zuschlag (mind. +€75 Basis / +€37,50 Plus) bei weiterem Kind unter 3 J. oder zwei Kindern unter 6 J.',
    saveToggle: 'In diesem Browser speichern',
    clearSaved: 'Gespeicherte Daten löschen',
    confirmClear: 'Löschen bestätigen?',
    cancelBtn: 'Abbrechen',
    resultsHeading: 'Elterngeld Berechnung (2026)',
    copyBtn: 'Kopieren',
    csvBtn: 'CSV-Export',
    shareBtn: 'Teilen',
    printBtn: 'A4 drucken',
    kpiBasis: 'Basiselterngeld / Monat',
    kpiPlus: 'ElterngeldPlus / Monat',
    kpiTotal: 'Gesamtbetrag (Plan)',
    kpiRate: 'Ersatzrate (§ 2 BEEG)',
    breakdownHeading: 'Gesetzliche Berechnungsdetails (BEEG 2026)',
    rowEligibility: 'Einkommensgrenze (€175.000 zvE)',
    rowRate: 'Angewandte Ersatzrate (§ 2 Abs. 2)',
    rowBasis: 'Monatliches Basiselterngeld',
    rowPlus: 'Monatliches ElterngeldPlus',
    rowSibling: 'Geschwisterbonus (Basis/Mon.)',
    rowBudget: 'Monatsbudget (max. 14 Basis-Äquiv.)',
    rowTotal: 'Gesamt-Elterngeld im Zeitraum',
    valEligibleYes: 'Anspruchsberechtigt (≤ €175.000)',
    valEligibleNo: 'Kein Anspruch (> €175.000 zvE)',
    valBudgetOk: 'Im Rahmen (≤ 14 Basis-Äquiv.)',
    valBudgetOver: 'Überschreitet 14 Basis-Äquiv.',
    stEligibleOk: 'Anspruch besteht (zvE ≤ €175.000 gemäß § 1 Abs. 8 BEEG). Alle Monats- und Gesamtbeträge aktiv.',
    stOverBudget: 'Hinweis: Die gewählten Basis- und Plus-Monate überschreiten 14 Basis-Äquivalente (ohne Partnerschaftsbonus).',
    stIneligibleZve: 'Kein Elterngeldanspruch: Das Vorjahres-zvE übersteigt die gesetzliche Einkommensgrenze von €175.000 (§ 1 Abs. 8 BEEG ab 01.04.2025).',
    errInvalidInput: 'Bitte markiertes Feld prüfen (nicht-negative Zahlen ohne Tausendertrennzeichen im gültigen Bereich).',
    sourcesHeading: 'Rechtsgrundlagen (2026) & Grenzen',
    caveatText: 'Offline-Richtwertrechner gemäß BEEG (Stand 2026, inkl. €175.000 zvE-Grenze ab 01.04.2025, 65 %–100 % Ersatzrate, €300–€1.800 Basiselterngeld, €150–€900 ElterngeldPlus, Geschwisterbonus +10 %). Ohne Brutto-zu-Elterngeld-Netto-Pauschalen, Mehrlingszuschlag oder Progressionsvorbehalt.',
    aboutBody: '100 % lokaler Offline-Rechner für deutsches Elterngeld (BEEG 2026: Basiselterngeld, ElterngeldPlus, €175.000 zvE-Grenze und Geschwisterbonus). Alle Daten bleiben auf Ihrem Gerät.',
    fixedVersion: 'Offline-Einzeldatei (ohne automatische Online-Updates).',
    manualCopyLabel: 'Zwischenablage blockiert — Text unten markieren und kopieren:',
    copied: 'Zusammenfassung kopiert.',
    shared: 'Link kopiert.',
    copyFailed: 'Manuelles Kopierfeld geöffnet.',
    csvDone: 'CSV-Datei exportiert.',
    undoNotice: 'Änderung angewendet. Rückgängig möglich.',
    undoBtn: 'Rückgängig',
    browserUpdates: 'Automatische Online-Updates',
    checkUpdate: 'Nach Updates suchen',
    checking: 'Prüfe…',
    latest: 'Aktuell',
    updated: 'Update bereit',
    updateFailed: 'Update-Prüfung fehlgeschlagen',
    conflictNotice: 'Gespeicherte Daten wurden in einem anderen Tab geändert.',
    reloadLatest: 'Neu laden',
    overwriteSaved: 'Überschreiben',
    corruptNotice: 'Beschädigter lokaler Speicher erkannt.',
    recoverDefaults: 'Wiederherstellen',
    clearCorruptOnly: 'Nur Speicher löschen',
    resetInputsToo: 'Speicher & Felder zurücksetzen',
    clearFailedNotice: 'Browser-Speicher konnte nicht gelöscht werden.',
    retryClear: 'Erneut versuchen',
    shareApp: "Diese App teilen"
  },
  en: {
    title: 'Germany Elterngeld Basis & Plus Calculator (2026)',
    skipToMain: 'Skip to calculator',
    appName: 'DE Elterngeld 2026',
    appSub: 'Germany · BEEG 2026 · €175,000 zvE Cap · Basis & Plus',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML file',
    about: 'About',
    close: 'Close',
    lawBadge: 'BEEG eff. 2025-04-01: €175,000 zvE Cap · 65%–100% Replacement · €300–€1,800 Basis · €150–€900 Plus',
    msBasis: 'Basis / mo',
    msPlus: 'Plus / mo',
    msTotal: 'Total',
    inputsHeading: 'Income, Months & Bonus (2026)',
    resetBtn: 'Reset',
    presetBasis12: 'Basis 12 mo (€2,000)',
    presetMaxCap: 'Max Cap 14 mo',
    presetPlusMix: 'Mix 6 Basis + 12 Plus',
    presetOverZve: 'Over €175,000 zvE',
    lblZve: 'Prior-Year Household zvE (EUR/yr)',
    hintZve: 'Taxable income (zu versteuerndes Einkommen) in calendar year before birth (€175,000 cap from 2025-04-01, ungrouped).',
    lblPreNet: 'Pre-Birth Elterngeld Net (EUR/mo)',
    hintPreNet: 'Monthly Elterngeld-Netto before birth (capped at €2,770 for €1,800 Basis maximum).',
    lblPartTime: 'Part-Time Net in Plus (EUR/mo)',
    hintPartTime: 'Optional monthly net earnings during ElterngeldPlus months (0 = no post-birth income).',
    lblBasisMonths: 'Basiselterngeld Months (0–14)',
    hintBasisMonths: '12 months standard, up to 14 with partner months.',
    lblPlusMonths: 'ElterngeldPlus Months (0–28)',
    hintPlusMonths: '2 ElterngeldPlus months equal 1 Basis month.',
    lblSibling: 'Geschwisterbonus (§ 2a BEEG)',
    sibNo: 'No sibling bonus',
    sibYes: 'Sibling bonus (+10%)',
    hintSibling: '+10% bonus (min +€75 Basis / +€37.50 Plus) with another child under 3 or two children under 6.',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Elterngeld Estimate (2026)',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiBasis: 'Basiselterngeld / Month',
    kpiPlus: 'ElterngeldPlus / Month',
    kpiTotal: 'Total Benefit (Plan)',
    kpiRate: 'Replacement Rate (§ 2)',
    breakdownHeading: 'Statutory Calculation Breakdown (BEEG 2026)',
    rowEligibility: 'Income Ceiling (€175,000 zvE)',
    rowRate: 'Applied Replacement Rate (§ 2 Abs. 2)',
    rowBasis: 'Monthly Basiselterngeld',
    rowPlus: 'Monthly ElterngeldPlus',
    rowSibling: 'Sibling Bonus (Basis/mo)',
    rowBudget: 'Month Budget (max 14 Basis-equiv.)',
    rowTotal: 'Total Elterngeld for Plan',
    valEligibleYes: 'Eligible (<= €175,000 zvE)',
    valEligibleNo: 'Ineligible (> €175,000 zvE)',
    valBudgetOk: 'Within 14 Basis-equiv.',
    valBudgetOver: 'Exceeds 14 Basis-equiv.',
    stEligibleOk: 'Eligible under BEEG § 1 Abs. 8 (prior-year zvE <= €175,000). Monthly and plan totals active.',
    stOverBudget: 'Note: Combined Basis + Plus months exceed 14 Basis-equivalents (excluding Partnerschaftsbonus).',
    stIneligibleZve: 'Ineligible (€0.00): Prior-year household taxable income (zvE) exceeds the €175,000 statutory limit (§ 1 Abs. 8 BEEG).',
    errInvalidInput: 'Check the highlighted input (ungrouped non-negative numbers within valid range).',
    sourcesHeading: 'Legal Basis (2026) & Scope Limits',
    caveatText: 'Offline indicative calculator based on German BEEG (2026 rules, €175,000 zvE cap eff. 2025-04-01, 65%–100% replacement rate, €300–€1,800 Basis, €150–€900 Plus, +10% Geschwisterbonus). Excludes gross-to-Elterngeld-Netto payroll deduction tables, multiple-birth supplements, and Progressionsvorbehalt tax effects.',
    aboutBody: '100% local offline calculator for German Elterngeld (BEEG 2026: Basiselterngeld, ElterngeldPlus, €175,000 zvE cap, and Geschwisterbonus). No data leaves your device.',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic online updates).',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    copied: 'Summary copied.',
    shared: 'Link copied.',
    copyFailed: 'Manual copy box opened.',
    csvDone: 'CSV exported.',
    undoNotice: 'Change applied. You can undo.',
    undoBtn: 'Undo',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Up to date',
    updated: 'Update ready',
    updateFailed: 'Update check failed',
    conflictNotice: 'Saved data was updated in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite',
    corruptNotice: 'Corrupted local storage detected.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear storage only',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Unable to clear browser storage.',
    retryClear: 'Retry',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '德國育兒津貼 Elterngeld 2026 試算',
    skipToMain: '跳至試算表',
    appName: '德國育兒津貼 2026',
    appSub: '德國 · BEEG 2026 · €175,000 排富門檻 · Basis 與 Plus',
    langLabel: '語言',
    offlineSave: '離線版本',
    offlineTitle: '下載可完全離線使用的單檔 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: 'BEEG 2025-04-01 起：€175,000 zvE 上限 · 65%–100% 替代率 · €300–€1,800 Basis · €150–€900 Plus',
    msBasis: 'Basis 月額',
    msPlus: 'Plus 月額',
    msTotal: '總計金額',
    inputsHeading: '所得、請領月數與加給 (2026)',
    resetBtn: '重設',
    presetBasis12: 'Basis 12 月 (€2,000)',
    presetMaxCap: '頂標 14 個月',
    presetPlusMix: '混合 6 Basis + 12 Plus',
    presetOverZve: '超過 €175,000 排富',
    lblZve: '產前年度家戶應稅所得 zvE (EUR/年)',
    hintZve: '出生前一年應稅所得（2025-04-01 起伴侶與單親統一上限 €175,000，請勿輸入千分位逗號）。',
    lblPreNet: '產前月淨所得 Elterngeld-Netto (EUR)',
    hintPreNet: '產前每月育兒津貼基準淨薪（上限 €2,770，對應 Basis 頂標 €1,800）。',
    lblPartTime: 'Plus 期間兼職月淨所得 (EUR/月)',
    hintPartTime: '選填：請領 ElterngeldPlus 期間的兼職月淨收入（0 表示無兼職）。',
    lblBasisMonths: 'Basiselterngeld 月數 (0–14)',
    hintBasisMonths: '單人最多 12 個月，含伴侶月合計最多 14 個月。',
    lblPlusMonths: 'ElterngeldPlus 月數 (0–28)',
    hintPlusMonths: '每 2 個 Plus 月折算為 1 個 Basis 月。',
    lblSibling: '手足加給 Geschwisterbonus (§ 2a)',
    sibNo: '無手足加給',
    sibYes: '有手足加給 (+10%)',
    hintSibling: '家中有另 1 名未滿 3 歲或 2 名未滿 6 歲子女時加發 +10%（Basis 至少 +€75、Plus 至少 +€37.50）。',
    saveToggle: '儲存在此瀏覽器',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: '育兒津貼試算結果 (2026)',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: '列印 A4',
    kpiBasis: 'Basiselterngeld 月額',
    kpiPlus: 'ElterngeldPlus 月額',
    kpiTotal: '計畫總領金額',
    kpiRate: '所得替代率 (§ 2)',
    breakdownHeading: '法定計算明細（BEEG 2026）',
    rowEligibility: '排富門檻 (€175,000 zvE)',
    rowRate: '適用所得替代率 (§ 2 Abs. 2)',
    rowBasis: '每月 Basiselterngeld',
    rowPlus: '每月 ElterngeldPlus',
    rowSibling: '手足加給（Basis 月額）',
    rowBudget: '月數額度（上限 14 Basis 等效月）',
    rowTotal: '計畫期間總領育兒津貼',
    valEligibleYes: '符合資格 (≤ €175,000)',
    valEligibleNo: '超過門檻不符資格 (> €175,000)',
    valBudgetOk: '符合 14 Basis 等效月內',
    valBudgetOver: '超過 14 Basis 等效月上限',
    stEligibleOk: '符合 BEEG § 1 Abs. 8 請領資格（zvE ≤ €175,000），已計算每月與計畫總金額。',
    stOverBudget: '提醒：目前 Basis 與 Plus 合計超過 14 個 Basis 等效月（不含 Partnerschaftsbonus）。',
    stIneligibleZve: '不符請領資格 (€0.00)：產前年度家戶應稅所得 zvE 超過法定上限 €175,000（BEEG § 1 Abs. 8）。',
    errInvalidInput: '請檢查標示欄位（請輸入有效範圍內、無千分位逗號之非負數值）。',
    sourcesHeading: '法規依據 (2026) 與適用範圍說明',
    caveatText: '本工具為離線參考試算器，依據德國 BEEG（2026 現行規定，含 2025-04-01 起 €175,000 zvE 排富門檻、65%–100% 所得替代率、Basiselterngeld €300–€1,800、ElterngeldPlus €150–€900、手足加給 +10%）。未涵蓋稅級換算 Elterngeld-Netto、多胞胎加給與累進保留稅率（Progressionsvorbehalt）。',
    aboutBody: '100% 本機離線運作的德國育兒津貼 Elterngeld 2026 試算器（涵蓋 €175,000 zvE 門檻、Basis 與 Plus 月額及手足加給）。所有資料均不離開您的裝置。',
    fixedVersion: '單檔離線版本（不含自動線上檢查更新）。',
    manualCopyLabel: '剪貼簿存取受限 — 請手動選取並複製下方文字：',
    copied: '已複製試算摘要。',
    shared: '已複製分享連結。',
    copyFailed: '已開啟手動複製視窗。',
    csvDone: '已匯出 CSV 檔案。',
    undoNotice: '已套用變更，可復原。',
    undoBtn: '復原',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版',
    updated: '新版本已就緒',
    updateFailed: '檢查更新失敗',
    conflictNotice: '其他分頁已更新儲存資料。',
    reloadLatest: '重新載入',
    overwriteSaved: '覆蓋儲存',
    corruptNotice: '偵測到本機儲存資料損毀。',
    recoverDefaults: '復原處理',
    clearCorruptOnly: '僅清除儲存資料',
    resetInputsToo: '清除並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存資料。',
    retryClear: '重試',
    shareApp: "分享這個 App"
  }
};

function matchLanguage(tag) {
  if (!tag || typeof tag !== 'string') return null;
  const norm = tag.trim().toLowerCase();
  if (norm === 'de' || norm.startsWith('de-')) return 'de';
  if (norm === 'zh-tw' || norm === 'zh-hant' || norm.startsWith('zh-hant-') || norm === 'zh-hk') return 'zh-TW';
  if (norm === 'en' || norm.startsWith('en-')) return 'en';
  return null;
}

function detectLanguage(list) {
  if (Array.isArray(list)) {
    for (const item of list) {
      const m = matchLanguage(item);
      if (m) return m;
    }
  }
  return 'de';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module === 'object' && module.exports) {
  module.exports = { messages, matchLanguage, detectLanguage };
}
