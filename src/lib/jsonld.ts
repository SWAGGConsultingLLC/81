import { absoluteUrl, bookPath, chapterPath } from "@/lib/canon-paths";
import type { Book } from "@/lib/canon";

/** Escape "<" so the JSON can never close the <script> element. */
export function jsonLdScript(data: Record<string, unknown>) {
  return { type: "application/ld+json", children: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "81 Canon Bible",
  url: absoluteUrl("/"),
  inLanguage: "en",
});

export const canonGuideLd = () => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "The 81-Book Ethiopian Orthodox Bible Canon",
  url: absoluteUrl("/canon"),
  inLanguage: "en",
  isPartOf: { "@type": "WebSite", name: "81 Canon Bible", url: absoluteUrl("/") },
});

/** Only emit for books whose English text is actually loaded (missing-text pages stay noindex and carry no Book markup). */
export const bookLd = (book: Book, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Book",
  name: book.name,
  url: absoluteUrl(bookPath(book)),
  description,
  inLanguage: "en",
  isAccessibleForFree: true,
  isPartOf: { "@type": "CreativeWork", name: "81 Canon Bible", url: absoluteUrl("/") },
});

export const chapterLd = (
  book: Book,
  partTitle: string,
  partCount: number,
  chapter: number,
  name: string,
) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name,
  url: absoluteUrl(chapterPath(book, partTitle, partCount, chapter)),
  inLanguage: "en",
  isAccessibleForFree: true,
  isPartOf: { "@type": "Book", name: book.name, url: absoluteUrl(bookPath(book)) },
});
