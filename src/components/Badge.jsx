export default function Badge({ badge, earned }) {
  return (
    <div className={`badge ${earned ? 'badge-earned' : 'badge-locked'}`}>
      <span className="badge-icon">{badge.icon}</span>
      <span className="badge-label">{badge.label}</span>
    </div>
  );
}
