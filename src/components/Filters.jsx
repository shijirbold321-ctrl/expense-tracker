import { CATEGORIES } from "../constants.js";

export default function Filters({ month, onMonthChange, category, onCategoryChange }) {
  return (
    <div className="card filters">
      <label>
        Month
        <input type="month" value={month} onChange={(e) => onMonthChange(e.target.value)} />
      </label>
      <label>
        Category
        <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
          <option value="All">All</option>
          {Object.entries(CATEGORIES).map(([name, { emoji }]) => (
            <option key={name} value={name}>
              {emoji} {name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
