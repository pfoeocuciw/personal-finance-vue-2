<script setup lang="ts">
import { computed } from 'vue';
import { useFinanceStore } from '@/stores/finance';
import { formatCurrency } from '@/utils/helpers';

const financeStore = useFinanceStore();

const latest = computed(() => financeStore.transactions.slice(0, 6));
const categoryMap = computed(() => new Map(financeStore.categories.map((item) => [item.id, item])));
</script>

<template>
  <section class="panel">
    <h3>Последние операции</h3>
    <div class="list" style="margin-top: 16px;">
      <div v-for="item in latest" :key="item.id" class="list-item">
        <div>
          <strong>{{ item.title }}</strong>
          <div class="muted">{{ categoryMap.get(item.categoryId)?.name }} · {{ item.date }}</div>
        </div>
        <div style="text-align: right;">
          <div>{{ formatCurrency(item.amount, financeStore.settings.currency) }}</div>
          <span class="badge" :class="item.type">{{ item.type === 'income' ? 'Доход' : 'Расход' }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
