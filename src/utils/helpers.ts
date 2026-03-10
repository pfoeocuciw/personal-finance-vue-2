import type { Transaction } from '@/types';

export const formatCurrency = (value: number, currency = 'RUB') =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value);

export const formatMonth = (month: string) => {
  const [year, monthIndex] = month.split('-').map(Number);
  return new Intl.DateTimeFormat('ru-RU', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, monthIndex - 1, 1));
};

export const getCurrentMonth = () => new Date().toISOString().slice(0, 7);

export const getMonthTransactions = (transactions: Transaction[], month: string) =>
  transactions.filter((item) => item.date.startsWith(month));

export const groupExpensesByDate = (transactions: Transaction[]) => {
  return transactions.reduce<Record<string, number>>((acc, item) => {
    if (item.type !== 'expense') return acc;
    acc[item.date] = (acc[item.date] ?? 0) + item.amount;
    return acc;
  }, {});
};

export const uid = () =>
  Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
