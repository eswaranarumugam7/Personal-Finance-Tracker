import { Category, CurrencyConfig } from '../types';

export const EXPENSE_CATEGORIES: Category[] = [
  { id: 'food', name: 'Food & Dining', icon: 'Utensils', color: '#f97316', type: 'expense' },
  { id: 'shopping', name: 'Shopping', icon: 'ShoppingBag', color: '#ec4899', type: 'expense' },
  { id: 'housing', name: 'Housing & Rent', icon: 'Home', color: '#8b5cf6', type: 'expense' },
  { id: 'transportation', name: 'Transportation', icon: 'Car', color: '#3b82f6', type: 'expense' },
  { id: 'utilities', name: 'Utilities & Bills', icon: 'Zap', color: '#eab308', type: 'expense' },
  { id: 'entertainment', name: 'Entertainment', icon: 'Film', color: '#a855f7', type: 'expense' },
  { id: 'healthcare', name: 'Healthcare', icon: 'HeartPulse', color: '#ef4444', type: 'expense' },
  { id: 'education', name: 'Education', icon: 'GraduationCap', color: '#06b6d4', type: 'expense' },
  { id: 'travel', name: 'Travel', icon: 'Plane', color: '#14b8a6', type: 'expense' },
  { id: 'groceries', name: 'Groceries', icon: 'ShoppingCart', color: '#10b981', type: 'expense' },
  { id: 'miscellaneous', name: 'Miscellaneous', icon: 'MoreHorizontal', color: '#64748b', type: 'expense' },
];

export const INCOME_CATEGORIES: Category[] = [
  { id: 'salary', name: 'Salary', icon: 'Briefcase', color: '#10b981', type: 'income' },
  { id: 'freelance', name: 'Freelance & Side Gig', icon: 'Laptop', color: '#06b6d4', type: 'income' },
  { id: 'investments', name: 'Investments & Dividends', icon: 'TrendingUp', color: '#8b5cf6', type: 'income' },
  { id: 'rental', name: 'Rental Income', icon: 'Key', color: '#3b82f6', type: 'income' },
  { id: 'gifts', name: 'Gifts & Grants', icon: 'Gift', color: '#ec4899', type: 'income' },
  { id: 'other_income', name: 'Other Income', icon: 'PlusCircle', color: '#64748b', type: 'income' },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar ($)' },
  { code: 'EUR', symbol: '€', name: 'Euro (€)' },
  { code: 'GBP', symbol: '£', name: 'British Pound (£)' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee (₹)' },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar (CA$)' },
  { code: 'AUD', symbol: 'AU$', name: 'Australian Dollar (AU$)' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen (¥)' },
];

export const getCategoryMeta = (categoryName: string, type: 'income' | 'expense' = 'expense') => {
  const found = ALL_CATEGORIES.find(
    (c) => c.name.toLowerCase() === categoryName.toLowerCase()
  );
  if (found) return found;

  return {
    id: 'unknown',
    name: categoryName,
    icon: type === 'income' ? 'ArrowDownLeft' : 'ArrowUpRight',
    color: type === 'income' ? '#10b981' : '#ef4444',
    type,
  };
};

