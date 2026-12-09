import { getCollection, type CollectionEntry } from 'astro:content';

export type Entry = CollectionEntry<'journal'>;

export const PAGE_SIZE = 12;

/** All published entries, newest first. */
export async function getEntries(): Promise<Entry[]> {
  const entries = await getCollection('journal', ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** "2026-12" style key for an entry's month (dates are treated as UTC). */
export function monthKey(date: Date): string {
  return date.toISOString().slice(0, 7);
}

export function monthLabel(key: string): string {
  const [y, m] = key.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Groups entries (already sorted) by month, keeping order. */
export function groupByMonth(entries: Entry[]): [string, Entry[]][] {
  const groups = new Map<string, Entry[]>();
  for (const entry of entries) {
    const key = monthKey(entry.data.date);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(entry);
  }
  return [...groups.entries()];
}

/** Joins a path onto the site's base URL. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
