import type { Book } from "@/lib/canon";

export const SITE_URL = "https://81.grok.me";

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function bookPath(book: Book): string {
  return `/books/${slugify(book.name)}`;
}

export function chapterPath(
  book: Book,
  partTitle: string,
  partCount: number,
  chapter: number,
): string {
  const base = bookPath(book);
  return partCount > 1 ? `${base}/${slugify(partTitle)}/${chapter}` : `${base}/${chapter}`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
