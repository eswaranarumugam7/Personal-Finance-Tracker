# 💰 FinTrack — Personal Finance Tracker

A modern, responsive, and privacy-focused Personal Finance Tracker built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Zustand**. FinTrack runs entirely on the client side using **IndexedDB** for fast, offline-first data persistence—no backend, no trackers, and no subscriptions required.

Styled with elegant **Claude-inspired typography** (refined editorial serif headings paired with clean geometric UI sans) and packed with interactive financial visualizations powered by **Recharts**.

---

## ✨ Features

- **🔒 Offline-First & 100% Private**: All transactions, budgets, and preferences are saved locally in your browser's **IndexedDB**. Your financial data never leaves your device.
- **📊 Interactive Visualizations (Recharts)**:
  - **Income vs. Expense Bar Chart**: Compare monthly cash flow side-by-side.
  - **Expense Category Donut Chart**: Understand where your money goes with category breakdowns and tooltips.
  - **Cumulative Net Savings Trend**: An area chart tracking your financial trajectory over time.
- **🎯 Smart Monthly Budgets**:
  - Set category-specific monthly spending caps (Groceries, Housing, Dining, etc.).
  - Color-coded progress indicators:
    - 🟢 **On Track** (< 75%)
    - 🟡 **Near Limit** (75% – 100%)
    - 🔴 **Exceeded** (> 100% with overspent amount highlights)
  - Overall monthly budget utilization gauge.
- **💸 Complete Transaction Ledger**:
  - Record **Income** and **Expenses** with amount, category, date, and notes.
  - Real-time **search** across descriptions and categories.
  - Granular **filtering** by transaction type (Income/Expense/All), category, and custom date ranges.
  - **Sorting** by date (newest/oldest) or amount (highest/lowest).
  - Inline edit and delete capabilities.
- **🌐 Multi-Currency Support**:
  - Switch on the fly between **USD ($)**, **EUR (€)**, **GBP (£)**, **INR (₹)**, **CAD (CA$)**, **AUD (AU$)**, and **JPY (¥)** with instant UI formatting.
- **🌓 Dark & Light Mode**:
  - Seamless toggle with high-contrast, eye-friendly palettes for both themes.
- **📁 Full Data Portability**:
  - **CSV Export**: Export your filtered or complete transaction history into spreadsheets (Excel, Google Sheets).
  - **JSON Backup & Restore**: Export full snapshots including budgets and user settings to safely transfer data between devices.
  - **One-Click Demo Seeder**: Populate realistic sample data to immediately explore all charts and features.

---

## 🏗️ Project Architecture

```
src/
├── components/
│   ├── forms/
│   │   ├── TransactionForm.tsx      # Add & edit income/expense modal
│   │   └── BudgetForm.tsx           # Category budget limit configuration
│   ├── charts/
│   │   ├── ExpensePieChart.tsx      # Donut pie chart for expense categories
│   │   ├── IncomeVsExpenseBar.tsx   # Monthly cash flow comparison bar chart
│   │   └── MonthlyTrendLine.tsx     # Cumulative net balance area chart
│   ├── layout/
│   │   ├── Navbar.tsx               # Header with currency switch, theme toggle & quick add
│   │   ├── Sidebar.tsx              # Sidebar navigation with offline readiness badge
│   │   └── Layout.tsx               # Responsive layout shell & global modals
│   ├── TransactionList.tsx          # Transaction list with empty state handling
│   ├── TransactionItem.tsx          # Individual transaction row with category badge & actions
│   ├── BudgetCard.tsx               # Progress card tracking category spend vs limit
│   ├── SummaryCards.tsx             # Balance, Income, Expense, and Savings Rate metric widgets
│   └── FilterBar.tsx                # Search, type, category, date range, and sort controls
├── pages/
│   ├── Dashboard.tsx                # Overview: metric cards, charts, budgets snapshot, recent list
│   ├── Transactions.tsx             # Full transaction ledger with filtering and CSV export
│   ├── Budgets.tsx                  # Monthly budget manager with overall utilization bar
│   ├── Reports.tsx                  # In-depth financial analytics, trend line & category breakdown
│   └── Settings.tsx                 # Currency switch, Dark/Light mode, JSON backup/restore, reset
├── store/
│   ├── transactionStore.ts          # Zustand store for transactions, filters & modals
│   ├── budgetStore.ts               # Zustand store for category monthly budgets
│   └── settingsStore.ts             # Zustand store for currency and theme preferences
├── db/
│   └── indexedDB.ts                 # IndexedDB database service & sample data seeder
├── types/
│   └── index.ts                     # TypeScript definitions for entities, filters & summaries
├── utils/
│   ├── formatters.ts                # Currency, date, and percentage formatters
│   ├── calculations.ts              # Aggregate summaries, monthly buckets & trend aggregators
│   └── exportCSV.ts                 # CSV download and JSON backup export/import helpers
├── constants/
│   └── categories.ts                # Expense & Income categories with color tokens and icons
├── hooks/
│   └── useTransactions.ts           # Custom hook for filtered data, summaries & handlers
├── App.tsx                          # App root initializing stores and page routing
├── main.tsx                         # React 18 DOM mount point
└── index.css                        # Tailwind CSS layer & custom typography rules
```

---

## 🛠️ Tech Stack

| Technology | Role |
|---|---|
| **React 18** | User Interface library |
| **TypeScript** | Static typing & developer ergonomics |
| **Vite** | Blazing-fast frontend build tooling |
| **Tailwind CSS** | Utility-first styling with custom dark theme & Claude-like typography |
| **Zustand** | Lightweight, reactive state management |
| **Recharts** | Declarative, responsive SVG charting library |
| **Lucide React** | Consistent, crisp iconography |
| **IndexedDB** | Native browser database for client-side storage |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)

### 1. Clone the repository
```bash
git clone https://github.com/<YOUR_USERNAME>/personal-finance-tracker.git
cd "Personal Finance Tracker"
```

### 2. Install dependencies
```bash
npm install
```
*(On Windows PowerShell, use `npm.cmd install` if script execution is restricted)*

### 3. Start development server
```bash
npm run dev
```

Open your browser and visit:
```
http://localhost:5173
```

### 4. Build for production
```bash
npm run build
```
This performs TypeScript type verification (`tsc -b`) and generates optimized production assets in the `dist/` directory.

---

## 📖 Usage Guide

1. **First Launch**: FinTrack automatically detects if your local database is empty and loads realistic sample data so you can immediately explore the charts and reports.
2. **Add Transactions**: Click the **"+ Add Transaction"** button in the header or dashboard. Choose **Income** or **Expense**, enter the amount, select a category, pick a date, and add an optional description.
3. **Set Budgets**: Navigate to the **Budgets** tab, click **"Set Category Budget"**, select an expense category (e.g. *Groceries*), and enter your monthly limit.
4. **Export Your Records**:
   - Go to the **Transactions** tab and click **"Export CSV"** to save your current view as a `.csv` file.
   - Go to the **Settings** tab and click **"Export Backup JSON"** to save a full backup of all transactions, budgets, and preferences.
5. **Change Currency or Theme**: Use the quick dropdown in the header to switch currencies (`$`, `€`, `£`, `₹`, etc.) or click the moon/sun icon to toggle dark mode.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

