// Builds links that work on the github.io preview and on khloew.com.
// route('zh', 'work/x/') gives the Chinese address, route('en', ...) the English one.
export const url = (p = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${String(p).replace(/^\//, '')}`;
};
export const route = (lang, p = '') => url(`${lang === 'zh' ? 'zh/' : ''}${p}`);
