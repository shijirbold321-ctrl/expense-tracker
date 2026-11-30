import { useMemo, useState } from "react";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import Summary from "./components/Summary.jsx";
import CategoryChart from "./components/CategoryChart.jsx";
import Filters from "./components/Filters.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { SAMPLE_EXPENSES } from "./sampleData.js";
import { today } from "./constants.js";

export default function App() {
  // All expenses (saved in localStorage)
  const [expenses, setExpenses] = useLocalStorage("expenses", SAMPLE_EXPENSES);
  const [budget, setBudget] = useLocalStorage("budget", 120000);

  // Filters
  const [month, setMonth] = useState(today().slice(0, 7));
  const [category, setCategory] = useState("All");

  const addExpense = (expense) => setExpenses((prev) => [expense, ...prev]);
  const deleteExpense = (id) => setExpenses((prev) => prev.filter((e) => e.id !== id));

  // Expenses in the selected month (used for the summary + chart)
  const monthExpenses = useMemo(
    () => expenses.filter((e) => e.date.startsWith(month)),
    [expenses, month]
  );

  // Month + category filter (used for the list)
  const visibleExpenses = useMemo(
    () =>
      monthExpenses
        .filter((e) => category === "All" || e.category === category)
        .sort((a, b) => b.date.localeCompare(a.date)),
    [monthExpenses, category]
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>💴 Expense Tracker</h1>
        <p>Track your spending and stay within your monthly budget.</p>
      </header>

      <Summary expenses={monthExpenses} budget={budget} onBudgetChange={setBudget} />

      <div className="layout">
        <div className="column">
          <ExpenseForm onAdd={addExpense} />
          <CategoryChart expenses={monthExpenses} />
        </div>

        <div className="column">
          <Filters
            month={month}
            onMonthChange={setMonth}
            category={category}
            onCategoryChange={setCategory}
          />
          <ExpenseList expenses={visibleExpenses} onDelete={deleteExpense} />
        </div>
      </div>

      <footer className="app-footer">Built with React + Vite · Data is saved in your browser</footer>
    </div>
  );
}
