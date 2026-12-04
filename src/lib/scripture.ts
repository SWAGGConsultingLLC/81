export type Part = { title: string; chapters: string[][] };

export type BookText = { source: string; note?: string; parts: Part[] };

export type VerseHit = {
  kind: "verse";
  n: number;
  part: number;
  partTitle: string;
  partCount: number;
  chapter: number;
  verse: number;
  text: string;
};

export function searchBook(n: number, book: BookText, needle: string, limit: number): VerseHit[] {
  const hits: VerseHit[] = [];
  for (let part = 0; part < book.parts.length && hits.length < limit; part += 1) {
    const section = book.parts[part]!;
    for (let chapter = 0; chapter < section.chapters.length && hits.length < limit; chapter += 1) {
      const verses = section.chapters[chapter]!;
      for (let verse = 0; verse < verses.length && hits.length < limit; verse += 1) {
        const text = verses[verse]!;
        if (text.toLowerCase().includes(needle)) {
          hits.push({
            kind: "verse",
            n,
            part,
            partTitle: section.title,
            partCount: book.parts.length,
            chapter: chapter + 1,
            verse: verse + 1,
            text,
          });
        }
      }
    }
  }
  return hits;
}
