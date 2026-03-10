export const currencyRates: Record<string, number> = {
  RUB: 1,
  USD: 90,
  EUR: 98,
};

export const roundCurrencyValue = (value: number) => Math.round(value * 100) / 100;

export const convertAmount = (amount: number, from: string, to: string) => {
  const fromRate = currencyRates[from] ?? 1;
  const toRate = currencyRates[to] ?? 1;

  const amountInRub = amount * fromRate;
  return roundCurrencyValue(amountInRub / toRate);
};
