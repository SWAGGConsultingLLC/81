import { createServerFn } from "@tanstack/react-start";
import type { BookText, Verse } from "@/lib/scripture";

export type PartSummary = {
  title: string;
  chapterCount: number;
};

export type BookSummary = {
  source: string;
  note?: string;
  parts: PartSummary[];
};

export type ChapterContent = BookSummary & {
  partIndex: number;
  chapter: number;
  verses: Verse[];
};

async function readBookText(n: number): Promise<BookText | null> {
  const { getRequestUrl } = await import("@tanstack/react-start/server");
  const url = new URL(`/texts/${n}.json`, getRequestUrl());
  const response = await fetch(url);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Unable to load book ${n}: ${response.status}`);
  return (await response.json()) as BookText;
}

function summarize(text: BookText): BookSummary {
  return {
    source: text.source,
    ...(text.note ? { note: text.note } : {}),
    parts: text.parts.map((part) => ({ title: part.title, chapterCount: part.chapters.length })),
  };
}

export const getBookSummary = createServerFn({ method: "GET" })
  .validator((n: number) => {
    if (!Number.isInteger(n) || n < 1 || n > 81) throw new Error("Invalid canonical book number");
    return n;
  })
  .handler(async ({ data: n }): Promise<BookSummary | null> => {
    const text = await readBookText(n);
    return text ? summarize(text) : null;
  });

export const getChapterContent = createServerFn({ method: "GET" })
  .validator((input: { n: number; part: number; chapter: number }) => {
    if (
      !Number.isInteger(input.n) ||
      input.n < 1 ||
      input.n > 81 ||
      !Number.isInteger(input.part) ||
      input.part < 0 ||
      !Number.isInteger(input.chapter) ||
      input.chapter < 1
    ) {
      throw new Error("Invalid scripture location");
    }
    return input;
  })
  .handler(async ({ data: input }): Promise<ChapterContent | null> => {
    const text = await readBookText(input.n);
    const section = text?.parts[input.part];
    const verses = section?.chapters[input.chapter - 1];
    if (!text || !section || !verses) return null;
    return {
      ...summarize(text),
      partIndex: input.part,
      chapter: input.chapter,
      verses,
    };
  });
