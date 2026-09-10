import { useMemo } from 'react';
import { useTransactionStore } from '../store/transactionStore';
import { calculateSummary } from '../utils/calculations';

export const useTransactions = () => {
  const {
    transactions,
    isLoading,
    filters,
    setFilters,
    resetFilters,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    openForm,
    closeForm,
    isFormOpen,
    editingTransaction,
  } = useTransactionStore();

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      // Type filter
      if (filters.type !== 'all' && t.type !== filters.type) {
        return false;
      }

      // Category filter
      if (filters.category !== 'all' && t.category !== filters.category) {
        return false;
      }

      // Search query (matches description or category)
      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.toLowerCase();
        const matchesDesc = (t.description || '').toLowerCase().includes(query);
        const matchesCat = (t.category || '').toLowerCase().includes(query);
        if (!matchesDesc && !matchesCat) return false;
      }

      // Date range filter
      if (filters.startDate && t.date < filters.startDate) {
        return false;
      }
      if (filters.endDate && t.date > filters.endDate) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'amount') {
        return filters.sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }
      // Default: sort by date
      const dateDiff = new Date(b.date).getTime() - new Date(a.date).getTime();
      return filters.sortOrder === 'asc' ? -dateDiff : dateDiff;
    });
  }, [transactions, filters]);

  const summary = useMemo(() => {
    return calculateSummary(filteredTransactions);
  }, [filteredTransactions]);

  const allSummary = useMemo(() => {
    return calculateSummary(transactions);
  }, [transactions]);

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  }, [transactions]);

  const hasActiveFilters = Boolean(
    filters.searchQuery ||
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.startDate ||
    filters.endDate
  );

  return {
    transactions,
    filteredTransactions,
    summary,
    allSummary,
    recentTransactions,
    filters,
    hasActiveFilters,
    isLoading,
    isFormOpen,
    editingTransaction,
    setFilters,
    resetFilters,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    openForm,
    closeForm,
  };
};

