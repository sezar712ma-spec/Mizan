import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { colorOf, fmt } from "../constants";

export default function CategoryChart({ expenses }) {
  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const data = Object.entries(byCategory)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  if (data.length === 0) return null;

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <section className="card">
      <h2>التوزيع حسب الفئة</h2>
      <div className="chart-wrap">
        <div style={{ height: 180 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={84}
                paddingAngle={2}
                stroke="none"
              >
                {data.map((d) => (
                  <Cell key={d.name} fill={colorOf(d.name)} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="legend">
          {data.map((d) => (
            <li key={d.name}>
              <span className="dot" style={{ background: colorOf(d.name) }} />
              <span className="name">{d.name}</span>
              <span className="value">{fmt(d.value)}</span>
              <span className="pct">{Math.round((d.value / total) * 100)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}