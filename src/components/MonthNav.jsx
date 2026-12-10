import { shiftMonth, monthLabel, currentMonthKey } from "../constants";

export default function MonthNav({ month, onChange }) {
  const isCurrent = month === currentMonthKey();

  return (
    <div className="month-nav">
      <button className="icon-btn" aria-label="الشهر السابق"
        onClick={() => onChange(shiftMonth(month, -1))}>›</button>
      <strong>{monthLabel(month)}</strong>
      <button className="icon-btn" aria-label="الشهر التالي" disabled={isCurrent}
        onClick={() => onChange(shiftMonth(month, 1))}>‹</button>
    </div>
  );
}