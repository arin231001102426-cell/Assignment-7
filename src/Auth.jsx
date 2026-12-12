// Assignment 7: Login / Logout / Remember user / simulated JWT.
import { createContext, useContext, useState } from "react";
import { Navigate } from "react-router-dom";

const USERS = [{ username: "admin", password: "Admin@123" }, { username: "student", password: "Student@123" }];
const b64 = (o) => btoa(JSON.stringify(o)).replace(/=+$/, "");

// JWT SIMULATION: header.payload.signature (fake signature, NOT secure - demo only)
export function createToken(username) {
  const payload = { sub: username, iat: Date.now(), exp: Date.now() + 60 * 60 * 1000 };
  return `${b64({ alg: "HS256", typ: "JWT" })}.${b64(payload)}.${btoa("demo-signature-" + username)}`;
}
export function decodeToken(token) {
  try { const p = JSON.parse(atob(token.split(".")[1])); return p.exp > Date.now() ? p : null; } catch { return null; }
}
const readToken = () => localStorage.getItem("jwt") || sessionStorage.getItem("jwt");

const AuthContext = createContext();
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { const p = decodeToken(readToken() || ""); return p ? p.sub : null; });

  const login = (username, password, remember) => {
    const ok = USERS.find((u) => u.username === username && u.password === password);
    if (!ok) return false;
    const token = createToken(username);
    (remember ? localStorage : sessionStorage).setItem("jwt", token); // Remember user => localStorage
    setUser(username);
    return true;
  };
  const logout = () => { localStorage.removeItem("jwt"); sessionStorage.removeItem("jwt"); setUser(null); };
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
export function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}
