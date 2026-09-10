import React, { useEffect, useState } from 'react';
import { Layout } from './components/layout/Layout';
import { PageId } from './components/layout/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Transactions } from './pages/Transactions';
import { Budgets } from './pages/Budgets';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { useTransactionStore } from './store/transactionStore';
import { useBudgetStore } from './store/budgetStore';
import { useSettingsStore } from './store/settingsStore';
import { Wallet } from 'lucide-react';

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [isInitializing, setIsInitializing] = useState(true);

  const initTransactions = useTransactionStore((s) => s.init);
  const initBudgets = useBudgetStore((s) => s.init);
  const initSettings = useSettingsStore((s) => s.init);

  useEffect(() => {
    const initApp = async () => {
      try {
        await Promise.all([initSettings(), initTransactions(), initBudgets()]);
      } catch (err) {
        console.error('Initialization error:', err);
      } finally {
        setIsInitializing(false);
      }
    };
    initApp();
  }, [initTransactions, initBudgets, initSettings]);

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center">
        <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 animate-bounce">
          <Wallet className="w-7 h-7" />
        </div>
        <p className="mt-4 text-sm font-bold text-slate-600 dark:text-slate-300 tracking-wide">
          Loading FinTrack...
        </p>
      </div>
    );
  }

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard onNavigate={setActivePage} />;
      case 'transactions':
        return <Transactions />;
      case 'budgets':
        return <Budgets />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onNavigate={setActivePage} />;
    }
  };

  return (
    <Layout activePage={activePage} onSelectPage={setActivePage}>
      {renderContent()}
    </Layout>
  );
};

export default App;

