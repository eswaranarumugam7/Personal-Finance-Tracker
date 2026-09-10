import { Transaction, Budget, UserSettings } from '../types';

export const exportTransactionsToCSV = (transactions: Transaction[], filename = 'transactions.csv') => {
  if (transactions.length === 0) {
    alert('No transactions to export.');
    return;
  }

  const headers = ['ID', 'Date', 'Type', 'Category', 'Amount', 'Description', 'Created At'];
  const rows = transactions.map((t) => [
    t.id,
    t.date,
    t.type,
    `"${(t.category || '').replace(/"/g, '""')}"`,
    t.amount.toFixed(2),
    `"${(t.description || '').replace(/"/g, '""')}"`,
    new Date(t.createdAt).toISOString(),
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const exportBackupJSON = (
  transactions: Transaction[],
  budgets: Budget[],
  settings: UserSettings
) => {
  const data = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    transactions,
    budgets,
    settings,
  };

  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `finance-backup-${new Date().toISOString().split('T')[0]}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

