import { useUser } from '../context/UserContext';
import { useProgress } from '../hooks/useProgress';
import { useStreak } from '../hooks/useStreak';
import { BADGES } from '../data/alphabet';
import ProgressBar from '../components/ProgressBar';
import Badge from '../components/Badge';

export default function Progress() {
  const { xp, currentLevel, nextLevel, earnedBadges } = useUser();
  const { lettersProgress, chaptersProgress, lettersCount, chaptersCount } = useProgress();
  const { streak, isActiveToday, checkIn } = useStreak();

  return (
    <div className="progress-page">
      <h1>Ma progression</h1>

      <div className="progress-cards">
        <div className="progress-card">
          <h3>Niveau</h3>
          <div className="level-display">
            <span className="level-name">{currentLevel.name}</span>
            <span className="level-num">Niv. {currentLevel.level}</span>
          </div>
          {nextLevel && (
            <ProgressBar value={xp - currentLevel.xpRequired} max={nextLevel.xpRequired - currentLevel.xpRequired} label={`${xp} XP`} />
          )}
        </div>

        <div className="progress-card">
          <h3>Serie</h3>
          <div className="streak-display">
            <span className="streak-number">{streak}</span>
            <span className="streak-label">jours consecutifs</span>
          </div>
          {!isActiveToday && (
            <button className="btn btn-success" onClick={checkIn}>Check-in aujourd'hui</button>
          )}
        </div>

        <div className="progress-card">
          <h3>Lettres apprises</h3>
          <ProgressBar value={lettersCount} max={28} label={`${lettersCount} / 28`} />
        </div>

        <div className="progress-card">
          <h3>Chapitres termines</h3>
          <ProgressBar value={chaptersCount} max={6} label={`${chaptersCount} / 6`} />
        </div>
      </div>

      <section className="badges-section">
        <h2>Badges</h2>
        <div className="badges-grid">
          {BADGES.map(b => (
            <Badge key={b.id} badge={b} earned={earnedBadges.some(e => e.id === b.id)} />
          ))}
        </div>
      </section>
    </div>
  );
}
