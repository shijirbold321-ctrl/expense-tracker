import { formatYen } from "../constants.js";

export default function Summary({ expenses, budget, onBudgetChange }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - total;
  const percent = budget > 0 ? Math.min((total / budget) * 100, 100) : 0;
  const overBudget = remaining < 0;

  return (
    <section className="summary">
      <div className="stat card">
        <span className="stat-label">Spent this month</span>
        <span className="stat-value">{formatYen(total)}</span>
      </div>

      <div className="stat card">
        <span className="stat-label">Monthly budget</span>
        <input
          className="budget-input"
          type="number"
          min="0"
          value={budget}
          onChange={(e) => onBudgetChange(Number(e.target.value))}
          aria-label="Monthly budget"
        />
      </div>

      <div className={`stat card ${overBudget ? "danger" : ""}`}>
        <span className="stat-label">{overBudget ? "Over budget" : "Remaining"}</span>
        <span className="stat-value">{formatYen(Math.abs(remaining))}</span>
        <div className="progress">
          <div className="progress-bar" style={{ width: `${percent}%` }} />
        </div>
      </div>
    </section>
  );
}
