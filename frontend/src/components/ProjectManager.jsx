import { useEffect, useState } from "react";
import client from "../api/client";
const text = { title: "Title", slug: "URL slug", tagline: "Short description", description: "Detailed description", stack: "Technologies (one per line)", highlights: "Features (one per line)", problem: "Problem", approach: "Solution", liveUrl: "Live demo URL", githubUrl: "GitHub URL", image: "Thumbnail URL", order: "Display order" };
const long = ["description", "stack", "highlights", "problem", "approach"];
const lines = (v) => String(v || "").split("\n").map((x) => x.trim()).filter(Boolean);

export default function ProjectManager({ token }) {
  const [items, setItems] = useState(null);
  const [form, setForm] = useState(null);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");
  const auth = { headers: { Authorization: `Bearer ${token}` } };
  const load = () => client.get("/projects").then((r) => setItems(r.data)).catch(() => setMsg("Could not load projects."));
  useEffect(() => { load(); }, []);
  const edit = (p) => { setMsg(""); setForm({ ...p, problem: p.caseStudy?.problem, approach: p.caseStudy?.approach, stack: p.stack?.join("\n"), highlights: p.highlights?.join("\n") }); };
  const run = (request, done) => request.then(() => { setForm(null); setMsg(done); load(); }).catch((e) => setMsg(e.response?.data?.error || "Not saved. Try again."));
  const save = (e) => {
    e.preventDefault();
    const { problem, approach, ...rest } = form;
    const body = { ...rest, stack: lines(form.stack), highlights: lines(form.highlights), caseStudy: { ...form.caseStudy, problem, approach } };
    run(form._id ? client.put(`/projects/${form._id}`, body, auth) : client.post("/projects", body, auth), "Project saved");
  };
  if (form) return (
    <form onSubmit={save} className="panel grid gap-4 p-6 md:grid-cols-2">
      {Object.entries(text).map(([k, label]) => {
        const Tag = long.includes(k) ? "textarea" : "input";
        return (
          <label key={k} className={`text-sm font-medium ${long.includes(k) ? "md:col-span-2" : ""}`}>{label}
            <Tag className="field" rows={Tag === "textarea" ? 4 : undefined} required={["title", "slug", "tagline", "description"].includes(k)} value={form[k] ?? ""} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
          </label>
        );
      })}
      <label className="text-sm font-medium">Status
        <select className="field" value={form.status || "live"} onChange={(e) => setForm({ ...form, status: e.target.value })}>{["live", "in-progress", "archived"].map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={!!form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Feature on homepage</label>
      <div className="flex items-center gap-3 md:col-span-2"><button className="btn">Save project</button><button type="button" className="btn-ghost" onClick={() => setForm(null)}>Cancel</button><span role="alert" className="text-sm text-danger">{msg}</span></div>
    </form>
  );
  const shown = (items || []).filter((p) => p.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="mb-4 flex flex-wrap gap-3"><input aria-label="Search projects" placeholder="Search projects" className="field !mt-0 !w-72" value={q} onChange={(e) => setQ(e.target.value)} /><button className="btn" onClick={() => edit({})}>New project</button><span role="status" className="self-center text-sm">{msg}</span></div>
      <div className="panel divide-y divide-slate-500/20">
        {!items ? <p className="animate-pulse p-6">Loading…</p> : !shown.length ? <p className="p-6">No projects found.</p> : shown.map((p) => (
          <div key={p._id} className="flex flex-wrap items-center gap-3 p-4 text-sm">
            <b className="flex-1">{p.title}{p.featured && <span className="ml-2 text-amber-600">★ Featured</span>}</b><span>{p.status}</span>
            <a className="btn-ghost" href={`/projects/${p.slug}`} target="_blank" rel="noreferrer">Preview</a>
            <button className="btn-ghost" onClick={() => edit(p)}>Edit</button>
            <button className="btn-ghost" onClick={() => window.confirm(`Delete "${p.title}"?`) && run(client.delete(`/projects/${p._id}`, auth), "Project deleted")}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
}
