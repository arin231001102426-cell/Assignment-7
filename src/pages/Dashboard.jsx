import { useTasks } from "../TaskContext";
export default function Dashboard() {
  const { tasks } = useTasks();
  const count = (s) => tasks.filter((t) => t.status === s).length;
  const stats = [["Total", tasks.length], ["Raised", count("Raised")], ["Pending", count("Pending")], ["Closed", count("Closed")],
    ["High Priority", tasks.filter((t) => t.priority === "High" && t.status !== "Closed").length]];
  return (
    <>
      <h2>Dashboard</h2>
      <div className="stats">{stats.map(([k, v]) => <div className="stat" key={k}><h3>{v}</h3><p>{k}</p></div>)}</div>
    </>
  );
}
