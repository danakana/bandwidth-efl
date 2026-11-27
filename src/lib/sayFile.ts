/**
 * Every short line the app reads aloud (examiner questions, model answers, Word Lab words,
 * racer sentences) has its own ElevenLabs recording, named from the text itself.
 * The same function names the files when they are recorded, so the two always match.
 */
export function sayFile(text: string): string {
  const t = text.trim();
  let h = 0x811c9dc5;
  for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return `p/s-${h.toString(16).padStart(8, "0")}-${t.length}.mp3`;
}
