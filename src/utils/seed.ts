import type { FinanceState } from '@/types';
import { getCurrentMonth } from './helpers';

const currentMonth = getCurrentMonth();
const previousMonth = new Date();
previousMonth.setMonth(previousMonth.getMonth() - 1);
const previousMonthValue = previousMonth.toISOString().slice(0, 7);

export const defaultFinanceState: FinanceState = {
  categories: [
    { id: 'salary', name: 'Зарплата', type: 'income', color: '#16a34a', icon: '💼' },
    { id: 'freelance', name: 'Фриланс', type: 'income', color: '#0284c7', icon: '🧑‍💻' },
    { id: 'food', name: 'Продукты', type: 'expense', color: '#f97316', icon: '🛒' },
    { id: 'transport', name: 'Транспорт', type: 'expense', color: '#8b5cf6', icon: '🚌' },
    { id: 'housing', name: 'Жилье', type: 'expense', color: '#ef4444', icon: '🏠' },
    { id: 'entertainment', name: 'Досуг', type: 'expense', color: '#ec4899', icon: '🎬' },
  ],
  transactions: [
    { id: 't1', title: 'Основная работа', amount: 135000, type: 'income', categoryId: 'salary', date: `${currentMonth}-05`, note: 'Ежемесячная выплата' },
    { id: 't2', title: 'Подработка', amount: 26000, type: 'income', categoryId: 'freelance', date: `${currentMonth}-12`, note: 'Лендинг для клиента' },
    { id: 't3', title: 'Супермаркет', amount: 8400, type: 'expense', categoryId: 'food', date: `${currentMonth}-06`, note: 'Покупки на неделю' },
    { id: 't4', title: 'Метро и автобус', amount: 3200, type: 'expense', categoryId: 'transport', date: `${currentMonth}-08` },
    { id: 't5', title: 'Аренда квартиры', amount: 42000, type: 'expense', categoryId: 'housing', date: `${currentMonth}-02` },
    { id: 't6', title: 'Кино и кафе', amount: 5700, type: 'expense', categoryId: 'entertainment', date: `${currentMonth}-15` },
    { id: 't7', title: 'Покупки продуктов', amount: 6900, type: 'expense', categoryId: 'food', date: `${previousMonthValue}-18` },
    { id: 't8', title: 'Аванс', amount: 65000, type: 'income', categoryId: 'salary', date: `${previousMonthValue}-05` },
  ],
  budgets: [
    { id: 'b1', categoryId: 'food', limit: 18000, month: currentMonth },
    { id: 'b2', categoryId: 'transport', limit: 6000, month: currentMonth },
    { id: 'b3', categoryId: 'entertainment', limit: 12000, month: currentMonth },
  ],
  settings: {
    currency: 'RUB',
    monthlyIncomeGoal: 150000,
    theme: 'light',
  },
};
