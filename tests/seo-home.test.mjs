import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SITE_ORIGIN, X_DEFAULT_URL, seoMetadata, seoForLocale } from '../seo.mjs';
import { articleLocales, indexedLocales, articlePath, homePath } from '../content-locales.mjs';
import { landingCopy } from '../landing-copy.mjs';
import { renderLandingCopy, landingKeys } from '../scripts/build-landing-copy.mjs';
import { homeStructuredData } from '../home-seo.mjs';
import { subtypeSlugs } from '../scripts/build-subtypes.mjs';
import worker from '../worker.mjs';

const root = resolve(import.meta.dirname, '..');
const stage = resolve(root, '.cloudflare-stage');
const read = file => readFileSync(resolve(root, file), 'utf8');
const locales = Object.keys(seoMetadata);
const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const home = locale => readFileSync(resolve(stage, '.' + homePath(locale), 'index.html'), 'utf8');
const sitemap = read('sitemap.xml');

test('each homepage ships with its own text, metadata and reciprocal links', async () => {
  assert.equal(read('landing-copy.mjs'), await renderLandingCopy());
  assert.equal(X_DEFAULT_URL, SITE_ORIGIN + '/en/');
  const text = new Set();
  const methodology = new Set();
  for (const locale of locales) {
    const html = home(locale);
    const seo = seoForLocale(locale);
    const isIndexed = indexedLocales.includes(locale);
    if (isIndexed) {
      assert.ok(sitemap.includes('<loc>' + seo.canonicalUrl + '</loc>'));
      assert.ok(html.includes('hreflang="x-default" href="' + X_DEFAULT_URL + '"'));
    } else {
      assert.ok(!sitemap.includes('<loc>' + seo.canonicalUrl + '</loc>'));
      assert.match(html, /<meta name="robots" content="noindex, follow">/);
    }
    assert.ok(html.includes('<html lang="' + seo.language + '">'));
    assert.ok(html.includes('<title>' + escapeHtml(seo.title) + '</title>'));
    assert.ok(html.includes('name="description" content="' + escapeHtml(seo.description) + '"'));
    assert.ok(html.includes('rel="canonical" href="' + seo.canonicalUrl + '"'));
    for (const other of locales) {
      if (isIndexed && indexedLocales.includes(other)) assert.ok(html.includes('hreflang="' + seoMetadata[other].language + '" href="' + SITE_ORIGIN + homePath(other) + '"'));
      assert.ok(html.includes('href="' + homePath(other) + '" v-bind="{ href: languageUrl('));
    }
    for (const key of landingKeys) assert.ok(landingCopy[locale][key], locale + '/' + key);
    for (const [, key, value] of html.matchAll(/data-i18n="([a-z_]+)"[^>]*>([^<]*)</gi)) {
      assert.equal(value, escapeHtml(landingCopy[locale][key]), locale + '/' + key);
    }
    assert.equal((html.match(/<h1(?:\s[^>]*)?>/g) || []).length, 1, locale + ' must have exactly one h1');
    const h1 = html.match(/<h1[^>]*>([^<]+)<\/h1>/)[1];
    assert.equal(h1, escapeHtml(landingCopy[locale].test_title));
    text.add(h1);
    const article = html.match(/id="personality-methodology">([\s\S]*?)<\/article>/)[1];
    assert.ok(article.length > 700, locale);
    methodology.add(article);
    if (locale === 'en') assert.doesNotMatch(article, /[\u3400-\u9fff]/u);
    if (locale === 'ja') assert.match(article, /[\u3040-\u30ff]/u);
    if (locale !== 'hk') assert.doesNotMatch(article, /理論模型與評估架構|納蘭霍九型人格/);
    if (locale === 'zh') assert.match(article, /理论模型与评估架构/);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.deepEqual(schema, homeStructuredData(locale));
    assert.ok(schema['@graph'].some(item => item['@type'] === 'FAQPage'), locale + ' missing FAQPage');
    assert.doesNotMatch(html, /\{\{|adsbygoogle\.js/);
    assert.doesNotMatch(html, /href="[^"]*[?&](?:lang|l)=/);
  }
  assert.equal(text.size, 4);
  assert.equal(methodology.size, 4);
  assert.doesNotMatch(sitemap, /<loc>[^<]*[?#]|\/index\.html<\/loc>/);
});

test('homepage images and scripts retain SEO and performance attributes', () => {
  const html = home('hk');
  for (const [, attrs] of html.matchAll(/<img\b([^>]*)>/g)) {
    assert.match(attrs, / alt="[^"]+"/);
    assert.match(attrs, / width="\d+"/);
    assert.match(attrs, / height="\d+"/);
  }
  for (const [, attrs] of html.matchAll(/<script\b([^>]*\bsrc="[^"]+"[^>]*)>/g)) {
    assert.match(attrs, /\bdefer\b|type="module"/);
  }
  assert.doesNotMatch(html, /jq\.js|jquerytest\.js/);
  assert.ok(!existsSync(resolve(stage, 'jq.js')));
});

test('Worker serves prebuilt language assets and collapses old paths in one redirect', async () => {
  const fetch = (path, method = 'GET') => worker.fetch(new Request('https://personality.test' + path, { method }), {
    ASSETS: { fetch(request) {
      const file = resolve(stage, '.' + new URL(request.url).pathname);
      return existsSync(file) ? new Response(request.method === 'HEAD' ? null : readFileSync(file)) : new Response(null, { status: 404 });
    } },
  });
  for (const locale of locales) {
    const homeResponse = await fetch(homePath(locale));
    assert.equal(await homeResponse.text(), home(locale));
    assert.equal((await fetch(articlePath(locale, '/subtypes/'), 'HEAD')).status, 200);
  }
  for (const [from, to] of [
    ['/theory?lang=ja', '/ja/theory.html'],
    ['/subtypes', '/subtypes/'],
    ['/ja/subtypes/index.html?l=en', '/en/subtypes/'],
    ['/en/subtypes/sx9', '/en/subtypes/sx9.html'],
    ['/index.html?lang=zh-Hant&statue=result_page', '/?statue=result_page'],
    ['/hk/?lang=en&load=1', '/en/?load=1'],
    ['/en', '/en/'],
  ]) {
    const response = await fetch(from);
    assert.equal(response.status, 301, from);
    assert.equal(response.headers.get('location'), 'https://personality.test' + to, from);
    assert.equal((await fetch(to, 'HEAD')).status, 200, to);
  }
  assert.match((await fetch('/en/?statue=result_page', 'HEAD')).headers.get('x-robots-tag'), /noindex/);
  assert.equal((await fetch('/missing.html')).status, 404);
});

test('sitemap dates and structured data agree', () => {
  const dated = [...sitemap.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)];
  assert.equal(dated.length, 90);
  for (const [, loc, lastmod] of dated) {
    const path = loc.slice(SITE_ORIGIN.length + 1);
    const html = read(path.endsWith('/') ? path + 'index.html' : path);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    const article = graph.find(node => ['Article', 'CollectionPage'].includes(node['@type']));
    assert.equal(article.dateModified, lastmod, loc);
    assert.ok(article.dateModified >= article.datePublished, loc);
    assert.match(html, /<meta property="og:image:alt" content="[^"]+"/, loc);
  }
  const homeDates = [...sitemap.matchAll(/<loc>[^<]+<\/loc>\s+<lastmod>([^<]+)<\/lastmod>/g)];
  assert.equal(homeDates.length, 3);
  for (const [, date] of homeDates) assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
});

test('English subtype titles stay short enough to display in search results', () => {
  for (const slug of subtypeSlugs) {
    const html = read(`en/subtypes/${slug}.html`);
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    assert.ok(title.length <= 70, `${slug}: ${title.length} chars: ${title}`);
    assert.match(html, /<h1>Type /);
  }
  assert.deepEqual(Object.keys(articleLocales), ['hk', 'zh', 'en', 'ja']);
});
