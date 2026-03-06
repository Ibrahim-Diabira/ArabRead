import { useState } from 'react';
import { XP_RULES } from '../data/alphabet';
import { useUser } from '../context/UserContext';
import { DIFFICULTY_LEVELS } from '../data/exercises';
import QuizCard from '../components/QuizCard';

export default function Quiz() {
  const { addXP, recordPerfectQuiz } = useUser();
  const [level, setLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const startQuiz = (diff) => {
    setLevel(diff);
    setQuestions(diff.generator(5));
    setCurrent(0);
    setScore(0);
    setDone(false);
  };

  const handleAnswer = (correct) => {
    if (correct) {
      setScore(s => s + 1);
      addXP(XP_RULES.quiz_correct);
    }
    setTimeout(() => {
      if (current + 1 >= questions.length) {
        setDone(true);
        if (score + (correct ? 1 : 0) === questions.length) {
          addXP(XP_RULES.quiz_perfect);
          recordPerfectQuiz();
        }
      } else {
        setCurrent(c => c + 1);
      }
    }, 800);
  };

  // Selection du niveau
  if (!level) {
    return (
      <div className="quiz-page">
        <h1>Quiz</h1>
        <p className="page-subtitle">Choisis ton niveau de difficulté</p>
        <div className="difficulty-grid">
          {DIFFICULTY_LEVELS.map((d, i) => (
            <div key={d.id} className="difficulty-card" onClick={() => startQuiz(d)}>
              <span className="difficulty-num">{i + 1}</span>
              <h3>{d.name}</h3>
              <p>{d.description}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Résultats
  if (done) {
    return (
      <div className="quiz-page page-center">
        <h1>Résultats — {level.name}</h1>
        <div className="quiz-score">{score} / {questions.length}</div>
        <p>{score === questions.length ? 'Parfait ! 💯' : 'Continue comme ça !'}</p>
        <div className="quiz-end-actions">
          <button className="cta-button" onClick={() => startQuiz(level)}>Rejouer</button>
          <button className="btn btn-back" onClick={() => setLevel(null)} style={{ marginTop: '1rem' }}>Changer de niveau</button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <button className="btn-back" onClick={() => setLevel(null)}>← Niveaux</button>
        <h1>Quiz — {level.name}</h1>
      </div>
      <p className="page-subtitle">Question {current + 1} / {questions.length}</p>
      <QuizCard key={current} question={questions[current]} onAnswer={handleAnswer} />
    </div>
  );
}
