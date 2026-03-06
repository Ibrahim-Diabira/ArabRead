import { alphabet, vowels, madd } from './alphabet';

// Niveau 1 : Reconnaitre les lettres
export function generateLetterQuiz(count = 5) {
  const pool = alphabet;
  const questions = [];
  for (let i = 0; i < count && pool.length >= 2; i++) {
    const correct = pool[Math.floor(Math.random() * pool.length)];
    const others = pool.filter(l => l.id !== correct.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const choices = [correct, ...others].sort(() => Math.random() - 0.5);
    const type = Math.random() > 0.5 ? 'name-to-arabic' : 'arabic-to-name';
    questions.push({
      id: i, type, correct, choices,
      prompt: type === 'name-to-arabic'
        ? `Quelle est la lettre "${correct.name}" ?`
        : `Comment s'appelle cette lettre : ${correct.arabic} ?`,
      getLabel: (c) => type === 'name-to-arabic' ? c.arabic : c.name,
    });
  }
  return questions;
}

// Niveau 2 : Reconnaitre les voyelles
export function generateVowelQuiz(count = 5) {
  const pool = vowels.slice(0, 5); // fatha, kasra, damma, sukun, shadda
  const questions = [];
  for (let i = 0; i < count; i++) {
    const correct = pool[Math.floor(Math.random() * pool.length)];
    const others = pool.filter(v => v.id !== correct.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const allChoices = [correct, ...others].sort(() => Math.random() - 0.5);
    const type = Math.random() > 0.5 ? 'symbol-to-name' : 'name-to-symbol';
    questions.push({
      id: `v${i}`,
      type,
      correct: { id: correct.id, arabic: correct.symbol, name: correct.name },
      choices: allChoices.map(c => ({ id: c.id, arabic: c.symbol, name: c.name })),
      prompt: type === 'symbol-to-name'
        ? `Comment s'appelle cette voyelle : ${correct.symbol} ?`
        : `Quel est le symbole de "${correct.name}" ?`,
      getLabel: (c) => type === 'symbol-to-name' ? c.name : c.arabic,
    });
  }
  return questions;
}

// Niveau 3 : Lire des syllabes avec voyelles
export function generateSyllableQuiz(count = 5) {
  const letters = alphabet.slice(0, 14);
  const v = [
    { symbol: '\u064E', sound: 'a', name: 'fatha' },
    { symbol: '\u0650', sound: 'i', name: 'kasra' },
    { symbol: '\u064F', sound: 'u', name: 'damma' },
  ];
  const questions = [];
  for (let i = 0; i < count; i++) {
    const letter = letters[Math.floor(Math.random() * letters.length)];
    const vowel = v[Math.floor(Math.random() * v.length)];
    const syllable = letter.arabic + vowel.symbol;
    const reading = letter.transliteration + vowel.sound;
    const wrongReadings = v
      .filter(x => x.sound !== vowel.sound)
      .map(x => letter.transliteration + x.sound);
    const otherLetters = letters.filter(l => l.id !== letter.id).sort(() => Math.random() - 0.5).slice(0, 1);
    const extraWrong = otherLetters.map(l => l.transliteration + vowel.sound);
    const allWrong = [...wrongReadings, ...extraWrong].slice(0, 3);
    const choices = [
      { id: 'correct', name: reading },
      ...allWrong.map((r, j) => ({ id: `wrong${j}`, name: r })),
    ].sort(() => Math.random() - 0.5);

    questions.push({
      id: `s${i}`,
      type: 'syllable',
      correct: { id: 'correct', name: reading, arabic: syllable },
      choices,
      prompt: `Comment se lit cette syllabe : ${syllable} ?`,
      getLabel: (c) => c.name,
    });
  }
  return questions;
}

// Niveau 4 : Prolongements (Madd)
export function generateMaddQuiz(count = 5) {
  const allExamples = madd.flatMap(m => m.examples.map(ex => ({ ...ex, maddName: m.name })));
  const questions = [];
  for (let i = 0; i < count && allExamples.length >= 2; i++) {
    const correct = allExamples[Math.floor(Math.random() * allExamples.length)];
    const others = allExamples.filter(e => e.reading !== correct.reading).sort(() => Math.random() - 0.5).slice(0, 3);
    const choices = [
      { id: 'correct', name: correct.reading, meaning: correct.meaning },
      ...others.map((o, j) => ({ id: `w${j}`, name: o.reading, meaning: o.meaning })),
    ].sort(() => Math.random() - 0.5);
    questions.push({
      id: `m${i}`,
      type: 'madd',
      correct: { id: 'correct', name: correct.reading, arabic: correct.arabic },
      choices,
      prompt: `Comment se lit ce mot : ${correct.arabic} ?`,
      getLabel: (c) => c.name,
    });
  }
  return questions;
}

// Niveau 5 : Lire des mots entiers
export function generateWordQuiz(count = 5) {
  const allWords = alphabet.flatMap(l => (l.words || []).map(w => ({ ...w, letterId: l.id })));
  const questions = [];
  for (let i = 0; i < count && allWords.length >= 4; i++) {
    const correct = allWords[Math.floor(Math.random() * allWords.length)];
    const others = allWords
      .filter(w => w.transliteration !== correct.transliteration)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    const type = Math.random() > 0.5 ? 'word-to-meaning' : 'word-to-reading';
    const choices = [
      { id: 'correct', name: type === 'word-to-meaning' ? correct.meaning : correct.transliteration },
      ...others.map((o, j) => ({ id: `w${j}`, name: type === 'word-to-meaning' ? o.meaning : o.transliteration })),
    ].sort(() => Math.random() - 0.5);

    questions.push({
      id: `wd${i}`,
      type,
      correct: { id: 'correct', name: type === 'word-to-meaning' ? correct.meaning : correct.transliteration, arabic: correct.arabic },
      choices,
      prompt: type === 'word-to-meaning'
        ? `Que signifie ce mot : ${correct.arabic} ?`
        : `Comment se lit ce mot : ${correct.arabic} ?`,
      getLabel: (c) => c.name,
    });
  }
  return questions;
}

export const DIFFICULTY_LEVELS = [
  { id: 'letters', name: 'Lettres', description: 'Reconnaitre les lettres arabes', generator: generateLetterQuiz },
  { id: 'vowels', name: 'Voyelles', description: 'Identifier les harakat', generator: generateVowelQuiz },
  { id: 'syllables', name: 'Syllabes', description: 'Lire des syllabes (lettre + voyelle)', generator: generateSyllableQuiz },
  { id: 'madd', name: 'Prolongements', description: 'Lire les mots avec Madd', generator: generateMaddQuiz },
  { id: 'words', name: 'Mots', description: 'Lire et comprendre des mots entiers', generator: generateWordQuiz },
];

// Flashcard data par niveau
export function getFlashcardData(level) {
  if (level === 'letters') {
    return alphabet.map(l => ({
      id: `l${l.id}`, front: l.arabic, back: l.name,
      detail: `/${l.transliteration}/ — ${l.type === 'solaire' ? '☀️ Solaire' : '🌙 Lunaire'}`,
      extra: l.description,
      audio: l.arabic,
    }));
  }
  if (level === 'vowels') {
    return vowels.map(v => ({
      id: `v_${v.id}`, front: v.symbol, back: v.name,
      detail: v.placement,
      extra: v.description,
      audio: v.examples[0]?.arabic || '',
    }));
  }
  if (level === 'syllables') {
    const vList = [
      { symbol: '\u064E', sound: 'a' },
      { symbol: '\u0650', sound: 'i' },
      { symbol: '\u064F', sound: 'u' },
    ];
    return alphabet.slice(0, 14).flatMap(l =>
      vList.map(v => ({
        id: `sy_${l.id}_${v.sound}`,
        front: l.arabic + v.symbol,
        back: l.transliteration + v.sound,
        detail: `${l.name} + voyelle ${v.sound}`,
        extra: '',
        audio: l.arabic + v.symbol,
      }))
    );
  }
  if (level === 'madd') {
    return madd.flatMap(m =>
      m.examples.map((ex, i) => ({
        id: `md_${m.id}_${i}`,
        front: ex.arabic,
        back: `${ex.reading} — ${ex.meaning}`,
        detail: m.name,
        extra: m.description,
        audio: ex.arabic,
      }))
    );
  }
  if (level === 'words') {
    return alphabet.flatMap(l =>
      (l.words || []).map((w, i) => ({
        id: `wd_${l.id}_${i}`,
        front: w.arabic,
        back: `${w.transliteration} — ${w.meaning}`,
        detail: `Mot avec la lettre ${l.name}`,
        extra: '',
        audio: w.arabic,
      }))
    );
  }
  return [];
}
