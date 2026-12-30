import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { useAuth } from "./context/AuthContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Garage from "./pages/Garage";
import Appointments from "./pages/Appointments";
import Booking from "./pages/Booking";

function RequireAuth() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<RequireAuth />}>
            <Route path="/panel" element={<Dashboard />} />
            <Route path="/garaz" element={<Garage />} />
            <Route path="/wizyty" element={<Appointments />} />
            <Route path="/wizyty/nowa" element={<Booking />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>AutoSerwis, ul. Przykładowa 12, Kraków · pon–pt 8:00–17:00, sob 9:00–13:00</p>
      </footer>
    </>
  );
}
