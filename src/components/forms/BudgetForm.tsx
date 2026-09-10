import React, { useState, useEffect } from 'react';
import { X, Check, Trash2, PiggyBank } from 'lucide-react';
import { useBudgetStore } from '../../store/budgetStore';
import { useSettingsStore } from '../../store/settingsStore';
import { EXPENSE_CATEGORIES, CURRENCIES } from '../../constants/categories';

export const BudgetForm: React.FC = () => {
  const { isBudgetFormOpen, editingBudget, closeBudgetForm, saveBudget, deleteBudget } =
    useBudgetStore();
  const { settings } = useSettingsStore();

  const [category, setCategory] = useState<string>(EXPENSE_CATEGORIES[0].name);
  const [monthlyLimit, setMonthlyLimit] = useState<string>('');
  const [error, setError] = useState<string>('');

  const currencySymbol =
    CURRENCIES.find((c) => c.code === settings.currency)?.symbol || '$';

  useEffect(() => {
    if (editingBudget) {
      setCategory(editingBudget.category);
      setMonthlyLimit(editingBudget.monthlyLimit.toString());
      setError('');
    } else {
      setCategory(EXPENSE_CATEGORIES[0].name);
      setMonthlyLimit('');
      setError('');
    }
  }, [editingBudget, isBudgetFormOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const limit = parseFloat(monthlyLimit);

    if (isNaN(limit) || limit <= 0) {
      setError('Please enter a valid monthly budget limit greater than 0.');
      return;
    }

    try {
      await saveBudget({
        id: editingBudget?.id,
        category,
        monthlyLimit: limit,
      });
    } catch (err) {
      console.error(err);
      setError('Failed to save budget.');
    }
  };

  const handleDelete = async () => {
    if (editingBudget?.id) {
      await deleteBudget(editingBudget.id);
      closeBudgetForm();
    }
  };

  if (!isBudgetFormOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <PiggyBank className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {editingBudget ? 'Update Budget Limit' : 'Set Category Budget'}
            </h2>
          </div>
          <button
            onClick={closeBudgetForm}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 text-sm text-red-700 bg-red-50 dark:bg-red-950/50 dark:text-red-300 rounded-xl border border-red-200 dark:border-red-900">
              {error}
            </div>
          )}

          {/* Category Dropdown */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              disabled={Boolean(editingBudget)}
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white disabled:opacity-60"
            >
              {EXPENSE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Monthly Limit */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5">
              Monthly Limit
            </label>
            <div className="relative rounded-xl shadow-sm">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-lg font-bold text-slate-400">
                {currencySymbol}
              </span>
              <input
                type="number"
                step="1"
                placeholder="500"
                value={monthlyLimit}
                onChange={(e) => setMonthlyLimit(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 text-xl font-bold bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            {editingBudget ? (
              <button
                type="button"
                onClick={handleDelete}
                className="flex items-center gap-1.5 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-xl transition"
              >
                <Trash2 className="w-4 h-4" />
                Remove
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={closeBudgetForm}
                className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md hover:shadow-lg transition active:scale-[0.98]"
              >
                <Check className="w-4 h-4" />
                Save Budget
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

