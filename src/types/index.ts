export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
  description: string;
  createdAt: number;
}

export interface Budget {
  id: string;
  category: string;
  monthlyLimit: number;
  period?: string; // Optional YYYY-MM
}

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR' | 'CAD' | 'AUD' | 'JPY';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
}

export interface UserSettings {
  currency: CurrencyCode;
  theme: 'light' | 'dark' | 'system';
  monthlyBudgetTotal?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: TransactionType;
}

export interface FilterOptions {
  searchQuery: string;
  type: TransactionType | 'all';
  category: string; // 'all' or specific category name
  startDate: string; // YYYY-MM-DD or empty
  endDate: string; // YYYY-MM-DD or empty
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpense: number;
  netSavings: number;
  savingsRate: number;
  transactionCount: number;
}

export interface CategorySpendSummary {
  category: string;
  spent: number;
  limit: number;
  percentage: number;
  color: string;
  icon: string;
}

