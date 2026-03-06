import { useState, useEffect } from 'react';

function loadSRS() {
  try {
    return JSON.parse(localStorage.getItem('arabread_srs') || '{}');
  } catch {
    return {};
  }
}

export function useSRS() {
  const [cards, setCards] = useState(loadSRS);

  useEffect(() => {
    localStorage.setItem('arabread_srs', JSON.stringify(cards));
  }, [cards]);

  const initCard = (letterId) => {
    if (cards[letterId]) return;
    setCards(c => ({
      ...c,
      [letterId]: { interval: 1, easeFactor: 2.5, repetitions: 0, nextReview: Date.now() },
    }));
  };

  const reviewCard = (letterId, quality) => {
    // SM-2 algorithm simplified
    setCards(c => {
      const card = c[letterId] || { interval: 1, easeFactor: 2.5, repetitions: 0 };
      let { interval, easeFactor, repetitions } = card;

      if (quality >= 3) {
        if (repetitions === 0) interval = 1;
        else if (repetitions === 1) interval = 6;
        else interval = Math.round(interval * easeFactor);
        repetitions++;
      } else {
        repetitions = 0;
        interval = 1;
      }

      easeFactor = Math.max(1.3, easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));

      return {
        ...c,
        [letterId]: {
          interval,
          easeFactor,
          repetitions,
          nextReview: Date.now() + interval * 24 * 60 * 60 * 1000,
        },
      };
    });
  };

  const getDueCards = (letterIds) => {
    const now = Date.now();
    return letterIds.filter(id => {
      const card = cards[id];
      return !card || card.nextReview <= now;
    });
  };

  return { cards, initCard, reviewCard, getDueCards };
}
