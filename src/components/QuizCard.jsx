import { useState } from 'react';

export default function QuizCard({ question, onAnswer }) {
  const [selected, setSelected] = useState(null);

  const handleClick = (choice) => {
    if (selected) return;
    setSelected(choice.id);
    onAnswer(choice.id === question.correct.id);
  };

  return (
    <div className="quiz-card">
      <h3 className="quiz-question">{question.prompt}</h3>
      <div className="quiz-choices">
        {question.choices.map(c => {
          let cls = 'quiz-choice';
          if (selected) {
            if (c.id === question.correct.id) cls += ' correct';
            else if (c.id === selected) cls += ' incorrect';
          }
          return (
            <button key={c.id} className={cls} onClick={() => handleClick(c)}>
              {question.getLabel(c)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
