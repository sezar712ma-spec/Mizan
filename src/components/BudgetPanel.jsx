import { CATEGORIES, colorOf, fmt } from "../constants";

export default function BudgetPanel({ settings, onChange, expenses }) {
  const spentBy = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const setIncome = (v) => onChange({ ...settings, income: Number(v) || 0 });
  const setBudget = (name, v) =>
    onChange({ ...settings, budgets: { ...settings.budgets, [name]: Number(v) || 0 } });

  return (
    <section className="card">
      <h2>الدخل والميزانية</h2>
      <div className="field">
        <label htmlFor="income">الدخل الشهري</label>
        <input id="income" type="number" min="0" placeholder="0"
          value={settings.income || ""} onChange={(e) => setIncome(e.target.value)} />
      </div>

      <ul className="budgets">
        {CATEGORIES.map((c) => {
          const budget = settings.budgets[c.name] || 0;
          const spent = spentBy[c.name] || 0;
          const over = budget > 0 && spent > budget;
          const pct = budget > 0 ? Math.min(100, (spent / budget) * 100) : 0;

          return (
            <li key={c.name} className="budget">
              <div className="budget-top">
                <span className="dot" style={{ background: colorOf(c.name) }} />
                <span className="name">{c.name}</span>
                <input type="number" min="0" placeholder="الحد"
                  aria-label={`ميزانية ${c.name}`}
                  value={budget || ""}
                  onChange={(e) => setBudget(c.name, e.target.value)} />
              </div>
              {budget > 0 && (
                <>
                  <div className="bar">
                    <span className={over ? "over" : ""}
                      style={{ width: `${pct}%`, background: over ? undefined : colorOf(c.name) }} />
                  </div>
                  <div className="budget-note">
                    {over
                      ? `تجاوزت الميزانية بمقدار ${fmt(spent - budget)}`
                      : `صرفت ${fmt(spent)} من ${fmt(budget)}`}
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}