const fields = { phone: "Phone", company: "Company", service: "Service required", budget: "Budget", timeline: "Timeline" };
export default function LeadFields({ form, onChange }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {Object.entries(fields).map(([k, label]) => (
        <label key={k} className="block text-sm text-muted">{label} (optional)
          <input name={k} value={form[k] || ""} onChange={onChange} className="field" />
        </label>
      ))}
      <input name="website" value={form.website || ""} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
    </div>
  );
}
