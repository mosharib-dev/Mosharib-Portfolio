import { useEffect, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import client from "../api/client";

export default function Testimonials() {
  const [items, setItems] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { client.get("/testimonials").then((r) => setItems(r.data)).catch(() => setFailed(true)); }, []);
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading label="Testimonials" title="What clients say" sub="Feedback from people I have worked with." />
      {failed ? <p className="text-danger">Could not load. Refresh to try again.</p> : !items ? <p className="text-muted">Loading…</p> : !items.length && <div className="panel p-10 text-center text-muted">Nothing published yet.</div>}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {items?.map((i) => (
          <article key={i._id} className="panel flex flex-col p-8 transition hover:-translate-y-1 motion-reduce:transform-none">
            <blockquote className="flex-1 whitespace-pre-line text-lg leading-relaxed text-ink">{i.review}</blockquote>
            <p className="mt-6 border-t border-line pt-4 text-sm text-muted">{[i.name, i.role, i.company].filter(Boolean).join(", ")}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
