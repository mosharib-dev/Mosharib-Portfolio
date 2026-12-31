import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import client from "../api/client";

export default function Services() {
  const [items, setItems] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { client.get("/services").then((r) => setItems(r.data)).catch(() => setFailed(true)); }, []);
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading label="Services" title="What I can build for you" sub="Choose a service, then tell me about your project." />
      {failed ? <p className="text-danger">Could not load. Refresh to try again.</p> : !items ? <p className="text-muted">Loading…</p> : !items.length && <div className="panel p-10 text-center text-muted">Nothing published yet.</div>}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {items?.map((i) => (
          <article key={i._id} className="panel flex flex-col p-8 transition hover:-translate-y-1 motion-reduce:transform-none">
            <h2 className="font-display text-xl font-semibold text-ink">{i.title}</h2>
            <p className="mt-3 whitespace-pre-line text-muted">{i.description}</p>
            <ul className="mb-6 mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink marker:text-signal">{(i.features || "").split("\n").filter(Boolean).map((f) => <li key={f}>{f}</li>)}</ul>
            {i.price && <p className="mt-auto border-t border-line pt-4 font-semibold text-signal">Starting price: {i.price}</p>}
            {i.delivery && <p className="text-sm text-muted">Delivery: {i.delivery}</p>}
            <Link to="/contact" className="btn mt-5">Request a quote</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
