export default function ProgressBar({ value, max = 100, label }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="progress-bar-wrapper">
      {label && <span className="progress-label">{label}</span>}
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="progress-pct">{Math.round(pct)}%</span>
    </div>
  );
}
