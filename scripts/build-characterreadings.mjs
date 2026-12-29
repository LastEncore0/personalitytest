import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const ORIGIN = "https://zerostudio.cc";
const CR_LOCALES = {
  "zh-Hant": {
    path: "/characterreadings/",
    studioPrefix: "/",
    atlasUrl: `${ORIGIN}/atlas/`,
    personalityUrl: `${ORIGIN}/personality/`,
    title: "漢字音典 CharacterReadings｜中古漢語、方言與域外漢音對照",
    description:
      "收錄 20,902 個漢字的跨語種音韻字典：一次對照中古漢語（切韻音系）、普通話、粵語、閩南語、吳語（上海・台州）及日語（吳音・漢音）、韓語、越南語讀音，支援讀音反查與異體字歸併。",
    brandHtml: "漢字音典<em>CharacterReadings</em>",
    brandSub: "20,902 漢字 · 中古音韻 · 方言語音",
    searchPlaceholder: "輸入漢字（支援多字 / 整段文字）…",
    searchBtn: "查詢",
    modeChar: "漢字查音",
    modePron: "讀音反查",
    pronSelectLabel: "反查音系",
    expandVariants: "展開其他異體字",
    examplesLabel: "試試：",
    favLabel: "生字本",
    clearBtn: "清除",
    chipNong: "吳語「你」",
    chipSentence: "整句",
    chipShHtml: '<span class="chip-meta">反查吳語</span><span class="chip-code">hoe</span>',
    loadingData: "正在載入字典數據…",
    loadMore: "載入更多…",
    pronOptions: [
      ["pu", "普通話 · 拼音"],
      ["ct", "粵語 · 粵拼"],
      ["mn", "閩南話 · 臺羅"],
      ["wu", "吳語 · 拼音"],
      ["mc", "中古漢語"],
      ["jp", "日語 · 假名 / 羅馬字"],
      ["kr", "韓語 · 諺文 / 羅馬字"],
      ["vn", "越南語 · 漢越音"],
    ],
    anchorLabel: "音系覆蓋、代表字讀音範例與術語速查 ↓",
    footerBrand: "© 2026 Zero Studio · 漢字音典 CharacterReadings",
    footerDesc: "中古漢語 · 方言音系 · 域外漢音 對照字典",
    footerNavLabel: "導覽列",
    footerLinks: {
      studio: "Zero Studio",
      atlas: "世界地圖",
      personality: "性格診斷",
      about: "關於工作室",
      privacy: "隱私說明",
      terms: "使用條款",
      contact: "聯絡",
    },
  },
  en: {
    path: "/characterreadings/en/",
    studioPrefix: "/en/",
    atlasUrl: `${ORIGIN}/atlas/en/`,
    personalityUrl: `${ORIGIN}/personality/en/`,
    title: "CharacterReadings | Middle Chinese, Sinitic Dialects & Sino-Xenic Lexicon",
    description:
      "Cross-reference 20,902 Chinese characters across Middle Chinese, Mandarin, Cantonese, Hokkien, Shanghainese, Taizhou Wu, Japanese (Go-on & Kan-on), Korean, and Sino-Vietnamese with reverse phonetic lookup.",
    brandHtml: "CharacterReadings",
    brandSub: "20,902 Characters · Historical & Regional Phonology",
    searchPlaceholder: "Enter characters, words, or a line of text…",
    searchBtn: "Search",
    modeChar: "By Character",
    modePron: "Reverse Lookup",
    pronSelectLabel: "Phonology",
    expandVariants: "Include other variants",
    examplesLabel: "Try:",
    favLabel: "Saved",
    clearBtn: "Clear",
    chipNong: "Wu “you”",
    chipSentence: "Verse",
    chipShHtml: '<span class="chip-meta">Reverse Wu</span><span class="chip-code">hoe</span>',
    loadingData: "Loading dictionary data…",
    loadMore: "Load more…",
    pronOptions: [
      ["pu", "Mandarin · Pinyin"],
      ["ct", "Cantonese · Jyutping"],
      ["mn", "Hokkien · Tai-lo"],
      ["wu", "Wu · Romanization"],
      ["mc", "Middle Chinese"],
      ["jp", "Japanese · Kana / Romaji"],
      ["kr", "Korean · Hangul / Romaja"],
      ["vn", "Vietnamese · Quoc ngu"],
    ],
    anchorLabel: "Phonological Scope, Real Examples & Glossary ↓",
    footerBrand: "© 2026 Zero Studio · CharacterReadings",
    footerDesc: "Historical Phonology · Sinitic Varieties · Sino-Xenic Lexicon",
    footerNavLabel: "Footer navigation",
    footerLinks: {
      studio: "Zero Studio",
      atlas: "Atlas Studio",
      personality: "Personality Tests",
      about: "About",
      privacy: "Privacy",
      terms: "Terms",
      contact: "Contact",
    },
  },
  ja: {
    path: "/characterreadings/ja/",
    studioPrefix: "/ja/",
    atlasUrl: `${ORIGIN}/atlas/ja/`,
    personalityUrl: `${ORIGIN}/personality/ja/`,
    title: "漢字音典 CharacterReadings｜中古漢語・中国方言・日韓越漢字音の対照辞典",
    description:
      "20,902字の漢字について中古漢語（広韻音系）・普通話・広東語・閩南語・呉語（上海・台州）・日本語（呉音・漢音・唐音）・韓国語・ベトナム語漢字音を横断検索。読みからの逆引きや異体字統合にも対応。",
    brandHtml: "漢字音典<em>CharacterReadings</em>",
    brandSub: "20,902字 · 中古音韻 · 方言・域外漢字音",
    searchPlaceholder: "漢字・熟語・漢詩の一節を入力…",
    searchBtn: "検索",
    modeChar: "漢字から検索",
    modePron: "読みから逆引き",
    pronSelectLabel: "逆引き音系",
    expandVariants: "他の異体字を展開",
    examplesLabel: "例：",
    favLabel: "単語帳",
    clearBtn: "クリア",
    chipNong: "呉語「あなた」",
    chipSentence: "漢詩の一節",
    chipShHtml: '<span class="chip-meta">呉語逆引き</span><span class="chip-code">hoe</span>',
    loadingData: "辞書データを読み込み中…",
    loadMore: "さらに表示…",
    pronOptions: [
      ["pu", "普通話 · ピンイン"],
      ["ct", "広東語 · 粤拼"],
      ["mn", "閩南語 · 台羅"],
      ["wu", "呉語 · ローマ字"],
      ["mc", "中古漢語"],
      ["jp", "日本語 · 仮名 / ローマ字"],
      ["kr", "韓国語 · ハングル / ローマ字"],
      ["vn", "ベトナム語 · 漢越音"],
    ],
    anchorLabel: "収録音系・代表字の読み対照・用語早見 ↓",
    footerBrand: "© 2026 Zero Studio · 漢字音典 CharacterReadings",
    footerDesc: "中古漢語 · 方言音系 · 域外漢字音 対照辞典",
    footerNavLabel: "フッターナビゲーション",
    footerLinks: {
      studio: "Zero Studio",
      atlas: "世界地図",
      personality: "性格診断",
      about: "スタジオについて",
      privacy: "プライバシー",
      terms: "利用案内",
      contact: "お問い合わせ",
    },
  },
};

