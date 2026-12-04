<script setup>
import { computed, ref, watch } from 'vue';
import { Content, useData } from 'vitepress';
import { siteName, guides, catalog, discord, productRel, communityRel } from './site-data.js';
import HomePage from './HomePage.vue';
import SiteFooter from './SiteFooter.vue';
import Icon from './Icon.vue';
const { page, frontmatter } = useData();
const home = computed(() => frontmatter.value.layout === 'home');
const related = computed(() => guides.filter(g => g.href.slice(1) + '.md' !== page.value.relativePath).slice(0, 2));
const menu = ref(null);
function closeMenu() { if (menu.value) menu.value.open = false; }
watch(() => page.value.relativePath, closeMenu);
</script>
<template>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <div class="top-note"><span>INDEPENDENT GUIDE / NOT A STORE</span><a href="/guide">New to shopping agents? Start here ↗</a></div>
  <header class="site-header"><div class="header-inner"><a class="brand" href="/" :aria-label="siteName + ' home'"><img src="/favicon.png" :alt="siteName + ' shopping roadmap logo'" width="44" height="44"><span>SUGARGOO<span>SPREADSHEETS 2027</span></span></a><nav class="desktop-nav" aria-label="Main navigation"><a href="/#planner">Seasonal plan</a><a href="/#budget">Budget</a><a href="/order-checklist">Order checks</a><a href="/guide">How it works</a></nav><a class="button blue header-cta" :href="catalog({}, 'nav')" target="_blank" :rel="productRel">Browse finds <Icon name="external" /></a><details class="mobile-menu" ref="menu"><summary>Menu <span aria-hidden="true">+</span></summary><nav aria-label="Mobile navigation" @click="closeMenu"><a href="/#planner">Seasonal plan</a><a href="/#budget">Budget</a><a href="/order-checklist">Order checks</a><a href="/guide">How it works</a><a :href="catalog({}, 'nav_mobile')" target="_blank" :rel="productRel">Browse finds ↗</a><a :href="discord" target="_blank" :rel="communityRel">Discord ↗</a></nav></details></div></header>
  <HomePage v-if="home" />
  <main v-else-if="page.isNotFound" id="main-content" class="not-found section-wrap"><span class="mono-label">OFF THE ROADMAP / 404</span><h1>This page is not on the plan.</h1><p>Return to the homepage or start with the first-order guide.</p><a class="button blue" href="/">Back to the roadmap <Icon name="arrow" /></a></main>
  <main v-else id="main-content" class="article-shell section-wrap"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>{{ frontmatter.kicker || 'The guide' }}</span></nav><div class="article-grid"><article><div class="article-meta"><span class="mono-label">{{ frontmatter.kicker || 'PLANNING NOTES' }}</span><span v-if="frontmatter.readTime">{{ frontmatter.readTime }}</span></div><Content class="prose" /><section v-if="frontmatter.readTime" class="related"><h2>The next useful decision.</h2><a v-for="g in related" :key="g.href" :href="g.href">{{ g.title }} <Icon name="arrow" /></a></section></article><aside class="article-aside"><div class="aside-box"><span class="mono-label">FROM READING TO PLANNING</span><h2>One decision<br>at a time.</h2><p>Choose a season, compare the exact listing and protect your shipping reserve.</p><a class="button blue" href="/#planner">Build a route <Icon name="arrow" /></a><a class="text-link" :href="catalog({}, 'article_aside')" target="_blank" :rel="productRel">Browse the catalog <Icon name="external" /></a></div><div class="aside-help"><h2>A question about a find?</h2><p>Discuss products and after-sales experiences with the community. Contact Sugargoo in your account for official order action.</p><a class="text-link" :href="discord" target="_blank" :rel="communityRel">Talk on Discord <Icon name="external" /></a></div></aside></div></main>
  <SiteFooter />
</template>
