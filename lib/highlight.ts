export function splitForHighlight(text: string, query: string): Array<{ text: string; hit: boolean }> {
  if (!query) return [{ text, hit: false }];
  const t = text.toLowerCase();
  const q = query.toLowerCase();
  if (!t.startsWith(q)) return [{ text, hit: false }];
  return [
    { text: text.slice(0, q.length), hit: true },
    { text: text.slice(q.length), hit: false },
  ];
}
