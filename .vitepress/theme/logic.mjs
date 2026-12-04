export const CATEGORY_VALUES = ['tees', 'hoodies', 'shirts', 'jackets', 'pants', 'shorts', 'sneakers', 'bags', 'accessories'];
export const BUDGET_VALUES = ['', 'under-10', 'under-20', 'under-30', 'under-50'];
export const SEASON_VALUES = ['spring', 'summer', 'autumn', 'winter', ''];

export function buildCatalogUrl(options = {}, campaign = 'catalog') {
  const params = new URLSearchParams({ view: 'styles', platform: 'sugargoo' });
  for (const key of ['category', 'price', 'season', 'use', 'brand', 'sort', 'page', 'limit']) {
    if (options[key] !== undefined && options[key] !== null && options[key] !== '') {
      params.set(key, String(options[key]));
    }
  }
  params.set('utm_source', 'sugargoo_spreadsheets_2027');
  params.set('utm_medium', 'referral');
  params.set('utm_campaign', campaign);
  return 'https://productsite-8wf.pages.dev/?' + params.toString();
}

export function calculateRunway(values) {
  if (!Array.isArray(values) || values.length !== 6) return null;
  const numbers = values.map(value => {
    if (!['number', 'string'].includes(typeof value) || String(value).trim() === '') return NaN;
    return Number(value);
  });
  if (numbers.some(n => !Number.isFinite(n) || n < 0 || n > 100000)) return null;
  const cents = numbers.map(n => Math.round((n + Number.EPSILON) * 100));
  const cost = cents.slice(1).reduce((sum, n) => sum + n, 0);
  return { ceiling: cents[0] / 100, planned: cost / 100, remaining: (cents[0] - cost) / 100 };
}
