import { Link } from "react-router-dom";
import { useTasks } from "../TaskContext";
export default function TaskItem({ task }) {
  const { updateTask, deleteTask } = useTasks();
  return (
    <div className="item">
      <div>
        <Link to={`/tasks/${task.id}`}><b>{task.title}</b></Link>
        <div className="meta">
          <span className={`tag ${task.priority}`}>{task.priority}</span> {task.category} | Due {task.dueDate} | {task.status}
        </div>
      </div>
      <div>
        {task.status !== "Closed" && <button onClick={() => updateTask(task.id, { status: "Closed" })}>Complete</button>}{" "}
        <button className="red" onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </div>
  );
}
