import { useState } from 'react';
import AudioButton from './AudioButton';

export default function FlashCard({ card, onResult }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)}>
      <div className="flashcard-inner">
        <div className="flashcard-front">
          <span className="flashcard-arabic">{card.front}</span>
          {card.audio && <AudioButton arabicText={card.audio} />}
        </div>
        <div className="flashcard-back">
          <span className="flashcard-name">{card.back}</span>
          {card.detail && <span className="flashcard-translit">{card.detail}</span>}
          {card.extra && <p className="flashcard-extra">{card.extra}</p>}
          {onResult && (
            <div className="flashcard-actions" onClick={e => e.stopPropagation()}>
              <button className="btn btn-danger" onClick={() => { onResult(1); setFlipped(false); }}>Difficile</button>
              <button className="btn btn-warning" onClick={() => { onResult(3); setFlipped(false); }}>Moyen</button>
              <button className="btn btn-success" onClick={() => { onResult(5); setFlipped(false); }}>Facile</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
