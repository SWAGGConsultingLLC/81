import { createFileRoute, notFound } from "@tanstack/react-router";
import { Breadcrumbs, ReadingShell, ShelfStatusLabel } from "@/components/reading-page";
import { CANON, type Book } from "@/lib/canon";
import { absoluteUrl, bookPath, chapterPath, slugify } from "@/lib/canon-paths";
import { getBookSummary, type BookSummary } from "@/lib/read-text";
import { shelfTextStatus } from "@/lib/text-status";

type LoaderData = { book: Book; text: BookSummary | null };

export const Route = createFileRoute("/books/$bookSlug/")({
  loader: async ({ params }): Promise<LoaderData> => {
    const book = CANON.find((item) => slugify(item.name) === params.bookSlug);
    if (!book) throw notFound();
    const text = await getBookSummary({ data: book.n });
    return { book, text };
  },
  head: ({ loaderData }) => {
    const book = loaderData?.book;
    const text = loaderData?.text;
    if (!book) return {};
    const isHenok = book.n === 14;
    const title = isHenok
      ? "Henok (1 Enoch) Online | Book of Enoch — 81 Canon Bible"
      : text
        ? `Read ${book.name} Online — 81 Canon Bible`
        : `${book.name} — 81 Canon Bible`;
    const description = isHenok
      ? "Read the Book of Enoch (1 Enoch, Henok) online in R. H. Charles’s 1913 public-domain English translation, with all 108 chapters in the 81-book Ethiopian Orthodox Bible canon."
      : text
        ? `Read ${book.name} online in the 81-book Ethiopian Orthodox Bible canon. ${book.about}`
        : `${book.name} in the 81-book Ethiopian Orthodox Bible canon. Canon description; English text not yet included.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: text ? "index,follow" : "noindex,follow" },
      ],
      links: [{ rel: "canonical", href: absoluteUrl(bookPath(book)) }],
    };
  },
  component: BookPage,
});

function BookPage() {
  const { book, text } = Route.useLoaderData();
  return (
    <ReadingShell>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Canon", href: "/canon" },
          { label: book.name },
        ]}
      />
      <article className="grid gap-6">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-seal uppercase">
            {book.division} · book {book.n}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="font-display text-4xl leading-tight sm:text-5xl">{book.name}</h1>
            {text ? <ShelfStatusLabel status={shelfTextStatus(text.note)} /> : null}
          </div>
          <p className="mt-4 text-base leading-relaxed text-muted">{book.about}</p>
        </header>

        {text ? (
          <section
            className="grid gap-6 rounded-3xl bg-card p-5 shadow-card sm:p-6"
            aria-labelledby="chapters-title"
          >
            <div>
              <h2 id="chapters-title" className="font-display text-3xl">
                Read {book.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text.source}</p>
              {text.note ? (
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{text.note}</p>
              ) : null}
            </div>
            <div className="grid gap-6">
              {text.parts.map((part) => (
                <section key={part.title} aria-labelledby={`part-${slugify(part.title)}`}>
                  {text.parts.length > 1 ? (
                    <h3 id={`part-${slugify(part.title)}`} className="font-display text-2xl">
                      {part.title}
                    </h3>
                  ) : null}
                  <ol className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8 lg:grid-cols-12">
                    {Array.from({ length: part.chapterCount }, (_, index) => index + 1).map(
                      (chapter) => (
                        <li key={chapter}>
                          <a
                            href={chapterPath(book, part.title, text.parts.length, chapter)}
                            className="flex min-h-11 items-center justify-center rounded-xl bg-parchment px-2 text-sm font-semibold hover:bg-ink hover:text-parchment"
                            aria-label={`${part.title} chapter ${chapter}`}
                          >
                            {chapter}
                          </a>
                        </li>
                      ),
                    )}
                  </ol>
                </section>
              ))}
            </div>
          </section>
        ) : (
          <section
            className="max-w-3xl rounded-3xl bg-card p-5 shadow-card sm:p-6"
            aria-labelledby="status-title"
          >
            <h2 id="status-title" className="font-display text-2xl">
              Text not yet included
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              This is a canon description, not the text of {book.name}. No public-domain English
              text is currently loaded for this entry.
            </p>
          </section>
        )}
      </article>
    </ReadingShell>
  );
}
