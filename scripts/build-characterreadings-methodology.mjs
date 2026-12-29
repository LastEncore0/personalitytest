import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { SITE_ORIGIN } from "../seo.mjs";
import { articleLocales, articlePath, homePath } from "../content-locales.mjs";
import { languageLinks, languageSwitch, simplify } from "./article-translations.mjs";
import { articleModified } from "./lastmod.mjs";

export const methodologyPath = "/characterreadings-methodology.html";
const slug = "characterreadings-methodology";
const mapUrl = "https://zerostudio.cc/characterreadings/assets/sinosphere-languages-map.webp";
const strings = {
  hk: { title: "音系覆蓋、代表字讀音範例與術語速查", intro: "漢字音典所收錄的歷史與現代音系、代表字讀音的比較方法及常用音韻術語。", brand: "人格心理類型測驗", home: "測驗首頁", contents: "本文目錄", skip: "跳至正文", guide: "漢字音典使用指南", back: "前往漢字音典查詢", dictionary: "https://zerostudio.cc/characterreadings/" },
  zh: { title: "音系覆盖、代表字读音范例与术语速查", intro: "汉字音典所收录的历史与现代音系、代表字读音的比较方法及常用音韵术语。", brand: "人格心理类型测试", home: "测试首页", contents: "本文目录", skip: "跳至正文", guide: "汉字音典使用指南", back: "前往汉字音典查询", dictionary: "https://zerostudio.cc/characterreadings/" },
  en: { title: "Phonological Scope, Real Examples & Glossary", intro: "Explore CharacterReadings’ historical and modern sound systems, representative character readings and common phonological terminology.", brand: "Personality Atlas", home: "Personality tests", contents: "Contents", skip: "Skip to content", guide: "CharacterReadings Guide", back: "Open the CharacterReadings dictionary", dictionary: "https://zerostudio.cc/characterreadings/en/" },
  ja: { title: "収録音系・代表字の読み対照・用語早見", intro: "漢字音典が収録する歴史・現代の音韻体系、代表字の読みの比較方法と音韻用語をまとめたガイドです。", brand: "パーソナリティ・アトラス", home: "性格診断トップ", contents: "目次", skip: "本文へ移動", guide: "漢字音典の使い方", back: "漢字音典で検索", dictionary: "https://zerostudio.cc/characterreadings/ja/" },
};
const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ids = ["coverage", "examples", "notation", "glossary", "faq"];
export function methodologyCard(locale, readLabel) {
  const s = strings[locale];
  return `<a class="reading-card" data-methodology-card href="${articlePath(locale, methodologyPath)}">
    <span class="card-kicker">04 · LINGUISTICS</span><h3>${esc(s.guide)}</h3><p>${esc(s.intro)}</p><span>${esc(readLabel)}</span></a>`;
}

function normalizedBody(fragment, locale) {
  // The stored fragments retain all original facts, table cells and markup from the localized article.
  // The original map lightbox is now a normal, keyboard-accessible full-size image link in the article.
  const article = fragment.match(/<article\b[^>]*>([\s\S]*?)<\/article>\s*$/i);
  if (!article) throw new Error("Missing article fragment: " + locale);
  let body = article[1];
  if (locale === "zh") body = body.replace(/<code\b[^>]*>[\s\S]*?<\/code>|[^<>]+(?=<)/g, value => value.startsWith("<code") ? value : simplify(value));
  body = body.replace(/<button type="button" class="map-zoom-btn" onclick="openMapLightbox\(\)"([^>]*)>/, '<a class="map-zoom-btn" href="' + mapUrl + '" target="_blank" rel="noopener noreferrer"$1>')
    .replace(/<\/button>/, '</a>')
    .replace(/<svg class="i"><use href="#i-expand"\/><\/svg>/, '')
    .replaceAll('src="/characterreadings/assets/sinosphere-languages-map.webp"', 'src="' + mapUrl + '"')
    .replace("在上方輸入框", '在<a href="' + strings[locale].dictionary + '">漢字音典</a>輸入框')
    .replace("在上方输入框", '在<a href="' + strings[locale].dictionary + '">汉字音典</a>输入框')
    .replace(/the (?:search |input )?box above/i, 'the dictionary search box')
    .replace(/上(?:部|方)の入力欄/g, '漢字音典の入力欄');
  const headings = [];
  let n = 0;
  body = body.replace(/<h2(?:\s[^>]*)?>([\s\S]*?)<\/h2>/g, (_, content) => {
    const id = ids[n++];
    headings.push({ id, content });
    return '<h2 id="' + id + '">' + content + '</h2>';
  });
  if (n !== ids.length || /<(?:script|iframe)\b/i.test(body) || /\bon\w+\s*=/.test(body)) throw new Error("Unexpected article markup: " + locale);
  return { body, headings };
}

