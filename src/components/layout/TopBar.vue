<script setup lang="ts">
import { useFinanceStore } from '@/stores/finance';
import { useUiStore } from '@/composables/useUiStore';

const financeStore = useFinanceStore();
const uiStore = useUiStore();
</script>

<template>
  <header class="topbar">
    <div>
      <div class="page-title">{{ uiStore.state.pageTitle }}</div>
      <div class="muted">Управляйте личными финансами в одном SPA-приложении</div>
    </div>
    <div style="display:flex;gap:12px;align-items:center;">
      <button class="btn secondary" @click="uiStore.toggleSidebar">Меню</button>
      <div class="card" style="padding: 12px 16px; min-width: 230px;">
        <div class="muted">Текущая цель дохода</div>
        <strong>{{ financeStore.settings.monthlyIncomeGoal.toLocaleString('ru-RU') }} {{ financeStore.settings.currency }}</strong>
      </div>
    </div>
  </header>
</template>
