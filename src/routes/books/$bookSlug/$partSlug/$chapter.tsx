import { createFileRoute, notFound } from "@tanstack/react-router";
import { ChapterPage } from "@/components/chapter-page";
import { CANON, type Book } from "@/lib/canon";
import { absoluteUrl, chapterPath, slugify } from "@/lib/canon-paths";
import { chapterLd, jsonLdScript } from "@/lib/jsonld";
import { getChapterContent, type ChapterContent } from "@/lib/read-text";

type LoaderData = { book: Book; content: ChapterContent };

export const Route = createFileRoute("/books/$bookSlug/$partSlug/$chapter")({
  loader: async ({ params }): Promise<LoaderData> => {
    const book = CANON.find((item) => slugify(item.name) === params.bookSlug);
    if (!book || !/^[1-9]\d*$/.test(params.chapter)) throw notFound();
    const summary = await getChapterContent({
      data: { n: book.n, part: 0, chapter: 1 },
    });
    if (!summary || summary.parts.length < 2) throw notFound();
    const partIndex = summary.parts.findIndex((part) => slugify(part.title) === params.partSlug);
    if (partIndex < 0) throw notFound();
    const content = await getChapterContent({
      data: { n: book.n, part: partIndex, chapter: Number(params.chapter) },
    });
    if (!content) throw notFound();
    return { book, content };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { book, content } = loaderData;
    const part = content.parts[content.partIndex]!;
    const title = `${part.title} ${content.chapter}`;
    return {
      meta: [
        { title: `${title} — ${book.name} — 81 Canon Bible` },
        {
          name: "description",
          content: `Read ${title} from ${book.name} online. ${content.source}`,
        },
        { name: "robots", content: "index,follow" },
      ],
      links: [
        {
          rel: "canonical",
          href: absoluteUrl(chapterPath(book, part.title, content.parts.length, content.chapter)),
        },
      ],
      scripts: [
        jsonLdScript(chapterLd(book, part.title, content.parts.length, content.chapter, title)),
      ],
    };
  },
  component: MultiPartChapterRoute,
});

function MultiPartChapterRoute() {
  const { book, content } = Route.useLoaderData();
  return <ChapterPage book={book} content={content} />;
}
