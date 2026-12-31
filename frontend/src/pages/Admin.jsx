import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client";
import ContentManager from "../components/ContentManager";
import ProjectManager from "../components/ProjectManager";
import SiteEditor from "../components/SiteEditor";
import Pipeline from "../components/Pipeline";
import BlogManager from "../components/BlogManager";
import AdminSearch from "../components/AdminSearch";
import LeadControls from "../components/LeadControls";

const KEY = "portfolio_admin_token";
const groups = [["Workspace", [["Overview", "◧"]]], ["Website", [["Homepage", "⌂"], ["Profile", "◉"], ["Experience", "≡"], ["Skills", "◇"]]], ["Content", [["Projects", "▣"], ["Blog", "✎"], ["Services", "✦"], ["Testimonials", "❝"]]], ["Business", [["Leads", "◎"], ["Pipeline", "▥"]]]];
const keys = ["createdAt","name","email","phone","company","service","budget","timeline","subject","message","status","priority","followUp","notes"];
const cell = (v) => `"${String(v ?? "").replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
const exportCsv = (rows) => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([[keys, ...rows.map((l) => keys.map((k) => l[k]))].map((r) => r.map(cell).join(",")).join("\n")], { type: "text/csv" }));
  a.download = "leads.csv"; a.click();
};

export default function Admin() {
  const [token, setToken] = useState(() => localStorage.getItem(KEY) || "");
  const [login, setLogin] = useState({ email: "", password: "" });
  const [leads, setLeads] = useState(null);
  const [counts, setCounts] = useState({});
  const [tab, setTab] = useState("Overview");
  const [mini, setMini] = useState(false);
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(() => !!localStorage.getItem("adm_dark"));
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState("");
  const [error, setError] = useState("");
  const auth = { headers: { Authorization: `Bearer ${token}` } };
  const logout = () => { localStorage.removeItem(KEY); setToken(""); setLeads(null); };
  const load = () => {
    setError("");
    client.get("/contact", auth).then((r) => setLeads(r.data)).catch((e) => (e.response?.status === 401 ? logout() : setError("Could not load leads.")));
    ["projects", "blog", "services"].forEach((n) => client.get(`/${n}`).then((r) => setCounts((c) => ({ ...c, [n]: r.data.length }))).catch(() => {}));
  };
  useEffect(() => { if (token) load(); }, [token, tab]);

  const signIn = (e) => {
    e.preventDefault();
    client.post("/auth/login", login).then((r) => { localStorage.setItem(KEY, r.data.token); setError(""); setToken(r.data.token); })
      .catch((err) => setError(err.response?.data?.error || "Could not reach the server."));
  };
  const remove = (id) => window.confirm("Delete this lead permanently?") &&
    client.delete(`/contact/${id}`, auth).then(load).catch(() => setError("Could not delete the lead."));

  if (!token) return (
    <div className="adm grid min-h-screen place-items-center p-6">
      <form onSubmit={signIn} className="panel w-full max-w-sm space-y-4 p-8">
        <h1 className="text-2xl font-semibold">Sign in to your dashboard</h1>
        {["email", "password"].map((k) => (
          <label key={k} className="block text-sm capitalize">{k}
            <input className="field" type={k} required value={login[k]} onChange={(e) => setLogin({ ...login, [k]: e.target.value })} />
          </label>
        ))}
        <button className="btn w-full">Sign in</button>
        <p role="alert" className="text-sm text-danger">{error}</p>
      </form>
    </div>
  );

  const all = leads || [];
  const shown = all.filter((l) => (!status || (l.status || "New") === status) && `${l.name} ${l.email} ${l.company} ${l.service} ${l.budget}`.toLowerCase().includes(query.toLowerCase()));
  const stats = { "Total inquiries": leads?.length, "New inquiries": leads && all.filter((l) => (l.status || "New") === "New").length, "High priority": leads && all.filter((l) => l.priority).length, Projects: counts.projects, "Blog posts": counts.blog, "Published services": counts.services };
  const months = [5,4,3,2,1,0].map((n) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - n);
    return { label: d.toLocaleString("en", { month: "short" }), n: all.filter((l) => new Date(l.createdAt).toISOString().slice(0, 7) === d.toISOString().slice(0, 7)).length }; });
  const max = Math.max(1, ...months.map((m) => m.n));

  return (
    <div className={`adm min-h-screen md:flex ${dark ? "dark" : ""}`}>
      <aside className={`side ${menu ? "block" : "hidden"} shrink-0 border-r border-slate-500/20 bg-white p-3 md:sticky md:top-0 md:block md:h-screen md:overflow-y-auto ${mini ? "md:w-20" : "md:w-60"}`}>
        <p className="px-3 py-2 font-semibold">{mini ? "M" : "Mosharib CMS"}</p>
        {groups.map(([group, list]) => (
          <div key={group} className="mt-4">
            {!mini && <p className="px-3 pb-1 text-xs text-slate-500">{group}</p>}
            {list.map(([t, icon]) => <button key={t} title={t} aria-label={t} onClick={() => { setTab(t); setMenu(false); }} aria-current={tab === t ? "page" : undefined} className={`flex w-full gap-3 rounded-md border-l-2 px-3 py-2 text-left text-sm transition ${tab === t ? "border-amber-500 bg-amber-500/10 font-semibold" : "border-transparent hover:bg-slate-500/10"}`}><span aria-hidden="true">{icon}</span>{!mini && t}</button>)}
          </div>
        ))}
        <button className="mt-6 px-3 text-sm text-slate-500" onClick={() => setMini(!mini)}>{mini ? "»" : "« Collapse"}</button>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center gap-2 border-b border-slate-500/20 px-5 py-3 text-sm">
          <button className="btn-ghost md:!hidden" onClick={() => setMenu(!menu)}>Menu</button>
          <p className="flex-1 text-slate-500">Workspace / {tab}</p>
          <AdminSearch token={token} go={setTab} />
          <a className="btn-ghost" href="/" target="_blank" rel="noreferrer">Preview website</a>
          <button className="btn-ghost" onClick={() => { setDark(!dark); localStorage.setItem("adm_dark", dark ? "" : "1"); }}>{dark ? "Light" : "Dark"}</button>
          <button className="btn-ghost" onClick={logout}>Log out</button>
        </header>
        <main className="mx-auto max-w-6xl p-5 md:p-8">
        <h1 className="mb-6 text-2xl font-semibold tracking-tight">{tab}</h1>
        {error && <p role="alert" className="mb-4 text-danger">{error}</p>}
        {tab === "Overview" && <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Object.entries(stats).map(([k, v]) => <div key={k} className="panel p-5"><p className="text-sm text-slate-500">{k}</p><p className="mt-2 text-4xl font-semibold">{v ?? "…"}</p></div>)}
          </div>
          <div className="panel mt-6 p-6">
            <h2 className="font-semibold">Inquiries in the last 6 months</h2>
            <div className="mt-6 flex h-40 items-end gap-4">
              {months.map((m) => <div key={m.label} className="flex h-full flex-1 flex-col justify-end text-center text-xs text-slate-500">{m.n}<div className="mt-1 rounded-t bg-indigo-500" style={{ height: `${(m.n / max) * 75}%` }} />{m.label}</div>)}
            </div>
          </div>
        </>}
        {tab === "Leads" && <>
          <div className="mb-4 flex flex-wrap gap-3">
            <input aria-label="Search leads" placeholder="Search name, email, service or budget" className="field !mt-0 !w-72" value={query} onChange={(e) => setQuery(e.target.value)} />
            <select aria-label="Filter by status" className="field !mt-0 !w-auto" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All statuses</option>
              {["New","Contacted","Discussion","Proposal Sent","Negotiation","Accepted","Rejected","Completed"].map((s) => <option key={s}>{s}</option>)}
            </select>
            <button className="btn-ghost" onClick={() => exportCsv(shown)}>Export CSV</button>
          </div>
          {!leads ? <div className="panel h-40 animate-pulse" /> : !shown.length ? <div className="panel p-10 text-center text-slate-500">No leads match.</div> : shown.map((l) => (
            <div key={l._id} className="panel mb-3 p-4">
              <button className="grid w-full gap-2 text-left text-sm sm:grid-cols-4" aria-expanded={open === l._id} onClick={() => setOpen(open === l._id ? "" : l._id)}>
                <b>{l.priority ? "★ " : ""}{l.name}</b><span className="truncate">{l.email}</span><span>{l.status || "New"}</span><span className="text-slate-500">{new Date(l.createdAt).toLocaleDateString()}</span>
              </button>
              {open === l._id && <>
                <p className="mt-4 whitespace-pre-wrap text-sm">{l.message}</p>
                <LeadControls msg={l} token={token} />
                <div className="mt-3 flex gap-3"><a className="btn" href={`mailto:${l.email}`}>Reply by email</a><button className="btn-ghost" onClick={() => remove(l._id)}>Delete</button></div>
              </>}
            </div>
          ))}
        </>}
        {tab === "Services" && <ContentManager key="s" type="services" token={token} />}
        {tab === "Testimonials" && <ContentManager key="t" type="testimonials" token={token} />}
        {["Homepage", "Profile", "Experience", "Skills"].includes(tab) && <SiteEditor key={tab} section={tab} token={token} />}
        {tab === "Pipeline" && <Pipeline leads={all} token={token} reload={load} />}
        {tab === "Blog" && <BlogManager token={token} />}
        {tab === "Projects" && <ProjectManager token={token} />}
        </main>
      </div>
    </div>
  );
}
