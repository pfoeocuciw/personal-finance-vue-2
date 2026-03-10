<script setup lang="ts">
import { reactive } from 'vue';
import { useFinanceStore } from '@/stores/finance';
import { useUiStore } from '@/composables/useUiStore';

const financeStore = useFinanceStore();
const uiStore = useUiStore();

const form = reactive({
  title: '',
  amount: 0,
  type: 'expense' as 'income' | 'expense',
  categoryId: '',
  date: new Date().toISOString().slice(0, 10),
  note: '',
});

const submit = async () => {
  if (!form.title || !form.categoryId || form.amount <= 0) return;
  await financeStore.addTransaction({ ...form });
  uiStore.pushMessage('Транзакция успешно добавлена');
  form.title = '';
  form.amount = 0;
  form.note = '';
};
</script>

<template>
  <section class="panel">
    <h3>Добавить транзакцию</h3>
    <div class="form-grid" style="margin-top: 16px;">
      <label class="field">
        <span>Название</span>
        <input v-model="form.title" placeholder="Например, покупка продуктов" />
      </label>
      <label class="field">
        <span>Сумма</span>
        <input v-model.number="form.amount" type="number" min="0" placeholder="0" />
      </label>
      <label class="field">
        <span>Тип</span>
        <select v-model="form.type">
          <option value="expense">Расход</option>
          <option value="income">Доход</option>
        </select>
      </label>
      <label class="field">
        <span>Категория</span>
        <select v-model="form.categoryId">
          <option disabled value="">Выберите категорию</option>
          <option
            v-for="category in financeStore.categories.filter((item) => item.type === form.type)"
            :key="category.id"
            :value="category.id"
          >
            {{ category.icon }} {{ category.name }}
          </option>
        </select>
      </label>
      <label class="field">
        <span>Дата</span>
        <input v-model="form.date" type="date" />
      </label>
      <label class="field">
        <span>Комментарий</span>
        <textarea v-model="form.note" placeholder="Необязательно"></textarea>
      </label>
    </div>
    <button class="btn" style="margin-top: 16px;" @click="submit">Сохранить</button>
  </section>
</template>
