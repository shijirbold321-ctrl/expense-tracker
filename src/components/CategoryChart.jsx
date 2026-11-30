import { CATEGORIES, formatYen } from "../constants.js";

// A simple horizontal bar chart made with plain divs (no chart library)
export default function CategoryChart({ expenses }) {
  const totals = Object.keys(CATEGORIES)
    .map((name) => ({
      name,
      total: expenses.filter((e) => e.category === name).reduce((s, e) => s + e.amount, 0),
    }))
    .filter((c) => c.total > 0)
    .sort((a, b) => b.total - a.total);

  const max = Math.max(...totals.map((c) => c.total), 1);

  return (
    <div className="card">
      <h2>By category</h2>
      {totals.length === 0 && <p className="muted">Nothing to show for this month.</p>}
      <div className="chart">
        {totals.map((c) => (
          <div key={c.name} className="chart-row">
            <span className="chart-label">
              {CATEGORIES[c.name].emoji} {c.name}
            </span>
            <div className="chart-track">
              <div
                className="chart-bar"
                style={{ width: `${(c.total / max) * 100}%`, background: CATEGORIES[c.name].color }}
              />
            </div>
            <span className="chart-value">{formatYen(c.total)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
