export type Division = "Law" | "History" | "Writings" | "Prophets" | "Gospel" | "Apostles" | "Order";

export type Book = {
  n: number;
  name: string;
  division: Division;
  free: boolean;
  about: string;
  read?: string;
  cite?: string;
};

export const DIVISIONS: Division[] = ["Law", "History", "Writings", "Prophets", "Gospel", "Apostles", "Order"];

/** Traditional 46 + 35 count. Some older volumes are grouped into one canonical book. */
export const CANON: Book[] = [
  { n: 1, name: "Genesis", division: "Law", free: false, about: "Beginning of the world, the family, and the promise that outlives a flood." },
  { n: 2, name: "Exodus", division: "Law", free: false, about: "A people leave a kingdom. The law is given on the mountain." },
  { n: 3, name: "Leviticus", division: "Law", free: false, about: "How a camp stays fit to approach what is holy." },
  { n: 4, name: "Numbers", division: "Law", free: false, about: "The long count in the wilderness, and the complaints that stretch it." },
  { n: 5, name: "Deuteronomy", division: "Law", free: false, about: "The law said again, on the edge of the land, before Moses stops." },
  { n: 6, name: "Joshua", division: "History", free: false, about: "Crossing in, and the division of what was promised." },
  { n: 7, name: "Judges", division: "History", free: false, about: "When there was no king, the same fall happens in a cycle." },
  { n: 8, name: "Ruth", division: "History", free: false, about: "A foreigner stays, and a family line continues through a field." },
  { n: 9, name: "Samuel", division: "History", free: false, about: "Counted as one book. The last judge, then Saul, then David." },
  { n: 10, name: "Kings", division: "History", free: false, about: "Counted as one book. The throne splits, and the exile closes it." },
  { n: 11, name: "1 Chronicles", division: "History", free: false, about: "The same kingdom, told through names, worship, and David's house." },
  { n: 12, name: "2 Chronicles", division: "History", free: false, about: "Temple, kings of Judah, and the fall that sends them away." },
  { n: 13, name: "Kufale (Jubilees)", division: "History", free: false, about: "Genesis retold in jubilee weeks. The canon keeps it beside the Law." },
  { n: 14, name: "Henok (1 Enoch)", division: "Writings", free: false, about: "Visions of judgment, watchers, and a figure called the Son of Man." },
  { n: 15, name: "Ezra and Nehemiah", division: "History", free: false, about: "Counted together. The return, the wall, and the reading of the law." },
  { n: 16, name: "Ezra (2nd) and Ezra Sutuel", division: "Writings", free: false, about: "Counted as one. Later Ezra traditions, questions after the ruin." },
  { n: 17, name: "Tobit", division: "Writings", free: false, about: "A blind man, a journey, and a burial no one else would do." },
  { n: 18, name: "Judith", division: "History", free: false, about: "A city under siege, and one woman who ends the general." },
  { n: 19, name: "Esther", division: "History", free: false, about: "A court, a decree, and a people who were not supposed to survive it." },
  { n: 20, name: "1 Meqabyan", division: "History", free: false, about: "Ethiopic, not the Greek Maccabees. A king's test of three brothers." },
  { n: 21, name: "II and III Meqabyan", division: "History", free: false, about: "Counted as one canonical book. Further Meqabyan stories of fidelity under kings." },
  { n: 22, name: "Job", division: "Writings", free: false, about: "A good man loses everything and will not take a cheap answer." },
  { n: 23, name: "Psalms", division: "Writings", free: false, about: "The prayer book. Praise, anger, and the long wait, side by side." },
  { n: 24, name: "Proverbs", division: "Writings", free: false, about: "Short instruction. Wisdom is pictured as someone you can refuse." },
  { n: 25, name: "Tegsat", division: "Writings", free: false, about: "The Book of Correction. Counted apart from Proverbs in this canon." },
  { n: 26, name: "Wisdom of Solomon", division: "Writings", free: false, about: "A defense of wisdom, and of the righteous who die early." },
  { n: 27, name: "Ecclesiastes", division: "Writings", free: false, about: "The collector says the work under the sun does not keep what it earns." },
  { n: 28, name: "Song of Solomon", division: "Writings", free: false, about: "Love poems. The canon did not blush and take them out." },
  { n: 29, name: "Sirach", division: "Writings", free: false, about: "Joshua ben Sirach's instruction. Practical, sharp, and long." },
  { n: 30, name: "Isaiah", division: "Prophets", free: false, about: "Judgment on a proud city, then a servant, then a road home." },
  { n: 31, name: "Jeremiah", division: "Prophets", free: false, about: "Counted with the laments and Baruch in this tradition. The prophet who was not believed." },
  { n: 32, name: "Ezekiel", division: "Prophets", free: false, about: "A vision by the river, a ruined temple, and dry bones told to stand." },
  { n: 33, name: "Daniel", division: "Prophets", free: false, about: "A court in exile. Dreams, a furnace, and a count of empires." },
  { n: 34, name: "Hosea", division: "Prophets", free: false, about: "A marriage used as a picture of a people who keep leaving." },
  { n: 35, name: "Amos", division: "Prophets", free: false, about: "A herdsman against worship that ignores the poor." },
  { n: 36, name: "Micah", division: "Prophets", free: false, about: "What is required: do justly, love mercy, walk humbly." },
  { n: 37, name: "Joel", division: "Prophets", free: false, about: "Locusts, then a promise that the spirit is poured out." },
  { n: 38, name: "Obadiah", division: "Prophets", free: false, about: "The shortest prophet. A word against Edom for standing aside." },
  { n: 39, name: "Jonah", division: "Prophets", free: false, about: "A prophet runs, a city repents, and he is angry that mercy worked." },
  { n: 40, name: "Nahum", division: "Prophets", free: false, about: "Nineveh, later. The empire that Jonah spared does not last." },
  { n: 41, name: "Habakkuk", division: "Prophets", free: false, about: "A complaint: why do the violent keep the field?" },
  { n: 42, name: "Zephaniah", division: "Prophets", free: false, about: "A day of the Lord, and a remnant told to sing anyway." },
  { n: 43, name: "Haggai", division: "Prophets", free: false, about: "Stop paneling your own houses. The temple is still in rubble." },
  { n: 44, name: "Zechariah", division: "Prophets", free: false, about: "Night visions after the return, and a king who comes lowly." },
  { n: 45, name: "Malachi", division: "Prophets", free: false, about: "The last of the twelve. A messenger, and a question about tired offerings." },
  { n: 46, name: "The Josippon", division: "History", free: false, about: "A history of the Jews kept in the broader count. Not the Greek Josephus." },
  {
    n: 47,
    name: "Matthew",
    division: "Gospel",
    free: true,
    about: "The gospel written for readers who know the law and the prophets.",
    cite: "Matthew 5:3–6, King James Version. Public domain.",
    read: "Blessed are the poor in spirit: for theirs is the kingdom of heaven. Blessed are they that mourn: for they shall be comforted. Blessed are the meek: for they shall inherit the earth. Blessed are they which do hunger and thirst after righteousness: for they shall be filled.",
  },
  {
    n: 48,
    name: "Mark",
    division: "Gospel",
    free: true,
    about: "The short gospel. It starts at once and keeps moving.",
    cite: "Mark 1:1, 14–15, King James Version. Public domain.",
    read: "The beginning of the gospel of Jesus Christ, the Son of God. Now after that John was put in prison, Jesus came into Galilee, preaching the gospel of the kingdom of God, and saying, The time is fulfilled, and the kingdom of God is at hand: repent ye, and believe the gospel.",
  },
  {
    n: 49,
    name: "Luke",
    division: "Gospel",
    free: true,
    about: "An ordered account, written so a reader can know what was delivered.",
    cite: "Luke 1:1–4, King James Version. Public domain.",
    read: "Forasmuch as many have taken in hand to set forth in order a declaration of those things which are most surely believed among us, even as they delivered them unto us, which from the beginning were eyewitnesses, and ministers of the word; it seemed good to me also, having had perfect understanding of all things from the very first, to write unto thee in order, most excellent Theophilus, that thou mightest know the certainty of those things, wherein thou hast been instructed.",
  },
  {
    n: 50,
    name: "John",
    division: "Gospel",
    free: true,
    about: "The gospel that begins before the beginning, and stays on the word.",
    cite: "John 1:1–5, King James Version. Public domain.",
    read: "In the beginning was the Word, and the Word was with God, and the Word was God. The same was in the beginning with God. All things were made by him; and without him was not any thing made that was made. In him was life; and the life was the light of men. And the light shineth in darkness; and the darkness comprehended it not.",
  },
  { n: 51, name: "Acts", division: "Apostles", free: false, about: "What the witnesses did after the ascension, city by city." },
  { n: 52, name: "Romans", division: "Apostles", free: false, about: "Paul's long argument: righteousness, the law, and a people grafted in." },
  { n: 53, name: "1 Corinthians", division: "Apostles", free: false, about: "A divided church. The body, the supper, and love that outlasts gifts." },
  { n: 54, name: "2 Corinthians", division: "Apostles", free: false, about: "Paul defends a ministry that looks weak and keeps going." },
  { n: 55, name: "Galatians", division: "Apostles", free: false, about: "Do not add a second gate to a freedom already given." },
  { n: 56, name: "Ephesians", division: "Apostles", free: false, about: "One new people, and a household ordered by that fact." },
  { n: 57, name: "Philippians", division: "Apostles", free: false, about: "A letter from custody. Joy, and a mind set on what is ahead." },
  { n: 58, name: "Colossians", division: "Apostles", free: false, about: "Christ is enough. Do not let extra visions demote him." },
  { n: 59, name: "1 Thessalonians", division: "Apostles", free: false, about: "A young church, and a word about those who have died." },
  { n: 60, name: "2 Thessalonians", division: "Apostles", free: false, about: "Do not quit work because you think the day has already come." },
  { n: 61, name: "1 Timothy", division: "Apostles", free: false, about: "How a congregation is led, and what a teacher is for." },
  { n: 62, name: "2 Timothy", division: "Apostles", free: false, about: "Paul's last charge. Keep the deposit." },
  { n: 63, name: "Titus", division: "Apostles", free: false, about: "Set the churches in Crete in order, and do not fight about genealogies." },
  { n: 64, name: "Philemon", division: "Apostles", free: false, about: "A personal letter about Onesimus, sent back as more than a servant." },
  { n: 65, name: "Hebrews", division: "Apostles", free: false, about: "The priesthood, the sacrifice, and a better covenant argued in full." },
  { n: 66, name: "James", division: "Apostles", free: false, about: "Faith that never moves a hand is called dead, plainly." },
  { n: 67, name: "1 Peter", division: "Apostles", free: false, about: "How to live when you are strangers and the pressure is real." },
  { n: 68, name: "2 Peter", division: "Apostles", free: false, about: "A warning against teachers who use freedom as a cover." },
  { n: 69, name: "1 John", division: "Apostles", free: false, about: "God is light. Love is the test that the claim is true." },
  { n: 70, name: "2 John", division: "Apostles", free: false, about: "A short letter: walk in truth, and do not host a false teaching." },
  { n: 71, name: "3 John", division: "Apostles", free: false, about: "Hospitality praised, and one man who shut the door." },
  { n: 72, name: "Jude", division: "Apostles", free: false, about: "Contend for the faith. It cites Enoch, which this canon also keeps." },
  { n: 73, name: "Revelation", division: "Apostles", free: false, about: "A vision to seven churches. Beasts, a city, and a last invitation." },
  { n: 74, name: "Mashafa Kidan I", division: "Order", free: false, about: "First Book of the Covenant. Church order counted in the broader 81." },
  { n: 75, name: "Mashafa Kidan II", division: "Order", free: false, about: "Second Book of the Covenant. Rules for the community, not a gospel." },
  { n: 76, name: "Sirate Tsion", division: "Order", free: false, about: "The Order of Zion. One of the Sinodos books attributed to the apostles." },
  { n: 77, name: "Te'ezaz", division: "Order", free: false, about: "The Book of Command. Another Sinodos section in the church-order count." },
  { n: 78, name: "Gitzew", division: "Order", free: false, about: "Part of the Sinodos. Kept in the eight books added to reach 35 in the New Testament count." },
  { n: 79, name: "Abtilis", division: "Order", free: false, about: "Part of the Sinodos. Church order, not narrative gospel." },
  { n: 80, name: "Didascalia", division: "Order", free: false, about: "Teaching on the order of the church. Counted among the eight." },
  { n: 81, name: "Qalementos", division: "Order", free: false, about: "Ethiopic Clement. A letter in the tradition of Peter to Clement, distinct from 1 and 2 Clement." },
];

export function findSignals(query: string, scope: "canon" | "gospel"): Book[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const pool = scope === "gospel" ? CANON.filter((book) => book.free) : CANON;
  return pool.filter((book) => {
    const hay = `${book.name} ${book.division} ${book.about} ${book.read ?? ""}`.toLowerCase();
    return hay.includes(needle);
  });
}
