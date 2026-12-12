import { useState } from "react";
const blank = { title: "", description: "", priority: "Medium", category: "Academic", dueDate: "2026-08-28" };
export default function TaskForm({ initial = blank, onSubmit, label }) {
  const [f, setF] = useState(initial);
  const [err, setErr] = useState("");
  const ch = (e) => setF({ ...f, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!f.title.trim()) return setErr("Task header is required.");
    onSubmit(f); if (initial === blank) setF(blank);
  };
  return (
    <form className="form" onSubmit={submit}>
      {err && <p className="error">{err}</p>}
      <input name="title" placeholder="Task Header" value={f.title} onChange={ch} />
      <textarea name="description" placeholder="Task Description" value={f.description} onChange={ch} rows={3} />
      <select name="priority" value={f.priority} onChange={ch}><option>High</option><option>Medium</option><option>Low</option></select>
      <select name="category" value={f.category} onChange={ch}><option>Academic</option><option>Personal</option></select>
      <label>Due Date <input type="date" name="dueDate" value={f.dueDate} onChange={ch} /></label>
      <button>{label}</button>
    </form>
  );
}
