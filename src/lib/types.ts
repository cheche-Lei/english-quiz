export interface Question {
  id: number;
  year: number;
  section: 'vocabulary' | 'grammar';
  number: number;
  question: string;
  answer: string;
  options: { key: string; text: string }[];
}

export interface WordContextExample {
  question_id: number;
  phrase: string;   // ±3 words around the target word
  sentence: string; // full source text (question stem or option)
  source: 'question' | 'option';
}

export interface Word {
  id: number;
  word: string;
  type: 'content_word' | 'function_word';
  meaning: string | null;
  phonetic: string | null;
  part_of_speech: string | null;
}

export interface WordOccurrence {
  word_id: number;
  question_id: number;
  source: 'question' | 'option' | 'explanation';
}
