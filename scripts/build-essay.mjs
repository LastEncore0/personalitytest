import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_ORIGIN } from '../seo.mjs';
import { articleLocales, articlePath, homePath } from '../content-locales.mjs';
import { localizePage } from './article-translations.mjs';
import { articleModified } from './lastmod.mjs';
import { zhHant as jungZhHant } from '../content/essays/jung-functions/zh-Hant.mjs';
import { zh as jungZh } from '../content/essays/jung-functions/zh.mjs';
import { en as jungEn } from '../content/essays/jung-functions/en.mjs';
import { ja as jungJa } from '../content/essays/jung-functions/ja.mjs';
import { zhHant as aiZhHant } from '../content/essays/ai-personality-blind-test/zh-Hant.mjs';
import { zh as aiZh } from '../content/essays/ai-personality-blind-test/zh.mjs';
import { en as aiEn } from '../content/essays/ai-personality-blind-test/en.mjs';
import { ja as aiJa } from '../content/essays/ai-personality-blind-test/ja.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const essays = [
  {
    slug: 'jung-functions',
    basePath: '/jung-functions.html',
    datePublished: '2026-10-15',
    displayDate: '2026 年 10 月 21 日',
    displayDateIso: '2026-10-21',
    navCurrent: '/jung-functions.html',
    locales: { hk: jungZhHant, zh: jungZh, en: jungEn, ja: jungJa },
    crumbTitles: {
      hk: '八維深度隨筆',
      zh: '八维深度随笔',
      en: 'Functions Essay',
      ja: '八機能エッセイ'
    }
  },
  {
    slug: 'ai-personality-blind-test',
    basePath: '/ai-personality-blind-test.html',
    datePublished: '2026-12-24',
    displayDate: '2026 年 12 月 24 日',
    displayDateIso: '2026-12-24',
    navCurrent: null,
    locales: { hk: aiZhHant, zh: aiZh, en: aiEn, ja: aiJa },
    crumbTitles: {
      hk: 'AI 人格盲測隨筆',
      zh: 'AI 人格盲测随笔',
      en: 'AI Personality Blind Test',
      ja: 'AI性格ブラインドテスト'
    }
  }
];

const metaLangs = {
  hk: '繁體中文',
  zh: '简体中文',
  en: 'English',
  ja: '日本語'
};

export function essayPage({ essay = essays[0], locale, data, path, modified }) {
  const url = SITE_ORIGIN + path;
  const crumbTitle = essay.crumbTitles[locale];
  const metaLang = metaLangs[locale];
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Personality Atlas', item: SITE_ORIGIN + homePath(locale) },
    { '@type': 'ListItem', position: 2, name: crumbTitle, item: url }
  ];

  const structured = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': url + '#article',
        headline: data.title,
        name: data.title,
        description: data.description,
        inLanguage: articleLocales[locale].language,
        datePublished: essay.datePublished,
        dateModified: modified || essay.displayDateIso,
        url,
        mainEntityOfPage: url,
        image: SITE_ORIGIN + '/img/personality-atlas-preview.png',
        author: { '@type': 'Organization', name: 'Zero Studio', url: 'https://zerostudio.cc/' },
        publisher: { '@type': 'Organization', name: 'Zero Studio', url: 'https://zerostudio.cc/' },
        isPartOf: { '@id': SITE_ORIGIN + '/#website' }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs
      }
    ]
  }).replace(/</g, '\\u003c');

  const jungCurrent = essay.navCurrent === '/jung-functions.html' ? ' aria-current="page"' : '';
  const baseHtml = `<!DOCTYPE html>
<html lang="${articleLocales[locale].language}"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(data.seoTitle || data.title)} · Personality Atlas</title>
<meta name="description" content="${escapeHtml(data.description)}">
<meta name="keywords" content="${escapeHtml(data.keywords)}">
<meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#18332b">
<link rel="canonical" href="${url}"><link rel="icon" href="/favicon.ico">
<meta property="og:type" content="article"><meta property="og:site_name" content="Personality Atlas"><meta property="og:locale" content="${articleLocales[locale].ogLocale}">
<meta property="og:title" content="${escapeHtml(data.title)}"><meta property="og:description" content="${escapeHtml(data.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE_ORIGIN}/img/personality-atlas-preview.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="675"><meta property="og:image:alt" content="${escapeHtml(data.title)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(data.title)}"><meta name="twitter:description" content="${escapeHtml(data.description)}"><meta name="twitter:image" content="${SITE_ORIGIN}/img/personality-atlas-preview.png">
<script type="application/ld+json">${structured}</script>
<link rel="stylesheet" href="/theme.css"><link rel="stylesheet" href="/polish.css"><link rel="stylesheet" href="/article.css">
</head><body class="content-page">
<a class="skip-link" href="#content">跳至正文</a>
<nav class="site-nav" aria-label="主要導覽"><div class="site-nav-inner"><a class="brand" href="/"><span class="brand-mark" aria-hidden="true">Ψ</span><span class="brand-copy"><strong>人格心理類型測驗</strong><small>PERSONALITY ATLAS</small></span></a><div class="nav-links"><a class="nav-link" href="/">測驗首頁</a><a class="nav-link" href="/theory.html">理論指南</a><a class="nav-link" href="/jung-functions.html"${jungCurrent}>八維隨筆</a><a class="nav-link" href="/subtypes/">27 副型</a></div></div></nav>
<main class="article-page"><header class="article-hero"><ol class="breadcrumb-trail" aria-label="麵包屑"><li><a href="/">首頁</a></li><li>${escapeHtml(crumbTitle)}</li></ol><p class="eyebrow">${escapeHtml(data.eyebrow)}</p><h1>${escapeHtml(data.title)}</h1><p class="article-lede">${escapeHtml(data.lede)}</p><ul class="article-meta"><li>Personality Atlas 編輯部</li><li><time datetime="${essay.displayDateIso}">${essay.displayDate}</time></li><li>${metaLang}</li></ul></header>
<div class="article-layout"><nav class="article-toc" aria-label="本文目錄"><h2>CONTENTS</h2><ol>${data.headings.map(h => `<li><a href="#${h.id}">${escapeHtml(h.title)}</a></li>`).join('')}</ol></nav>
<article class="article-body" id="content">${data.bodyHtml}</article></div>
<footer class="site-footer"><ul class="site-footer-links"><li><a href="/">測驗首頁</a></li><li><a href="/theory.html">理論指南</a></li><li><a href="/jung-functions.html"${jungCurrent}>八維隨筆</a></li><li><a href="/subtypes/">27 副型</a></li><li><a href="/theory.html#refs">免責聲明</a></li><li><a href="https://zerostudio.cc/">Zero Studio</a></li></ul><p>© 2026 Zero Studio · Personality Atlas。榮格八維與性格心理學深度探討。</p></footer></main></body></html>\n`;

  return localizePage(baseHtml, locale, essay.basePath, modified);
}

export async function buildEssay(projectRoot = root) {
  const pages = {};
  for (const essay of essays) {
    pages[essay.slug] = {};
    for (const locale of Object.keys(articleLocales)) {
      const data = essay.locales[locale];
      const path = articlePath(locale, essay.basePath);
      const modified = articleModified(projectRoot, locale, essay.slug);
      const html = essayPage({ essay, locale, data, path, modified });

      await mkdir(resolve(projectRoot, '.' + articleLocales[locale].prefix), { recursive: true });
      await writeFile(resolve(projectRoot, '.' + path), html);
      pages[essay.slug][locale] = html;
    }
  }
  console.log(`Built ${essays.length} essays in 4 languages.`);
  return pages;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await buildEssay();
}
