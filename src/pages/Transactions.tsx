import React from 'react';
import { Plus, Download, ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react';
import { useTransactions } from '../hooks/useTransactions';
import { useSettingsStore } from '../store/settingsStore';
import { FilterBar } from '../components/FilterBar';
import { TransactionList } from '../components/TransactionList';
import { exportTransactionsToCSV } from '../utils/exportCSV';
import { formatCurrency } from '../utils/formatters';

export const Transactions: React.FC = () => {
  const { filteredTransactions, transactions, summary, openForm, hasActiveFilters, resetFilters } =
    useTransactions();
  const { settings } = useSettingsStore();

  return (
    <div className="space-y-6">
      {/* Header with Title and Primary Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white tracking-tight">
            Transactions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Manage, filter, and inspect your financial records ({transactions.length} total)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => exportTransactionsToCSV(filteredTransactions)}
            className="flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 rounded-xl transition shadow-2xs"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Export View</span>
          </button>
          <button
            onClick={() => openForm()}
            className="flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm transition active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>New Transaction</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <FilterBar transactionsCount={filteredTransactions.length} />

      {/* Filtered Subset Quick Summary */}
      {hasActiveFilters && (
        <div className="p-4 bg-indigo-50/70 dark:bg-indigo-950/40 rounded-2xl border border-indigo-100 dark:border-indigo-900/60 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-[11px] font-semibold text-indigo-500 dark:text-indigo-400 block uppercase">
                Filtered Matching
              </span>
              <span className="text-base font-bold text-slate-900 dark:text-white">
                {filteredTransactions.length} items
              </span>
            </div>
            <div>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 block uppercase">
                Income
              </span>
              <span className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                +{formatCurrency(summary.totalIncome, settings.currency)}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 block uppercase">
                Expenses
              </span>
              <span className="text-base font-bold text-rose-600 dark:text-rose-400">
                -{formatCurrency(summary.totalExpense, settings.currency)}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block uppercase">
                Net Result
              </span>
              <span
                className={`text-base font-bold ${summary.netSavings >= 0 ? 'text-indigo-600 dark:text-indigo-400' : 'text-rose-600'
                  }`}
              >
                {formatCurrency(summary.netSavings, settings.currency)}
              </span>
            </div>
          </div>

          <button
            onClick={resetFilters}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline px-2 py-1"
          >
            Clear Active Filters
          </button>
        </div>
      )}

      {/* Transaction List */}
      <TransactionList
        transactions={filteredTransactions}
        emptyMessage={
          hasActiveFilters
            ? 'No transactions match the selected filters.'
            : 'No transactions recorded yet.'
        }
      />
    </div>
  );
};

