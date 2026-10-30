const URL = "https://rxckxwdvhjszzuqsvxdk.supabase.co";
const KEY = "sb_publishable_mB491R7--jxePQQnzQExtg_OF5bW2BD";

export type CanonRead = { book: number; part: number; chapter: number; created_at: string };

function headers(): HeadersInit {
  return { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" };
}

export async function noteCanonRead(book: number, part: number, chapter: number): Promise<void> {
  await fetch(`${URL}/rest/v1/canon_reads`, {
    method: "POST",
    headers: { ...headers(), Prefer: "return=minimal" },
    body: JSON.stringify({ book, part, chapter }),
  });
}

export async function recentCanonReads(): Promise<CanonRead[]> {
  const res = await fetch(
    `${URL}/rest/v1/canon_reads?select=book,part,chapter,created_at&order=created_at.desc&limit=8`,
    { headers: headers() },
  );
  if (!res.ok) return [];
  return (await res.json()) as CanonRead[];
}
