<script setup lang="ts">
import { computed } from 'vue';
import { useFinanceStore } from '@/stores/finance';
import { useUiStore } from '@/composables/useUiStore';
import { formatCurrency } from '@/utils/helpers';

const financeStore = useFinanceStore();
const uiStore = useUiStore();
const categoryMap = computed(() => new Map(financeStore.categories.map((item) => [item.id, item])));

const removeItem = async (id: string) => {
  await financeStore.removeTransaction(id);
  uiStore.pushMessage('Транзакция удалена');
};
</script>

<template>
  <section class="panel">
    <h3>История транзакций</h3>
    <table class="table" style="margin-top: 12px;">
      <thead>
        <tr>
          <th>Дата</th>
          <th>Операция</th>
          <th>Категория</th>
          <th>Тип</th>
          <th>Сумма</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in financeStore.transactions" :key="item.id">
          <td>{{ item.date }}</td>
          <td>
            <strong>{{ item.title }}</strong>
            <div class="muted">{{ item.note || '—' }}</div>
          </td>
          <td>{{ categoryMap.get(item.categoryId)?.name }}</td>
          <td>
            <span class="badge" :class="item.type">{{ item.type === 'income' ? 'Доход' : 'Расход' }}</span>
          </td>
          <td>{{ formatCurrency(item.amount, financeStore.settings.currency) }}</td>
          <td><button class="btn danger" @click="removeItem(item.id)">Удалить</button></td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
