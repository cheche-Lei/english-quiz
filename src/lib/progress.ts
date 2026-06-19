// DEV NOTE: Do not use iterator spread syntax ([...set], [...map]) for Vercel compatibility. Use Array.from() instead.
const KEY = 'eng-quiz-seen';

export function getSeenIds(): Set<number> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? new Set(JSON.parse(raw) as number[]) : new Set();
  } catch {
    return new Set();
  }
}

export function markSeen(id: number): void {
  const seen = getSeenIds();
  seen.add(id);
  localStorage.setItem(KEY, JSON.stringify(Array.from(seen)));
}
