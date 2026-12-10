import { useState } from "react";
import { CATEGORIES } from "../constants";

const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default function ExpenseForm({ editing, onSave, onCancel }) {
  const [amount, setAmount] = useState(editing ? String(editing.amount) : "");
  const [category, setCategory] = useState(editing?.category ?? CATEGORIES[0].name);
  const [date, setDate] = useState(editing?.date ?? todayStr());
  const [note, setNote] = useState(editing?.note ?? "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;
    onSave({ amount: Number(amount), category, date, note });
    if (!editing) {
      setAmount("");
      setNote("");
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <div className="form-head">
        <h2>{editing ? "تعديل المصروف" : "إضافة مصروف"}</h2>
        {editing && (
          <button type="button" className="btn-ghost" onClick={onCancel}>
            إلغاء
          </button>
        )}
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="amount">المبلغ</label>
          <input id="amount" type="number" min="0" placeholder="0" value={amount}
            onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="category">الفئة</label>
          <select id="category" value={category}
            onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="row">
        <div className="field">
          <label htmlFor="date">التاريخ</label>
          <input id="date" type="date" value={date}
            onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="note">ملاحظة (اختياري)</label>
          <input id="note" value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
      </div>

      <button className="btn" type="submit">
        {editing ? "حفظ التعديل" : "حفظ المصروف"}
      </button>
    </form>
  );
}