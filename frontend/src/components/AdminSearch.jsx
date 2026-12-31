import { useEffect, useState } from "react";
import client from "../api/client";

export default function AdminSearch({ token, go }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [data, setData] = useState([]);
  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((v) => !v); }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (!open) return;
    setQ("");
    const sources = [["/projects", "Projects"], ["/blog/all", "Blog"], ["/contact", "Leads"], ["/services/all", "Services"], ["/testimonials/all", "Testimonials"]];
    Promise.allSettled(sources.map(([url, tab]) => client.get(url, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.data.map((x) => ({ tab, id: x._id, label: x.title || x.name })))))
      .then((all) => setData(all.flatMap((r) => r.value || [])));
  }, [open]);
  const hits = data.filter((d) => String(d.label).toLowerCase().includes(q.toLowerCase())).slice(0, 8);
  return (
    <>
      <button className="btn-ghost" onClick={() => setOpen(true)}>Search (Ctrl+K)</button>
      {open && <div className="fixed inset-0 z-50 bg-black/40 p-4 pt-24" onClick={() => setOpen(false)}>
        <div role="dialog" aria-label="Search" className="panel mx-auto max-w-lg p-3" onClick={(e) => e.stopPropagation()}>
          <input autoFocus aria-label="Search everything" placeholder="Search projects, posts, leads…" className="field !mt-0" value={q} onChange={(e) => setQ(e.target.value)} />
          {hits.map((h) => <button key={h.id} className="flex w-full justify-between rounded px-3 py-2 text-left text-sm hover:bg-slate-500/10" onClick={() => { go(h.tab); setOpen(false); }}>{h.label}<span className="text-slate-500">{h.tab}</span></button>)}
          {!hits.length && <p className="p-3 text-sm text-slate-500">No matches.</p>}
        </div>
      </div>}
    </>
  );
}
