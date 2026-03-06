import { useUser } from '../context/UserContext';

export function useStreak() {
  const { streak, lastActiveDate, incrementStreak } = useUser();

  const checkIn = () => {
    incrementStreak();
  };

  const isActiveToday = lastActiveDate === new Date().toDateString();

  return { streak, isActiveToday, checkIn };
}
