import { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext();
export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem("tasks") || "[]"));
  useEffect(() => localStorage.setItem("tasks", JSON.stringify(tasks)), [tasks]);

  const addTask = (t) => setTasks([...tasks, { ...t, id: Date.now(), raisedAt: new Date().toISOString(), status: "Raised" }]);
  const updateTask = (id, changes) => setTasks(tasks.map((t) => (t.id === id ? { ...t, ...changes } : t)));
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));
  return <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask }}>{children}</TaskContext.Provider>;
}
export const useTasks = () => useContext(TaskContext);
export const fmt = (iso) => new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
