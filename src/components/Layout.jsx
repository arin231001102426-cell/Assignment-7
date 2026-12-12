import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../Auth";
export default function Layout() {
  const { user, logout } = useAuth();
  return (
    <>
      <nav className="nav">
        <b>TaskManager</b>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
        <NavLink to="/add">Add Task</NavLink>
        <NavLink to="/completed">Completed</NavLink>
        <span className="spacer" />
        <span>{user}</span>
        <button onClick={logout}>Logout</button>
      </nav>
      <main className="page"><Outlet /></main>
    </>
  );
}
