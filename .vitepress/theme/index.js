import Layout from './Layout.vue';
import SeasonPlanner from './SeasonPlanner.vue';
import BudgetRunway from './BudgetRunway.vue';
import ReadinessChecklist from './ReadinessChecklist.vue';
import './custom.css';
export default {
  Layout,
  enhanceApp({ app }) {
    app.component('SeasonPlanner', SeasonPlanner);
    app.component('BudgetRunway', BudgetRunway);
    app.component('ReadinessChecklist', ReadinessChecklist);
  },
};
