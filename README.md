# 💴 Expense Tracker (React)

A clean, responsive expense tracker built with React and Vite.

**Live demo:** https://expense-tracker-dymp.vercel.app

## Features
- Add and delete expenses (title, amount, category, date)
- Monthly budget with progress bar and over-budget warning
- Filter by month and category
- Spending-by-category bar chart (no chart library)
- Data saved in the browser with `localStorage` (custom `useLocalStorage` hook)
- Form validation
- Responsive layout for mobile and desktop

## Tech stack
- React 18 (hooks: `useState`, `useEffect`, `useMemo`, custom hook)
- Vite
- Plain CSS (Grid, Flexbox, CSS variables)

## Project structure
```
src/
├── App.jsx              # state + layout
├── components/
│   ├── ExpenseForm.jsx  # add new expense
│   ├── ExpenseList.jsx  # list + delete
│   ├── Summary.jsx      # total, budget, remaining
│   ├── CategoryChart.jsx
│   └── Filters.jsx
├── hooks/useLocalStorage.js
├── constants.js         # categories, yen formatter
└── sampleData.js
```

## Run locally
```bash
npm install
npm run dev
```
