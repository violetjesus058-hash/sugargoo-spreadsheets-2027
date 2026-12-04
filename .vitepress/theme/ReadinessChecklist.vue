<script setup>
import { computed, ref } from 'vue';
import { readinessItems } from './site-data.js';
const checked = ref(readinessItems.map(() => false));
const completed = computed(() => checked.value.filter(Boolean).length);
function reset() { checked.value = readinessItems.map(() => false); }
</script>
<template>
  <div class="readiness-tool">
    <div class="readiness-heading"><span class="mono-label">YOUR PRE-PURCHASE REMINDERS</span><span aria-live="polite">{{ completed }} / {{ readinessItems.length }} checked</span></div>
    <div class="readiness-items"><label v-for="(item,index) in readinessItems" :key="item"><input v-model="checked[index]" type="checkbox"><span>{{ item }}</span></label></div>
    <div class="tool-note"><p>This is your own reminder list, not a verified order status or a guarantee that an item can be purchased. Checks are not saved or sent anywhere.</p><button class="reset" type="button" @click="reset">Clear checks</button></div>
  </div>
</template>
