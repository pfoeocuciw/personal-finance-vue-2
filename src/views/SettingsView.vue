<script setup lang="ts">
import { reactive, watch } from 'vue';
import { useFinanceStore } from '@/stores/finance';
import { useUiStore } from '@/composables/useUiStore';

const financeStore = useFinanceStore();
const uiStore = useUiStore();

const form = reactive({
  currency: financeStore.settings.currency,
  monthlyIncomeGoal: financeStore.settings.monthlyIncomeGoal,
  theme: financeStore.settings.theme,
});

watch(
  () => financeStore.settings,
  (settings) => {
    form.currency = settings.currency;
    form.monthlyIncomeGoal = settings.monthlyIncomeGoal;
    form.theme = settings.theme;
  },
  { deep: true, immediate: true },
);

const submit = async () => {
  await financeStore.saveSettings({ ...form });
  uiStore.pushMessage('Настройки обновлены');
};
</script>

<template>
  <section class="panel" style="max-width: 720px;">
    <h3>Параметры приложения</h3>
    <div class="form-grid" style="margin-top: 16px;">
      <label class="field">
        <span>Валюта</span>
        <select v-model="form.currency">
          <option value="RUB">RUB</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>
      </label>
      <label class="field">
        <span>Цель дохода на месяц</span>
        <input v-model.number="form.monthlyIncomeGoal" type="number" min="0" />
      </label>
      <label class="field">
        <span>Тема интерфейса</span>
        <select v-model="form.theme">
          <option value="light">Светлая</option>
          <option value="dark">Темная</option>
        </select>
      </label>
    </div>
    <button class="btn" style="margin-top: 16px;" @click="submit">Сохранить настройки</button>
  </section>
</template>
