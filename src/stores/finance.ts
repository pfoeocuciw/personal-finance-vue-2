import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import type { Budget, Category, SummaryCard, Transaction, UserSettings } from '@/types';
import { financeApi } from '@/services/financeApi';
import { getCurrentMonth, getMonthTransactions, uid } from '@/utils/helpers';

export const useFinanceStore = defineStore('finance', () => {
  const categories = ref<Category[]>([]);
  const transactions = ref<Transaction[]>([]);
  const budgets = ref<Budget[]>([]);
  const settings = ref<UserSettings>({ currency: 'RUB', monthlyIncomeGoal: 0, theme: 'light' });
  const loading = ref(false);

  const currentMonth = computed(() => getCurrentMonth());

  const currentMonthTransactions = computed(() => getMonthTransactions(transactions.value, currentMonth.value));

  const incomeTotal = computed(() =>
    currentMonthTransactions.value
      .filter((item) => item.type === 'income')
      .reduce((sum, item) => sum + item.amount, 0),
  );

  const expenseTotal = computed(() =>
    currentMonthTransactions.value
      .filter((item) => item.type === 'expense')
      .reduce((sum, item) => sum + item.amount, 0),
  );

  const balance = computed(() => incomeTotal.value - expenseTotal.value);

  const summaryCards = computed<SummaryCard[]>(() => [
    { label: 'Доходы за месяц', value: incomeTotal.value, hint: 'Все поступления за текущий месяц' },
    { label: 'Расходы за месяц', value: expenseTotal.value, hint: 'Все траты за текущий месяц' },
    { label: 'Баланс', value: balance.value, hint: 'Разница между доходами и расходами' },
    {
      label: 'Цель по доходу',
      value: Math.max(settings.value.monthlyIncomeGoal - incomeTotal.value, 0),
      hint: 'Сколько осталось до цели',
    },
  ]);

  const expenseCategories = computed(() => categories.value.filter((item) => item.type === 'expense'));

  const budgetProgress = computed(() =>
    budgets.value
      .filter((item) => item.month === currentMonth.value)
      .map((budget) => {
        const spent = currentMonthTransactions.value
          .filter((item) => item.type === 'expense' && item.categoryId === budget.categoryId)
          .reduce((sum, item) => sum + item.amount, 0);
        const category = categories.value.find((item) => item.id === budget.categoryId);
        return {
          ...budget,
          spent,
          categoryName: category?.name ?? 'Категория',
          color: category?.color ?? '#94a3b8',
          percent: Math.min(Math.round((spent / budget.limit) * 100), 100),
          exceeded: spent > budget.limit,
        };
      }),
  );

  async function init() {
    loading.value = true;
    try {
      const state = await financeApi.getState();
      categories.value = state.categories;
      transactions.value = state.transactions;
      budgets.value = state.budgets;
      settings.value = state.settings;
    } finally {
      loading.value = false;
    }
  }

  async function addTransaction(payload: Omit<Transaction, 'id'>) {
    const transaction: Transaction = { ...payload, id: uid() };
    await financeApi.addTransaction(transaction);
    transactions.value.unshift(transaction);
  }

  async function removeTransaction(id: string) {
    await financeApi.deleteTransaction(id);
    transactions.value = transactions.value.filter((item) => item.id !== id);
  }

  async function saveBudget(payload: Omit<Budget, 'id'>) {
    const budget: Budget = { ...payload, id: uid() };
    const saved = await financeApi.saveBudget(budget);
    budgets.value = [
      saved,
      ...budgets.value.filter(
        (item) => !(item.categoryId === saved.categoryId && item.month === saved.month),
      ),
    ];
  }

  async function saveSettings(payload: UserSettings) {
    const saved = await financeApi.updateSettings(payload);
    settings.value = saved;
  }

  return {
    categories,
    transactions,
    budgets,
    settings,
    loading,
    currentMonth,
    currentMonthTransactions,
    incomeTotal,
    expenseTotal,
    balance,
    summaryCards,
    expenseCategories,
    budgetProgress,
    init,
    addTransaction,
    removeTransaction,
    saveBudget,
    saveSettings,
  };
});
