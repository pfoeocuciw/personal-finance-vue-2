import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  { path: '/', name: 'dashboard', component: () => import('@/views/DashboardView.vue'), meta: { title: 'Дашборд' } },
  { path: '/transactions', name: 'transactions', component: () => import('@/views/TransactionsView.vue'), meta: { title: 'Транзакции' } },
  { path: '/budgets', name: 'budgets', component: () => import('@/views/BudgetsView.vue'), meta: { title: 'Бюджеты' } },
  { path: '/reports', name: 'reports', component: () => import('@/views/ReportsView.vue'), meta: { title: 'Отчеты' } },
  { path: '/settings', name: 'settings', component: () => import('@/views/SettingsView.vue'), meta: { title: 'Настройки' } },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
