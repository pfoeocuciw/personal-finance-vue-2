<script setup lang="ts">
import { useFinanceStore } from '@/stores/finance';
import { formatCurrency } from '@/utils/helpers';
const financeStore = useFinanceStore();
</script>

<template>
  <section class="panel">
    <h3>Контроль бюджетов</h3>
    <div class="list" style="margin-top: 16px;">
      <div v-for="item in financeStore.budgetProgress" :key="item.categoryId + item.month">
        <div style="display:flex;justify-content:space-between;gap:16px;">
          <div>
            <strong>{{ item.categoryName }}</strong>
            <div class="muted">{{ formatCurrency(item.spent, financeStore.settings.currency) }} из {{ formatCurrency(item.limit, financeStore.settings.currency) }}</div>
          </div>
          <strong :style="{ color: item.exceeded ? 'var(--danger)' : 'var(--text)' }">{{ item.percent }}%</strong>
        </div>
        <div class="progress">
          <span :style="{ width: `${item.percent}%`, background: item.color }"></span>
        </div>
      </div>
    </div>
  </section>
</template>
