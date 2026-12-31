import client from "../api/client";
const stages = ["New","Contacted","Discussion","Proposal Sent","Negotiation","Accepted","Rejected","Completed"];
export default function Pipeline({ leads, token, reload }) {
  const move = (id, status) => client.patch(`/contact/${id}`, { status }, { headers: { Authorization: `Bearer ${token}` } }).then(reload).catch(() => window.alert("Could not move the lead."));
  return (
    <div className="flex gap-3 overflow-x-auto pb-4">
      {stages.map((s) => {
        const items = leads.filter((l) => (l.status || "New") === s);
        return (
          <section key={s} className="w-60 shrink-0 rounded-lg bg-slate-500/10 p-2" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { const id = e.dataTransfer.getData("id"); if (id) move(id, s); }}>
            <h2 className="flex justify-between px-1 pb-2 text-sm font-semibold">{s}<span className="text-slate-500">{items.length}</span></h2>
            {items.map((l) => (
              <article key={l._id} draggable onDragStart={(e) => e.dataTransfer.setData("id", l._id)} className="panel mb-2 cursor-grab p-3 text-sm">
                <b>{l.priority ? "★ " : ""}{l.name}</b>
                <p className="text-slate-500">{[l.service, l.budget].filter(Boolean).join(", ")}</p>
                <select aria-label={`Move ${l.name}`} className="field" value={s} onChange={(e) => move(l._id, e.target.value)}>{stages.map((x) => <option key={x}>{x}</option>)}</select>
              </article>
            ))}
          </section>
        );
      })}
    </div>
  );
}
