/**
 * Canon read logging is removed (Decision L, 2026-12-09).
 *
 * This module makes no network request and stores nothing: there is no transport, no endpoint,
 * no database address or key, and no switch that can turn logging back on. noteCanonRead() does
 * nothing and recentCanonReads() always returns an empty list. Existing rows in the old log table
 * are left untouched (nothing is deleted). Bringing logging back needs a separately approved,
 * disclosed, retention-limited design and a new review.
 */
export type CanonRead = { book: number; part: number; chapter: number; created_at: string };

export async function noteCanonRead(_book: number, _part: number, _chapter: number): Promise<void> {
  // Intentionally empty: no network, no storage.
}

export async function recentCanonReads(): Promise<CanonRead[]> {
  return [];
}
