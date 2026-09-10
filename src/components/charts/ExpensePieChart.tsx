import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Transaction } from '../../types';
import { getExpenseCategoryData } from '../../utils/calculations';
import { formatCurrency } from '../../utils/formatters';
import { useSettingsStore } from '../../store/settingsStore';
import { PieChart as PieIcon } from 'lucide-react';

interface Props {
  transactions: Transaction[];
}

export const ExpensePieChart: React.FC<Props> = ({ transactions }) => {
  const { settings } = useSettingsStore();
  const data = getExpenseCategoryData(transactions);

  const totalExpense = data.reduce((sum, item) => sum + item.value, 0);

  if (data.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center h-[340px] text-center">
        <PieIcon className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-2" />
        <h3 className="font-semibold text-slate-700 dark:text-slate-300">No Expense Data</h3>
        <p className="text-sm text-slate-400 max-w-xs mt-1">
          Add some expense transactions to see your spending breakdown by category.
        </p>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      const pct = totalExpense > 0 ? ((item.value / totalExpense) * 100).toFixed(1) : '0';
      return (
        <div className="bg-slate-900 text-white dark:bg-slate-800 px-3 py-2 rounded-xl shadow-lg border border-slate-700 text-xs">
          <div className="font-semibold flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            {item.name}
          </div>
          <div className="mt-1 text-slate-200 font-bold">
            {formatCurrency(item.value, settings.currency)} ({pct}%)
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col justify-between h-[360px]">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Expenses by Category
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Total spending: {formatCurrency(totalExpense, settings.currency)}
          </p>
        </div>
      </div>

      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="48%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

