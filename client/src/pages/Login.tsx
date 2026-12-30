import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try { await login(email, password); navigate("/panel"); }
    catch (err) { setError((err as Error).message); }
  }

  return (
    <section className="auth">
      <h1>Zaloguj się</h1>
      <form onSubmit={onSubmit} className="form">
        <label htmlFor="email">E-mail</label>
        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Hasło</label>
        <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn btn-primary" type="submit">Zaloguj się</button>
      </form>
      <p className="muted">Nie masz konta? <Link to="/register">Załóż je</Link></p>
    </section>
  );
}
