#!/usr/bin/env python3
"""Check the static shopping roadmap without a browser or third-party packages."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, parse_qs, parse_qsl, unquote
import json
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / '.vitepress' / 'dist'
ORIGIN = 'https://sugargoo-spreadsheets-2027.com'
SITE_NAME = 'Sugargoo Spreadsheets 2027'
ROUTES = ['/', '/seasonal-plan', '/budget-guide', '/order-checklist', '/shipping-plan', '/guide', '/about', '/privacy-policy']
ORDER = ['view', 'platform', 'category', 'price', 'season', 'use', 'brand', 'sort', 'page', 'limit', 'utm_source', 'utm_medium', 'utm_campaign']
CATEGORIES = {'clothing', 'hoodies', 'tees', 'shirts', 'jackets', 'sweaters', 'pants', 'shorts', 'shoe', 'sneakers', 'bags', 'accessories', 'watches', 'long-sleeve', 'lego'}
USES = {'everyday', 'streetwear', 'school', 'travel', 'gym', 'running', 'outdoor', 'workwear', 'all'}
SEASONS = {'winter', 'spring', 'summer', 'autumn', 'all-season', 'all'}


def normal(text):
    return re.sub(r'\s+', ' ', text).strip()


class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.links, self.images, self.metas, self.ids, self.scripts = [], [], {}, [], []
        self.canonicals, self.h1, self.title, self.resources = [], [], [], []
        self.current_h1, self.in_title, self.in_ld, self.ld = None, False, False, ''
        self.summary, self.answers = [], []
        self.current_summary, self.current_answer, self.in_details = None, None, False
        self.checkboxes = 0
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        a = {key: value or '' for key, value in attrs}
        if a.get('id'):
            self.ids.append(a['id'])
        if tag == 'a':
            self.links.append(a)
        elif tag == 'img':
            self.images.append(a)
        elif tag == 'meta':
            key = a.get('name', a.get('property', ''))
            assert key not in self.metas, ('duplicate meta', key)
            self.metas[key] = a.get('content', '')
        elif tag == 'link':
            if a.get('rel') == 'canonical':
                self.canonicals.append(a.get('href'))
            elif a.get('href', '').startswith('/'):
                self.resources.append(a['href'])
        elif tag == 'h1':
            self.current_h1 = []
        elif tag == 'title':
            self.in_title = True
        elif tag == 'script':
            if a.get('type') == 'application/ld+json':
                self.in_ld, self.ld = True, ''
            elif a.get('src', '').startswith('/'):
                self.resources.append(a['src'])
        elif tag == 'details':
            self.in_details = True
        elif tag == 'summary':
            self.current_summary = []
        elif tag == 'p' and self.in_details:
            self.current_answer = []
        elif tag == 'input' and a.get('type') == 'checkbox':
            self.checkboxes += 1

    def handle_endtag(self, tag):
        if tag == 'h1' and self.current_h1 is not None:
            self.h1.append(normal(' '.join(self.current_h1)))
            self.current_h1 = None
        elif tag == 'title':
            self.in_title = False
        elif tag == 'script' and self.in_ld:
            self.scripts.append(json.loads(self.ld))
            self.in_ld = False
        elif tag == 'details':
            self.in_details = False
        elif tag == 'summary' and self.current_summary is not None:
            self.summary.append(normal(''.join(self.current_summary)).removesuffix('+').strip())
            self.current_summary = None
        elif tag == 'p' and self.current_answer is not None:
            self.answers.append(normal(''.join(self.current_answer)))
            self.current_answer = None

    def handle_data(self, data):
        if self.current_h1 is not None:
            self.current_h1.append(data)
        if self.in_title:
            self.title.append(data)
        if self.in_ld:
            self.ld += data
        if self.current_summary is not None:
            self.current_summary.append(data)
        if self.current_answer is not None:
            self.current_answer.append(data)


def route_file(route):
    return DIST / ('index.html' if route == '/' else route.lstrip('/') + '.html')


pages = {r: Page(route_file(r).read_text()) for r in ROUTES}
for page in pages.values():
    page.summary = [x for x in page.summary if x != 'Menu']
product_count = 0
for route, page in pages.items():
    title = ''.join(page.title)
    assert 30 <= len(title) <= 60, (route, title)
    assert len(page.h1) == 1, (route, 'H1 count', page.h1)
    assert page.canonicals == [ORIGIN + route], (route, page.canonicals)
    desc = page.metas.get('description', '')
    assert 50 <= len(desc) <= 160, (route, 'description', len(desc))
    assert page.metas.get('og:title') == title, (route, 'OG title')
    assert page.metas.get('og:description') == desc, (route, 'OG description')
    assert page.metas.get('og:url') == ORIGIN + route, (route, 'OG URL')
    assert page.metas.get('twitter:title') == title, (route, 'Twitter title')
    assert len(page.ids) == len(set(page.ids)), (route, 'duplicate IDs')
    for resource in page.resources:
        assert (DIST / urlsplit(resource).path.lstrip('/')).is_file(), (route, resource)
    for image in page.images:
        assert image.get('alt'), (route, 'image alt')
        assert image.get('width') and image.get('height'), (route, 'image dimensions')
        if image.get('src', '').startswith('/'):
            assert (DIST / image['src'].lstrip('/')).is_file(), (route, image['src'])
    for a in page.links:
        href = a.get('href', '')
        u = urlsplit(href)
        if u.netloc == 'productsite-8wf.pages.dev':
            product_count += 1
            q = parse_qs(u.query)
            assert q.get('view') == ['styles'] and q.get('platform') == ['sugargoo'], (route, href)
            for key, valid in [('category', CATEGORIES), ('use', USES), ('season', SEASONS)]:
                assert key not in q or set(q[key][0].split(',')) <= valid, (route, key, q)
            assert q.get('utm_source') == ['sugargoo_spreadsheets_2027'] and q.get('utm_medium') == ['referral'], (route, href)
            assert q.get('utm_campaign'), (route, 'no campaign')
            assert a.get('target') == '_blank', (route, 'product target')
            assert set(a.get('rel', '').split()) >= {'nofollow', 'sponsored', 'noopener', 'noreferrer'}, (route, 'product rel')
            keys = [k for k, _ in parse_qsl(u.query)]
            assert len(keys) == len(set(keys)), (route, 'duplicate params')
            assert all(k in ORDER for k in keys), (route, 'unsupported params', keys)
            assert keys == sorted(keys, key=ORDER.index), (route, 'param order')
        elif u.netloc == 'discord.gg':
            assert href == 'https://discord.gg/jtc399kUQV', (route, 'invite')
            assert a.get('target') == '_blank', (route, 'Discord target')
            assert set(a.get('rel', '').split()) >= {'nofollow', 'noopener', 'noreferrer'}, (route, 'Discord rel')
        elif u.scheme in ['http', 'https']:
            assert a.get('target') == '_blank', (route, 'source target', href)
            assert set(a.get('rel', '').split()) >= {'noopener', 'noreferrer'}, (route, 'source rel', href)
        elif href and not u.netloc:
            target = u.path or route
            if target.startswith('/'):
                normalized = target.removesuffix('.html') or '/'
                assert normalized in ROUTES, (route, 'broken route', href)
                if u.fragment:
                    assert unquote(u.fragment) in pages[normalized].ids, (route, 'broken fragment', href)
    print(f'PASS {route}: {len(title)}-character title, one H1, metadata, links and image assets')

assert len({''.join(p.title) for p in pages.values()}) == len(ROUTES), 'duplicate titles'
assert len({p.metas['description'] for p in pages.values()}) == len(ROUTES), 'duplicate descriptions'
assert SITE_NAME in pages['/'].h1[0], pages['/'].h1
faq_ld = [s for s in pages['/'].scripts if s.get('@type') == 'FAQPage']
assert len(faq_ld) == 1 and len(faq_ld[0]['mainEntity']) == 6, 'FAQ schema'
assert pages['/'].summary == [x['name'] for x in faq_ld[0]['mainEntity']], 'FAQ question mismatch'
assert pages['/'].answers == [normal(x['acceptedAnswer']['text']) for x in faq_ld[0]['mainEntity']], 'FAQ answer mismatch'
sitemap = ET.fromstring((DIST / 'sitemap.xml').read_text())
locations = [x.text for x in sitemap.iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
assert set(locations) == {ORIGIN + r for r in ROUTES}, locations
manifest = json.loads((DIST / 'manus-routes.json').read_text())
assert {r['path'] for r in manifest['routes']} == set(ROUTES), 'route manifest'
for html in DIST.glob('*.html'):
    text = html.read_text()
    assert 'oopbuyspreadsheet-withqc.com' not in text, (html.name, 'old domain')
    assert 'utm_source=oopbuy_qc' not in text, (html.name, 'old UTM')
    assert not re.search('[\u4e00-\u9fff]', text), (html.name, 'non-English content')
assert Page((DIST / '404.html').read_text()).metas.get('robots') == 'noindex, follow', '404 robots'
print(f'COMPLETE: {len(pages)} routes; {product_count} compliant product anchors; 6 matching FAQs; matching FAQ schema and self-hosted images.')


home = (DIST / 'index.html').read_text()
assert home.index('id="planner"') < home.index('id="budget"') < home.index('id="journey"') < home.index('id="reading"') < home.index('id="checks"') < home.index('id="faq"')
assert home.count('class="chapter-number"') == 4
assert home.count('class="board-number"') == 4
assert pages['/'].checkboxes == pages['/order-checklist'].checkboxes == 6
assert 'list-style:none' in (ROOT / '.vitepress/theme/custom.css').read_text()
assert 'Enter a number from 0 to 100,000' not in home  # valid illustrative initial state
assert '$140.00' in home and '$10.00' in home
for guide in ['seasonal-plan', 'budget-guide', 'order-checklist', 'shipping-plan', 'guide']:
    text = (ROOT / (guide + '.md')).read_text()
    assert len(text.split()) > 600, guide
for p in DIST.glob('*.html'):
    if p.name == '404.html':
        continue
    text = p.read_text()
    assert 'QC data yet' not in text
    assert 'Kakobuy Spreadsheet' not in text
    assert 'platform=oopbuy' not in text
    assert 'Best Sugargoo Spreadsheets' not in text
assert not (DIST / 'README.html').exists()
assert not (DIST / 'qc-guide.html').exists()
assert not (DIST / 'qc-checklist.html').exists()
assert not (DIST / 'plan.html').exists() and not (DIST / 'TODO.html').exists()
for route in ROUTES[1:]:
    breadcrumbs = [s for s in pages[route].scripts if s.get('@type') == 'BreadcrumbList']
    assert len(breadcrumbs) == 1 and breadcrumbs[0]['itemListElement'][-1]['item'] == ORIGIN + route, route
css = (ROOT / '.vitepress/theme/custom.css').read_text()
assert "@import './footer.css'" in css
for font in re.findall(r"url\('(/fonts/[^']+)'\)", css):
    assert (DIST / font.lstrip('/')).is_file(), font
assert ORIGIN + '/sitemap.xml' in (DIST / 'robots.txt').read_text()
print('Roadmap section order, five substantive guides, two checklists, budget initial state, fonts and breadcrumb schema: PASS')

for route in ROUTES:
    source = route_file(route).read_text()
    footers = re.findall(r'<footer class="directory-footer">(.*?)</footer>', source, re.S)
    assert len(footers) == 1, (route, 'shared footer missing or duplicated')
    footer = Page(footers[0])
    for required in ['footer-categories-title', 'footer-browse-title', 'footer-help-title', 'footer-brands-title', 'footer-brands']:
        assert required in footer.ids, (route, required)
    sections = {}
    for link in footer.links:
        query = parse_qs(urlsplit(link.get('href', '')).query)
        if 'utm_campaign' in query:
            sections.setdefault(query['utm_campaign'][0], []).append(query)
    assert set(sections) == {'footer_cta', 'footer_category', 'footer_browse', 'footer_brand'}, (route, 'footer campaigns')
    assert len(sections['footer_category']) == 10, (route, 'footer categories')
    assert len(sections['footer_brand']) == 24, (route, 'footer brands')
    brands = [query['brand'][0] for query in sections['footer_brand']]
    assert len(brands) == len(set(brands)), (route, 'duplicate brand')
    assert "arc'teryx" in brands and 'stüssy' in brands, (route, 'special-character brand')
    assert 'brand=arc%27teryx' in footers[0], (route, 'apostrophe encoding')
    for disclosure in ['Who runs this site?', 'Independence.', 'Not a store.', 'Referral disclosure.', 'External content.']:
        assert disclosure in footers[0], (route, 'missing disclosure', disclosure)
    assert not re.search(r'Sign up|working links|no dead links|updated daily|six months|6 months', footers[0], re.I), (route, 'unsupported footer claim')
print('Shared reference footer: 8 routes, 10 categories, 24 brands, encoded filters and disclosures: PASS')
