import React from 'react';
import { Transaction } from '../types';
import { TransactionItem } from './TransactionItem';
import { Inbox, Plus } from 'lucide-react';
import { useTransactionStore } from '../store/transactionStore';

interface Props {
  transactions: Transaction[];
  limit?: number;
  emptyMessage?: string;
}

export const TransactionList: React.FC<Props> = ({
  transactions,
  limit,
  emptyMessage = 'No transactions found.',
}) => {
  const { openForm } = useTransactionStore();
  const displayItems = limit ? transactions.slice(0, limit) : transactions;

  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center justify-center">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-3">
          <Inbox className="w-7 h-7" />
        </div>
        <h3 className="font-bold text-slate-800 dark:text-slate-200">{emptyMessage}</h3>
        <p className="text-sm text-slate-400 max-w-sm mt-1 mb-4">
          Record your income or everyday expenses to start monitoring your finances.
        </p>
        <button
          onClick={() => openForm()}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs transition"
        >
          <Plus className="w-4 h-4" />
          Add First Transaction
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {displayItems.map((transaction) => (
        <TransactionItem key={transaction.id} transaction={transaction} />
      ))}
    </div>
  );
};

