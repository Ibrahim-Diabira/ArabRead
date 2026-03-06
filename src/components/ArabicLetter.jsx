import AudioButton from './AudioButton';

export default function ArabicLetter({ letter, showForms = false, showDetails = false }) {
  return (
    <div className="arabic-letter-card">
      <div className="letter-header">
        <div className="letter-main">{letter.arabic}</div>
        {letter.type && (
          <span className={`letter-type ${letter.type}`}>
            {letter.type === 'solaire' ? '☀️ Solaire' : '🌙 Lunaire'}
          </span>
        )}
      </div>
      <div className="letter-info">
        <span className="letter-name">{letter.name}</span>
        <span className="letter-translit">/{letter.transliteration}/</span>
      </div>
      {showForms && (
        <div className="letter-forms">
          {Object.entries(letter.forms).map(([pos, form]) => (
            <div key={pos} className="form-item">
              <span className="form-arabic">{form}</span>
              <span className="form-label">{pos}</span>
            </div>
          ))}
        </div>
      )}
      {showDetails && letter.description && (
        <p className="letter-description">{letter.description}</p>
      )}
      {showDetails && letter.words && (
        <div className="letter-words">
          <span className="words-title">Mots exemples :</span>
          {letter.words.map((w, i) => (
            <div key={i} className="word-item">
              <span className="word-arabic">{w.arabic}</span>
              <span className="word-translit">{w.transliteration}</span>
              <span className="word-meaning">{w.meaning}</span>
              <AudioButton arabicText={w.arabic} />
            </div>
          ))}
        </div>
      )}
      <AudioButton arabicText={letter.arabic} />
    </div>
  );
}
