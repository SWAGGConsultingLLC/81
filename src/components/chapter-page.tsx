import { Breadcrumbs, ReadingShell, ShelfStatusLabel } from "@/components/reading-page";
import type { Book } from "@/lib/canon";
import { bookPath, chapterPath } from "@/lib/canon-paths";
import type { ChapterContent } from "@/lib/read-text";
import { verseLabel, verseText } from "@/lib/scripture";
import { shelfTextStatus } from "@/lib/text-status";

export function ChapterPage({ book, content }: { book: Book; content: ChapterContent }) {
  const part = content.parts[content.partIndex]!;
  const chapters = content.parts.flatMap((item, partIndex) =>
    Array.from({ length: item.chapterCount }, (_, index) => ({
      partIndex,
      partTitle: item.title,
      chapter: index + 1,
    })),
  );
  const current = chapters.findIndex(
    (item) => item.partIndex === content.partIndex && item.chapter === content.chapter,
  );
  const previous = current > 0 ? chapters[current - 1] : undefined;
  const next = current >= 0 && current < chapters.length - 1 ? chapters[current + 1] : undefined;
  const title =
    content.parts.length > 1
      ? `${part.title} ${content.chapter}`
      : `${book.name} ${content.chapter}`;

  return (
    <ReadingShell>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Canon", href: "/canon" },
          { label: book.name, href: bookPath(book) },
          { label: title },
        ]}
      />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <article
          id="chapter-text"
          className="scroll-mt-4 rounded-3xl bg-card p-5 shadow-card sm:p-7"
        >
          <header>
            <p className="text-xs font-semibold tracking-[0.16em] text-seal uppercase">
              {book.division} · book {book.n}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h1 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
              <ShelfStatusLabel status={shelfTextStatus(content.note)} />
            </div>
          </header>
          <nav
            className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3 text-sm font-semibold"
            aria-label="Chapter navigation"
          >
            {previous ? (
              <a
                href={chapterPath(book, previous.partTitle, content.parts.length, previous.chapter)}
                className="inline-flex min-h-11 items-center rounded-xl px-3 hover:bg-parchment"
              >
                ← {previous.partTitle} {previous.chapter}
              </a>
            ) : (
              <span />
            )}
            <a
              href={bookPath(book)}
              className="inline-flex min-h-11 items-center rounded-xl px-3 hover:bg-parchment"
            >
              Chapter index
            </a>
            {next ? (
              <a
                href={chapterPath(book, next.partTitle, content.parts.length, next.chapter)}
                className="inline-flex min-h-11 items-center rounded-xl px-3 hover:bg-parchment"
              >
                {next.partTitle} {next.chapter} →
              </a>
            ) : (
              <span />
            )}
          </nav>
          <div className="mt-6 max-w-prose">
            {content.verses.map((line, index) => {
              const verse = index + 1;
              return (
                <p
                  id={`verse-${verse}`}
                  key={verse}
                  className="mb-3 scroll-mt-6 text-base leading-relaxed"
                >
                  <span className="mr-2 text-xs font-semibold text-seal tabular-nums">
                    {verseLabel(line, index)}
                  </span>
                  {verseText(line)}
                </p>
              );
            })}
          </div>
          <footer className="mt-7 border-t border-line pt-4 text-xs leading-relaxed text-muted">
            <p>{content.source}</p>
            {content.note ? <p className="mt-2">{content.note}</p> : null}
          </footer>
        </article>

        <aside
          className="rounded-3xl bg-card p-5 shadow-card lg:sticky lg:top-4"
          aria-label="Chapter index"
        >
          <details open={content.parts.length > 1}>
            <summary className="min-h-11 cursor-pointer font-display text-2xl">Chapters</summary>
            <div className="mt-3 grid gap-5">
              {content.parts.map((item, partIndex) => (
                <section key={item.title}>
                  {content.parts.length > 1 ? (
                    <h2 className="font-display text-lg">{item.title}</h2>
                  ) : null}
                  <ol className="mt-2 grid grid-cols-5 gap-1 lg:grid-cols-4">
                    {Array.from({ length: item.chapterCount }, (_, index) => index + 1).map(
                      (chapter) => {
                        const selected =
                          partIndex === content.partIndex && chapter === content.chapter;
                        return (
                          <li key={chapter}>
                            <a
                              href={chapterPath(book, item.title, content.parts.length, chapter)}
                              aria-current={selected ? "page" : undefined}
                              className={`flex min-h-11 items-center justify-center rounded-lg px-1 text-sm font-semibold ${selected ? "bg-ink text-parchment" : "bg-parchment hover:bg-ink hover:text-parchment"}`}
                            >
                              {chapter}
                            </a>
                          </li>
                        );
                      },
                    )}
                  </ol>
                </section>
              ))}
            </div>
          </details>
        </aside>
      </div>
    </ReadingShell>
  );
}
