import { Transaction, Budget, UserSettings } from '../types';

const DB_NAME = 'PersonalFinanceTrackerDB';
const DB_VERSION = 1;

export const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB not supported in this browser.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains('transactions')) {
        const txStore = db.createObjectStore('transactions', { keyPath: 'id' });
        txStore.createIndex('date', 'date', { unique: false });
        txStore.createIndex('type', 'type', { unique: false });
        txStore.createIndex('category', 'category', { unique: false });
      }
      if (!db.objectStoreNames.contains('budgets')) {
        db.createObjectStore('budgets', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

// Transactions CRUD
export const dbGetAllTransactions = async (): Promise<Transaction[]> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('transactions', 'readonly');
    const store = tx.objectStore('transactions');
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
};

export const dbAddTransaction = async (transaction: Transaction): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('transactions', 'readwrite');
    const store = tx.objectStore('transactions');
    const req = store.put(transaction);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
};

export const dbDeleteTransaction = async (id: string): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('transactions', 'readwrite');
    const store = tx.objectStore('transactions');
    const req = store.delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
};

export const dbClearTransactions = async (): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('transactions', 'readwrite');
    const store = tx.objectStore('transactions');
    const req = store.clear();
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
};

// Budgets CRUD
export const dbGetAllBudgets = async (): Promise<Budget[]> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('budgets', 'readonly');
    const store = tx.objectStore('budgets');
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
};

export const dbSaveBudget = async (budget: Budget): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('budgets', 'readwrite');
    const store = tx.objectStore('budgets');
    const req = store.put(budget);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
};

export const dbDeleteBudget = async (id: string): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('budgets', 'readwrite');
    const store = tx.objectStore('budgets');
    const req = store.delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
};

// Settings
export const dbGetSettings = async (): Promise<UserSettings | null> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('settings', 'readonly');
    const store = tx.objectStore('settings');
    const req = store.get('user_preferences');
    req.onsuccess = () => resolve(req.result ? req.result.data : null);
    req.onerror = () => reject(req.error);
  });
};

export const dbSaveSettings = async (settings: UserSettings): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('settings', 'readwrite');
    const store = tx.objectStore('settings');
    const req = store.put({ key: 'user_preferences', data: settings });
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
};

// Demo Data Seeder
export const getSampleTransactions = (): Transaction[] => {
  const now = new Date();
  const formatOffsetDate = (daysAgo: number) => {
    const d = new Date();
    d.setDate(now.getDate() - daysAgo);
    return d.toISOString().split('T')[0];
  };

  return [
    {
      id: 'demo-1',
      type: 'income',
      amount: 4500,
      category: 'Salary',
      date: formatOffsetDate(1),
      description: 'Monthly Tech Lead Salary',
      createdAt: Date.now() - 86400000 * 1,
    },
    {
      id: 'demo-2',
      type: 'income',
      amount: 850,
      category: 'Freelance & Side Gig',
      date: formatOffsetDate(4),
      description: 'Web Development Project Deliverable',
      createdAt: Date.now() - 86400000 * 4,
    },
    {
      id: 'demo-3',
      type: 'expense',
      amount: 1400,
      category: 'Housing & Rent',
      date: formatOffsetDate(2),
      description: 'Apartment Monthly Rent',
      createdAt: Date.now() - 86400000 * 2,
    },
    {
      id: 'demo-4',
      type: 'expense',
      amount: 125.5,
      category: 'Groceries',
      date: formatOffsetDate(3),
      description: 'Weekly Supermarket run (Fresh produce & dairy)',
      createdAt: Date.now() - 86400000 * 3,
    },
    {
      id: 'demo-5',
      type: 'expense',
      amount: 68.2,
      category: 'Food & Dining',
      date: formatOffsetDate(5),
      description: 'Dinner with colleagues at Italian Bistro',
      createdAt: Date.now() - 86400000 * 5,
    },
    {
      id: 'demo-6',
      type: 'expense',
      amount: 145,
      category: 'Utilities & Bills',
      date: formatOffsetDate(7),
      description: 'High-speed Fiber Internet & Electricity',
      createdAt: Date.now() - 86400000 * 7,
    },
    {
      id: 'demo-7',
      type: 'expense',
      amount: 55,
      category: 'Transportation',
      date: formatOffsetDate(9),
      description: 'Subway Pass & Fuel recharge',
      createdAt: Date.now() - 86400000 * 9,
    },
    {
      id: 'demo-8',
      type: 'expense',
      amount: 89.99,
      category: 'Shopping',
      date: formatOffsetDate(12),
      description: 'Ergonomic mouse and keyboard wrist rest',
      createdAt: Date.now() - 86400000 * 12,
    },
    {
      id: 'demo-9',
      type: 'income',
      amount: 180,
      category: 'Investments & Dividends',
      date: formatOffsetDate(15),
      description: 'Quarterly S&P ETF Dividend Payout',
      createdAt: Date.now() - 86400000 * 15,
    },
    {
      id: 'demo-10',
      type: 'expense',
      amount: 42,
      category: 'Entertainment',
      date: formatOffsetDate(18),
      description: 'Cinema tickets & streaming subscription',
      createdAt: Date.now() - 86400000 * 18,
    },
    {
      id: 'demo-11',
      type: 'expense',
      amount: 95,
      category: 'Healthcare',
      date: formatOffsetDate(21),
      description: 'Routine dental checkup & vitamins',
      createdAt: Date.now() - 86400000 * 21,
    },
    {
      id: 'demo-12',
      type: 'expense',
      amount: 110,
      category: 'Groceries',
      date: formatOffsetDate(24),
      description: 'Wholesale organic bulk groceries',
      createdAt: Date.now() - 86400000 * 24,
    },
  ];
};

export const getSampleBudgets = (): Budget[] => [
  { id: 'b-1', category: 'Food & Dining', monthlyLimit: 300 },
  { id: 'b-2', category: 'Groceries', monthlyLimit: 450 },
  { id: 'b-3', category: 'Housing & Rent', monthlyLimit: 1500 },
  { id: 'b-4', category: 'Shopping', monthlyLimit: 250 },
  { id: 'b-5', category: 'Transportation', monthlyLimit: 180 },
  { id: 'b-6', category: 'Entertainment', monthlyLimit: 120 },
  { id: 'b-7', category: 'Utilities & Bills', monthlyLimit: 200 },
];

export const seedDatabaseIfEmpty = async (): Promise<boolean> => {
  const existing = await dbGetAllTransactions();
  if (existing.length === 0) {
    const samples = getSampleTransactions();
    for (const item of samples) {
      await dbAddTransaction(item);
    }
    const sampleBudgets = getSampleBudgets();
    for (const b of sampleBudgets) {
      await dbSaveBudget(b);
    }
    await dbSaveSettings({
      currency: 'USD',
      theme: 'light',
    });
    return true;
  }
  return false;
};

export const resetAllData = async (): Promise<void> => {
  const db = await openDB();
  const tx = db.transaction(['transactions', 'budgets'], 'readwrite');
  tx.objectStore('transactions').clear();
  tx.objectStore('budgets').clear();
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
};

