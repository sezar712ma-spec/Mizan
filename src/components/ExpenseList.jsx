import { useState } from "react";
import { CATEGORIES, colorOf, fmt } from "../constants";

export default function ExpenseList({ expenses, onDelete, onEdit, editingId }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");

  const q = query.trim();
  const shown = expenses.filter(
    (e) =>
      (cat === "all" || e.category === cat) &&
      (!q ||
        (e.note || "").includes(q) ||
        e.category.includes(q) ||
        String(e.amount).includes(q))
  );

  return (
    <section className="card">
      <h2>مصاريف الشهر</h2>

      {expenses.length > 0 && (
        <div className="list-tools">
          <input
            type="search"
            placeholder="ابحث في الملاحظات أو المبلغ"
            aria-label="بحث"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select aria-label="فلترة حسب الفئة" value={cat}
            onChange={(e) => setCat(e.target.value)}>
            <option value="all">كل الفئات</option>
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      )}

      {expenses.length === 0 ? (
        <p className="empty">ما في مصاريف بهذا الشهر. أضف أول مصروف من النموذج.</p>
      ) : shown.length === 0 ? (
        <p className="empty">ما في نتائج تطابق بحثك.</p>
      ) : (
        <ul className="list">
          {shown.map((e) => (
            <li className={`item ${e.id === editingId ? "editing" : ""}`} key={e.id}>
              <span className="dot" style={{ background: colorOf(e.category) }} />
              <div className="item-main">
                <div className="item-title">{e.note || e.category}</div>
                <div className="item-sub">{e.category} · {e.date}</div>
              </div>
              <span className="item-amount">{fmt(e.amount)}</span>
              <div className="item-actions">
                <button className="icon-btn edit" aria-label="تعديل المصروف"
                  onClick={() => onEdit(e)}>✎</button>
                <button className="icon-btn" aria-label="حذف المصروف"
                  onClick={() => onDelete(e.id)}>×</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}