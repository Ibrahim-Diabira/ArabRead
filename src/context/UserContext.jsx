import { createContext, useContext, useState, useEffect } from 'react';
import { LEVELS, BADGES } from '../data/alphabet';

const UserContext = createContext();

const DEFAULT_STATE = {
  xp: 0,
  lettersLearned: [],
  completedLessons: [],
  streak: 0,
  lastActiveDate: null,
  perfectQuizzes: 0,
};

function loadState() {
  try {
    const saved = localStorage.getItem('arabread_user');
    return saved ? { ...DEFAULT_STATE, ...JSON.parse(saved) } : DEFAULT_STATE;
  } catch {
    return DEFAULT_STATE;
  }
}

export function UserProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    localStorage.setItem('arabread_user', JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    const today = new Date().toDateString();
    if (state.lastActiveDate && state.lastActiveDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (state.lastActiveDate !== yesterday.toDateString()) {
        setState(s => ({ ...s, streak: 0 }));
      }
    }
  }, []);

  const addXP = (amount) => {
    setState(s => ({ ...s, xp: s.xp + amount, lastActiveDate: new Date().toDateString() }));
  };

  const markLetterLearned = (letterId) => {
    setState(s => {
      if (s.lettersLearned.includes(letterId)) return s;
      return { ...s, lettersLearned: [...s.lettersLearned, letterId] };
    });
  };

  const completeLesson = (chapterId) => {
    setState(s => {
      if (s.completedLessons.includes(chapterId)) return s;
      return { ...s, completedLessons: [...s.completedLessons, chapterId] };
    });
  };

  const recordPerfectQuiz = () => {
    setState(s => ({ ...s, perfectQuizzes: s.perfectQuizzes + 1 }));
  };

  const incrementStreak = () => {
    const today = new Date().toDateString();
    setState(s => {
      if (s.lastActiveDate === today) return s;
      return { ...s, streak: s.streak + 1, lastActiveDate: today };
    });
  };

  const currentLevel = [...LEVELS].reverse().find(l => state.xp >= l.xpRequired) || LEVELS[0];
  const nextLevel = LEVELS.find(l => l.xpRequired > state.xp);
  const earnedBadges = BADGES.filter(b => b.condition({
    lettersLearned: state.lettersLearned.length,
    streak: state.streak,
    perfectQuizzes: state.perfectQuizzes,
  }));

  return (
    <UserContext.Provider value={{
      ...state,
      currentLevel,
      nextLevel,
      earnedBadges,
      addXP,
      markLetterLearned,
      completeLesson,
      recordPerfectQuiz,
      incrementStreak,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