export async function buildCharacterReadingsMethodology(root) {
  for (const [locale, language] of Object.entries(articleLocales)) {
    const s = strings[locale];
    const sourceLocale = locale === "hk" || locale === "zh" ? "zh-Hant" : locale;
    const fragment = await readFile(resolve(root, "content/essays/" + slug + "/" + sourceLocale + ".html"), "utf8");
    const { body, headings } = normalizedBody(fragment, locale);
    const path = articlePath(locale, methodologyPath);
    const canonical = SITE_ORIGIN + path;
    const modified = articleModified(root, locale, slug);
    const structured = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Article", "@id": canonical + "#article", headline: s.title, description: s.intro, inLanguage: language.language, datePublished: "2026-12-20", dateModified: modified, url: canonical, mainEntityOfPage: canonical, image: mapUrl, author: { "@type": "Organization", name: "Zero Studio", url: "https://zerostudio.cc/" }, publisher: { "@type": "Organization", name: "Zero Studio", url: "https://zerostudio.cc/" } },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Personality Atlas", item: SITE_ORIGIN + homePath(locale) }, { "@type": "ListItem", position: 2, name: s.guide, item: canonical }] }
      ]
    }).replace(/</g, "\\u003c");
    const html = `<!DOCTYPE html>
<html lang="${language.language}">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(s.title)} · Personality Atlas</title>
<meta name="description" content="${esc(s.intro)}">
<meta name="robots" content="${locale === "zh" ? "noindex, follow" : "index,follow,max-image-preview:large"}"><meta name="theme-color" content="#18332b">
<link rel="canonical" href="${canonical}"><link rel="icon" href="/favicon.ico">
${languageLinks(locale, methodologyPath)}
<meta property="og:type" content="article"><meta property="og:site_name" content="Personality Atlas"><meta property="og:locale" content="${language.ogLocale}">
<meta property="og:title" content="${esc(s.title)}"><meta property="og:description" content="${esc(s.intro)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${mapUrl}"><meta property="og:image:alt" content="${esc(s.title)}"><meta property="og:image:width" content="2048"><meta property="og:image:height" content="1626">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(s.title)}"><meta name="twitter:description" content="${esc(s.intro)}"><meta name="twitter:image" content="${mapUrl}">
<script type="application/ld+json">${structured}</script>
<link rel="stylesheet" href="/theme.css"><link rel="stylesheet" href="/polish.css"><link rel="stylesheet" href="/article.css"><link rel="stylesheet" href="/characterreadings-methodology.css">
<script type="module" src="/legacy-language.mjs"></script>
</head>
<body class="content-page methodology-page">
<a class="skip-link" href="#content">${esc(s.skip)}</a>
<nav class="site-nav"><div class="site-nav-inner"><a class="brand" href="${homePath(locale)}"><span class="brand-mark" aria-hidden="true">Ψ</span><span class="brand-copy"><strong>${esc(s.brand)}</strong><small>PERSONALITY ATLAS</small></span></a><div class="nav-links"><a class="nav-link" href="${homePath(locale)}">${esc(s.home)}</a><a class="nav-link" href="${s.dictionary}">${esc(s.back)} ↗</a></div>${languageSwitch(locale, methodologyPath)}</div></nav>
<main class="article-page"><header class="article-hero"><ol class="breadcrumb-trail"><li><a href="${homePath(locale)}">${esc(s.home)}</a></li><li>${esc(s.guide)}</li></ol><p class="eyebrow">CHARACTERREADINGS · LINGUISTICS</p><h1>${esc(s.title)}</h1><p class="article-lede">${esc(s.intro)}</p><p><a class="methodology-cta" href="${s.dictionary}">${esc(s.back)} →</a></p></header>
<div class="article-layout"><nav class="article-toc" aria-label="${esc(s.contents)}"><h2>${esc(s.contents)}</h2><ol>${headings.map(h => '<li><a href="#' + h.id + '">' + h.content + '</a></li>').join('')}</ol></nav>
<article class="article-body" id="content">${body}</article></div>
<footer class="site-footer"><ul class="site-footer-links"><li><a href="${homePath(locale)}">${esc(s.home)}</a></li><li><a href="${s.dictionary}">${esc(s.back)}</a></li><li><a href="https://zerostudio.cc/">Zero Studio</a></li></ul><p>© 2026 Zero Studio · Personality Atlas.</p></footer></main>
</body></html>
`;
    await mkdir(resolve(root, "." + language.prefix), { recursive: true });
    await writeFile(resolve(root, "." + path), html, "utf8");
  }
}
