import { articlePath, browserMount, localeForPath, normalizeLocale } from './content-locales.mjs';

// Compatibility for direct static hosting of links saved before the language paths existed.
const url = new URL(location.href);
if (url.searchParams.has('lang') || url.searchParams.has('l')) {
  const locale = normalizeLocale(url.searchParams.get('lang') ?? url.searchParams.get('l'));
  const originalPath = url.pathname;
  const mount = browserMount(originalPath);
  const suffix = originalPath.slice(mount.length).replace(/^\/(?:hk|zh|en|ja)(?=\/|$)/, '') || '/';
  const page = suffix.replace(/\/index\.html$/, '/');
  url.pathname = mount + articlePath(locale ?? localeForPath(originalPath), page);
  url.searchParams.delete('lang');
  url.searchParams.delete('l');
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = 'https://zerostudio.cc/personality' + url.pathname.slice(mount.length);
  history.replaceState(history.state, '', url);
  if (url.pathname !== originalPath) location.reload();
}
