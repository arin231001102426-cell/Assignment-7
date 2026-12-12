import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useTasks, fmt } from "../TaskContext";
import TaskForm from "../components/TaskForm";
export default function TaskDetails() {
  const { id } = useParams();
  const { tasks, updateTask, deleteTask } = useTasks();
  const nav = useNavigate();
  const [editing, setEditing] = useState(false);
  const t = tasks.find((x) => x.id === Number(id));
  if (!t) return <p>Task not found. <Link to="/tasks">Back to tasks</Link></p>;
  if (editing) return <TaskForm initial={t} label="Save" onSubmit={(c) => { updateTask(t.id, c); setEditing(false); }} />;
  return (
    <div className="card">
      <h2>{t.title}</h2>
      <p>{t.description || "No description."}</p>
      <p>Priority: <span className={`tag ${t.priority}`}>{t.priority}</span> | Category: {t.category}</p>
      <p>Raised: {fmt(t.raisedAt)} | Due: {t.dueDate}</p>
      <p>Status: <select value={t.status} onChange={(e) => updateTask(t.id, { status: e.target.value })}>
        <option>Raised</option><option>Pending</option><option>Closed</option></select></p>
      <button onClick={() => setEditing(true)}>Edit</button>{" "}
      <button className="red" onClick={() => { deleteTask(t.id); nav("/tasks"); }}>Delete</button>
    </div>
  );
}
