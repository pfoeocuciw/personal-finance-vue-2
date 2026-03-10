<script setup lang="ts">
import { reactive } from 'vue';
import { useFinanceStore } from '@/stores/finance';
import { useUiStore } from '@/composables/useUiStore';

const financeStore = useFinanceStore();
const uiStore = useUiStore();

const form = reactive({
  categoryId: financeStore.expenseCategories[0]?.id ?? '',
  limit: 0,
  month: financeStore.currentMonth,
});

const submit = async () => {
  if (!form.categoryId || form.limit <= 0) return;
  await financeStore.saveBudget({ ...form });
  uiStore.pushMessage('Бюджет сохранен');
  form.limit = 0;
};
</script>

<template>
  <section class="panel">
    <h3>Новый лимит бюджета</h3>
    <div class="form-grid" style="margin-top: 16px;">
      <label class="field">
        <span>Категория</span>
        <select v-model="form.categoryId">
          <option v-for="category in financeStore.expenseCategories" :key="category.id" :value="category.id">
            {{ category.icon }} {{ category.name }}
          </option>
        </select>
      </label>
      <label class="field">
        <span>Лимит</span>
        <input v-model.number="form.limit" type="number" min="0" />
      </label>
      <label class="field">
        <span>Месяц</span>
        <input v-model="form.month" type="month" />
      </label>
    </div>
    <button class="btn" style="margin-top: 16px;" @click="submit">Сохранить лимит</button>
  </section>
</template>
