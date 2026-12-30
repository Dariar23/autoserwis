import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/mockApi";
import StatusBadge from "../components/StatusBadge";
import type { Appointment, Car, Service } from "../types";

export default function Appointments() {
  const [tab, setTab] = useState<"upcoming" | "history">("upcoming");
  const [appts, setAppts] = useState<Appointment[]>([]);
  const [cars, setCars] = useState<Car[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    Promise.all([api.getAppointments(), api.getCars(), api.getServices()]).then(([a, c, s]) => {
      setAppts(a); setCars(c); setServices(s);
    });
  }, []);

  async function cancel(id: number) {
    await api.cancelAppointment(id);
    setAppts((prev) => prev.map((a) => (a.id === id ? { ...a, status: "CANCELLED" } : a)));
  }

  const isUpcoming = (a: Appointment) => a.status !== "DONE" && a.status !== "CANCELLED";
  const shown = appts.filter((a) => (tab === "upcoming" ? isUpcoming(a) : !isUpcoming(a)));
  const total = (a: Appointment) => a.serviceIds.reduce((s, id) => s + (services.find((x) => x.id === id)?.price ?? 0), 0);

  return (
    <section className="page">
      <div className="row">
        <h1>Wizyty</h1>
        <Link to="/wizyty/nowa" className="btn btn-primary">Nowa wizyta</Link>
      </div>

      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === "upcoming"} onClick={() => setTab("upcoming")}>Nadchodzące</button>
        <button role="tab" aria-selected={tab === "history"} onClick={() => setTab("history")}>Historia</button>
      </div>

      {shown.length === 0 && <p className="muted">Brak wizyt w tej zakładce.</p>}
      <ul className="list">
        {shown.map((a) => {
          const car = cars.find((c) => c.id === a.carId);
          return (
            <li key={a.id}>
              <span><strong>{a.date}</strong> {a.time}</span>
              <span>{car?.brand} {car?.model} · {car?.plate}</span>
              <span className="muted">{a.serviceIds.map((i) => services.find((s) => s.id === i)?.name).join(", ")} · {total(a)} zł</span>
              <StatusBadge status={a.status} />
              {a.status === "BOOKED" && <button className="btn btn-danger" onClick={() => cancel(a.id)}>Anuluj</button>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
