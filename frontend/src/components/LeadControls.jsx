import { useState } from "react";
import client from "../api/client";
const statuses = ["New","Contacted","Discussion","Proposal Sent","Negotiation","Accepted","Rejected","Completed"];
export default function LeadControls({ msg, token }) {
  const [lead, setLead] = useState(msg);
  const [note, setNote] = useState("");
  const save = (patch) => client.patch(`/contact/${msg._id}`, patch, { headers: { Authorization: `Bearer ${token}` } })
    .then((r) => { setLead(r.data); setNote("Saved"); }).catch(() => setNote("Not saved. Log in again and retry."));
  const box = "field !mt-0 !w-auto";
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4 text-sm">
      <p className="w-full text-muted">{[lead.company, lead.phone, lead.service, lead.budget, lead.timeline].filter(Boolean).join(", ")}</p>
      <select aria-label="Status" className={box} value={lead.status || "New"} onChange={(e) => save({ status: e.target.value })}>
        {statuses.map((s) => <option key={s}>{s}</option>)}
      </select>
      <label><input type="checkbox" checked={!!lead.priority} onChange={(e) => save({ priority: e.target.checked })} /> High priority</label>
      <label>Follow up <input type="date" className={box} value={lead.followUp || ""} onChange={(e) => save({ followUp: e.target.value })} /></label>
      <textarea aria-label="Internal notes" placeholder="Internal notes" className={box + " !w-full"} defaultValue={lead.notes} onBlur={(e) => save({ notes: e.target.value })} />
      <span role="status" className="text-data">{note}</span>
    </div>
  );
}
