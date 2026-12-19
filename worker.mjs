import { articleLocales, articlePath, localeForPath, normalizeLocale } from './content-locales.mjs';
import { canonicalPage } from './page-routes.mjs';

function redirect(url, pathname) {
  url.pathname = pathname;
  return Response.redirect(url.href, 301);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'personality.zerostudio.cc') {
      return Response.redirect('https://zerostudio.cc/personality' + url.pathname + url.search, 301);
    }
    const dictionary = url.pathname.match(/^\/(?:personality\/characterreadings|dict)(?:\/(.*))?$/);
    if (dictionary) return redirect(url, '/characterreadings/' + (dictionary[1] ?? ''));
    if (/^\/characterreadings(?:\/(?:en|ja))?$/.test(url.pathname)) return redirect(url, url.pathname + '/');

    const crLocaleMatch = url.pathname.match(/^\/characterreadings\/(?:(en|ja)\/)?$/);
    const page = canonicalPage(url.pathname);
    const locale = normalizeLocale(url.searchParams.get('lang') ?? url.searchParams.get('l'))
      ?? localeForPath(url.pathname);
    if (page) {
      const path = articlePath(locale, page);
      const hadLanguageQuery = url.searchParams.has('lang') || url.searchParams.has('l');
      if (hadLanguageQuery) {
        url.searchParams.delete('lang');
        url.searchParams.delete('l');
      }
      if (path !== url.pathname || hadLanguageQuery) return redirect(url, path);
      if (path.endsWith('/')) url.pathname += 'index.html';
    } else if (crLocaleMatch) {
      url.pathname += 'index.html';
    }
    const response = await env.ASSETS.fetch(new Request(url, request));
    if (!response.ok) return response;
    if (crLocaleMatch) {
      const headers = new Headers(response.headers);
      headers.set('Content-Language', crLocaleMatch[1] || 'zh-Hant');
      return new Response(response.body, { status: response.status, headers });
    }
    if (!page) return response;

    const headers = new Headers(response.headers);
    headers.set('Content-Language', articleLocales[locale].language);
    if (page === '/' && url.searchParams.has('statue')) headers.set('X-Robots-Tag', 'noindex, follow');
    return new Response(response.body, { status: response.status, headers });
  },
};
