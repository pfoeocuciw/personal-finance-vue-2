<script setup lang="ts">
import { computed } from 'vue';
import { useFinanceStore } from '@/stores/finance';
import { formatCurrency } from '@/utils/helpers';

const financeStore = useFinanceStore();

const breakdown = computed(() => {
  return financeStore.expenseCategories.map((category) => {
    const total = financeStore.currentMonthTransactions
      .filter((item) => item.type === 'expense' && item.categoryId === category.id)
      .reduce((sum, item) => sum + item.amount, 0);
    return { ...category, total };
  }).filter((item) => item.total > 0);
});
</script>

<template>
  <section class="panel">
    <h3>Структура расходов</h3>
    <div class="list" style="margin-top: 16px;">
      <div v-for="item in breakdown" :key="item.id" class="list-item">
        <div>
          <strong>{{ item.icon }} {{ item.name }}</strong>
          <div class="muted">Категория расхода</div>
        </div>
        <strong>{{ formatCurrency(item.total, financeStore.settings.currency) }}</strong>
      </div>
    </div>
  </section>
</template>
