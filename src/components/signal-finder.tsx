import { useEffect, useRef, useState } from "react";
import { CANON, DIVISIONS, type Division } from "@/lib/canon";
import { noteCanonRead, recentCanonReads, type CanonRead } from "@/lib/canon-log";
import {
  searchBook,
  verseLabel,
  verseText,
  type BookText,
  type VerseHit,
} from "@/lib/scripture";
import { bookPath, chapterPath } from "@/lib/canon-paths";
import { ShelfStatusLabel } from "@/components/reading-page";
import { SWAGG_HOME_URL, shelfTextStatus } from "@/lib/text-status";

type Place = { part: number; chapter: number; verse: number };

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function SignalFinder() {
  const [division, setDivision] = useState<Division | "All">("All");
  const [openId, setOpenId] = useState(1);
  const [place, setPlace] = useState<Place>({ part: 0, chapter: 1, verse: 0 });
  const [text, setText] = useState<BookText | null>(null);
  const [missing, setMissing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<Array<VerseHit | { kind: "book"; n: number }> | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [reads, setReads] = useState<CanonRead[]>([]);
  const cache = useRef(new Map<number, BookText | null>());
  const verseRef = useRef<HTMLParagraphElement | null>(null);
  const logged = useRef<string | null>(null);
  const ready = useRef(false);

  useEffect(() => {
    let cancel = false;
    void recentCanonReads().then((rows) => {
      if (cancel) return;
      const last = rows[0];
      const book = last?.book ?? 1;
      const chapter = last?.chapter ?? 1;
      const part = last?.part ?? 0;
      logged.current = `${book}:${part}:${chapter}`;
      ready.current = true;
      setReads(rows);
      setOpenId(book);
      setPlace({ part, chapter, verse: 0 });
    });
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    const key = `${openId}:${place.part}:${place.chapter}`;
    if (key === logged.current) return;
    logged.current = key;
    let cancel = false;
    void noteCanonRead(openId, place.part, place.chapter).then(async () => {
      const rows = await recentCanonReads();
      if (!cancel) setReads(rows);
    });
    return () => {
      cancel = true;
    };
  }, [openId, place.part, place.chapter]);

  useEffect(() => {
    let cancel = false;
    setLoading(true);
    setMissing(false);
    const cached = cache.current.get(openId);
    if (cached !== undefined) {
      setText(cached);
      setMissing(cached === null);
      setLoading(false);
      return;
    }
    fetch(`/texts/${openId}.json`)
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as BookText;
      })
      .then((data) => {
        if (cancel) return;
        cache.current.set(openId, data);
        setText(data);
        setMissing(data === null);
        setLoading(false);
      })
      .catch(() => {
        if (cancel) return;
        setText(null);
        setMissing(true);
        setLoading(false);
      });
    return () => {
      cancel = true;
    };
  }, [openId]);

  useEffect(() => {
    verseRef.current?.scrollIntoView({ block: "center" });
  }, [place, text]);

  const open = CANON.find((book) => book.n === openId) ?? CANON[46]!;
  const shelf = CANON.filter((book) => division === "All" || book.division === division);
  const section = text?.parts[place.part] ?? text?.parts[0];
  const verses = section?.chapters[(place.chapter || 1) - 1] ?? [];

  function showVerse(hit: VerseHit) {
    setOpenId(hit.n);
    setPlace({ part: hit.part, chapter: hit.chapter, verse: hit.verse });
  }

  function downloadBook() {
    if (!text) return;
    const lines = [`${open.n}. ${open.name}`, "", text.source, ""];
    if (text.note) lines.push(text.note, "");
    for (const part of text.parts) {
      if (text.parts.length > 1) lines.push(part.title, "");
      part.chapters.forEach((chapter, index) => {
        lines.push(`Chapter ${index + 1}`, "");
        chapter.forEach((line, verseIndex) =>
          lines.push(`${verseLabel(line, verseIndex)} ${verseText(line)}`),
        );
        lines.push("");
      });
    }
    const file = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${String(open.n).padStart(2, "0")}-${open.name.replace(/[^\w]+/g, "-").replace(/^-|-$/g, "")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function loadBook(n: number): Promise<BookText | null> {
    if (cache.current.has(n)) return cache.current.get(n) ?? null;
    const res = await fetch(`/texts/${n}.json`);
    if (!res.ok) {
      cache.current.set(n, null);
      return null;
    }
    const data = (await res.json()) as BookText;
    cache.current.set(n, data);
    return data;
  }

  async function runFinder() {
    const trimmed = query.trim();
    const needle = trimmed.toLowerCase();
    if (!needle) {
      setNote("Type a word.");
      setHits(null);
      return;
    }
    setSearching(true);
    try {
      const manifest = (await (await fetch("/texts/manifest.json")).json()) as { books: number[] };
      const verseHits: VerseHit[] = [];
      for (const n of manifest.books) {
        if (verseHits.length >= 12) break;
        const book = await loadBook(n);
        if (!book) continue;
        verseHits.push(...searchBook(n, book, needle, 12 - verseHits.length));
      }
      const named = CANON.filter((book) => {
        const hay = `${book.name} ${book.about}`.toLowerCase();
        return hay.includes(needle) && !verseHits.some((hit) => hit.n === book.n);
      }).map((book) => ({ kind: "book" as const, n: book.n }));
      setHits([...verseHits, ...named].slice(0, 12));
      setNote(null);
      const first = verseHits[0];
      if (first) showVerse(first);
    } catch {
      setNote("The text did not load.");
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="min-h-screen bg-parchment text-ink">
      <header className="bg-ink text-parchment">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 py-5 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-seal uppercase">Bible</p>
            <h1 className="font-display text-4xl leading-none sm:text-5xl">81 Canon Bible</h1>
            <p className="mt-2 max-w-md text-sm text-parchment/80">
              The Ethiopian Orthodox broader canon, read here for nothing.
            </p>
          </div>
          <div className="flex flex-col items-end gap-3">
            <nav className="flex flex-wrap justify-end gap-2" aria-label="Primary navigation">
              <a
                href="/canon"
                className="inline-flex min-h-11 items-center rounded-full border border-parchment/40 px-4 text-sm font-semibold"
              >
                Canon guide
              </a>
              <a
                href={SWAGG_HOME_URL}
                className="inline-flex min-h-11 items-center rounded-full border border-parchment/40 px-4 text-sm font-semibold"
              >
                SWAGG Consulting
              </a>
            </nav>
            <p className="font-display text-3xl leading-none">$0.00</p>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <section className="order-2 grid content-start gap-4 lg:order-1" aria-label="Canon shelf">
          <div className="flex gap-2 overflow-x-auto pb-1">
            <Chip pressed={division === "All"} onClick={() => setDivision("All")}>
              Canon index: 81
            </Chip>
            {DIVISIONS.map((item) => (
              <Chip key={item} pressed={division === item} onClick={() => setDivision(item)}>
                {item}
              </Chip>
            ))}
          </div>
          <ol className="grid gap-1">
            {shelf.map((book) => (
              <li key={book.n}>
                <a
                  href={bookPath(book)}
                  aria-current={book.n === open.n ? "true" : undefined}
                  className={cx(
                    "flex min-h-11 w-full items-baseline gap-3 rounded-xl px-3 py-2 text-left",
                    book.n === open.n ? "bg-ink text-parchment" : "hover:bg-card",
                  )}
                >
                  <span className="w-8 shrink-0 text-sm tabular-nums opacity-70">{book.n}</span>
                  <span className="font-display text-lg leading-tight">{book.name}</span>
                  <span
                    className={cx(
                      "ml-auto shrink-0 text-xs font-semibold",
                      book.n === open.n ? "text-parchment" : "text-seal",
                    )}
                  >
                    {book.division}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <div className="order-1 grid content-start gap-4 lg:sticky lg:top-4 lg:order-2 lg:self-start">
          <article className="rounded-3xl bg-card p-5 shadow-card">
            <p className="text-xs font-semibold tracking-[0.16em] text-seal uppercase">
              {open.division} · book {open.n}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <h2 className="font-display text-4xl">{open.name}</h2>
              {text ? <ShelfStatusLabel status={shelfTextStatus(text.note)} /> : null}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{open.about}</p>
            {loading ? <p className="mt-4 text-sm">Opening the book…</p> : null}
            {missing ? (
              <p className="mt-4 text-sm">
                No public-domain English text is on this shelf for this book. The line above is only
                a description.
              </p>
            ) : null}
            {text && section ? (
              <>
                <div className="mt-4 flex flex-wrap items-end gap-2">
                  {text.parts.length > 1 ? (
                    <label className="grid gap-1 text-xs font-semibold">
                      Part
                      <select
                        value={place.part}
                        onChange={(event) =>
                          setPlace({ part: Number(event.target.value), chapter: 1, verse: 0 })
                        }
                        className="min-h-11 rounded-xl bg-parchment px-3 text-sm"
                      >
                        {text.parts.map((item, index) => (
                          <option key={item.title} value={index}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </label>
                  ) : null}
                  <label className="grid gap-1 text-xs font-semibold">
                    Chapter
                    <select
                      value={place.chapter}
                      onChange={(event) =>
                        setPlace({
                          part: place.part,
                          chapter: Number(event.target.value),
                          verse: 0,
                        })
                      }
                      className="min-h-11 rounded-xl bg-parchment px-3 text-sm"
                    >
                      {section.chapters.map((_, index) => (
                        <option key={index + 1} value={index + 1}>
                          {index + 1}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    onClick={downloadBook}
                    className="inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-sm font-semibold text-parchment"
                  >
                    Download
                  </button>
                  <a
                    href={`${chapterPath(open, section.title, text.parts.length, place.chapter)}#chapter-text`}
                    className="inline-flex min-h-11 items-center rounded-full border border-ink px-4 text-sm font-semibold"
                  >
                    Reading page
                  </a>
                </div>
                <div className="mt-4 max-h-[28rem] overflow-y-auto pr-1">
                  {verses.map((line, index) => {
                    const verse = index + 1;
                    const marked = place.verse === verse;
                    return (
                      <p
                        key={verse}
                        ref={marked ? verseRef : undefined}
                        className={cx("mb-2 text-base leading-relaxed", marked && "bg-parchment")}
                      >
                        <span className="mr-2 text-xs font-semibold text-seal tabular-nums">
                          {verseLabel(line, index)}
                        </span>
                        {verseText(line)}
                      </p>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs text-muted">{text.source}</p>
                {text.note ? <p className="mt-1 text-xs text-muted">{text.note}</p> : null}
              </>
            ) : null}
          </article>

          <section className="rounded-3xl bg-card p-5 shadow-card" aria-label="Reading log">
            <h2 className="font-display text-2xl">Log</h2>
            <p className="mt-1 text-sm text-muted">Opens again on the last chapter. $0.00.</p>
            <ul className="mt-3 grid gap-1">
              {reads.map((row) => {
                const named = CANON.find((item) => item.n === row.book);
                return (
                  <li key={`${row.created_at}-${row.book}-${row.chapter}`} className="text-sm">
                    <span className="font-semibold">{named?.name ?? `Book ${row.book}`}</span>{" "}
                    {row.chapter}
                    <span className="ml-2 text-xs text-muted">
                      {new Date(row.created_at).toLocaleString()}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-3xl bg-card p-5 shadow-card" aria-label="Search the canon">
            <h2 className="font-display text-2xl">Search</h2>
            <p className="mt-1 text-sm text-muted">Every book that has a text. $0.00.</p>
            <label className="mt-3 grid gap-2 text-sm font-semibold" htmlFor="signal">
              Find a verse
              <input
                id="signal"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") void runFinder();
                }}
                placeholder="kingdom, Tobit, mercy"
                className="min-h-12 rounded-2xl bg-parchment px-4 text-base font-normal outline outline-line"
              />
            </label>
            <button
              type="button"
              onClick={() => void runFinder()}
              disabled={searching}
              className="mt-3 inline-flex min-h-12 items-center justify-center rounded-full bg-seal px-5 text-sm font-semibold text-parchment disabled:opacity-60"
            >
              {searching ? "Searching…" : "Search"}
            </button>
            {note ? (
              <p role="status" className="mt-3 text-sm">
                {note}
              </p>
            ) : null}
            {hits ? (
              hits.length === 0 ? (
                <p className="mt-3 text-sm text-muted">Nothing in that scope uses those words.</p>
              ) : (
                <ul className="mt-3 grid gap-2">
                  {hits.map((hit) => {
                    const book = CANON.find((item) => item.n === hit.n);
                    if (hit.kind === "book") {
                      return (
                        <li key={`book-${hit.n}`}>
                          <a
                            href={book ? bookPath(book) : "/canon"}
                            className="block min-h-11 w-full rounded-xl px-3 py-2 text-left hover:bg-parchment"
                          >
                            <span className="font-semibold">
                              {hit.n}. {book?.name}
                            </span>
                            <span className="mt-0.5 block text-sm text-muted">
                              Named on the shelf. Open its canon entry and source status.
                            </span>
                          </a>
                        </li>
                      );
                    }
                    return (
                      <li key={`${hit.n}-${hit.part}-${hit.chapter}-${hit.verse}`}>
                        <a
                          href={
                            book
                              ? `${chapterPath(book, hit.partTitle, hit.partCount, hit.chapter)}#verse-${hit.verse}`
                              : "/canon"
                          }
                          className="block min-h-11 w-full rounded-xl px-3 py-2 text-left hover:bg-parchment"
                        >
                          <span className="font-semibold">
                            {hit.partCount > 1 ? hit.partTitle : book?.name} {hit.chapter}:
                            {hit.label}
                          </span>
                          <span className="mt-0.5 block text-sm text-muted">{hit.text}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )
            ) : null}
          </section>
        </div>
      </main>
    </div>
  );
}

function Chip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cx(
        "min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold",
        pressed ? "bg-ink text-parchment" : "bg-card text-ink shadow-card",
      )}
    >
      {children}
    </button>
  );
}
