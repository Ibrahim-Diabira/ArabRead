import { useUser } from '../context/UserContext';

export function useProgress() {
  const { lettersLearned, completedLessons } = useUser();
  const totalLetters = 28;
  const totalChapters = 6;

  return {
    lettersProgress: (lettersLearned.length / totalLetters) * 100,
    chaptersProgress: (completedLessons.length / totalChapters) * 100,
    lettersCount: lettersLearned.length,
    chaptersCount: completedLessons.length,
  };
}
