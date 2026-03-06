import { useState, useMemo } from 'react';
import { XP_RULES } from '../data/alphabet';
import { useUser } from '../context/UserContext';
import { DIFFICULTY_LEVELS, getFlashcardData } from '../data/exercises';
import FlashCard from '../components/FlashCard';

export default function Flashcards() {
  const { addXP } = useUser();
  const [level, setLevel] = useState(null);
  const [index, setIndex] = useState(0);

  const cards = useMemo(() => {
    if (!level) return [];
    const data = getFlashcardData(level.id);
    return data.sort(() => Math.random() - 0.5);
  }, [level]);

  const handleResult = (quality) => {
    if (quality >= 3) addXP(XP_RULES.flashcard_correct);
    setIndex(i => i + 1);
  };

  // Sélection du niveau
  if (!level) {
    return (
      <div className="flashcards-page">
        <h1>Flashcards</h1>
        <p className="page-subtitle">Choisis ton niveau de révision</p>
        <div className="difficulty-grid">
          {DIFFICULTY_LEVELS.map((d, i) => (
            <div key={d.id} className="difficulty-card" onClick={() => { setLevel(d); setIndex(0); }}>
              <span className="difficulty-num">{i + 1}</span>
              <h3>{d.name}</h3>
              <p>{d.description}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="page-center">
        <h2>Aucune carte disponible pour ce niveau.</h2>
        <button className="btn btn-back" onClick={() => setLevel(null)}>Retour</button>
      </div>
    );
  }

  return (
    <div className="flashcards-page">
      <div className="quiz-header">
        <button className="btn-back" onClick={() => setLevel(null)}>← Niveaux</button>
        <h1>Flashcards — {level.name}</h1>
      </div>
      <p className="page-subtitle">
        Carte {Math.min(index + 1, cards.length)} / {cards.length}
      </p>
      {index < cards.length ? (
        <FlashCard card={cards[index]} onResult={handleResult} />
      ) : (
        <div className="page-center">
          <h2>Session terminée !</h2>
          <div className="quiz-end-actions">
            <button className="cta-button" onClick={() => setIndex(0)}>Recommencer</button>
            <button className="btn btn-back" onClick={() => setLevel(null)} style={{ marginTop: '1rem' }}>Changer de niveau</button>
          </div>
        </div>
      )}
    </div>
  );
}
