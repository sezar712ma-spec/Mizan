import { fmt, monthLabel } from "../constants";

export default function Summary({ expenses, income, month }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = income - total;
  const pct = income > 0 ? Math.min(100, Math.round((total / income) * 100)) : 0;

  return (
    <section className="hero">
      <p className="hero-label">مصاريف {monthLabel(month)}</p>
      <p className="hero-total">{fmt(total)}</p>
      {income > 0 ? (
        <>
          <div className="bar hero-bar"><span style={{ width: `${pct}%` }} /></div>
          <p className="hero-meta">
            {remaining >= 0
              ? `المتبقي ${fmt(remaining)} من ${fmt(income)}`
              : `تجاوزت دخلك بمقدار ${fmt(-remaining)}`}
          </p>
        </>
      ) : (
        <p className="hero-meta">
          {expenses.length} عملية هذا الشهر. أضف دخلك الشهري لتعرف كم باقي لك.
        </p>
      )}
    </section>
  );
}