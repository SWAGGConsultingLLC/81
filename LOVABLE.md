# Lovable handover — 81 Canon

Paste the prompt below into a new Lovable project. Then upload the `texts` folder from this zip into `public/texts`. Lovable cannot hold 35,000 verses inside a chat prompt. Do not connect Stripe. Do not add login. Price stays $0.00.

## Prompt

Build a single-page Bible called **81 Canon**. It is the broader 81-book canon used in the Ethiopian Orthodox count. The price is **$0.00**. There is no account, no token purse, no checkout, and no paywall.

### Look

Parchment page, ink type, one seal color. Not a dashboard.

- Parchment `#f3ecdf`, ink `#1c1915`, seal `#8c2f2f`, card `#fffaf3`, muted text about `#5c564c`, hairline `#e4d9c8`.
- Titles in a real serif (Fraunces or Source Serif). Body in a plain sans.
- Header is ink with parchment type. Eyebrow: Bible. Title: 81 Canon. One line under it: The broader canon, read here for nothing. At the right, the price `$0.00` in the serif, not a button.
- Desktop: shelf on the left, reading desk on the right and sticky. Phone: reader first, shelf under it.
- Touch targets at least 44px. Division chips scroll sideways. The shelf is a numbered list, not cards stacked in a grid.

### Shelf

Eighty-one books, in this order, with these divisions. Open on Genesis, chapter 1.

Law: Genesis, Exodus, Leviticus, Numbers, Deuteronomy.

History: Joshua, Judges, Ruth, Samuel (one book, not split), Kings (one book), 1 Chronicles, 2 Chronicles, Kufale (Jubilees), Ezra and Nehemiah (together), Judith, Esther, 1 Meqabyan, II and III Meqabyan (together), The Josippon.

Writings: Henok (1 Enoch), Ezra (2nd) and Ezra Sutuel (one book), Tobit, Job, Psalms, Proverbs, Tegsat, Wisdom of Solomon, Ecclesiastes, Song of Solomon, Sirach.

Prophets: Isaiah, Jeremiah (this count keeps Lamentations and Baruch with Jeremiah), Ezekiel, Daniel, Hosea, Amos, Micah, Joel, Obadiah, Jonah, Nahum, Habakkuk, Zephaniah, Haggai, Zechariah, Malachi.

Gospel: Matthew, Mark, Luke, John.

Apostles: Acts, Romans, 1 Corinthians, 2 Corinthians, Galatians, Ephesians, Philippians, Colossians, 1 Thessalonians, 2 Thessalonians, 1 Timothy, 2 Timothy, Titus, Philemon, Hebrews, James, 1 Peter, 2 Peter, 1 John, 2 John, 3 John, Jude, Revelation.

Order: Mashafa Kidan I, Mashafa Kidan II, Sirate Tsion, Te'ezaz, Gitzew, Abtilis, Didascalia, Qalementos.

Filter chips: All 81, then each division. The selected row is ink. Show the division name on each row. Do not badge the Gospels as the only free books. The whole shelf is free.

Each book has a one-sentence description in plain English. Write those yourself in that voice. Do not invent chapter text.

### Text

Load `/texts/{n}.json` where `n` is the book number 1–81. Shape:

```json
{ "source": "King James Version, 1769…", "note": "optional", "parts": [{ "title": "Genesis", "chapters": [["verse 1", "verse 2"]] }] }
```

`chapters` is an array of chapters. Each chapter is an array of verse strings. Verse 1 is index 0.

If the file 404s, show the description and this sentence only: "No public-domain English text is on this shelf for this book. The line above is only a description." Never fabricate Enoch, Jubilees, Meqabyan, Tegsat, Josippon, or the eight church-order books.

Books that do have files are public-domain KJV 1769 plus the KJV Apocrypha. Show `source` and `note` under the chapter. Samuel, Kings, Ezra–Nehemiah, and the Jeremiah volume are one shelf entry with more than one part. A Part menu appears only when `parts.length > 1`.

### Reader

Chapter menu. Verses as paragraphs with the number in seal color. If a search opened a verse, scroll it into view and give it a parchment background. A **Download** button beside the chapter menu saves the open book as plain text: book title, source, then each part and chapter, lines like `1 In the beginning…`. No button when there is no file.

### Search

One field. Placeholder: kingdom, Tobit, mercy. Enter or a Search button. Search every book that has a JSON file, case-insensitive, stop at 12 verse hits. Also list shelf names whose name or description matches, if that book was not already in the verse hits. A hit shows `Name chapter:verse` and the verse. Clicking it opens that book, part, chapter, and verse. No charge copy. No "token".

### Do not add

Stripe, checkout, login, likes, comments, AI chat, a reading plan, audio, or a second page. One screen.
