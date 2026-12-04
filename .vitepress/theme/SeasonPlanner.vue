<script setup>
import { computed, ref } from 'vue';
import { quarters, catalog, productRel } from './site-data.js';
import { CATEGORY_VALUES, BUDGET_VALUES, SEASON_VALUES } from './logic.mjs';
import Icon from './Icon.vue';
const selectedQuarter = ref('q1');
const category = ref('hoodies');
const price = ref('under-30');
const season = ref('winter');
const quarter = computed(() => quarters.find(q => q.key === selectedQuarter.value));
const destination = computed(() => catalog({ category: category.value, price: price.value, season: season.value }, 'planner'));
const labels = { tees: 'T-shirts', hoodies: 'Hoodies', shirts: 'Shirts', jackets: 'Jackets', pants: 'Pants', shorts: 'Shorts', sneakers: 'Sneakers', bags: 'Bags', accessories: 'Accessories' };
function selectQuarter(key) {
  selectedQuarter.value = key;
  const suggestion = quarters.find(q => q.key === key);
  category.value = CATEGORY_VALUES.includes(suggestion.category) ? suggestion.category : 'hoodies';
  season.value = suggestion.season;
}
function reset() { selectedQuarter.value = 'q1'; category.value = 'hoodies'; price.value = 'under-30'; season.value = 'winter'; }
</script>

<template>
  <div class="season-tool">
    <div class="quarter-controls" role="group" aria-label="Choose a planning quarter">
      <button v-for="q in quarters" :key="q.key" type="button" :aria-pressed="selectedQuarter === q.key" @click="selectQuarter(q.key)"><strong>{{ q.label }}</strong><span>{{ q.months }}</span></button>
    </div>
    <div class="quarter-panel" aria-live="polite">
      <div class="quarter-photo"><img :src="quarter.image" :alt="quarter.alt" width="800" height="800" loading="lazy"><span>CATALOG EXAMPLE / NOT QC</span></div>
      <div class="quarter-copy"><span class="mono-label">{{ quarter.note }}</span><h3>{{ quarter.title }}</h3><p>{{ quarter.text }}</p><a class="text-link" :href="catalog({category: quarter.category, season: quarter.season}, 'quarter')" target="_blank" :rel="productRel">Browse this seasonal starting point <Icon name="external" /></a></div>
    </div>
    <form class="season-filters" @submit.prevent>
      <div><label for="plan-category">Category</label><select id="plan-category" v-model="category"><option v-for="value in CATEGORY_VALUES" :key="value" :value="value">{{ labels[value] }}</option></select></div>
      <div><label for="plan-price">Item-price ceiling</label><select id="plan-price" v-model="price"><option v-for="value in BUDGET_VALUES" :key="value" :value="value">{{ value ? 'Under $' + value.slice(6) : 'Any item price' }}</option></select></div>
      <div><label for="plan-season">Season</label><select id="plan-season" v-model="season"><option v-for="value in SEASON_VALUES" :key="value" :value="value">{{ value ? value[0].toUpperCase() + value.slice(1) : 'Any season' }}</option></select></div>
      <a class="button blue" :href="destination" target="_blank" :rel="productRel">Open my route <Icon name="external" /></a>
    </form>
    <div class="tool-note"><p>Northern-hemisphere planning examples, not sale dates. Adapt to your destination and climate. Photos illustrate category ideas; links open collections, not the pictured item. USD item-price filters exclude shipping, taxes and fees.</p><button type="button" class="reset" @click="reset">Reset planner</button></div>
  </div>
</template>
