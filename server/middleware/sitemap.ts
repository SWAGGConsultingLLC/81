import { CANON } from "../../src/lib/canon";
import { absoluteUrl, bookPath, chapterPath } from "../../src/lib/canon-paths";
import { TEXT_INDEX } from "../../src/lib/text-index";

interface SitemapEvent {
  url: URL;
  req: { method: string };
}

function renderSitemap(): string {
  const urls = [absoluteUrl("/"), absoluteUrl("/canon")];
  for (const entry of TEXT_INDEX) {
    const book = CANON.find((item) => item.n === entry.n);
    if (!book) continue;
    urls.push(absoluteUrl(bookPath(book)));
    for (const part of entry.parts) {
      const [partTitle, chapterCount] = part;
      for (let chapter = 1; chapter <= chapterCount; chapter += 1) {
        urls.push(absoluteUrl(chapterPath(book, partTitle, entry.parts.length, chapter)));
      }
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `  <url><loc>${url}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
}

export default function sitemapMiddleware(
  event: SitemapEvent,
  next: () => unknown | Promise<unknown>,
): unknown | Promise<unknown> {
  const method = (event.req.method ?? "GET").toUpperCase();
  if ((method !== "GET" && method !== "HEAD") || event.url.pathname !== "/sitemap.xml") {
    return next();
  }
  // HEAD gets the same status and headers as GET, with no body (monitors and some crawlers probe with HEAD).
  return new Response(method === "HEAD" ? null : renderSitemap(), {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
