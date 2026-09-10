import { create } from 'zustand';
import { CurrencyCode, UserSettings } from '../types';
import { dbGetSettings, dbSaveSettings } from '../db/indexedDB';

interface SettingsState {
  settings: UserSettings;
  isLoading: boolean;
  init: () => Promise<void>;
  setCurrency: (currency: CurrencyCode) => Promise<void>;
  setTheme: (theme: 'light' | 'dark' | 'system') => Promise<void>;
}

const defaultSettings: UserSettings = {
  currency: 'USD',
  theme: 'light',
};

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: defaultSettings,
  isLoading: true,

  init: async () => {
    try {
      const saved = await dbGetSettings();
      const initial = saved || defaultSettings;
      set({ settings: initial, isLoading: false });

      // Apply initial theme
      const isDark =
        initial.theme === 'dark' ||
        (initial.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
      set({ settings: defaultSettings, isLoading: false });
    }
  },

  setCurrency: async (currency: CurrencyCode) => {
    const updated: UserSettings = { ...get().settings, currency };
    set({ settings: updated });
    await dbSaveSettings(updated);
  },

  setTheme: async (theme: 'light' | 'dark' | 'system') => {
    const updated: UserSettings = { ...get().settings, theme };
    set({ settings: updated });
    await dbSaveSettings(updated);

    const isDark =
      theme === 'dark' ||
      (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },
}));

