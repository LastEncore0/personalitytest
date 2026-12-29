import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { articleLocales, articlePath, homePath } from '../content-locales.mjs';
import { homeStructuredDataJson } from '../home-seo.mjs';
import { seoForLocale } from '../seo.mjs';
import { languageLinks, languageSwitch } from './article-translations.mjs';
import { methodology, personalityScrollAnchor } from './personality-methodology.mjs';
import { methodologyCard } from './build-characterreadings-methodology.mjs';

const escape = value => value.replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

export async function buildHomepages(root, output, landingCopy) {
  const source = await readFile(resolve(root, 'index.html'), 'utf8');
  const article = /(<article class="tool-documentation" id="personality-methodology">)([\s\S]*?)(<\/article>)/;
  if (!article.test(source) || /adsbygoogle\.js/.test(source)) {
    throw new Error('Homepage must retain static methodology and exclude advertising scripts.');
  }

  for (const locale of Object.keys(articleLocales)) {
    const copy = landingCopy[locale];
    if (!methodology[locale]?.trim()) throw new Error('Missing methodology for ' + locale);
    const seo = seoForLocale(locale);
    const studio = 'https://zerostudio.cc/' + (['en', 'ja'].includes(locale) ? locale + '/' : '');
    const metadata = {
      description: seo.description, keywords: seo.keywords,
      'og:title': seo.title, 'og:description': seo.description, 'og:locale': seo.ogLocale,
      'og:url': seo.canonicalUrl, 'og:image:alt': copy.test_title,
      'twitter:title': seo.title, 'twitter:description': seo.description,
    };
    const notice = {
      hk: '作答需要啟用 JavaScript。', zh: '答题需要启用 JavaScript。',
      en: 'Enable JavaScript to take the tests.', ja: '診断に回答するには JavaScript を有効にしてください。',
    };
    const html = source
      .replace(/<html lang="[^"]+">/, '<html lang="' + seo.language + '">')
      .replace('<head>', '<head>\n    <base href="/">')
      .replace(/<title>[^<]*<\/title>/, '<title>' + escape(seo.title) + '</title>')
      .replace(/<link rel="canonical"[^>]*>/, '<link rel="canonical" href="' + seo.canonicalUrl + '">')
      .replace(/<meta name="robots" content="[^"]+">/, locale === 'zh' ? '<meta name="robots" content="noindex, follow">' : '$&')
      .replace(/\s*<link rel="alternate" hreflang="[^"]+" href="[^"]+">/g, '')
      .replace('</head>', (languageLinks(locale, '/') ? languageLinks(locale, '/') + '\n' : '') + '</head>')
      .replace(/<meta\b[^>]*>/g, tag => {
        const key = tag.match(/(?:name|property)="([^"]+)"/)?.[1];
        return metadata[key] ? tag.replace(/content="[^"]*"/, 'content="' + escape(metadata[key]) + '"') : tag;
      })
      .replace(/(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/, (_, start, end) => start + homeStructuredDataJson(locale) + end)
      .replace(/(<[^<>]+\bdata-i18n="([^"]+)"[^<>]*>)[^<]*/g, (_, tag, key) => tag + escape(copy[key]))
      .replace(/<img\b[^>]+data-i18n-alt="([^"]+)"[^>]*>/g, (tag, key) => tag.replace(/ alt="[^"]*"/, ' alt="' + escape(copy[key]) + '"'))
      .replace(/href="\/zh\/(theory\.html|jung-functions\.html|ai-personality-blind-test\.html|subtypes\/)(#[^"]*)?"/g, (_, page, anchor = '') => 'href="' + articlePath(locale, '/' + page) + anchor + '"')
      .replace('class="brand" href="/zh/"', 'class="brand" href="' + homePath(locale) + '"')
      .replace(/href="https:\/\/zerostudio\.cc\/(privacy\/|about\/)?"/g, (_, path = '') => 'href="' + studio + path + '"')
      .replace(/<label class="language-picker"[\s\S]*?<\/label>/, () => languageSwitch(locale, '/', { preserveQuery: true, label: copy.Language_selection }))
      .replace(/(<div class="tool-scroll-anchor">\s*<a href="#personality-methodology">)[^<]*(<\/a>\s*<\/div>)/, (_, start, end) => start + escape(personalityScrollAnchor[locale]) + end)
      .replace(article, (_, start, _original, end) => start + methodology[locale] + end)
      .replace(/<a class="reading-card" data-methodology-card[\s\S]*?<\/a>/, () => methodologyCard(locale, copy.read_article))
      .replace(/<noscript>[\s\S]*?<\/noscript>/, '<noscript><p class="container">' + notice[locale] + '</p></noscript>')
      .replace('[v-cloak] { display: none !important; }', '[v-cloak] > main:not(.landing-page) { display: none !important; }')
      .replace('</head>', '<script type="module" src="/legacy-language.mjs"></script>\n</head>');
    const dir = resolve(output, '.' + homePath(locale));
    await mkdir(dir, { recursive: true });
    await writeFile(resolve(dir, 'index.html'), html);
  }
}
