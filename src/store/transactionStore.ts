import { create } from 'zustand';
import { Transaction, FilterOptions, TransactionType } from '../types';
import {
  dbGetAllTransactions,
  dbAddTransaction,
  dbDeleteTransaction,
  seedDatabaseIfEmpty,
} from '../db/indexedDB';

const defaultFilters: FilterOptions = {
  searchQuery: '',
  type: 'all',
  category: 'all',
  startDate: '',
  endDate: '',
  sortBy: 'date',
  sortOrder: 'desc',
};

interface TransactionState {
  transactions: Transaction[];
  isLoading: boolean;
  filters: FilterOptions;
  isFormOpen: boolean;
  editingTransaction: Transaction | null;

  init: () => Promise<void>;
  addTransaction: (data: Omit<Transaction, 'id' | 'createdAt'>) => Promise<void>;
  updateTransaction: (transaction: Transaction) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  setFilters: (filters: Partial<FilterOptions>) => void;
  resetFilters: () => void;
  openForm: (transaction?: Transaction) => void;
  closeForm: () => void;
  refreshTransactions: () => Promise<void>;
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  isLoading: true,
  filters: defaultFilters,
  isFormOpen: false,
  editingTransaction: null,

  init: async () => {
    set({ isLoading: true });
    try {
      await seedDatabaseIfEmpty();
      const items = await dbGetAllTransactions();
      set({ transactions: items, isLoading: false });
    } catch (error) {
      console.error('Failed to initialize transactions store:', error);
      set({ isLoading: false });
    }
  },

  addTransaction: async (data) => {
    const newTx: Transaction = {
      ...data,
      id: `tx_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: Date.now(),
    };

    await dbAddTransaction(newTx);
    set((state) => ({
      transactions: [newTx, ...state.transactions],
      isFormOpen: false,
      editingTransaction: null,
    }));
  },

  updateTransaction: async (updated) => {
    await dbAddTransaction(updated);
    set((state) => ({
      transactions: state.transactions.map((t) => (t.id === updated.id ? updated : t)),
      isFormOpen: false,
      editingTransaction: null,
    }));
  },

  deleteTransaction: async (id: string) => {
    await dbDeleteTransaction(id);
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    }));
  },

  setFilters: (newFilters) => {
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    }));
  },

  resetFilters: () => {
    set({ filters: defaultFilters });
  },

  openForm: (transaction?: Transaction) => {
    set({
      isFormOpen: true,
      editingTransaction: transaction || null,
    });
  },

  closeForm: () => {
    set({
      isFormOpen: false,
      editingTransaction: null,
    });
  },

  refreshTransactions: async () => {
    const items = await dbGetAllTransactions();
    set({ transactions: items });
  },
}));

