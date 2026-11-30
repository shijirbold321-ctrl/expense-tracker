// Categories with an emoji and a color for the chart
export const CATEGORIES = {
  Food: { emoji: "🍜", color: "#f97316" },
  Transport: { emoji: "🚃", color: "#3b82f6" },
  Rent: { emoji: "🏠", color: "#8b5cf6" },
  Shopping: { emoji: "🛍️", color: "#ec4899" },
  Fun: { emoji: "🎮", color: "#14b8a6" },
  Other: { emoji: "📦", color: "#64748b" },
};

// Format a number as Japanese yen: 1200 -> "¥1,200"
export const formatYen = (n) =>
  new Intl.NumberFormat("ja-JP", { style: "currency", currency: "JPY" }).format(n);

// Today's date as "YYYY-MM-DD" (local time)
export const today = () => {
  const d = new Date();
  const pad = (x) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
