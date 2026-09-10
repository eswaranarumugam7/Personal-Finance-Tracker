import React from 'react';
import { Wallet, TrendingUp, TrendingDown, Percent } from 'lucide-react';
import { FinancialSummary } from '../types';
import { formatCurrency, formatPercentage } from '../utils/formatters';
import { useSettingsStore } from '../store/settingsStore';

interface Props {
  summary: FinancialSummary;
}

export const SummaryCards: React.FC<Props> = ({ summary }) => {
  const { settings } = useSettingsStore();

  const isNetPositive = summary.netSavings >= 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {/* Total Balance */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Total Balance
          </span>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Wallet className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-2">
          <span
            className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isNetPositive ? 'text-slate-900 dark:text-white' : 'text-rose-600 dark:text-rose-400'
              }`}
          >
            {formatCurrency(summary.netSavings, settings.currency)}
          </span>
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
          <span
            className={`font-semibold ${isNetPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'
              }`}
          >
            {isNetPositive ? 'Positive Net Cash' : 'Negative Net Cash'}
          </span>
        </p>
      </div>

      {/* Total Income */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Total Income
          </span>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-2">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-emerald-600 dark:text-emerald-400">
            +{formatCurrency(summary.totalIncome, settings.currency)}
          </span>
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          All recorded earnings
        </p>
      </div>

      {/* Total Expenses */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Total Expenses
          </span>
          <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <TrendingDown className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-2">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-rose-600 dark:text-rose-400">
            -{formatCurrency(summary.totalExpense, settings.currency)}
          </span>
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          All recorded outflows
        </p>
      </div>

      {/* Savings Rate */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Savings Rate
          </span>
          <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center">
            <Percent className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {formatPercentage(summary.savingsRate)}
          </span>
          <span className="text-xs text-slate-400">of income</span>
        </div>
        {/* Progress Bar */}
        <div className="mt-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div
            className="h-full bg-violet-500 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, Math.max(0, summary.savingsRate))}%` }}
          />
        </div>
      </div>
    </div>
  );
};

