import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Transaction } from '../../types';
import { getTrendData } from '../../utils/calculations';
import { formatCurrency } from '../../utils/formatters';
import { useSettingsStore } from '../../store/settingsStore';
import { TrendingUp } from 'lucide-react';

interface Props {
  transactions: Transaction[];
}

export const MonthlyTrendLine: React.FC<Props> = ({ transactions }) => {
  const { settings } = useSettingsStore();
  const data = getTrendData(transactions);

  if (data.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center h-[340px] text-center">
        <TrendingUp className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-2" />
        <h3 className="font-semibold text-slate-700 dark:text-slate-300">No Trend Data</h3>
        <p className="text-sm text-slate-400 max-w-xs mt-1">
          Add transactions across different days to visualize your net balance trend over time.
        </p>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white dark:bg-slate-800 px-3 py-2 rounded-xl shadow-lg border border-slate-700 text-xs space-y-1">
          <div className="font-bold text-slate-300">{item.formattedDate}</div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-400">Net Cumulative:</span>
            <span
              className={`font-semibold ${item.balance >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
            >
              {formatCurrency(item.balance, settings.currency)}
            </span>
          </div>
          {item.spent > 0 && (
            <div className="flex items-center justify-between gap-4">
              <span className="text-slate-400">Daily Spend:</span>
              <span className="font-semibold text-rose-300">
                {formatCurrency(item.spent, settings.currency)}
              </span>
            </div>
          )}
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
            Net Savings & Balance Trend
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Cumulative balance trajectory across all transactions
          </p>
        </div>
      </div>

      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" opacity={0.15} vertical={false} />
            <XAxis
              dataKey="formattedDate"
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => `${val >= 1000 ? `${val / 1000}k` : val}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#6366f1"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#balanceGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

