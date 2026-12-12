import { useTasks } from "../TaskContext";
import TaskItem from "../components/TaskItem";
export default function Completed() {
  const { tasks } = useTasks();
  const done = tasks.filter((t) => t.status === "Closed");
  return (<><h2>Completed Tasks</h2>{done.length ? done.map((t) => <TaskItem key={t.id} task={t} />) : <p>No completed tasks yet.</p>}</>);
}
