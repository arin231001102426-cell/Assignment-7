import { useNavigate } from "react-router-dom";
import { useTasks } from "../TaskContext";
import TaskForm from "../components/TaskForm";
export default function AddTask() {
  const { addTask } = useTasks();
  const nav = useNavigate();
  return (<><h2>Add Task</h2><TaskForm label="Add Task" onSubmit={(t) => { addTask(t); nav("/tasks"); }} /></>);
}
