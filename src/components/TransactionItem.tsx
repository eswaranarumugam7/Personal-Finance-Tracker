import React from 'react';
import {
  Edit2,
  Trash2,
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
  Briefcase,
  Laptop,
  TrendingUp,
  Key,
  Gift,
  PlusCircle,
  ArrowDownLeft,
  ArrowUpRight,
} from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency, formatDate } from '../utils/formatters';
import { getCategoryMeta } from '../constants/categories';
import { useSettingsStore } from '../store/settingsStore';
import { useTransactionStore } from '../store/transactionStore';

interface Props {
  transaction: Transaction;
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
  Briefcase,
  Laptop,
  TrendingUp,
  Key,
  Gift,
  PlusCircle,
  ArrowDownLeft,
  ArrowUpRight,
};

export const TransactionItem: React.FC<Props> = ({ transaction }) => {
  const { settings } = useSettingsStore();
  const { openForm, deleteTransaction } = useTransactionStore();

  const meta = getCategoryMeta(transaction.category, transaction.type);
  const IconComponent = iconMap[meta.icon] || (transaction.type === 'income' ? ArrowDownLeft : ArrowUpRight);
  const isIncome = transaction.type === 'income';

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`Delete transaction "${transaction.description || transaction.category}"?`)) {
      deleteTransaction(transaction.id);
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    openForm(transaction);
  };

  return (
    <div className="group flex items-center justify-between p-3.5 sm:p-4 bg-white dark:bg-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 transition shadow-2xs">
      <div className="flex items-center gap-3.5 min-w-0">
        {/* Category Icon Badge */}
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs"
          style={{
            backgroundColor: `${meta.color}18`,
            color: meta.color,
          }}
        >
          <IconComponent className="w-5 h-5" />
        </div>

        {/* Details */}
        <div className="min-w-0">
          <p className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white truncate">
            {transaction.description || transaction.category}
          </p>
          <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            <span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: meta.color }}
            />
            <span className="font-medium text-slate-600 dark:text-slate-300">
              {transaction.category}
            </span>
            <span>•</span>
            <span>{formatDate(transaction.date)}</span>
          </div>
        </div>
      </div>

      {/* Amount and Actions */}
      <div className="flex items-center gap-3 shrink-0 ml-3">
        <span
          className={`text-sm sm:text-base font-bold tabular-nums ${isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100'
            }`}
        >
          {isIncome ? '+' : '-'}
          {formatCurrency(transaction.amount, settings.currency)}
        </span>

        {/* Action buttons on hover/focus */}
        <div className="flex items-center gap-1 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleEdit}
            className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

