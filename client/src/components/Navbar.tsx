import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <header className="nav">
      <Link to="/" className="logo">AutoSerwis</Link>
      <nav aria-label="Główna nawigacja">
        {user ? (
          <>
            <NavLink to="/panel">Panel</NavLink>
            <NavLink to="/garaz">Mój garaż</NavLink>
            <NavLink to="/wizyty">Wizyty</NavLink>
            <button className="btn btn-ghost" onClick={() => { logout(); navigate("/"); }}>
              Wyloguj ({user.name.split(" ")[0]})
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Zaloguj się</NavLink>
            <Link to="/register" className="btn btn-primary">Załóż konto</Link>
          </>
        )}
      </nav>
    </header>
  );
}
