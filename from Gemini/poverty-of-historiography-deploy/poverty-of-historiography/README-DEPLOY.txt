《史學的貧困》Zero Studio 可部署文檔包
========================================

檔案清單：
1. index.html
   - 完整獨立靜態 HTML 頁面（零外部依賴、深淺色自適應、閱讀進度條、目錄錨點、SEO Meta、OpenGraph、Article JSON-LD、AdSense 腳本）。
   - 預設正式網址：https://zerostudio.cc/essays/poverty-of-historiography/
   - 可直接部署至任意靜態主機 / Cloudflare Pages，或併入 Zero Studio 建置管線。

2. article-body.html
   - 純語意化 <article> 正文片段（不含 <html>/<head>），方便直接嵌入 scripts/build-studio.mjs 等現有全站共用模板。

3. article.md
   - 純淨 Markdown 原始稿（已對應 ./assets/*.jpg 相對路徑）。

4. assets/
   - 4 張原創插畫，每張皆提供極速載入的 .webp 與高相容性（兼 OpenGraph 預覽用）.jpg 版本（1376x768）：
     * fig1-spotlight-and-masses.{webp,jpg}
     * fig2-sinosphere-cross-discipline.{webp,jpg}
     * fig3-grand-canal-linguistic-strata.{webp,jpg}
     * fig4-monoculture-vs-diversity-network.{webp,jpg}
