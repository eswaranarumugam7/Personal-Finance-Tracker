import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Sidebar, PageId } from './Sidebar';
import { TransactionForm } from '../forms/TransactionForm';
import { BudgetForm } from '../forms/BudgetForm';

interface Props {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<Props> = ({ activePage, onSelectPage, children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        onSelectPage={onSelectPage}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-64 transition-[padding] duration-200">
        <Navbar
          activePage={activePage}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto animate-in fade-in duration-300">
          {children}
        </main>
      </div>

      {/* Global Modals */}
      <TransactionForm />
      <BudgetForm />
    </div>
  );
};

