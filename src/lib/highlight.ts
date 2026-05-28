export interface Highlight {
  id: string;
  slug: string;
  text: string;
  color: string;
  createdAt: number;
}

const STORAGE_KEY = 'vatican-encyclicals-highlights';

export function getHighlights(slug: string): Highlight[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const all: Highlight[] = raw ? JSON.parse(raw) : [];
    return all.filter((h) => h.slug === slug);
  } catch {
    return [];
  }
}

export function saveHighlight(highlight: Highlight): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const all: Highlight[] = raw ? JSON.parse(raw) : [];
    all.push(highlight);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
}

export function deleteHighlight(id: string): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const all: Highlight[] = raw ? JSON.parse(raw) : [];
    const filtered = all.filter((h) => h.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch {
    // ignore
  }
}

export function getAllHighlights(): Highlight[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
