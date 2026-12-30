import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/mockApi";
import { useAuth } from "../context/AuthContext";
import Plate from "../components/Plate";
import StatusBadge from "../components/StatusBadge";
import type { Appointment, Car, Service } from "../types";

export default function Dashboard() {
  const { user } = useAuth();
  const [appts, setAppts] = useState<Appointment[]>([]);
  const [cars, setCars] = useState<Car[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    Promise.all([api.getAppointments(), api.getCars(), api.getServices()]).then(([a, c, s]) => {
      setAppts(a); setCars(c); setServices(s);
    });
  }, []);

  const upcoming = appts.filter((a) => a.status === "BOOKED").sort((a, b) => a.date.localeCompare(b.date))[0];
  const recent = appts.filter((a) => a.status === "DONE").slice(0, 3);
  const car = (id: number) => cars.find((c) => c.id === id);
  const names = (ids: number[]) => ids.map((i) => services.find((s) => s.id === i)?.name).join(", ");

  return (
    <section className="page">
      <h1>Cześć, {user?.name.split(" ")[0]}</h1>

      <div className="panel">
        <h2>Najbliższa wizyta</h2>
        {upcoming ? (
          <div className="next">
            <Plate value={car(upcoming.carId)?.plate ?? ""} />
            <div>
              <p><strong>{upcoming.date}, godz. {upcoming.time}</strong></p>
              <p className="muted">{names(upcoming.serviceIds)}</p>
            </div>
            <StatusBadge status={upcoming.status} />
          </div>
        ) : (
          <p className="muted">Nie masz zaplanowanych wizyt.</p>
        )}
        <Link to="/wizyty/nowa" className="btn btn-primary">Nowa wizyta</Link>
      </div>

      <div className="panel">
        <h2>Ostatnie wizyty</h2>
        {recent.length === 0 && <p className="muted">Historia pojawi się po pierwszej wizycie.</p>}
        <ul className="list">
          {recent.map((a) => (
            <li key={a.id}>
              <span>{a.date}</span>
              <span>{car(a.carId)?.brand} {car(a.carId)?.model}</span>
              <span className="muted">{names(a.serviceIds)}</span>
              <StatusBadge status={a.status} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
