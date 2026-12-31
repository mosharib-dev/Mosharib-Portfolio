const inline = (t) => t.split(/(\*\*[^*]+\*\*|!?\[[^\]]*\]\((?:https?:\/\/|\/)[^)\s]+\))/).map((p, i) => {
  if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
  const m = p.match(/^(!?)\[([^\]]*)\]\(([^)]+)\)$/);
  if (!m) return p;
  return m[1] ? <img key={i} src={m[3]} alt={m[2]} className="my-4 max-w-full rounded-lg" /> : <a key={i} href={m[3]} className="underline">{m[2]}</a>;
});
export default function Markdown({ text = "" }) {
  return text.split("```").map((part, i) => i % 2
    ? <pre key={i} className="my-4 overflow-x-auto rounded-lg bg-black/80 p-4 text-sm text-white">{part.trim()}</pre>
    : part.split(/\n{2,}/).map((b, j) => {
      const s = b.trim(), k = `${i}-${j}`;
      if (!s) return null;
      if (s.startsWith("## ")) return <h2 key={k} className="mt-8 font-display text-2xl font-semibold">{inline(s.slice(3))}</h2>;
      if (s.startsWith("> ")) return <blockquote key={k} className="my-4 border-l-4 border-signal pl-4">{inline(s.slice(2))}</blockquote>;
      if (s.startsWith("- ")) return <ul key={k} className="my-4 list-disc pl-6">{s.split("\n").map((l, n) => <li key={n}>{inline(l.replace(/^- /, ""))}</li>)}</ul>;
      return <p key={k} className="my-4 whitespace-pre-line">{inline(s)}</p>;
    }));
}
