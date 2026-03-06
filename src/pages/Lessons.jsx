import { useNavigate } from 'react-router-dom';
import { chapters, alphabet } from '../data/alphabet';
import { useUser } from '../context/UserContext';
import { CheckCircle } from 'lucide-react';

export default function Lessons() {
  const navigate = useNavigate();
  const { completedLessons } = useUser();

  return (
    <div className="lessons-page">
      <h1>Lecons</h1>
      <p className="page-subtitle">Progresse chapitre par chapitre</p>
      <div className="chapters-grid">
        {chapters.map(ch => {
          const letters = ch.id <= 6 ? alphabet.filter(l => l.chapter === ch.id) : [];
          const done = completedLessons.includes(ch.id);
          const icon = ch.id === 7 ? '🔤' : ch.id === 8 ? '☀️🌙' : null;
          return (
            <div key={ch.id} className={`chapter-card ${done ? 'completed' : ''}`}
              onClick={() => navigate(`/lessons/${ch.id}`)}>
              {done && <CheckCircle className="chapter-check" size={20} />}
              <span className="chapter-num">Chapitre {ch.id}</span>
              <h3>{ch.title}</h3>
              <p>{ch.description}</p>
              <div className="chapter-letters">
                {icon && <span className="chapter-icon">{icon}</span>}
                {letters.map(l => (
                  <span key={l.id} className="chapter-letter-preview">{l.arabic}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
