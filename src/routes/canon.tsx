import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, ReadingShell } from "@/components/reading-page";
import { CANON, DIVISIONS } from "@/lib/canon";
import { absoluteUrl, bookPath } from "@/lib/canon-paths";

const DESCRIPTION =
  "Explore the 81-book Ethiopian Orthodox Bible canon, understand how combined books are counted, and read available public-domain English texts online.";

export const Route = createFileRoute("/canon")({
  head: () => ({
    meta: [
      { title: "The 81-Book Ethiopian Orthodox Bible Canon — 81 Canon Bible" },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/canon") }],
  }),
  component: CanonGuide,
});

function CanonGuide() {
  return (
    <ReadingShell>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Canon guide" }]} />
      <article className="grid gap-8">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-seal uppercase">Canon guide</p>
          <h1 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">
            The 81-Book Ethiopian Orthodox Bible Canon
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            The Ethiopian Orthodox Tewahedo Church counts 46 Old Testament books and 35 New
            Testament books. This guide explains the count and identifies which texts are currently
            readable in this edition.
          </p>
        </header>

        <section
          className="grid gap-4 rounded-3xl bg-card p-5 shadow-card sm:p-6"
          aria-labelledby="count-title"
        >
          <h2 id="count-title" className="font-display text-2xl">
            How the count works
          </h2>
          <div className="grid max-w-3xl gap-3 text-base leading-relaxed">
            <p>
              The count is not identical to a list of separately bound modern volumes. First and
              Second Samuel are counted together as Samuel; First and Second Kings are counted
              together as Kings. Ezra and Nehemiah form one entry, as do Second and Third Meqabyan.
            </p>
            <p>
              Jeremiah is presented here with Lamentations and Baruch. Daniel includes the Prayer of
              Azariah, Susanna, and Bel and the Dragon. Esther includes its additions. These works
              are present within their parent entries rather than omitted.
            </p>
            <p>
              The eight church-order entries at the end of the canon are not additional gospels.
              They preserve teaching, covenant, and church-order material associated with the
              broader New Testament count.
            </p>
          </div>
        </section>

        <section
          className="grid gap-4 rounded-3xl bg-card p-5 shadow-card sm:p-6"
          aria-labelledby="edition-title"
        >
          <h2 id="edition-title" className="font-display text-2xl">
            About this edition
          </h2>
          <div className="grid max-w-3xl gap-3 text-base leading-relaxed">
            <p>
              The shelf lists all 81 canonical entries. Readable texts use public-domain English
              editions, including the King James Version, 1769, with the Apocrypha, and R. H.
              Charles’s 1913 translation of 1 Enoch. Each reading page identifies its source.
              Entries without a text provide a description only; they are not represented as
              complete scripture texts.
            </p>
            <p>
              The entry labeled Ezra (2nd) and Ezra Sutuel currently presents First and Second
              Esdras from the King James Apocrypha. Its source note explicitly states that this is
              related material, not a separate Ge’ez text.
            </p>
            <p>
              Canon reference:{" "}
              <a
                href="https://www.ethiopianorthodox.org/english/canonical/books.html"
                className="font-semibold text-seal underline underline-offset-4"
              >
                The Ethiopian Orthodox Tewahedo Church
              </a>
              .
            </p>
          </div>
        </section>

        <section aria-labelledby="shelf-title" className="grid gap-5">
          <div>
            <h2 id="shelf-title" className="font-display text-3xl">
              Browse the canon
            </h2>
            <p className="mt-2 text-sm text-muted">
              Open any entry for its source status and available chapters.
            </p>
          </div>
          {DIVISIONS.map((division) => (
            <section key={division} aria-labelledby={`division-${division}`} className="grid gap-2">
              <h3 id={`division-${division}`} className="font-display text-2xl">
                {division}
              </h3>
              <ol className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
                {CANON.filter((book) => book.division === division).map((book) => (
                  <li key={book.n}>
                    <a
                      href={bookPath(book)}
                      className="flex min-h-11 items-baseline gap-3 rounded-xl px-3 py-2 hover:bg-card"
                    >
                      <span className="w-8 shrink-0 text-sm tabular-nums text-muted">{book.n}</span>
                      <span className="font-display text-lg leading-tight">{book.name}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </section>
      </article>
    </ReadingShell>
  );
}
