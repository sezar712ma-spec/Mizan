import { BarChart, Bar, XAxis, Tooltip, Cell, ResponsiveContainer } from "recharts";
import { shiftMonth, fmt } from "../constants";

const shortMonth = (key) => {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("ar-u-nu-latn", { month: "short" });
};

export default function TrendChart({ expenses, month }) {
  const keys = [5, 4, 3, 2, 1, 0].map((i) => shiftMonth(month, -i));

  const data = keys.map((key) => ({
    key,
    label: shortMonth(key),
    total: expenses
      .filter((e) => e.date.startsWith(key))
      .reduce((sum, e) => sum + e.amount, 0),
  }));

  if (data.every((d) => d.total === 0)) return null;

  return (
    <section className="card">
      <h2>آخر 6 شهور</h2>
      <div style={{ height: 200 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
            <XAxis
              dataKey="label"
              reversed
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--muted)", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: "transparent" }}
              formatter={(v) => [fmt(v), "المصاريف"]}
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--line)",
                borderRadius: 10,
                color: "var(--text)",
              }}
            />
            <Bar dataKey="total" radius={[6, 6, 0, 0]}>
              {data.map((d) => (
                <Cell
                  key={d.key}
                  fill={d.key === month ? "var(--accent)" : "var(--line)"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}