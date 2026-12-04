import { buildCatalogUrl } from './logic.mjs';
export const siteName = 'Sugargoo Spreadsheets 2027';
export const domain = 'https://sugargoo-spreadsheets-2027.com';
export const catalog = buildCatalogUrl;
export const discord = 'https://discord.gg/jtc399kUQV';
export const productRel = 'nofollow sponsored noopener noreferrer';
export const communityRel = 'nofollow noopener noreferrer';

export const quarters = [
  { key: 'q1', label: 'Q1', months: 'JAN — MAR', title: 'Start with the essentials.', text: 'Review what you own, measure a reliable fit and make a small shortlist. Leave room for layers where your climate calls for them.', category: 'hoodies', season: 'winter', image: '/images/catalog-hoodie.webp', alt: 'Dark graphic hoodie shown in a catalog example photo', note: 'PLAN FIRST / COMPARE THE FIT' },
  { key: 'q2', label: 'Q2', months: 'APR — JUN', title: 'Keep the next order light.', text: 'Compare tees and lighter layers before filling the cart. Think about fabric, cut and the shipping cost of every extra item.', category: 'tees', season: 'spring', image: '/images/catalog-tee.webp', alt: 'White graphic tee in catalog front and back example photos', note: 'LIGHTER LAYERS / FEWER EXTRAS' },
  { key: 'q3', label: 'Q3', months: 'JUL — SEP', title: 'Buy for your actual routine.', text: 'Check your shortlist against work, study or travel plans. Replace a real gap instead of ordering for an imagined occasion.', category: 'pants', season: 'summer', image: '/images/catalog-pants.webp', alt: 'Dark everyday pants shown in a catalog example photo', note: 'USE CASE / REAL MEASUREMENTS' },
  { key: 'q4', label: 'Q4', months: 'OCT — DEC', title: 'Allow time for the full journey.', text: 'Bulky layers need a fresh parcel estimate. Check seller processing, warehouse decisions and the current route before setting a delivery expectation.', category: 'accessories', season: 'winter', image: '/images/catalog-cap.webp', alt: 'Two-tone knitted beanie shown in a catalog example photo', note: 'PACKAGING / TIME & COST BUFFER' },
];

export const guides = [
  { href: '/seasonal-plan', kicker: '01 / THE YEAR', title: 'Build a seasonal shopping plan.', text: 'A flexible quarter-by-quarter framework, not a sale calendar.', read: '6 min read' },
  { href: '/budget-guide', kicker: '02 / THE MONEY', title: 'Give every cost a place.', text: 'Separate the item spend from shipping, taxes and a buffer.', read: '6 min read' },
  { href: '/order-checklist', kicker: '03 / THE DECISION', title: 'Check before you commit.', text: 'Source details, fit, restrictions and your exact-order QC.', read: '6 min read' },
  { href: '/shipping-plan', kicker: '04 / THE PARCEL', title: 'Plan beyond the warehouse.', text: 'Parcel dimensions, route rules and packaging tradeoffs.', read: '6 min read' },
];
export const readinessItems = [
  'I checked the original listing, variant and seller terms.',
  'I compared the measurements with something that fits.',
  'I checked agent and route purchase restrictions.',
  'I reserved money for shipping, taxes, fees and a buffer.',
  'I know to inspect my own warehouse QC before dispatch.',
  'I will confirm packaging, declaration and route terms before shipping.',
];
export const faq = [
  { question: 'What is Sugargoo Spreadsheets 2027?', answer: 'An independent planning guide with product catalog routes for Sugargoo users. We help explain seasonal shopping, budgets, order checks and shipping preparation. We do not sell products, take payments or operate Sugargoo.' },
  { question: 'Are the quarters a sale or delivery calendar?', answer: 'No. They are northern-hemisphere planning examples, not confirmed promotions, product releases or promised delivery dates. Adapt them to your climate and needs, then check current seller processing and shipping-route estimates.' },
  { question: 'Does the budget tool quote my shipping cost?', answer: 'No. Every amount is a manual planning entry. The tool compares your spending ceiling with the costs and reserves you enter. Use Sugargoo’s current estimator and the final packed-parcel details for a route-specific quote.' },
  { question: 'Why does a shopping agent involve two payments?', answer: 'The first payment generally covers the item and delivery to the warehouse in China. International shipping is paid later after you choose the parcel and route. Service charges, optional packaging and destination taxes can add to the total.' },
  { question: 'How should I use catalog photos and warehouse QC?', answer: 'Catalog photos and corresponding QC references can help with comparison where available, but they do not certify your future order. Inspect your own warehouse photos for the exact variant, measurements and condition before international dispatch. Ask promptly about any mismatch and check the applicable return terms.' },
  { question: 'Can Discord help with product finding and after-sales questions?', answer: 'Yes. The community is a place to discuss product-finding questions and after-sales experiences. It is not official Sugargoo support and cannot approve refunds or change orders. Use your agent account for order-specific action and do not share private payment, address or order details publicly.' },
];

export const footerCategories = [
  { label: 'Shoes', value: 'shoe' }, { label: 'Jackets', value: 'jackets' },
  { label: 'Hoodies & sweaters', value: 'hoodies,sweaters' }, { label: 'T-shirts', value: 'tees' },
  { label: 'Shirts', value: 'shirts' }, { label: 'Pants', value: 'pants' },
  { label: 'Shorts', value: 'shorts' }, { label: 'Bags', value: 'bags' },
  { label: 'Accessories', value: 'accessories' }, { label: 'Watches', value: 'watches' },
];
export const footerBrands = [
  { label: 'Nike', value: 'nike' }, { label: 'adidas', value: 'adidas' },
  { label: 'Jordan', value: 'jordan' }, { label: 'Off-White', value: 'off-white' },
  { label: 'Yeezy', value: 'yeezy' }, { label: 'Moncler', value: 'moncler' },
  { label: 'The North Face', value: 'the-north-face' }, { label: 'Carhartt', value: 'carhartt' },
  { label: 'Stone Island', value: 'stone-island' }, { label: 'Corteiz', value: 'corteiz' },
  { label: "Arc'teryx", value: "arc'teryx" }, { label: 'Canada Goose', value: 'canada-goose' },
  { label: 'Ralph Lauren', value: 'ralph-lauren' }, { label: 'Lacoste', value: 'lacoste' },
  { label: 'Stüssy', value: 'stüssy' }, { label: 'Chrome Hearts', value: 'chrome-hearts' },
  { label: 'Palm Angels', value: 'palm-angels' }, { label: 'A Bathing Ape', value: 'a-bathing-ape' },
  { label: 'Maison Margiela', value: 'maison-margiela' }, { label: 'Acne Studios', value: 'acne-studios' },
  { label: 'AMIRI', value: 'amiri' }, { label: 'Burberry', value: 'burberry' },
  { label: 'Dior', value: 'dior' }, { label: 'Prada', value: 'prada' },
];
