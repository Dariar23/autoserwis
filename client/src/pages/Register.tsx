import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try { await register(name, email, password); navigate("/panel"); }
    catch (err) { setError((err as Error).message); }
  }

  return (
    <section className="auth">
      <h1>Załóż konto</h1>
      <form onSubmit={onSubmit} className="form">
        <label htmlFor="name">Imię i nazwisko</label>
        <input id="name" required value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="email">E-mail</label>
        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Hasło (min. 6 znaków)</label>
        <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn btn-primary" type="submit">Załóż konto</button>
      </form>
      <p className="muted">Masz już konto? <Link to="/login">Zaloguj się</Link></p>
    </section>
  );
}
