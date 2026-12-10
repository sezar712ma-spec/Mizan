export const CATEGORIES = [
  { name: "طعام", color: "#F59E0B" },
  { name: "مواصلات", color: "#3B82F6" },
  { name: "فواتير", color: "#8B5CF6" },
  { name: "ترفيه", color: "#EC4899" },
  { name: "صحة", color: "#10B981" },
  { name: "أخرى", color: "#64748B" },
];

export const colorOf = (name) =>
  CATEGORIES.find((c) => c.name === name)?.color ?? "#64748B";

export const currentMonthKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

export const shiftMonth = (key, delta) => {
  const [y, m] = key.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

export const monthLabel = (key) => {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("ar-u-nu-latn", {
    month: "long",
    year: "numeric",
  });
};

export const fmt = (n) => n.toLocaleString("en-US");