import type { FinanceState } from '@/types';
import { defaultFinanceState } from '@/utils/seed';

const STORAGE_KEY = 'finance-flow-storage';

export const readFinanceState = (): FinanceState => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultFinanceState));
    return defaultFinanceState;
  }

  try {
    return JSON.parse(saved) as FinanceState;
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultFinanceState));
    return defaultFinanceState;
  }
};

export const saveFinanceState = (state: FinanceState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};
