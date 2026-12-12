import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Auth";

function strength(pw) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return pw ? ["Weak", "Weak", "Medium", "Strong", "Very Strong"][s] : "";
}

export default function Login() {
  const [f, setF] = useState({ username: "", password: "", remember: false });
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const nav = useNavigate();
  const level = strength(f.password);

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.username.trim()) er.username = "Username is required";
    if (!f.password) er.password = "Password is required";
    if (!Object.keys(er).length && !login(f.username.trim(), f.password, f.remember)) er.form = "Invalid username or password";
    setErrors(er);
    if (!Object.keys(er).length) nav("/");
  };

  return (
    <form className="form login" onSubmit={submit}>
      <h2>Login</h2>
      {errors.form && <p className="error">{errors.form}</p>}
      <input placeholder="Username" value={f.username} onChange={(e) => setF({ ...f, username: e.target.value })} />
      {errors.username && <p className="error">{errors.username}</p>}
      <input type="password" placeholder="Password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      {errors.password && <p className="error">{errors.password}</p>}
      {level && <div><div className={`bar ${level.replace(" ", "")}`} /><small>Password strength: {level}</small></div>}
      <label><input type="checkbox" checked={f.remember} onChange={(e) => setF({ ...f, remember: e.target.checked })} /> Remember me</label>
      <button>Login</button>
      <small>Demo: admin / Admin@123</small>
    </form>
  );
}
