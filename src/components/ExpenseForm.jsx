import { useState } from "react";
import { CATEGORIES, today } from "../constants.js";

const EMPTY_FORM = { title: "", amount: "", category: "Food", date: today() };

export default function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  // One handler for every input, using the input's "name"
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = Number(form.amount);

    if (!form.title.trim()) return setError("Please enter a title.");
    if (!amount || amount <= 0) return setError("Amount must be greater than 0.");

    onAdd({
      id: crypto.randomUUID(),
      title: form.title.trim(),
      amount,
      category: form.category,
      date: form.date,
    });
    setForm({ ...EMPTY_FORM, category: form.category, date: form.date });
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Add expense</h2>

      <label>
        Title
        <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Lunch" />
      </label>

      <div className="form-row">
        <label>
          Amount (¥)
          <input
            name="amount"
            type="number"
            min="1"
            value={form.amount}
            onChange={handleChange}
            placeholder="1000"
          />
        </label>
        <label>
          Date
          <input name="date" type="date" value={form.date} onChange={handleChange} />
        </label>
      </div>

      <label>
        Category
        <select name="category" value={form.category} onChange={handleChange}>
          {Object.entries(CATEGORIES).map(([name, { emoji }]) => (
            <option key={name} value={name}>
              {emoji} {name}
            </option>
          ))}
        </select>
      </label>

      {error && <p className="error">{error}</p>}
      <button type="submit" className="btn">+ Add expense</button>
    </form>
  );
}
