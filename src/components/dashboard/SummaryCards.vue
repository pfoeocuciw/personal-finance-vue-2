<script setup lang="ts">
import { useFinanceStore } from '@/stores/finance';
import { formatCurrency } from '@/utils/helpers';

const financeStore = useFinanceStore();
</script>

<template>
  <section class="card-grid">
    <article v-for="card in financeStore.summaryCards" :key="card.label" class="card">
      <h3>{{ card.label }}</h3>
      <div class="metric">{{ formatCurrency(card.value, financeStore.settings.currency) }}</div>
      <div class="muted">{{ card.hint }}</div>
    </article>
  </section>
</template>
