<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { useUiStore } from '@/composables/useUiStore';

const uiStore = useUiStore();

const links = [
  { to: '/', label: 'Дашборд', icon: '📊' },
  { to: '/transactions', label: 'Транзакции', icon: '💸' },
  { to: '/budgets', label: 'Бюджеты', icon: '🎯' },
  { to: '/reports', label: 'Отчеты', icon: '📈' },
  { to: '/settings', label: 'Настройки', icon: '⚙️' },
];
</script>

<template>
  <aside class="sidebar" :class="{ collapsed: !uiStore.state.sidebarOpen }">
    <div class="sidebar__brand" :class="{ 'sidebar__brand--collapsed': !uiStore.state.sidebarOpen }">
      <span class="sidebar__brand-icon">💰</span>
      <span v-if="uiStore.state.sidebarOpen" class="sidebar__brand-text">
    Finance
  </span>
    </div>
    <nav>
      <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="nav-link">
        <span>{{ link.icon }}</span>
        <span v-if="uiStore.state.sidebarOpen">{{ link.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>
