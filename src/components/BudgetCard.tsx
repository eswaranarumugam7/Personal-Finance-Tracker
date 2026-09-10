import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Edit2,
  Utensils,
  ShoppingBag,
  Home,
  Car,
  Zap,
  Film,
  HeartPulse,
  GraduationCap,
  Plane,
  ShoppingCart,
  MoreHorizontal,
} from 'lucide-react';
import { Budget } from '../types';
import { formatCurrency, formatPercentage } from '../utils/formatters';
import { getCategoryMeta } from '../constants/categories';
import { useSettingsStore } from '../store/settingsStore';
import { useBudgetStore } from '../store/budgetStore';

interface Props {
  budget: Budget;
  spent: number;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Utensils,
  ShoppingBag,
  Home,
  Car,
  Zap,
  Film,
  HeartPulse,
  GraduationCap,
  Plane,
  ShoppingCart,
  MoreHorizontal,
};

export const BudgetCard: React.FC<Props> = ({ budget, spent }) => {
  const { settings } = useSettingsStore();
  const { openBudgetForm } = useBudgetStore();

  const meta = getCategoryMeta(budget.category, 'expense');
  const Icon = iconMap[meta.icon] || ShoppingBag;

  const percentage = budget.monthlyLimit > 0 ? (spent / budget.monthlyLimit) * 100 : 0;
  const isOverBudget = spent > budget.monthlyLimit;
  const isWarning = !isOverBudget && percentage >= 80;
  const remaining = Math.max(0, budget.monthlyLimit - spent);
  const overAmount = Math.max(0, spent - budget.monthlyLimit);

  // Status color logic
  let progressColor = 'bg-emerald-500';
  let badgeColor = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300';
  let statusText = 'On Track';

  if (isOverBudget) {
    progressColor = 'bg-rose-500';
    badgeColor = 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300';
    statusText = 'Exceeded';
  } else if (isWarning) {
    progressColor = 'bg-amber-500';
    badgeColor = 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300';
    statusText = 'Near Limit';
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition">
      <div>
        {/* Header: Icon, Category & Actions */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shadow-2xs"
              style={{
                backgroundColor: `${meta.color}15`,
                color: meta.color,
              }}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                {budget.category}
              </h4>
              <span className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md mt-0.5 ${badgeColor}`}>
                {statusText} ({formatPercentage(percentage, 0)})
              </span>
            </div>
          </div>

          <button
            onClick={() => openBudgetForm(budget)}
            className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Edit Budget"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        </div>

        {/* Numbers */}
        <div className="flex items-baseline justify-between mt-4">
          <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            {formatCurrency(spent, settings.currency)}
          </span>
          <span className="text-xs font-semibold text-slate-400">
            limit {formatCurrency(budget.monthlyLimit, settings.currency)}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 mt-2.5 overflow-hidden">
          <div
            className={`h-full ${progressColor} rounded-full transition-all duration-500`}
            style={{ width: `${Math.min(100, percentage)}%` }}
          />
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
        {isOverBudget ? (
          <span className="text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5" />
            Over by {formatCurrency(overAmount, settings.currency)}
          </span>
        ) : (
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            {formatCurrency(remaining, settings.currency)} remaining
          </span>
        )}
        <span className="text-slate-400 font-medium text-[11px]">Monthly</span>
      </div>
    </div>
  );
};

