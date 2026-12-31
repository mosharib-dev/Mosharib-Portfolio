import { useState } from "react";
import client from "../api/client";
import useSite from "../data/useSite";

export default function SiteEditor({ section, token }) {
  const [site, setSite] = useSite();
  const [msg, setMsg] = useState("");
  const set = (patch) => { setSite({ ...site, ...patch }); setMsg("Unsaved changes"); };
  const save = () => client.put("/site", site, { headers: { Authorization: `Bearer ${token}` } })
    .then(() => setMsg("Published to your site")).catch(() => setMsg("Not saved. Log in again and retry."));
  const field = (label, value, onChange, rows) => (
    <label key={label} className="block text-sm font-medium">{label}
      {rows ? <textarea className="field" rows={rows} value={value || ""} onChange={(e) => onChange(e.target.value)} />
        : <input className="field" value={value || ""} onChange={(e) => onChange(e.target.value)} />}
    </label>
  );
  const exp = (i, patch) => set({ experience: site.experience.map((e, n) => (n === i ? { ...e, ...patch } : e)) });
  const move = (i) => { const a = [...site.experience]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; set({ experience: a }); };
  return (
    <div className="space-y-4">
      {section === "Homepage" && <div className="panel space-y-4 p-6">
        {field("Hero heading", site.headline, (v) => set({ headline: v }))}
        {field("Rotating phrases (one per line)", site.roles.join("\n"), (v) => set({ roles: v.split("\n") }), 4)}
        {field("Availability message", site.availability, (v) => set({ availability: v }))}
      </div>}
      {section === "Profile" && <div className="panel grid gap-4 p-6 md:grid-cols-2">
        {["name", "email", "phone", "location", "github", "linkedin"].map((k) => field(k[0].toUpperCase() + k.slice(1), site.profile[k], (v) => set({ profile: { ...site.profile, [k]: v } })))}
        <div className="md:col-span-2">{field("Summary", site.profile.summary, (v) => set({ profile: { ...site.profile, summary: v } }), 5)}</div>
      </div>}
      {section === "Skills" && <div className="panel space-y-4 p-6">
        {Object.entries(site.skills).map(([g, items]) => field(`${g} (comma separated)`, items.join(","), (v) => set({ skills: { ...site.skills, [g]: v.split(",") } }), 2))}
        <button className="btn-ghost" onClick={() => { const g = window.prompt("New category name"); if (g) set({ skills: { ...site.skills, [g]: [] } }); }}>Add category</button>
      </div>}
      {section === "Experience" && <>
        {site.experience.map((e, i) => (
          <div key={i} className="panel grid gap-4 p-5 md:grid-cols-3">
            {["role", "org", "period"].map((k) => field({ role: "Role or degree", org: "Organisation", period: "Dates" }[k], e[k], (v) => exp(i, { [k]: v })))}
            <div className="flex gap-2 md:col-span-3">
              <button className="btn-ghost" disabled={!i} onClick={() => move(i)}>Move up</button>
              <button className="btn-ghost" onClick={() => window.confirm("Remove this entry?") && set({ experience: site.experience.filter((_, n) => n !== i) })}>Remove</button>
            </div>
          </div>
        ))}
        <button className="btn-ghost" onClick={() => set({ experience: [...site.experience, {}] })}>Add entry</button>
      </>}
      <div className="sticky bottom-0 flex items-center gap-3 py-3"><button className="btn shadow-lg" onClick={save}>Publish changes</button><span role="status" className="text-sm">{msg}</span></div>
    </div>
  );
}
