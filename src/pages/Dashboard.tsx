import React from 'react';
import { SummaryCards } from '../components/SummaryCards';
import { IncomeVsExpenseBar } from '../components/charts/IncomeVsExpenseBar';
import { ExpensePieChart } from '../components/charts/ExpensePieChart';
import { TransactionList } from '../components/TransactionList';
import { BudgetCard } from '../components/BudgetCard';
import { useTransactions } from '../hooks/useTransactions';
import { useBudgetStore } from '../store/budgetStore';
import { useTransactionStore } from '../store/transactionStore';
import { ArrowRight, Plus, PiggyBank, Sparkles } from 'lucide-react';
import { PageId } from '../components/layout/Sidebar';

interface Props {
  onNavigate: (page: PageId) => void;
}

export const Dashboard: React.FC<Props> = ({ onNavigate }) => {
  const { allSummary, recentTransactions, transactions } = useTransactions();
  const { budgets, openBudgetForm } = useBudgetStore();
  const { openForm } = useTransactionStore();

  // Calculate spent per budget
  const expenseTransactions = transactions.filter((t) => t.type === 'expense');

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Top Banner / Quick Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg shadow-indigo-500/10">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-200 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Financial Overview</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight">
            Welcome to FinTrack
          </h2>
          <p className="text-sm text-indigo-100 max-w-lg">
            Track your cash flow, keep expenses within budget limits, and gain clear financial clarity.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => openForm()}
            className="flex items-center gap-2 px-5 py-2.5 bg-white text-indigo-600 hover:bg-indigo-50 rounded-xl font-bold text-sm shadow-md transition active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Record Transaction</span>
          </button>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <SummaryCards summary={allSummary} />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IncomeVsExpenseBar transactions={transactions} />
        <ExpensePieChart transactions={transactions} />
      </div>

      {/* Budgets & Recent Transactions Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Budget Snapshot (1 column) */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <PiggyBank className="w-5 h-5 text-indigo-500" />
                <h3 className="font-serif font-bold text-slate-900 dark:text-white">Budget Status</h3>
              </div>
              <button
                onClick={() => onNavigate('budgets')}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                View all
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {budgets.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-slate-400 mb-3">No category budgets created yet.</p>
                <button
                  onClick={() => openBudgetForm()}
                  className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition"
                >
                  Create Budget
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {budgets.slice(0, 3).map((b) => {
                  const spent = expenseTransactions
                    .filter((t) => t.category === b.category)
                    .reduce((sum, t) => sum + t.amount, 0);
                  return <BudgetCard key={b.id} budget={b} spent={spent} />;
                })}
              </div>
            )}
          </div>

          {budgets.length > 0 && (
            <button
              onClick={() => openBudgetForm()}
              className="mt-4 w-full py-2.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 rounded-xl transition flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Add Another Budget
            </button>
          )}
        </div>

        {/* Recent Activity (2 columns) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-serif font-bold text-slate-900 dark:text-white">Recent Transactions</h3>
              <p className="text-xs text-slate-400">Latest 5 financial operations</p>
            </div>
            <button
              onClick={() => onNavigate('transactions')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              See all ({transactions.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <TransactionList transactions={recentTransactions} emptyMessage="No recent transactions." />
        </div>
      </div>
    </div>
  );
};

