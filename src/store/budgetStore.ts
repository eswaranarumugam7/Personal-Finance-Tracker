import { create } from 'zustand';
import { Budget } from '../types';
import { dbGetAllBudgets, dbSaveBudget, dbDeleteBudget } from '../db/indexedDB';

interface BudgetState {
  budgets: Budget[];
  isLoading: boolean;
  isBudgetFormOpen: boolean;
  editingBudget: Budget | null;

  init: () => Promise<void>;
  saveBudget: (budget: Omit<Budget, 'id'> & { id?: string }) => Promise<void>;
  deleteBudget: (id: string) => Promise<void>;
  openBudgetForm: (budget?: Budget) => void;
  closeBudgetForm: () => void;
  refreshBudgets: () => Promise<void>;
}

export const useBudgetStore = create<BudgetState>((set) => ({
  budgets: [],
  isLoading: true,
  isBudgetFormOpen: false,
  editingBudget: null,

  init: async () => {
    set({ isLoading: true });
    try {
      const items = await dbGetAllBudgets();
      set({ budgets: items, isLoading: false });
    } catch (error) {
      console.error('Failed to load budgets:', error);
      set({ isLoading: false });
    }
  },

  saveBudget: async (data) => {
    const budgetToSave: Budget = {
      id: data.id || `b_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      category: data.category,
      monthlyLimit: Number(data.monthlyLimit),
      period: data.period,
    };

    await dbSaveBudget(budgetToSave);
    set((state) => {
      const exists = state.budgets.some((b) => b.id === budgetToSave.id);
      const updated = exists
        ? state.budgets.map((b) => (b.id === budgetToSave.id ? budgetToSave : b))
        : [...state.budgets, budgetToSave];
      return {
        budgets: updated,
        isBudgetFormOpen: false,
        editingBudget: null,
      };
    });
  },

  deleteBudget: async (id: string) => {
    await dbDeleteBudget(id);
    set((state) => ({
      budgets: state.budgets.filter((b) => b.id !== id),
    }));
  },

  openBudgetForm: (budget?: Budget) => {
    set({
      isBudgetFormOpen: true,
      editingBudget: budget || null,
    });
  },

  closeBudgetForm: () => {
    set({
      isBudgetFormOpen: false,
      editingBudget: null,
    });
  },

  refreshBudgets: async () => {
    const items = await dbGetAllBudgets();
    set({ budgets: items });
  },
}));

