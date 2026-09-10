import { Transaction, Budget, FinancialSummary, CategorySpendSummary } from '../types';
import { EXPENSE_CATEGORIES, getCategoryMeta } from '../constants/categories';

export const calculateSummary = (transactions: Transaction[]): FinancialSummary => {
  let totalIncome = 0;
  let totalExpense = 0;

  for (const t of transactions) {
    if (t.type === 'income') {
      totalIncome += t.amount;
    } else {
      totalExpense += t.amount;
    }
  }

  const netSavings = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

  return {
    totalIncome,
    totalExpense,
    netSavings,
    savingsRate: Math.max(0, savingsRate),
    transactionCount: transactions.length,
  };
};

export const calculateCategorySpend = (
  transactions: Transaction[],
  budgets: Budget[]
): CategorySpendSummary[] => {
  // Aggregate expenses by category
  const expenseMap: Record<string, number> = {};

  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      expenseMap[t.category] = (expenseMap[t.category] || 0) + t.amount;
    });

  // Map each budget or existing expense
  const categoriesToEvaluate = Array.from(
    new Set([...budgets.map((b) => b.category), ...Object.keys(expenseMap)])
  );

  return categoriesToEvaluate.map((catName) => {
    const meta = getCategoryMeta(catName, 'expense');
    const spent = expenseMap[catName] || 0;
    const budget = budgets.find((b) => b.category === catName);
    const limit = budget ? budget.monthlyLimit : 0;
    const percentage = limit > 0 ? (spent / limit) * 100 : 0;

    return {
      category: catName,
      spent,
      limit,
      percentage,
      color: meta.color,
      icon: meta.icon,
    };
  }).sort((a, b) => b.spent - a.spent);
};

export interface MonthlyAggregate {
  month: string; // e.g. "Jan", "Feb"
  monthKey: string; // "2025-01"
  income: number;
  expense: number;
  net: number;
}

export const getMonthlyAggregates = (transactions: Transaction[]): MonthlyAggregate[] => {
  const map: Record<string, { income: number; expense: number }> = {};

  transactions.forEach((t) => {
    if (!t.date) return;
    const monthKey = t.date.substring(0, 7); // YYYY-MM
    if (!map[monthKey]) {
      map[monthKey] = { income: 0, expense: 0 };
    }
    if (t.type === 'income') {
      map[monthKey].income += t.amount;
    } else {
      map[monthKey].expense += t.amount;
    }
  });

  const sortedKeys = Object.keys(map).sort();

  // If fewer than 4 months, keep all, otherwise show up to 6 recent months
  return sortedKeys.slice(-6).map((monthKey) => {
    const [year, month] = monthKey.split('-').map(Number);
    const date = new Date(year, month - 1, 1);
    const monthLabel = date.toLocaleDateString('en-US', { month: 'short' });

    const income = map[monthKey].income;
    const expense = map[monthKey].expense;
    return {
      month: `${monthLabel} '${String(year).slice(-2)}`,
      monthKey,
      income,
      expense,
      net: income - expense,
    };
  });
};

export interface TrendPoint {
  date: string;
  formattedDate: string;
  balance: number;
  spent: number;
}

export const getTrendData = (transactions: Transaction[]): TrendPoint[] => {
  if (transactions.length === 0) return [];

  // Sort chronologically ascending
  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  let runningBalance = 0;
  const dayMap: Record<string, { income: number; expense: number }> = {};

  sorted.forEach((t) => {
    if (!dayMap[t.date]) {
      dayMap[t.date] = { income: 0, expense: 0 };
    }
    if (t.type === 'income') {
      dayMap[t.date].income += t.amount;
    } else {
      dayMap[t.date].expense += t.amount;
    }
  });

  const points: TrendPoint[] = [];
  const days = Object.keys(dayMap).sort();

  days.forEach((day) => {
    const net = dayMap[day].income - dayMap[day].expense;
    runningBalance += net;

    const [year, month, d] = day.split('-').map(Number);
    const dateObj = new Date(year, month - 1, d);
    const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    points.push({
      date: day,
      formattedDate,
      balance: runningBalance,
      spent: dayMap[day].expense,
    });
  });

  return points;
};

export interface CategoryPieItem {
  name: string;
  value: number;
  color: string;
}

export const getExpenseCategoryData = (transactions: Transaction[]): CategoryPieItem[] => {
  const map: Record<string, number> = {};

  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });

  return Object.entries(map)
    .map(([name, value]) => {
      const meta = getCategoryMeta(name, 'expense');
      return {
        name,
        value: Math.round(value * 100) / 100,
        color: meta.color,
      };
    })
    .sort((a, b) => b.value - a.value);
};

