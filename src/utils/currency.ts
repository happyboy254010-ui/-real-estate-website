import { Currency } from '../types';

export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', rate: 1.0, name: 'US Dollar' },
  { code: 'EUR', symbol: '€', rate: 0.92, name: 'Euro' },
  { code: 'GBP', symbol: '£', rate: 0.78, name: 'British Pound' },
  { code: 'AED', symbol: 'AED ', rate: 3.67, name: 'UAE Dirham' },
  { code: 'JPY', symbol: '¥', rate: 155.0, name: 'Japanese Yen' },
  { code: 'CAD', symbol: 'CA$', rate: 1.38, name: 'Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', rate: 1.52, name: 'Australian Dollar' },
];

export function formatCurrency(amountInUSD: number, currencyCode: string = 'USD'): string {
  const currency = CURRENCIES.find(c => c.code === currencyCode) || CURRENCIES[0];
  const converted = amountInUSD * currency.rate;

  if (currency.code === 'JPY') {
    return `${currency.symbol}${Math.round(converted).toLocaleString()}`;
  }

  return `${currency.symbol}${Math.round(converted).toLocaleString()}`;
}
