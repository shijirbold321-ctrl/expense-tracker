import { CATEGORIES, formatYen } from "../constants.js";

export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="card empty">
        <p>No expenses here yet. 🎉</p>
      </div>
    );
  }

  return (
    <ul className="card list">
      {expenses.map((e) => (
        <li key={e.id} className="list-item">
          <span className="item-icon" style={{ background: CATEGORIES[e.category]?.color }}>
            {CATEGORIES[e.category]?.emoji}
          </span>
          <div className="item-info">
            <strong>{e.title}</strong>
            <small>
              {e.category} · {e.date}
            </small>
          </div>
          <span className="item-amount">{formatYen(e.amount)}</span>
          <button className="delete" onClick={() => onDelete(e.id)} aria-label={`Delete ${e.title}`}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
