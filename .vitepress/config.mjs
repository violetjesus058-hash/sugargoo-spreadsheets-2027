import { defineConfig } from 'vitepress';
import { siteName, domain, faq } from './theme/site-data.js';
const title = 'Sugargoo Spreadsheets 2027 — Shopping & Budget Plan';
const description = 'Plan Sugargoo finds for 2027 with seasonal routes, a manual budget tool and practical order, QC and shipping checks. Independent guide, not a store.';
const pathFor = relative => relative === 'index.md' ? '/' : '/' + relative.replace(/(?:\/index)?\.md$/, '').replace(/\/$/, '');
export default defineConfig({
  title, titleTemplate: false, description, lang: 'en-US', cleanUrls: true, lastUpdated: false,
  srcExclude: ['README.md', 'plan.md', 'TODO.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['link', { rel: 'preload', href: '/fonts/inter-400.ttf', as: 'font', type: 'font/ttf', crossorigin: '' }],
    ['meta', { name: 'theme-color', content: '#2458F5' }],
    ['meta', { name: 'keywords', content: 'Sugargoo Spreadsheets 2027, Sugargoo shopping plan, budget finds, warehouse QC, shipping preparation' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:image', content: domain + '/favicon.png' }],
    ['meta', { property: 'og:image:alt', content: siteName + ' calendar roadmap symbol' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:image', content: domain + '/favicon.png' }],
  ],
  transformHead({ pageData, title: pageTitle, description: pageDescription }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') return [['meta', { name: 'robots', content: 'noindex, follow' }]];
    const path = pathFor(pageData.relativePath), url = domain + path;
    const desc = pageData.frontmatter.description || pageDescription || description;
    const article = !['/', '/about', '/privacy-policy'].includes(path);
    const head = [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:type', content: article ? 'article' : 'website' }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: desc }],
    ];
    const schema = path === '/' ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) } : { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: siteName, item: domain + '/' }, { '@type': 'ListItem', position: 2, name: pageData.title, item: url }] };
    head.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema).replace(/</g, '\\u003c')]);
    return head;
  },
  sitemap: { hostname: domain },
  vite: { server: { host: '0.0.0.0', port: 3000, strictPort: true, allowedHosts: true } },
  markdown: { anchor: { placement: 'after' } },
});
