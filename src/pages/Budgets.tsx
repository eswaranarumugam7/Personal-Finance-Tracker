import React from 'react';
import { Plus, PiggyBank, AlertCircle, CheckCircle, ShieldCheck } from 'lucide-react';
import { useBudgetStore } from '../store/budgetStore';
import { useTransactionStore } from '../store/transactionStore';
import { useSettingsStore } from '../store/settingsStore';
import { BudgetCard } from '../components/BudgetCard';
import { formatCurrency, formatPercentage } from '../utils/formatters';

export const Budgets: React.FC = () => {
  const { budgets, openBudgetForm } = useBudgetStore();
  const { transactions } = useTransactionStore();
  const { settings } = useSettingsStore();

  const expenseTransactions = transactions.filter((t) => t.type === 'expense');

  // Compute total budgeted and spent
  const totalBudgetLimit = budgets.reduce((acc, b) => acc + b.monthlyLimit, 0);
  const totalBudgetedSpent = budgets.reduce((acc, b) => {
    const spent = expenseTransactions
      .filter((t) => t.category === b.category)
      .reduce((sum, t) => sum + t.amount, 0);
    return acc + spent;
  }, 0);

  const totalPercentage = totalBudgetLimit > 0 ? (totalBudgetedSpent / totalBudgetLimit) * 100 : 0;
  const isOverallOver = totalBudgetedSpent > totalBudgetLimit;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white tracking-tight">
            Monthly Budgets
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Set and monitor category spending targets to keep your expenses controlled
          </p>
        </div>

        <button
          onClick={() => openBudgetForm()}
          className="flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Set Category Budget</span>
        </button>
      </div>

      {/* Overall Budget Status Hero Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <PiggyBank className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Total Budget Utilization
              </h3>
              <p className="text-xs text-slate-400">
                Combined target across {budgets.length} configured categories
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {formatCurrency(totalBudgetedSpent, settings.currency)}
            </span>
            <span className="text-sm font-semibold text-slate-400 ml-2">
              of {formatCurrency(totalBudgetLimit, settings.currency)}
            </span>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1.5 text-slate-600 dark:text-slate-400">
            <span>Overall Consumed</span>
            <span
              className={
                isOverallOver
                  ? 'text-rose-600 font-bold'
                  : totalPercentage > 80
                    ? 'text-amber-600 font-bold'
                    : 'text-emerald-600 font-bold'
              }
            >
              {formatPercentage(totalPercentage, 1)}
            </span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${isOverallOver
                ? 'bg-rose-500'
                : totalPercentage > 80
                  ? 'bg-amber-500'
                  : 'bg-indigo-600'
                }`}
              style={{ width: `${Math.min(100, totalPercentage)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category Budgets Grid */}
      {budgets.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800">
          <PiggyBank className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
          <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg">No Budgets Configured</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto mt-1 mb-5">
            Set spending caps for key categories like Groceries, Dining, or Housing to keep your
            cash flow healthy.
          </p>
          <button
            onClick={() => openBudgetForm()}
            className="px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl text-sm hover:bg-indigo-700 transition"
          >
            Create Your First Budget
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {budgets.map((b) => {
            const spent = expenseTransactions
              .filter((t) => t.category === b.category)
              .reduce((sum, t) => sum + t.amount, 0);
            return <BudgetCard key={b.id} budget={b} spent={spent} />;
          })}
        </div>
      )}

      {/* Budgeting Guidance */}
      <div className="p-5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-950/40 rounded-2xl border border-blue-100 dark:border-indigo-900/50 flex items-start gap-4">
        <ShieldCheck className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          <h4 className="font-bold text-slate-900 dark:text-white mb-1">
            Pro Tip: The 50/30/20 Budgeting Rule
          </h4>
          Aim to allocate roughly 50% of your take-home pay to essential Needs (rent, bills, groceries),
          30% to Wants (dining, entertainment, shopping), and 20% to Savings or debt payoff.
        </div>
      </div>
    </div>
  );
};

