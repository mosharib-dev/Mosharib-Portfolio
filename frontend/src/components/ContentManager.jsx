import { useEffect, useState } from "react";
import client from "../api/client";

const config = {
  services: { title: "Services", fields: { title: "Title", description: "Description", features: "Features (one per line)", price: "Starting price", delivery: "Delivery time", order: "Display order" } },
  testimonials: { title: "Testimonials", fields: { name: "Client name", role: "Designation", company: "Company", review: "Review", order: "Display order" } },
};

export default function ContentManager({ type, token }) {
  const { title, fields } = config[type];
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const auth = { headers: { Authorization: `Bearer ${token}` } };
  const load = () => client.get(`/${type}/all`, auth).then((r) => setItems(r.data)).catch(() => setError("Could not load. Log in again."));
  useEffect(() => { load(); }, []);
  const act = (request) => request.then(() => { setForm({}); setError(""); load(); }).catch((e) => setError(e.response?.data?.error || "Not saved. Try again."));
  const save = (e) => {
    e.preventDefault();
    act(form._id ? client.put(`/${type}/${form._id}`, form, auth) : client.post(`/${type}`, form, auth));
  };
  return (
    <section className="panel mb-6 p-6">
      <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
      <form onSubmit={save} className="mt-5 grid gap-4 sm:grid-cols-2">
        {Object.entries(fields).map(([k, label]) => (
          <label key={k} className={`block text-sm text-muted ${["description","features","review"].includes(k) ? "sm:col-span-2" : ""}`}>{label}
            <textarea rows={k === "description" || k === "features" || k === "review" ? 3 : 1} value={form[k] ?? ""} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className="field" />
          </label>
        ))}
        <label className="flex items-center gap-2 text-sm text-ink sm:col-span-2"><input type="checkbox" checked={!!form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} /> Published</label>
        <div className="flex gap-3 sm:col-span-2"><button className="btn">{form._id ? "Save changes" : "Add"}</button>
        {form._id && <button type="button" className="btn-ghost" onClick={() => setForm({})}>Cancel</button>}</div>
        <p role="alert" className="text-sm text-danger sm:col-span-2">{error}</p>
      </form>
      {items.map((i) => (
        <p key={i._id} className="mt-3 flex flex-wrap items-center gap-3 border-t border-line pt-3 text-sm">
          <span className="flex-1 text-ink">{i.title || i.name}</span>
          <span className={i.published ? "text-data" : "text-muted"}>{i.published ? "Published" : "Draft"}</span>
          <button className="btn-ghost" onClick={() => setForm(i)}>Edit</button>
          <button className="btn-ghost hover:!border-danger hover:!text-danger" onClick={() => window.confirm("Delete this item?") && act(client.delete(`/${type}/${i._id}`, auth))}>Delete</button>
        </p>
      ))}
    </section>
  );
}
