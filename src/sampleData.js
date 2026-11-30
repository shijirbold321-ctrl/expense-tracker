// Shown the first time the app opens, so it doesn't look empty
import { today } from "./constants.js";

const ym = today().slice(0, 7); // current "YYYY-MM" (local time)

export const SAMPLE_EXPENSES = [
  { id: "s1", title: "Monthly rent", amount: 65000, category: "Rent", date: `${ym}-01` },
  { id: "s2", title: "Suica top-up", amount: 5000, category: "Transport", date: `${ym}-02` },
  { id: "s3", title: "Groceries (Gyomu Super)", amount: 4280, category: "Food", date: `${ym}-03` },
  { id: "s4", title: "Ramen with friends", amount: 1350, category: "Food", date: `${ym}-05` },
  { id: "s5", title: "Uniqlo jacket", amount: 5990, category: "Shopping", date: `${ym}-06` },
  { id: "s6", title: "Karaoke", amount: 2200, category: "Fun", date: `${ym}-08` },
];
