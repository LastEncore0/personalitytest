import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { articleLocales, articlePath } from '../content-locales.mjs';
import { canonicalPage } from '../page-routes.mjs';
import worker from '../worker.mjs';

const root = resolve(import.meta.dirname, '..');
const read = file => readFileSync(resolve(root,file), 'utf8');
const slug = '/characterreadings-methodology.html';
const origin = 'https://zerostudio.cc';
const contents = ['coverage','examples','notation','glossary','faq'];
const count = (text, pattern) => [...text.matchAll(pattern)].length;
const locales = [['hk',''],['en','en/'],['ja','ja/']];
const stage = { ASSETS: { fetch(request) {
  const path = new URL(request.url).pathname;
  const file = resolve(root,'.cloudflare-stage','.'+path);
  if (!existsSync(file)) return new Response('Not found',{status:404});
  return new Response(readFileSync(file),{status:200});
}}};

test('dictionary locales retain search assets and legacy anchor, no injected article, and link to the matching Personality article', async () => {
  for (const [locale, prefix] of locales) {
    const path = '/characterreadings/'+prefix;
    const response = await worker.fetch(new Request(origin+path),stage);
    assert.equal(response.status,200);
    const html = await response.text();
    assert.match(html,/id="characterreadings-methodology"/);
    assert.ok(html.includes('id="doc-anchor-link" href="'+origin+'/personality'+articlePath(locale,slug)+'"'));
    assert.doesNotMatch(html,/<article class="tool-documentation"|class="methodology-container"|<figure class="methodology-map-gallery"|class="reading-example-table"/);
    assert.doesNotMatch(html,/"@type"\s*:\s*"FAQPage"/);
    for(const file of ['dict_data.js','character_forms.js','character_index.js','siauzy_data.js']) assert.ok(html.includes('src="/characterreadings/'+file+'"'));
    assert.match(html,/id="results-list"/);
    assert.match(html,/id="pron-lang-select"/);
  }
});

test('standalone language guide keeps full article, tables, map, glossary, FAQ, routes, localized switch, canonical and dictionary return links', async () => {
  for (const [locale, info] of Object.entries(articleLocales)) {
    const path = articlePath(locale, slug), file = path.slice(1);
    const home = read('.cloudflare-stage/' + (info.prefix ? info.prefix.slice(1) + '/' : '') + 'index.html');
    assert.ok(home.includes('data-methodology-card href="' + path + '"'), locale + ' homepage list must link to article');

    assert.equal(canonicalPage(path),slug);
    const res = await worker.fetch(new Request(origin+path),stage);
    assert.equal(res.status,200);
    assert.equal(res.headers.get('Content-Language'),info.language);
    const html = await res.text(), body = html.match(/<article class="article-body" id="content">([\s\S]*?)<\/article>/)[1];
    assert.equal(html,read(file));
    assert.equal(count(html,/<h1>/g),1);
    assert.equal(count(body,/<h2\b/g),5);
    assert.equal(count(body,/<table\b/g),2);
    assert.equal(count(body,/class="glossary-card"/g),6);
    assert.equal(count(body,/class="faq-item"/g),3);
    assert.equal(count(body,/<tr\b/g),11);
    assert.ok(body.includes('sinosphere-languages-map.webp'));
    assert.ok(body.includes('data-provenance'));
    for (const id of contents) { assert.ok(html.includes('href="#'+id+'"')); assert.ok(body.includes('id="'+id+'"')); }
    assert.ok(html.includes('rel="canonical" href="'+origin+'/personality'+path+'"'));
    assert.match(html,/<nav class="article-languages"/);
    assert.ok(html.includes('href="https://zerostudio.cc/characterreadings/'+(['en','ja'].includes(locale)?locale+'/':'')+'"'));
    for (const alt of Object.keys(articleLocales)) assert.ok(html.includes('href="'+articlePath(alt,slug)+'"'));
    assert.doesNotMatch(body,/<(?:script|iframe)\b|onclick=/i);
    assert.ok(!html.includes('dict_data.js'));
    const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(schema['@graph'][0].inLanguage,info.language);
    const sitemap=read('sitemap.xml');
    assert.equal(sitemap.includes(origin+'/personality'+path),locale!=='zh');
  }
});


test('Neon-translated methodology preserves source markup, data tokens, links and character examples', () => {
  const dossier = 'content/essays/characterreadings-methodology/';
  const source = read(dossier + 'zh-Hant.html');
  const codeTokens = value => [...value.matchAll(/<code>([\s\S]*?)<\/code>/g)].map(m => m[1]);
  const links = value => [...value.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
  const markup = value => [...value.matchAll(/<[^>]+>/g)].map(m => m[0].replace(/\s(?:alt|aria-label|lang)="[^"]*"/g,''));
  assert.equal(codeTokens(source).length,76);
  for (const locale of ['en','ja']) {
    const body = read(dossier+locale+'.html');
    assert.deepEqual(codeTokens(body),codeTokens(source));
    assert.deepEqual(links(body),links(source));
    assert.deepEqual(markup(body),markup(source));
    for (const token of ['20,902','18,092','13,522','20,851','20,900','14,445','12,706','10,966','20,890','11,145','12,325','U+5B78','U+7CBE','U+7D93','春江潮水連海平','匣江覺二開 入聲3覺','精梗清三開 下平8庚','見梗青四開 下平9青','學校','學堂／學習'])
      assert.ok(body.includes(token), locale + ' missing ' + token);
    assert.doesNotMatch(body, /Wu Chinese/);
  }
});
