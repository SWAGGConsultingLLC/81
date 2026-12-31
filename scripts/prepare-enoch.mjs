import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliDecompressSync } from "node:zlib";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const packed = readFileSync(resolve(root, "scripts/enoch-1913.br.b64"), "utf8").replace(/\s/g, "");
const json = brotliDecompressSync(Buffer.from(packed, "base64"));
const book = JSON.parse(json.toString("utf8"));
const chapters = book.parts?.[0]?.chapters;

if (!Array.isArray(chapters) || chapters.length !== 108 || chapters.some((chapter) => !chapter.length)) {
  throw new Error("The Henok release asset must contain 108 non-empty chapters");
}

const output = resolve(root, "public/texts/14.json");
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, json);
console.log(`[enoch] prepared ${chapters.length} chapters for book 14`);
