// Map old spellings to the same clean route before choosing an asset.
export function canonicalPage(pathname) {
  const local = pathname.replace(/^\/(?:hk|zh|en|ja)(?=\/|$)/, '');
  if (['', '/', '/index', '/index.html'].includes(local)) return '/';
  if (/^\/subtypes(?:\/?|\/index(?:\.html)?)$/.test(local)) return '/subtypes/';
  if (/^\/(?:theory|jung-functions|ai-personality-blind-test|characterreadings-methodology|subtypes\/(?:sp|so|sx)[1-9])(?:\.html)?$/.test(local)) {
    return local.endsWith('.html') ? local : local + '.html';
  }
  return null;
}
