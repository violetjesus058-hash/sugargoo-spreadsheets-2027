import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { ref, computed } from 'vue';
import { buildCatalogUrl, calculateRunway, CATEGORY_VALUES, BUDGET_VALUES, SEASON_VALUES } from '../.vitepress/theme/logic.mjs';
import { quarters, readinessItems, productRel } from '../.vitepress/theme/site-data.js';

const order = ['view', 'platform', 'category', 'price', 'season', 'use', 'brand', 'sort', 'page', 'limit', 'utm_source', 'utm_medium', 'utm_campaign'];
let cases = 0;
for (const category of CATEGORY_VALUES) {
  for (const price of BUDGET_VALUES) {
    for (const season of SEASON_VALUES) {
      const u = new URL(buildCatalogUrl({ category, price, season }, 'planner'));
      assert.equal(u.origin, 'https://productsite-8wf.pages.dev');
      for (const [k,v] of Object.entries({view:'styles',platform:'sugargoo',category,price:price||null,season:season||null,utm_source:'sugargoo_spreadsheets_2027',utm_medium:'referral',utm_campaign:'planner'})) assert.equal(u.searchParams.get(k),v);
      const keys = [...u.searchParams.keys()];
      assert.deepEqual(keys, [...keys].sort((a,b) => order.indexOf(a) - order.indexOf(b)));
      assert.equal(new Set(keys).size, keys.length);
      cases++;
    }
  }
}
assert.deepEqual(calculateRunway([150,65,5,40,15,15]), {ceiling:150,planned:140,remaining:10});
assert.deepEqual(calculateRunway([100,65,5,40,15,15]), {ceiling:100,planned:140,remaining:-40});
assert.deepEqual(calculateRunway(['0.3','0.1','0.2','0','0','0']), {ceiling:0.3,planned:0.3,remaining:0});
assert.deepEqual(calculateRunway([0,0,0,0,0,0]), {ceiling:0,planned:0,remaining:0});
assert.deepEqual(calculateRunway([100000,100000,100000,100000,100000,100000]), {ceiling:100000,planned:500000,remaining:-400000});
for (const value of ['', ' ', 'abc', 'Infinity', '-1', '100000.01', NaN, Infinity, null, undefined, {}, []]) assert.equal(calculateRunway([value,1,2,3,4,5]),null,String(value));
for (const values of [null,undefined,{},[],[1,2,3],[1,2,3,4,5,6,7]]) assert.equal(calculateRunway(values),null);

function setup(name, context, exports) {
  const source = fs.readFileSync(new URL(`../.vitepress/theme/${name}.vue`, import.meta.url), 'utf8');
  const raw = source.match(/<script setup>([\s\S]*?)<\/script>/)[1];
  const body = raw.replace(/^import .*;\s*$/gm, '');
  return vm.runInNewContext(`(function(){${body}; return {${exports.join(',')}}})()`,context);
}
const seasonContext = {ref,computed,quarters,CATEGORY_VALUES,BUDGET_VALUES,SEASON_VALUES,catalog:buildCatalogUrl,productRel};
const planner = setup('SeasonPlanner',seasonContext,['selectedQuarter','category','price','season','quarter','destination','selectQuarter','reset']);
for (const q of quarters) {
  planner.selectQuarter(q.key);
  assert.equal(planner.quarter.value.key,q.key);
  assert.equal(planner.category.value,q.category);
  assert.equal(planner.season.value,q.season);
  assert.equal(new URL(planner.destination.value).searchParams.get('category'),q.category);
  assert.equal(new URL(planner.destination.value).searchParams.get('season'),q.season);
}
planner.price.value='under-10';planner.category.value='bags';planner.season.value='';
assert.equal(new URL(planner.destination.value).searchParams.get('price'),'under-10');
assert.equal(new URL(planner.destination.value).searchParams.get('season'),null);
planner.reset();
assert.equal(planner.selectedQuarter.value,'q1');assert.equal(planner.category.value,'hoodies');assert.equal(planner.price.value,'under-30');assert.equal(planner.season.value,'winter');
const otherSeason = setup('SeasonPlanner',seasonContext,['selectedQuarter','category']);
planner.selectQuarter('q4');assert.equal(otherSeason.selectedQuarter.value,'q1');assert.equal(otherSeason.category.value,'hoodies');

const budgetContext = {ref,computed,calculateRunway,Intl};
const budget = setup('BudgetRunway',budgetContext,['values','result','money','usePercent','reset']);
assert.equal(budget.result.value.remaining,10);assert.equal(budget.money(10),'$10.00');assert.equal(budget.usePercent.value,93);
budget.values.value[0]='100';assert.equal(budget.result.value.remaining,-40);assert.equal(budget.usePercent.value,100);
budget.values.value[0]='0';assert.equal(budget.usePercent.value,100);
budget.values.value=[0,0,0,0,0,0];assert.equal(budget.usePercent.value,0);
budget.values.value[1]='';assert.equal(budget.result.value,null);assert.equal(budget.usePercent.value,0);
budget.reset();assert.equal(budget.result.value.remaining,10);
const otherBudget = setup('BudgetRunway',budgetContext,['values','result']);
budget.values.value[1]='75';assert.equal(budget.result.value.remaining,0);assert.equal(otherBudget.result.value.remaining,10);

const checksContext = {ref,computed,readinessItems};
const checks = setup('ReadinessChecklist',checksContext,['checked','completed','reset']);
assert.equal(checks.completed.value,0);assert.equal(checks.checked.value.length,6);
checks.checked.value[0]=true;assert.equal(checks.completed.value,1);
checks.checked.value=readinessItems.map(()=>true);assert.equal(checks.completed.value,6);
const otherChecks = setup('ReadinessChecklist',checksContext,['completed']);assert.equal(otherChecks.completed.value,0);
checks.reset();assert.equal(checks.completed.value,0);
console.log(`PASS: ${cases} route combinations; all quarter suggestions; budget cents, overspend, invalid and zero boundaries; resets and independent Vue instances for three tools.`);
