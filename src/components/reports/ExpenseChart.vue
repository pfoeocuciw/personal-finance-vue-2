<script setup lang="ts">
import { computed } from 'vue';
import { useFinanceStore } from '@/stores/finance';

const financeStore = useFinanceStore();

const chartData = computed(() => {
  const map = new Map<string, number>();
  financeStore.currentMonthTransactions
    .filter((item) => item.type === 'expense')
    .forEach((item) => {
      map.set(item.date.slice(-2), (map.get(item.date.slice(-2)) ?? 0) + item.amount);
    });
  const entries = Array.from(map.entries()).sort(([a], [b]) => Number(a) - Number(b));
  const max = Math.max(...entries.map(([, value]) => value), 1);
  return entries.map(([day, amount]) => ({ day, amount, height: (amount / max) * 200 + 20 }));
});
</script>

<template>
  <section class="panel">
    <h3>График расходов по дням</h3>
    <div v-if="chartData.length" class="chart">
      <div v-for="item in chartData" :key="item.day" class="bar" :style="{ height: `${item.height}px` }">
        <span>{{ item.day }}</span>
      </div>
    </div>
    <div v-else class="muted" style="margin-top: 16px;">Недостаточно данных для графика.</div>
  </section>
</template>
