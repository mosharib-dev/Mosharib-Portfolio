import { useEffect, useRef, useState } from "react";
import client from "../api/client";
import Markdown from "./Markdown";
const tools = { Heading: "## ", Bold: "**bold text**", List: "- ", Quote: "> ", Code: "```\ncode\n```", Link: "[text](https://)", Image: "![description](https://)" };

export default function BlogManager({ token }) {
  const [posts, setPosts] = useState(null);
  const [form, setForm] = useState(null);
  const [msg, setMsg] = useState("");
  const area = useRef(null);
  const auth = { headers: { Authorization: `Bearer ${token}` } };
  const load = () => client.get("/blog/all", auth).then((r) => setPosts(r.data)).catch(() => setMsg("Could not load posts."));
  useEffect(() => { load(); }, []);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const insert = (snippet) => {
    const at = area.current.selectionStart, c = form.content || "";
    set("content", c.slice(0, at) + (at ? "\n\n" : "") + snippet + c.slice(at));
  };
  const save = (published) => {
    const body = { title: form.title, slug: form.slug, excerpt: form.excerpt, content: form.content, published, tags: String(form.tags || "").split(",").map((t) => t.trim()).filter(Boolean) };
    (form._id ? client.put(`/blog/${form._id}`, body, auth) : client.post("/blog", body, auth))
      .then(() => { setForm(null); setMsg(published ? "Post published" : "Draft saved"); load(); })
      .catch((e) => setMsg(e.response?.data?.error || "Not saved. Try again."));
  };
  if (!form) return (
    <>
      <div className="mb-4 flex items-center gap-3"><button className="btn" onClick={() => { setMsg(""); setForm({ content: "" }); }}>Write a post</button><span role="status" className="text-sm">{msg}</span></div>
      <div className="panel divide-y divide-slate-500/20">
        {!posts ? <p className="p-6">Loading…</p> : !posts.length ? <p className="p-6">No posts yet.</p> : posts.map((p) => (
          <div key={p._id} className="flex flex-wrap items-center gap-3 p-4 text-sm">
            <b className="flex-1">{p.title}</b><span>{p.published ? "Published" : "Draft"}</span>
            <button className="btn-ghost" onClick={() => { setMsg(""); setForm({ ...p, tags: p.tags?.join(", ") }); }}>Edit</button>
            <button className="btn-ghost" onClick={() => window.confirm(`Delete "${p.title}"?`) && client.delete(`/blog/${p._id}`, auth).then(load).catch(() => setMsg("Could not delete."))}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
  const words = (form.content || "").split(/\s+/).filter(Boolean).length;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="panel space-y-3 p-5">
        <input aria-label="Title" placeholder="Post title" className="field !text-xl font-semibold" value={form.title || ""} onChange={(e) => set("title", e.target.value)} onBlur={() => !form.slug && set("slug", (form.title || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""))} />
        {["slug", "excerpt", "tags"].map((k) => <input key={k} aria-label={k} placeholder={{ slug: "URL slug", excerpt: "Short summary", tags: "Tags, comma separated" }[k]} className="field" value={form[k] || ""} onChange={(e) => set(k, e.target.value)} />)}
        <div className="flex flex-wrap gap-1">{Object.entries(tools).map(([n, s]) => <button key={n} className="btn-ghost !px-2 !py-1" onClick={() => insert(s)}>{n}</button>)}</div>
        <textarea ref={area} aria-label="Content" rows={18} className="field" value={form.content} onChange={(e) => set("content", e.target.value)} />
        <div className="flex flex-wrap items-center gap-3"><button className="btn" onClick={() => save(true)}>Publish</button><button className="btn-ghost" onClick={() => save(false)}>Save draft</button><button className="btn-ghost" onClick={() => window.confirm("Discard unsaved changes?") && setForm(null)}>Close</button></div>
        <p role="alert" className="text-sm text-danger">{msg}</p>
      </div>
      <article className="panel p-6"><p className="text-sm text-slate-500">Preview, {Math.max(1, Math.ceil(words / 200))} min read</p><h1 className="mt-2 text-3xl font-semibold">{form.title}</h1><Markdown text={form.content} /></article>
    </div>
  );
}
