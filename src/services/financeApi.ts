import { http } from './http';
import { readFinanceState, saveFinanceState } from './storage';
import type { Budget, Category, FinanceState, Transaction, UserSettings } from '@/types';
import { convertAmount } from '@/utils/currency';

const delay = <T>(data: T, ms = 220): Promise<T> => new Promise((resolve) => setTimeout(() => resolve(data), ms));

http.defaults.adapter = async (config) => {
  const state = readFinanceState();
  const method = config.method?.toLowerCase() ?? 'get';
  const url = config.url ?? '/';
  let responseData: unknown = state;

  const parseBody = () => {
    if (!config.data) return null;
    return typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
  };

  if (url === '/summary' && method === 'get') {
    responseData = state;
  }

  if (url === '/transactions' && method === 'get') {
    responseData = state.transactions;
  }

  if (url === '/transactions' && method === 'post') {
    const payload = parseBody() as Transaction;
    const nextState = { ...state, transactions: [payload, ...state.transactions] };
    saveFinanceState(nextState);
    responseData = payload;
  }

  if (url?.startsWith('/transactions/') && method === 'delete') {
    const id = url.split('/').pop();
    const nextState = { ...state, transactions: state.transactions.filter((item) => item.id !== id) };
    saveFinanceState(nextState);
    responseData = { success: true };
  }

  if (url === '/categories' && method === 'get') {
    responseData = state.categories;
  }

  if (url === '/budgets' && method === 'get') {
    responseData = state.budgets;
  }

  if (url === '/budgets' && method === 'post') {
    const payload = parseBody() as Budget;
    const filtered = state.budgets.filter(
      (item) => !(item.categoryId === payload.categoryId && item.month === payload.month),
    );
    const nextState = { ...state, budgets: [payload, ...filtered] };
    saveFinanceState(nextState);
    responseData = payload;
  }

  if (url === '/settings' && method === 'put') {
    const payload = parseBody() as UserSettings;
    const previousCurrency = state.settings.currency;
    const nextCurrency = payload.currency;
    const shouldConvert = previousCurrency !== nextCurrency;

    const nextTransactions = shouldConvert
      ? state.transactions.map((item) => ({
          ...item,
          amount: convertAmount(item.amount, previousCurrency, nextCurrency),
        }))
      : state.transactions;

    const nextBudgets = shouldConvert
      ? state.budgets.map((item) => ({
          ...item,
          limit: convertAmount(item.limit, previousCurrency, nextCurrency),
        }))
      : state.budgets;

    const nextSettings = {
      ...payload,
      monthlyIncomeGoal: shouldConvert
        ? convertAmount(payload.monthlyIncomeGoal, previousCurrency, nextCurrency)
        : payload.monthlyIncomeGoal,
    };

    const nextState = {
      ...state,
      transactions: nextTransactions,
      budgets: nextBudgets,
      settings: nextSettings,
    };

    saveFinanceState(nextState);
    responseData = nextSettings;
  }

  return {
    data: await delay(responseData),
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
  };
};

export const financeApi = {
  async getState() {
    const response = await http.get<FinanceState>('/summary');
    return response.data;
  },
  async getTransactions() {
    const response = await http.get<Transaction[]>('/transactions');
    return response.data;
  },
  async addTransaction(payload: Transaction) {
    const response = await http.post<Transaction>('/transactions', payload);
    return response.data;
  },
  async deleteTransaction(id: string) {
    await http.delete(`/transactions/${id}`);
  },
  async getCategories() {
    const response = await http.get<Category[]>('/categories');
    return response.data;
  },
  async getBudgets() {
    const response = await http.get<Budget[]>('/budgets');
    return response.data;
  },
  async saveBudget(payload: Budget) {
    const response = await http.post<Budget>('/budgets', payload);
    return response.data;
  },
  async updateSettings(payload: UserSettings) {
    const response = await http.put<UserSettings>('/settings', payload);
    return response.data;
  },
};
