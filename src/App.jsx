import { useState } from "react";
import Login from "./components/Login";
import useLocalStorage from "./hooks/useLocalStorage";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import CategoryChart from "./components/CategoryChart";
import TrendChart from "./components/TrendChart";
import MonthNav from "./components/MonthNav";
import BudgetPanel from "./components/BudgetPanel";
import { currentMonthKey } from "./constants";
const DEFAULT_SETTINGS = { income: 0, budgets: {} };

export default function App() {
  const [expenses, setExpenses] = useLocalStorage("expenses", []);
  const [settings, setSettings] = useLocalStorage("settings", DEFAULT_SETTINGS);
  const [month, setMonth] = useState(currentMonthKey());
  const [editing, setEditing] = useState(null);
const [user, setUser] = useState(() => {
  const saved = localStorage.getItem("mizan_user");
  return saved ? JSON.parse(saved) : null;
});

const handleLogin = (userData) => {
  localStorage.setItem("mizan_user", JSON.stringify(userData));
  setUser(userData);
};

const handleLogout = () => {
  localStorage.removeItem("mizan_user");
  setUser(null);
};

if (!user) {
  return <Login onLogin={handleLogin} />;
}
  const monthExpenses = expenses
    .filter((e) => e.date.startsWith(month))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

  const saveExpense = (data) => {
    if (editing) {
      setExpenses(expenses.map((e) => (e.id === editing.id ? { ...e, ...data } : e)));
      setEditing(null);
    } else {
      setExpenses([{ id: Date.now(), ...data }, ...expenses]);
    }
  };

  const startEdit = (expense) => {
    setEditing(expense);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
    if (editing?.id === id) setEditing(null);
  };

  const exportCsv = () => {
    const rows = [
      ["التاريخ", "الفئة", "المبلغ", "ملاحظة"],
      ...expenses.map((e) => [
        e.date, e.category, e.amount, `"${(e.note || "").replace(/"/g, '""')}"`,
      ]),
    ];
    const csv = "\uFEFF" + rows.map((r) => r.join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "mizan-expenses.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="app">
      <header className="app-top">
        <div className="header">
         <div className="site-brand">
  <img
    src="/icon-192.png"
    alt="ميزان"
    className="site-logo"
    style={{
      width: "72px",
      height: "72px",
      minWidth: "72px",
      minHeight: "72px",
      borderRadius: "14px",
      objectFit: "cover",
    }}
  />
  <h1>ميزان</h1>
</div>
          <p>تابع مصاريفك وخلك دايماً متوازن</p>
        </div>
        <button className="btn-ghost" onClick={exportCsv}>تصدير إلى Excel</button>
      </header>

      <MonthNav month={month} onChange={setMonth} />
      <Summary expenses={monthExpenses} income={settings.income} month={month} />

      <div className="columns">
        <div className="side">
          <ExpenseForm
            key={editing?.id ?? "new"}
            editing={editing}
            onSave={saveExpense}
            onCancel={() => setEditing(null)}
          />
          <BudgetPanel settings={settings} onChange={setSettings} expenses={monthExpenses} />
        </div>
        <div className="main-col">
          <CategoryChart expenses={monthExpenses} />
          <TrendChart expenses={expenses} month={month} />
          <ExpenseList
            expenses={monthExpenses}
            onDelete={deleteExpense}
            onEdit={startEdit}
            editingId={editing?.id}
          />
        </div>
      </div>
    </main>
  );
}