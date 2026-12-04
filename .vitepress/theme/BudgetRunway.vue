<script setup>
import { computed, ref } from 'vue';
import { calculateRunway } from './logic.mjs';
const defaults = [150, 65, 5, 40, 15, 15];
const values = ref([...defaults]);
const fields = ['Spending ceiling', 'Planned item total', 'Domestic shipping & agent fees', 'International shipping reserve', 'Destination taxes & fees reserve', 'Contingency buffer'];
const result = computed(() => calculateRunway(values.value));
const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
const usePercent = computed(() => result.value ? (result.value.ceiling > 0 ? Math.min(100, Math.round(result.value.planned / result.value.ceiling * 100)) : result.value.planned > 0 ? 100 : 0) : 0);
function reset() { values.value = [...defaults]; }
</script>

<template>
  <div class="runway-tool">
    <div class="runway-fields"><div v-for="(field,index) in fields" :key="field" class="runway-field"><label :for="'runway-' + index">{{ field }}</label><div class="runway-input"><span aria-hidden="true">$</span><input :id="'runway-' + index" v-model="values[index]" type="number" min="0" max="100000" step="0.01" inputmode="decimal" :aria-invalid="!result" :aria-describedby="!result ? 'runway-error' : 'runway-note'"></div></div></div>
    <div class="runway-result" aria-live="polite">
      <template v-if="result"><span class="mono-label">{{ result.remaining >= 0 ? 'HEADROOM LEFT' : 'OVER YOUR CEILING' }}</span><strong :class="{ 'over-budget': result.remaining < 0 }">{{ money(Math.abs(result.remaining)) }}</strong><p>{{ money(result.planned) }} planned against a {{ money(result.ceiling) }} ceiling.</p><div class="runway-bar" role="progressbar" :aria-valuenow="usePercent" aria-valuemin="0" aria-valuemax="100" aria-label="Planned budget used"><span :style="{width: usePercent + '%'}" :class="{'over-budget-fill': result.remaining < 0}"></span></div><p class="fine-print">{{ result.remaining >= 0 ? 'Keep the reserve available until the parcel and fees are confirmed.' : 'Reduce the shortlist or revise your ceiling before buying. A buffer is not a quote.' }}</p></template>
      <p v-else id="runway-error" class="error" role="alert">Enter a number from 0 to 100,000 in every field. Blank, negative and invalid values cannot be calculated.</p>
    </div>
    <div class="tool-note"><p id="runway-note">Illustrative manual USD amounts, not live rates. This tool does not recommend an annual spending level or quote shipping, tax or currency conversion. Adjust every reserve using current destination and route information.</p><button type="button" class="reset" @click="reset">Reset example</button></div>
  </div>
</template>
