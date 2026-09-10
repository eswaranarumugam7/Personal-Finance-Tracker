import React from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { useSettingsStore } from '../store/settingsStore';
import { ExpensePieChart } from '../components/charts/ExpensePieChart';
import { IncomeVsExpenseBar } from '../components/charts/IncomeVsExpenseBar';
import { MonthlyTrendLine } from '../components/charts/MonthlyTrendLine';
import { getExpenseCategoryData } from '../utils/calculations';
import { formatCurrency, formatPercentage } from '../utils/formatters';
import { BarChart2, PieChart, TrendingUp, Award, DollarSign } from 'lucide-react';
import { getCategoryMeta } from '../constants/categories';

export const Reports: React.FC = () => {
  const { transactions, allSummary } = useTransactions();
  const { settings } = useSettingsStore();

  const categoryBreakdown = getExpenseCategoryData(transactions);
  const totalExpense = allSummary.totalExpense;

  // Key highlights
  const topExpenseCategory = categoryBreakdown[0];
  const expenseCount = transactions.filter((t) => t.type === 'expense').length;
  const avgExpense = expenseCount > 0 ? totalExpense / expenseCount : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white tracking-tight">
          Financial Reports & Analytics
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Gain deep visibility into your spending trends, distribution, and cash flow patterns
        </p>
      </div>

      {/* Analytics Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Top Spending Category
            </span>
            <span className="text-base font-extrabold text-slate-900 dark:text-white">
              {topExpenseCategory ? topExpenseCategory.name : 'N/A'}
            </span>
            {topExpenseCategory && (
              <span className="text-xs text-slate-500 block">
                {formatCurrency(topExpenseCategory.value, settings.currency)} (
                {formatPercentage((topExpenseCategory.value / totalExpense) * 100, 0)})
              </span>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Savings Rate
            </span>
            <span className="text-base font-extrabold text-slate-900 dark:text-white">
              {formatPercentage(allSummary.savingsRate, 1)}
            </span>
            <span className="text-xs text-slate-500 block">
              Net {formatCurrency(allSummary.netSavings, settings.currency)} saved
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Average Expense
            </span>
            <span className="text-base font-extrabold text-slate-900 dark:text-white">
              {formatCurrency(avgExpense, settings.currency)}
            </span>
            <span className="text-xs text-slate-500 block">Across {expenseCount} expense entries</span>
          </div>
        </div>
      </div>

      {/* Main Trend Line */}
      <div className="w-full">
        <MonthlyTrendLine transactions={transactions} />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IncomeVsExpenseBar transactions={transactions} />
        <ExpensePieChart transactions={transactions} />
      </div>

      {/* Expense Category Breakdown Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
          Category Spending Breakdown
        </h3>

        {categoryBreakdown.length === 0 ? (
          <p className="text-sm text-slate-400">No expense categories to display.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-xs text-slate-400 uppercase tracking-wider">
                  <th className="pb-3 font-semibold">Category</th>
                  <th className="pb-3 font-semibold text-right">Amount</th>
                  <th className="pb-3 font-semibold text-right">Share (%)</th>
                  <th className="pb-3 font-semibold text-right">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {categoryBreakdown.map((item) => {
                  const share = totalExpense > 0 ? (item.value / totalExpense) * 100 : 0;
                  return (
                    <tr key={item.name} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                      <td className="py-3 flex items-center gap-2.5">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {item.name}
                        </span>
                      </td>
                      <td className="py-3 text-right font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                        {formatCurrency(item.value, settings.currency)}
                      </td>
                      <td className="py-3 text-right text-slate-500 dark:text-slate-400 font-medium tabular-nums">
                        {formatPercentage(share, 1)}
                      </td>
                      <td className="py-3 text-right pl-4">
                        <div className="w-24 sm:w-32 bg-slate-100 dark:bg-slate-800 rounded-full h-2 ml-auto overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${Math.min(100, share)}%`,
                              backgroundColor: item.color,
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

