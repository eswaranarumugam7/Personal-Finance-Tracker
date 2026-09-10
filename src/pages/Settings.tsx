import React, { useRef } from 'react';
import {
  DollarSign,
  Moon,
  Sun,
  Download,
  Upload,
  RefreshCw,
  Trash2,
  Database,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';
import { useSettingsStore } from '../store/settingsStore';
import { useTransactionStore } from '../store/transactionStore';
import { useBudgetStore } from '../store/budgetStore';
import { CURRENCIES } from '../constants/categories';
import { CurrencyCode } from '../types';
import { exportTransactionsToCSV, exportBackupJSON } from '../utils/exportCSV';
import {
  dbAddTransaction,
  dbSaveBudget,
  resetAllData,
  getSampleTransactions,
  getSampleBudgets,
} from '../db/indexedDB';

export const Settings: React.FC = () => {
  const { settings, setCurrency, setTheme } = useSettingsStore();
  const { transactions, refreshTransactions } = useTransactionStore();
  const { budgets, refreshBudgets } = useBudgetStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportBackup = () => {
    exportBackupJSON(transactions, budgets, settings);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const content = event.target?.result as string;
        const parsed = JSON.parse(content);

        if (Array.isArray(parsed.transactions)) {
          for (const tx of parsed.transactions) {
            await dbAddTransaction(tx);
          }
        }

        if (Array.isArray(parsed.budgets)) {
          for (const b of parsed.budgets) {
            await dbSaveBudget(b);
          }
        }

        await refreshTransactions();
        await refreshBudgets();
        alert('Backup data imported successfully!');
      } catch (err) {
        console.error(err);
        alert('Failed to import backup file. Ensure it is a valid JSON export.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSeedDemoData = async () => {
    if (window.confirm('This will load realistic sample transactions and budgets. Continue?')) {
      const samples = getSampleTransactions();
      for (const t of samples) {
        await dbAddTransaction(t);
      }
      const sampleBudgets = getSampleBudgets();
      for (const b of sampleBudgets) {
        await dbSaveBudget(b);
      }
      await refreshTransactions();
      await refreshBudgets();
      alert('Sample demo transactions and budgets loaded!');
    }
  };

  const handleClearAllData = async () => {
    if (
      window.confirm(
        'WARNING: Are you sure you want to erase ALL transactions and budgets? This cannot be undone.'
      )
    ) {
      await resetAllData();
      await refreshTransactions();
      await refreshBudgets();
      alert('All local data has been cleared.');
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white tracking-tight">
          Settings & Data Management
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Customize currency preferences, themes, and manage your local data
        </p>
      </div>

      {/* Preferences Section */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
          App Preferences
        </h3>

        {/* Currency Setting */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-bold text-sm text-slate-800 dark:text-slate-200 block">
              Display Currency
            </span>
            <span className="text-xs text-slate-400">
              Select your preferred monetary symbol and formatting
            </span>
          </div>

          <select
            value={settings.currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="w-full sm:w-60 px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Theme Setting */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div>
            <span className="font-bold text-sm text-slate-800 dark:text-slate-200 block">
              Color Theme
            </span>
            <span className="text-xs text-slate-400">
              Toggle between crisp light mode and modern dark mode
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme('light')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition ${settings.theme === 'light'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
            >
              <Sun className="w-4 h-4" />
              Light
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition ${settings.theme === 'dark'
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
            >
              <Moon className="w-4 h-4" />
              Dark
            </button>
          </div>
        </div>
      </div>

      {/* Backup & Data Section */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
          <Database className="w-4 h-4 text-indigo-500" />
          Data Backup & Offline Storage
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* CSV Export */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Export CSV</h4>
              <p className="text-xs text-slate-400 mb-4">
                Export all your transactions to an Excel/CSV spreadsheet format.
              </p>
            </div>
            <button
              onClick={() => exportTransactionsToCSV(transactions)}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-xl border border-slate-200 dark:border-slate-600 transition shadow-2xs"
            >
              <Download className="w-4 h-4" />
              Download CSV
            </button>
          </div>

          {/* JSON Full Backup */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                Full JSON Backup
              </h4>
              <p className="text-xs text-slate-400 mb-4">
                Export transactions, category budgets, and preferences as a portable backup.
              </p>
            </div>
            <button
              onClick={handleExportBackup}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 rounded-xl border border-indigo-200 dark:border-indigo-800/80 transition shadow-2xs"
            >
              <Download className="w-4 h-4" />
              Export Backup JSON
            </button>
          </div>

          {/* Restore Backup */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                Restore Backup
              </h4>
              <p className="text-xs text-slate-400 mb-4">
                Import and restore previous data from a JSON backup file.
              </p>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              accept=".json"
              onChange={handleImportBackup}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-xl border border-slate-200 dark:border-slate-600 transition shadow-2xs"
            >
              <Upload className="w-4 h-4" />
              Upload Backup File
            </button>
          </div>

          {/* Seed Demo Data */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/60 flex flex-col justify-between">
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                Load Sample Data
              </h4>
              <p className="text-xs text-slate-400 mb-4">
                Populate sample records to explore charts, reports, and budgets.
              </p>
            </div>
            <button
              onClick={handleSeedDemoData}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 rounded-xl border border-emerald-200 dark:border-emerald-800/80 transition shadow-2xs"
            >
              <RefreshCw className="w-4 h-4" />
              Load Demo Records
            </button>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-rose-50/50 dark:bg-rose-950/20 rounded-3xl p-6 border border-rose-200/80 dark:border-rose-900/40 space-y-4">
        <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold">
          <AlertTriangle className="w-5 h-5" />
          <span>Danger Zone</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Permanently erase all stored transactions and custom category budgets from this browser.
        </p>
        <button
          onClick={handleClearAllData}
          className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition shadow-xs cursor-pointer active:scale-95"
        >
          <Trash2 className="w-4 h-4" />
          Clear All Local Data
        </button>
      </div>
    </div>
  );
};

