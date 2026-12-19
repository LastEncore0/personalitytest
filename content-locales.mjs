// Shared by the static article builder, homepage and Worker.
export const articleLocales = {
  hk: { language: 'zh-Hant', ogLocale: 'zh_TW', prefix: '', label: '繁體中文' },
  zh: { language: 'zh-Hans', ogLocale: 'zh_CN', prefix: '/zh', label: '简体中文' },
  en: { language: 'en', ogLocale: 'en_US', prefix: '/en', label: 'English' },
  ja: { language: 'ja', ogLocale: 'ja_JP', prefix: '/ja', label: '日本語' },
};
export const indexedLocales = ['hk', 'en', 'ja'];
export function articlePath(locale, path = '/theory.html') {
  return (Object.hasOwn(articleLocales, locale) ? articleLocales[locale] : articleLocales.zh).prefix + path;
}

export const homePath = locale => articlePath(locale, '/');
export function localeForPath(path) {
  const local = path.replace(/^\/personality(?=\/|$)/, '');
  const match = local.match(/^\/(hk|zh|en|ja)(?:\/|$)/);
  return match ? match[1] : 'hk';
}

export function normalizeLocale(code) {
  const aliases = { 'zh-Hant': 'hk', 'zh-TW': 'hk', 'zh-Hans': 'zh', 'zh-CN': 'zh' };
  if (Object.hasOwn(articleLocales, code)) return code;
  return Object.hasOwn(aliases, code) ? aliases[code] : undefined;
}

export const browserMount = path => /^\/personality(?:\/|$)/.test(path) ? '/personality' : '';
export const browserArticlePath = (locale, path) => browserMount(location.pathname) + articlePath(locale, path);
