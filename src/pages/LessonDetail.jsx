import { useParams, useNavigate } from 'react-router-dom';
import { alphabet, chapters, vowels, solarLunarInfo, madd, XP_RULES } from '../data/alphabet';
import { useUser } from '../context/UserContext';
import ArabicLetter from '../components/ArabicLetter';
import AudioButton from '../components/AudioButton';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function LessonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { markLetterLearned, addXP, completeLesson, completedLessons } = useUser();
  const chapterId = parseInt(id);
  const chapter = chapters.find(c => c.id === chapterId);
  const done = completedLessons.includes(chapterId);

  if (!chapter) return <div className="page-center">Chapitre introuvable</div>;

  const handleComplete = () => {
    if (chapterId <= 6) {
      const letters = alphabet.filter(l => l.chapter === chapterId);
      letters.forEach(l => markLetterLearned(l.id));
    }
    completeLesson(chapterId);
    addXP(XP_RULES.lesson_complete);
  };

  // Chapitre 7 : Voyelles
  if (chapterId === 7) {
    return (
      <div className="lesson-detail">
        <button className="btn-back" onClick={() => navigate('/lessons')}>
          <ArrowLeft size={18} /> Retour
        </button>
        <h1>Chapitre 7 — Les voyelles (harakat)</h1>
        <p className="page-subtitle">Les signes diacritiques qui donnent leur son aux lettres</p>

        <div className="lesson-explanation">
          <p>En arabe, les voyelles courtes ne sont pas des lettres independantes : ce sont de petits signes places au-dessus ou en dessous des consonnes. Sans voyelles, une meme combinaison de consonnes peut se lire de differentes facons. Les voyelles sont essentielles pour les debutants.</p>
        </div>

        <div className="vowels-grid">
          {vowels.map(v => (
            <div key={v.id} className="vowel-card">
              <div className="vowel-header">
                <span className="vowel-symbol">{v.symbol}</span>
                <h3>{v.name}</h3>
                <span className="vowel-placement">({v.placement})</span>
              </div>
              <p className="vowel-description">{v.description}</p>
              <div className="vowel-examples">
                {v.examples.map((ex, i) => (
                  <div key={i} className="vowel-example">
                    <span className="vowel-ex-arabic">{ex.arabic}</span>
                    <span className="vowel-ex-reading">= {ex.reading}</span>
                    <AudioButton arabicText={ex.arabic} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {!done ? (
          <button className="cta-button" onClick={handleComplete}>Marquer comme termine ✓</button>
        ) : (
          <div className="lesson-done"><CheckCircle size={20} /> Chapitre termine !</div>
        )}
      </div>
    );
  }

  // Chapitre 8 : Solaires / Lunaires
  if (chapterId === 8) {
    const info = solarLunarInfo;
    return (
      <div className="lesson-detail">
        <button className="btn-back" onClick={() => navigate('/lessons')}>
          <ArrowLeft size={18} /> Retour
        </button>
        <h1>Chapitre 8 — Lettres solaires et lunaires</h1>
        <p className="page-subtitle">Comment l'article "al" se comporte selon la lettre</p>

        <div className="lesson-explanation">
          <p>{info.explanation}</p>
        </div>

        <div className="solar-lunar-section">
          <div className="sl-card solar-card">
            <h2>☀️ {info.solar.name}</h2>
            <p>{info.solar.description}</p>
            <div className="sl-letters">
              {info.solar.letters.map((l, i) => (
                <span key={i} className="sl-letter">{l}</span>
              ))}
            </div>
            <div className="sl-example">
              <p><strong>Exemples :</strong></p>
              <p><span className="sl-arabic">الشَّمْس</span> → <em>ash-shams</em> (le soleil)</p>
              <p><span className="sl-arabic">النَّار</span> → <em>an-nar</em> (le feu)</p>
              <p><span className="sl-arabic">الرَّجُل</span> → <em>ar-rajul</em> (l'homme)</p>
            </div>
          </div>

          <div className="sl-card lunar-card">
            <h2>🌙 {info.lunar.name}</h2>
            <p>{info.lunar.description}</p>
            <div className="sl-letters">
              {info.lunar.letters.map((l, i) => (
                <span key={i} className="sl-letter">{l}</span>
              ))}
            </div>
            <div className="sl-example">
              <p><strong>Exemples :</strong></p>
              <p><span className="sl-arabic">القَمَر</span> → <em>al-qamar</em> (la lune)</p>
              <p><span className="sl-arabic">الكِتَاب</span> → <em>al-kitab</em> (le livre)</p>
              <p><span className="sl-arabic">البَيْت</span> → <em>al-bayt</em> (la maison)</p>
            </div>
          </div>
        </div>

        <div className="lesson-explanation" style={{ marginTop: '2rem' }}>
          <h3>Astuce pour retenir</h3>
          <p>Le mot "soleil" en arabe (شمس - shams) commence par une lettre solaire, et le mot "lune" (قمر - qamar) commence par une lettre lunaire. C'est de la que viennent les noms !</p>
          <p>Pour savoir si une lettre est solaire : essayez de prononcer "al" suivi de la lettre. Si le "l" disparait naturellement, c'est une lettre solaire. Dites "al-shams"... vous entendez "ash-shams" : le L a disparu !</p>
        </div>

        {!done ? (
          <button className="cta-button" onClick={handleComplete}>Marquer comme termine ✓</button>
        ) : (
          <div className="lesson-done"><CheckCircle size={20} /> Chapitre termine !</div>
        )}
      </div>
    );
  }

  // Chapitre 9 : Prolongement (Madd)
  if (chapterId === 9) {
    return (
      <div className="lesson-detail">
        <button className="btn-back" onClick={() => navigate('/lessons')}>
          <ArrowLeft size={18} /> Retour
        </button>
        <h1>Chapitre 9 — Le prolongement (Madd)</h1>
        <p className="page-subtitle">Apprends a allonger les voyelles pour bien lire l'arabe</p>

        <div className="lesson-explanation">
          <p>Le Madd (مَدّ) signifie "prolongement" en arabe. C'est le fait d'allonger une voyelle courte en une voyelle longue. Il y a trois lettres de Madd : Alef (ا), Waw (و) et Ya (ي).</p>
          <p>En arabe, la difference entre une voyelle courte et une voyelle longue change completement le sens du mot. Par exemple : <strong>كَتَبَ</strong> (kataba = il a ecrit) vs <strong>كَاتِب</strong> (kaatib = ecrivain).</p>
        </div>

        <div className="madd-grid">
          {madd.map(m => (
            <div key={m.id} className="madd-card">
              <div className="madd-header">
                <span className="madd-symbol">{m.symbol}</span>
                <h3>{m.name}</h3>
              </div>
              <p className="madd-description">{m.description}</p>
              <div className="madd-examples">
                {m.examples.map((ex, i) => (
                  <div key={i} className="madd-example">
                    <span className="madd-ex-arabic">{ex.arabic}</span>
                    <span className="madd-ex-reading">{ex.reading}</span>
                    <span className="madd-ex-meaning">{ex.meaning}</span>
                    <AudioButton arabicText={ex.arabic} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {!done ? (
          <button className="cta-button" onClick={handleComplete}>Marquer comme termine ✓</button>
        ) : (
          <div className="lesson-done"><CheckCircle size={20} /> Chapitre termine !</div>
        )}
      </div>
    );
  }

  // Chapitres 1-6 : Lettres
  const letters = alphabet.filter(l => l.chapter === chapterId);

  return (
    <div className="lesson-detail">
      <button className="btn-back" onClick={() => navigate('/lessons')}>
        <ArrowLeft size={18} /> Retour
      </button>
      <h1>Chapitre {chapter.id} — {chapter.title}</h1>
      <p className="page-subtitle">{chapter.description}</p>
      <div className="letters-grid-detail">
        {letters.map(l => (
          <ArabicLetter key={l.id} letter={l} showForms showDetails />
        ))}
      </div>
      {!done ? (
        <button className="cta-button" onClick={handleComplete}>Marquer comme termine ✓</button>
      ) : (
        <div className="lesson-done"><CheckCircle size={20} /> Chapitre termine !</div>
      )}
    </div>
  );
}
