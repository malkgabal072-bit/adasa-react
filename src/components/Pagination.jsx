export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  return (
    <div className="pager-wrap">
      <div className="pager">
        <button disabled={current === 1} onClick={() => onChange(current - 1)} aria-label="السابق">→</button>
        {pages.map((n) => (
          <button key={n} className={n === current ? "on" : ""} onClick={() => onChange(n)}>{n}</button>
        ))}
        <button disabled={current === total} onClick={() => onChange(current + 1)} aria-label="التالي">←</button>
      </div>
      <small className="mut">صفحة {current} من {total}</small>
    </div>
  );
}
