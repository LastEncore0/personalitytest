# Zero Studio 新專欄上線任務：《吳語語法全景圖譜》三語靜態頁部署（zh-Hant / en / ja）

我已準備好三語（繁體中文、英文、日文）的完整可部署資源包 `wu-chinese-grammar-atlas-bundle.zip`（內含 `content/{zh-Hant,en,ja}/{index.html,article.md,meta.json}` 及 12 張多語系向量 SVG 圖表＋4 張繁中 PNG 備份圖）。

請先**檢視倉庫 `E:\Documents\ChatGPT\map\` 中上一篇專欄 `poverty-of-historiography` 的源碼寫法、路由規則與建置腳本（如 `scripts/build-studio.mjs`、`scripts/full-sitemap.mjs`、`studio/`、`essays/`）**，嚴格對齊既有視覺設計系統與建置流程，將本篇新文章整合進真正的源碼腳本並完成打包、自動化驗證與 Cloudflare 正式站部署。

---

## 一、最高優先級工程規範（必讀）
1. **嚴禁只修改 `dist/`**：所有頁面模板、文章列表卡片、多語路由與 Sitemap 條目必須寫入**真正的源碼與建置腳本**，確保執行 `npm run build:cloudflare` 後完整保留且不會被覆蓋。
2. **嚴格對齊 `poverty-of-historiography` 的多語路徑模式**：
   - 先檢查 `poverty-of-historiography` 在繁中、英文、日文下採用的確切 URL 結構（例如 `/essays/<slug>/`、`/en/essays/<slug>/`、`/ja/essays/<slug>/`，或 `/essays/<slug>/en/` 等）。
   - 將本篇 `wu-chinese-grammar-atlas` 的三語輸出路徑、`<link rel="canonical">`、雙向 `<link rel="alternate" hreflang="zh-Hant|en|ja|x-default">`、以及文內指向 `poverty-of-historiography` 的站內超連結 **100% 對齊該實際路由規則**。
3. **禁止刪減或改寫文案與表格**：三語內文、7 張速查表格、4 張圖表說明與 4 題 FAQ 皆已完成審校，請完整保留全部內容與語意化 HTML（`<table>`、`<figure>`、`<code>`、JSON-LD）。

---

## 二、資源放置與版面整合任務

### 1. 靜態圖表資源部署
- 將資源包 `assets/` 下的 12 張向量圖表（`fig-01`～`fig-04` 的 `-zh.svg`、`-en.svg`、`-ja.svg`）複製到本篇專欄對應的靜態資源目錄（例如 `/essays/wu-chinese-grammar-atlas/assets/`，若英日文頁面位於 `/en/essays/...` 請使用絕對根路徑 `/essays/wu-chinese-grammar-atlas/assets/fig-01-...svg` 避免相對路徑 404）。
- （可選）若你希望繁中版呈現暖色紙質插畫風格，`assets/generated-png-zh/` 內亦附有 4 張原始 PNG 圖；預設建議全三語統一使用向量 `.svg` 以確保零錯字、高解析度與極速載入（Core Web Vitals 最優）。

### 2. 套用 Zero Studio 專欄版型（對齊 `poverty-of-historiography`）
- 以 `poverty-of-historiography` 的頁首（Header）、字體系統、深淺色變數、閱讀欄寬、語言切換器、頁尾（Footer）與 AdSense 腳本配置為基準（本篇屬於深度長文專欄頁，請依主站對 `essays/` 的既定規範決定是否載入 `adsbygoogle.js`），注入本資源包 `content/{zh-Hant,en,ja}/index.html` 的主文章內容與表格／圖表專屬響應式 CSS（特別保留 `.table-scroll` 的水平捲動容器與 `.diagram-figure` 卡片樣式，確保手機端 7 張寬表格不破版）。
- 完整保留各語系 `<head>` 中的 `<title>`、`<meta name="description">`、OpenGraph、Canonical、雙向 Hreflang，以及 `Article` + `FAQPage` 雙重 JSON-LD 結構化資料。

### 3. 全站導覽、專欄入口與雙向站內串聯
- 在主站三語首頁（`/`、`/en/`、`/ja/`）及專欄列表區（Essays）新增本篇文章卡片，排在 `poverty-of-historiography` 同系列位置。
- 在 `poverty-of-historiography`（繁中、英文、日文三版）文末或延伸閱讀區塊，補上一條指向本篇《吳語語法全景圖譜》對應語系的站內連結，形成「方法論前傳 ↔ 吳語實證圖譜 ↔ CharacterReadings 音典工具」的 SEO 主題集群（Topic Cluster）閉環。

### 4. Sitemap 與多語系防呆更新
- 更新 `scripts/full-sitemap.mjs`（及相關測試斷言如 `tests/adsense-readiness.test.mjs`），將本篇三語正式網址納入 `sitemap.xml`，`<lastmod>` 更新為 `2026-11-23`，確保與各頁 `canonical` 100% 字元級一致。
- 確認英文版頁面（`/en/.../wu-chinese-grammar-atlas/`）在執行 `scripts/verify-localization.mjs` 時 **0 錯誤**（本資源包英文版已刻意排除連續 3 字以上漢字殘留）。

---

## 三、本地自檢、部署與線上無快取驗收（必須全數通過）

1. **自動化測試與建置**：執行 `npm run build:cloudflare`、專案單元測試與 `scripts/verify-localization.mjs`，確認全部通過。
2. **無頭瀏覽器截圖自檢**：在桌面端（`1440×900`）與手機端（`390×844`）分別檢視繁中、英文、日文三頁，確認 4 張 SVG 圖表正常顯示、7 張表格在手機端可平滑左右捲動、無文字溢位或破圖。
3. **Commit、Push 與 Wrangler 部署**：推送至 GitHub 並透過 Wrangler 部署至 Cloudflare 正式站。
4. **線上無快取 `curl` 驗證**：
   - 驗證繁中、英文、日文三個專欄網址皆回傳 `HTTP 200`，且靜態 HTML 包含完整表格、`FAQPage` JSON-LD 與正確 `canonical` / `hreflang`。
   - 驗證 12 張 SVG 圖表路徑皆回傳 `HTTP 200`（`image/svg+xml`）。
   - 驗證 `https://zerostudio.cc/sitemap.xml` 已收錄本篇三個新網址。

完成後請回報修改檔案清單、三個正式上線網址、以及自動化測試與 `curl` 驗證結果。
