import { useSearchParams } from "react-router-dom";
import { useTasks } from "../TaskContext";
import TaskItem from "../components/TaskItem";
export default function Tasks() {
  const { tasks } = useTasks();
  const [params, setParams] = useSearchParams(); // URL params: /tasks?status=Pending&priority=High
  const status = params.get("status") || "All", priority = params.get("priority") || "All", category = params.get("category") || "All";
  const set = (k, v) => { const p = new URLSearchParams(params); v === "All" ? p.delete(k) : p.set(k, v); setParams(p); };
  const list = tasks.filter((t) => (status === "All" || t.status === status) && (priority === "All" || t.priority === priority) && (category === "All" || t.category === category));
  const Sel = ({ k, val, opts }) => (
    <select value={val} onChange={(e) => set(k, e.target.value)}>{["All", ...opts].map((o) => <option key={o}>{o}</option>)}</select>
  );
  return (
    <>
      <h2>Tasks</h2>
      <div className="filters">
        <Sel k="status" val={status} opts={["Raised", "Pending", "Closed"]} />
        <Sel k="priority" val={priority} opts={["High", "Medium", "Low"]} />
        <Sel k="category" val={category} opts={["Academic", "Personal"]} />
      </div>
      {list.length ? list.map((t) => <TaskItem key={t.id} task={t} />) : <p>No tasks match.</p>}
    </>
  );
}