const esc = (v) =>
  String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function buildSchema(locale, cfg, url) {
  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "@id": `${ORIGIN}/characterreadings/#application`,
          name: locale === "en" ? "CharacterReadings" : "漢字音典 CharacterReadings",
          alternateName: "CharacterReadings",
          url,
          description: cfg.description,
          inLanguage: locale,
          applicationCategory: "EducationalApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: {
            "@type": "Organization",
            "@id": `${ORIGIN}/#organization`,
            name: "Zero Studio",
            url: `${ORIGIN}/`,
          },
        },
      ],
    },
    null,
    2,
  ).replace(/</g, "\\u003c");
}

export async function buildCharacterReadings(projectRoot, outputDirectory) {
  const source = await readFile(resolve(projectRoot, "characterreadings/index.html"), "utf8");
  const alternates =
    Object.entries(CR_LOCALES)
      .map(([lang, cfg]) => `<link rel="alternate" hreflang="${lang}" href="${ORIGIN}${cfg.path}">`)
      .join("\n    ") +
    `\n    <link rel="alternate" hreflang="x-default" href="${ORIGIN}${CR_LOCALES["zh-Hant"].path}">`;

  for (const [locale, cfg] of Object.entries(CR_LOCALES)) {
    const url = `${ORIGIN}${cfg.path}`;
    const studioUrl = `${ORIGIN}${cfg.studioPrefix}`;
    const ogLocale = { "zh-Hant": "zh_TW", en: "en_US", ja: "ja_JP" }[locale];
    let html = source
      .replace(/<html lang="[^"]+">/, `<html lang="${locale}" data-page-locale="${locale}">`)
      .replace(
        /(href|src)="(favicon\.svg|favicon-32x32\.png|favicon-16x16\.png|apple-touch-icon\.png|dict_data\.js|character_forms\.js|character_index\.js|siauzy_data\.js)"/g,
        '$1="/characterreadings/$2"',
      )
      .replace(/url\((['"]?)(siauzy_subset\.(?:woff2|ttf))\1\)/g, "url('/characterreadings/$2')")
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(cfg.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(cfg.description)}">`)
      .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
      .replace(/\s*<link rel="alternate" hreflang="[^"]+" href="[^"]+">/g, "")
      .replace(
        `<link rel="canonical" href="${url}">`,
        `<link rel="canonical" href="${url}">\n    ${alternates}\n    <meta property="og:type" content="website">\n    <meta property="og:locale" content="${ogLocale}">\n    <meta property="og:title" content="${esc(cfg.title)}">\n    <meta property="og:description" content="${esc(cfg.description)}">\n    <meta property="og:url" content="${url}">\n    <meta property="og:image" content="https://zerostudio.cc/studio/icon-512.png">\n    <meta property="og:image:width" content="512">\n    <meta property="og:image:height" content="512">\n    <meta name="twitter:card" content="summary">\n    <meta name="twitter:title" content="${esc(cfg.title)}">\n    <meta name="twitter:description" content="${esc(cfg.description)}">\n    <meta name="twitter:image" content="https://zerostudio.cc/studio/icon-512.png">`,
      )
      .replace(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
        `<script type="application/ld+json">\n${buildSchema(locale, cfg, url)}\n    </script>`,
      )
      .replace(
        /<a id="portal-back-link" href="[^"]*"/,
        `<a id="portal-back-link" href="${studioUrl}"`,
      )
      .replace(
        /<a href="\/characterreadings\/" class="brand">/,
        `<a href="${cfg.path}" class="brand">`,
      )
      .replace(/<h1 id="brand-title">[\s\S]*?<\/h1>/, `<h1 id="brand-title">${cfg.brandHtml}</h1>`)
      .replace(/<p id="brand-sub">[\s\S]*?<\/p>/, `<p id="brand-sub">${esc(cfg.brandSub)}</p>`)
      .replace(/placeholder="[^"]*"/, `placeholder="${esc(cfg.searchPlaceholder)}"`)
      .replace(/<button class="search-btn" id="search-btn" onclick="triggerSearch\(\)">[^<]*<\/button>/, `<button class="search-btn" id="search-btn" onclick="triggerSearch()">${esc(cfg.searchBtn)}</button>`)
      .replace(/<button class="active" id="mode-char" onclick="setSearchMode\('char'\)">[^<]*<\/button>/, `<button class="active" id="mode-char" onclick="setSearchMode('char')">${esc(cfg.modeChar)}</button>`)
      .replace(/<button id="mode-pron" onclick="setSearchMode\('pron'\)">[^<]*<\/button>/, `<button id="mode-pron" onclick="setSearchMode('pron')">${esc(cfg.modePron)}</button>`)
      .replace(/<span id="pron-select-label">[^<]*<\/span>/, `<span id="pron-select-label">${esc(cfg.pronSelectLabel)}</span>`)
      .replace(/<span id="expand-variants-label">[^<]*<\/span>/, `<span id="expand-variants-label">${esc(cfg.expandVariants)}</span>`)
      .replace(/<span id="examples-label">[^<]*<\/span>/, `<span id="examples-label">${esc(cfg.examplesLabel)}</span>`)
      .replace(/<span class="label" id="fav-btn-label">[^<]*<\/span>/, `<span class="label" id="fav-btn-label">${esc(cfg.favLabel)}</span>`)
      .replace(/aria-label="清除"/, `aria-label="${esc(cfg.clearBtn)}"`)
      .replace(/<span class="chip-meta" id="chip-nong-tag">[^<]*<\/span>/, `<span class="chip-meta" id="chip-nong-tag">${esc(cfg.chipNong)}</span>`)
      .replace(/<span class="chip-meta" id="chip-sentence-tag">[^<]*<\/span>/, `<span class="chip-meta" id="chip-sentence-tag">${esc(cfg.chipSentence)}</span>`)
      .replace(/<span id="chip-sh-text">[\s\S]*?<\/span><\/button>/, `<span id="chip-sh-text">${cfg.chipShHtml}</span></button>`)
      .replace(/<span id="results-count-text">[^<]*<\/span>/, `<span id="results-count-text">${esc(cfg.loadingData)}</span>`)
      .replace(/<button id="load-more-btn" class="more" style="display:none" onclick="loadMore\(\)">[^<]*<\/button>/, `<button id="load-more-btn" class="more" style="display:none" onclick="loadMore()">${esc(cfg.loadMore)}</button>`)
      .replace(
        /<select id="pron-lang-select" class="select" onchange="triggerSearch\(\)">[\s\S]*?<\/select>/,
        `<select id="pron-lang-select" class="select" onchange="triggerSearch()">${cfg.pronOptions
          .map(([val, label], i) => `<option value="${val}"${i === 0 ? " selected" : ""}>${esc(label)}</option>`)
          .join("")}</select>`,
      )
      .replace(
        /<a id="doc-anchor-link" href="[^"]*">[^<]*<\/a>/,
        `<a id="doc-anchor-link" href="${cfg.personalityUrl}characterreadings-methodology.html">${esc(cfg.anchorLabel.replace("↓", "→"))}</a>`,
      )
      .replace(/<span id="footer-brand-title">[^<]*<\/span>/, `<span id="footer-brand-title">${esc(cfg.footerBrand)}</span>`)
      .replace(/<span id="footer-brand-desc" class="footer-desc">[^<]*<\/span>/, `<span id="footer-brand-desc" class="footer-desc">${esc(cfg.footerDesc)}</span>`)
      .replace(/<nav id="footer-nav" class="footer-links" aria-label="[^"]*">/, `<nav id="footer-nav" class="footer-links" aria-label="${esc(cfg.footerNavLabel)}">`)
      .replace(/<a id="footer-link-studio" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-studio" href="${studioUrl}">${esc(cfg.footerLinks.studio)}</a>`)
      .replace(/<a id="footer-link-atlas" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-atlas" href="${cfg.atlasUrl}">${esc(cfg.footerLinks.atlas)}</a>`)
      .replace(/<a id="footer-link-personality" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-personality" href="${cfg.personalityUrl}">${esc(cfg.footerLinks.personality)}</a>`)
      .replace(/<a id="footer-link-about" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-about" href="${studioUrl}about/">${esc(cfg.footerLinks.about)}</a>`)
      .replace(/<a id="footer-link-privacy" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-privacy" href="${studioUrl}privacy/">${esc(cfg.footerLinks.privacy)}</a>`)
      .replace(/<a id="footer-link-terms" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-terms" href="${studioUrl}terms/">${esc(cfg.footerLinks.terms)}</a>`)
      .replace(/<a id="footer-link-contact" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-contact" href="${studioUrl}contact/">${esc(cfg.footerLinks.contact)}</a>`);

    const outDir = resolve(outputDirectory, "." + cfg.path);
    await mkdir(outDir, { recursive: true });
    await writeFile(resolve(outDir, "index.html"), html, "utf8");
  }

  const sitemapAlternates =
    Object.entries(CR_LOCALES)
      .map(([lang, cfg]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${ORIGIN}${cfg.path}" />`)
      .join("\n") +
    `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${CR_LOCALES["zh-Hant"].path}" />`;

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.entries(CR_LOCALES)
  .map(
    ([, cfg]) => `  <url>
    <loc>${ORIGIN}${cfg.path}</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
${sitemapAlternates}
  </url>`,
  )
  .join("\n")}
</urlset>
`;
  await writeFile(resolve(projectRoot, "characterreadings/sitemap.xml"), sitemapXml, "utf8");
  await writeFile(resolve(outputDirectory, "characterreadings/sitemap.xml"), sitemapXml, "utf8");
}
