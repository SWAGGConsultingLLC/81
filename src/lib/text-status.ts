/** Official public SWAGG home. Do not point the Canon "back" link at GitHub Pages copies. */
export const SWAGG_HOME_URL = "https://www.swaggconsulting.com";

export type ShelfStatus = "LIVE" | "SAMPLE";

/**
 * Label only loaded English text. Missing books are not SAMPLE; they stay
 * "text not yet included" at the call site.
 *
 * SAMPLE is for stand-in or related material (for example First and Second
 * Esdras used where the Ge'ez entry is not that text). LIVE is the
 * public-domain English text actually on this shelf.
 */
export function shelfTextStatus(note?: string | null): ShelfStatus {
  if (note && /related material|not a separate/i.test(note)) {
    return "SAMPLE";
  }
  return "LIVE";
}
