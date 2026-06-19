// DEV NOTE: Do not use iterator spread syntax ([...set], [...map]) for Vercel compatibility. Use Array.from() instead.
import type { Question, Word, WordOccurrence, WordContextExample } from './types';
import questionsRaw from '../data/questions.json';
import wordsRaw from '../data/words.json';
import occurrencesRaw from '../data/word_occurrences.json';

export const questions: Question[] = questionsRaw as Question[];
export const words: Word[] = wordsRaw as Word[];
export const wordOccurrences: WordOccurrence[] = occurrencesRaw as WordOccurrence[];

// Lookup maps
export const questionById = new Map<number, Question>(
  questions.map(q => [q.id, q])
);
export const wordById = new Map<number, Word>(
  words.map(w => [w.id, w])
);
export const wordByName = new Map<string, Word>(
  words.map(w => [w.word.toLowerCase(), w])
);

// Precomputed frequency map
export const wordFrequencyMap = new Map<number, number>();
for (const occ of wordOccurrences) {
  wordFrequencyMap.set(occ.word_id, (wordFrequencyMap.get(occ.word_id) ?? 0) + 1);
}

// Precomputed word → question IDs
export const wordToQuestionIds = new Map<number, Set<number>>();
for (const occ of wordOccurrences) {
  if (!wordToQuestionIds.has(occ.word_id)) {
    wordToQuestionIds.set(occ.word_id, new Set());
  }
  wordToQuestionIds.get(occ.word_id)!.add(occ.question_id);
}

export const years: number[] = Array.from( new Set(questions.map(q => q.year)) ).sort((a, b) => a - b);

export const vocabQuestions: Question[] = questions
  .filter(q => q.section === 'vocabulary')
  .sort((a, b) => a.id - b.id);

export const grammarQuestions: Question[] = questions
  .filter(q => q.section === 'grammar')
  .sort((a, b) => a.id - b.id);

// Extract ±3 tokens around the target word from a text string
function extractPhrase(text: string, word: string): string {
  const tokens = text.split(/\s+/);
  const wordLower = word.toLowerCase();
  let wordIdx = tokens.findIndex(t => t.toLowerCase().replace(/[^a-z'-]/g, '').includes(wordLower));
  if (wordIdx === -1) return word;
  const s = Math.max(0, wordIdx - 3);
  const e = Math.min(tokens.length, wordIdx + 4);
  return (s > 0 ? '…' : '') + tokens.slice(s, e).join(' ') + (e < tokens.length ? '…' : '');
}

// Build context examples for a word: up to 5, preferring question-source occurrences
export function getContextExamples(wordId: number): WordContextExample[] {
  const w = wordById.get(wordId);
  if (!w) return [];

  const occs = wordOccurrences
    .filter(o => o.word_id === wordId && o.source !== 'explanation')
    .slice(0, 8);

  const results: WordContextExample[] = [];
  for (const occ of occs) {
    const q = questionById.get(occ.question_id);
    if (!q) continue;

    let sentence = '';
    let src: 'question' | 'option' = 'question';

    if (occ.source === 'question') {
      sentence = q.question;
      src = 'question';
    } else {
      const opt = q.options.find(o =>
        o.text.toLowerCase().includes(w.word.toLowerCase())
      );
      if (!opt) continue;
      sentence = opt.text;
      src = 'option';
    }

    results.push({
      question_id: occ.question_id,
      phrase: extractPhrase(sentence, w.word),
      sentence,
      source: src,
    });

    if (results.length >= 5) break;
  }
  return results;
}

export function getQuestionsByYear(year?: number): Question[] {
  if (!year) return questions;
  return questions.filter(q => q.year === year);
}

export function getWordFrequency(wordId: number): number {
  return wordFrequencyMap.get(wordId) ?? 0;
}

export function getQuestionsForWord(wordId: number): Question[] {
  const qids = wordToQuestionIds.get(wordId) ?? new Set<number>();
  return Array.from(qids)
    .map(id => questionById.get(id))
    .filter((q): q is Question => !!q)
    .sort((a, b) => a.id - b.id);
}

// Sorted by frequency descending, content words first for the word list
export const wordsSortedByFrequency: Word[] = [...words].sort((a, b) => {
  const fa = getWordFrequency(a.id);
  const fb = getWordFrequency(b.id);
  if (a.type !== b.type) return a.type === 'content_word' ? -1 : 1;
  return fb - fa;
});
