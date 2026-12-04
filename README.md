# Sugargoo Spreadsheets 2027

An independent shopping-plan and budget-roadmap website for Sugargoo users. The white, graphite and electric-blue design uses Swiss editorial typography, quarter controls and a four-stage timeline. It is not a store, does not operate Sugargoo, and does not handle orders, payments, inspections or refunds.

## Pages

The site generates eight public routes: `/`, `/seasonal-plan`, `/budget-guide`, `/order-checklist`, `/shipping-plan`, `/guide`, `/about` and `/privacy-policy`. Each has static body content, an individual title and description, canonical and social metadata. The homepage contains six visible FAQs with matching FAQPage structured data. Inner pages have breadcrumbs. Documentation and planning files are excluded from generation and the sitemap.

## Planning tools

The quarter planner updates a category and season suggestion and creates real catalog links from category, item-price and season selections. Its seasons are northern-hemisphere planning examples, not a sale schedule. The budget runway compares a manual USD ceiling with five cost reserves, calculating in cents and reporting headroom or overspending. It rejects empty, nonfinite, negative and over-100,000 values. The six-item readiness list is a personal reminder, not verified order status. All tools reset and use component-local memory only; they do not save entries or call an agent account.

Catalog links select `view=styles&platform=sugargoo`, preserve supported filters and append site-specific UTM attribution. They open in a new tab with `nofollow sponsored noopener noreferrer`. The platform selection affects buying links, not the catalog inventory. Product examples are real catalog photographs, clearly labeled as examples rather than QC photos or pictured-item links. QC references are comparison material, not certification of a future order.

The shared near-black footer includes category links, a 24-brand navigation index, help links and independent/referral disclosures. Discord provides product-finding and after-sales discussion; official account action belongs with the agent. There are no promised coupon values, product counts, sale dates, universal shipping savings or delivery guarantees.

## Local development and validation

Use Node.js 22 and pnpm 10.15.1. Dependencies are pinned by the committed lockfile.

```bash
corepack enable
corepack prepare pnpm@10.15.1 --activate
pnpm install --frozen-lockfile
pnpm run dev --host 0.0.0.0 --port 3000
pnpm run build
pnpm run check
```

VitePress 1.6.4 and Vue 3 generate portable static output in `.vitepress/dist`. The check command validates generated metadata, internal fragments, product links, assets, FAQ consistency and the shared footer, then tests the tool functions and Vue computed state without a browser. The GitHub build-validation workflow repeats install, build and checks.

## Cloudflare Pages

Connect this public repository with production branch `main`. Use Node.js 22, build command `corepack enable && corepack prepare pnpm@10.15.1 --activate && pnpm install --frozen-lockfile && pnpm run build`, and output directory `.vitepress/dist`. No backend or database is required. The canonical origin follows the configured domain `https://sugargoo-spreadsheets-2027.com`; update that origin, robots and metadata together if the actual production domain changes. `_headers` and a generated 404 page are included. Publishing and domain binding are separate from committing the code.

## Assets and limits

Fonts and site images are self-hosted. Font licenses are included in `public/fonts`; image provenance is recorded in `scripts/asset-sources.json`. The original calendar-roadmap mark is separate from any deferred social-share design. General guidance links to official Sugargoo material, but current order, carrier and destination requirements take priority. This site does not guarantee authenticity, availability, legal compliance, return eligibility or any shipping rate.
