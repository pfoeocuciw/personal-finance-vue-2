export type TransactionType = 'income' | 'expense';
export type ThemeMode = 'light' | 'dark';

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  color: string;
  icon: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  date: string;
  note?: string;
}

export interface Budget {
  id: string;
  categoryId: string;
  limit: number;
  month: string;
}

export interface UserSettings {
  currency: string;
  monthlyIncomeGoal: number;
  theme: ThemeMode;
}

export interface FinanceState {
  categories: Category[];
  transactions: Transaction[];
  budgets: Budget[];
  settings: UserSettings;
}

export interface SummaryCard {
  label: string;
  value: number;
  hint: string;
}
