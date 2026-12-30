import { FormEvent, useEffect, useState } from "react";
import { api } from "../api/mockApi";
import Plate from "../components/Plate";
import type { Car } from "../types";

const empty = { brand: "", model: "", year: "", plate: "" };

export default function Garage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [form, setForm] = useState(empty);
  const [open, setOpen] = useState(false);

  useEffect(() => { api.getCars().then(setCars); }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const created = await api.addCar({ ...form, year: Number(form.year), plate: form.plate.toUpperCase() });
    setCars((prev) => [...prev, created]);
    setForm(empty);
    setOpen(false);
  }
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <section className="page">
      <div className="row">
        <h1>Mój garaż</h1>
        <button className="btn btn-primary" onClick={() => setOpen(!open)}>
          {open ? "Zamknij" : "Dodaj samochód"}
        </button>
      </div>

      {open && (
        <form onSubmit={onSubmit} className="form panel form-inline">
          <div><label htmlFor="brand">Marka</label><input id="brand" required value={form.brand} onChange={set("brand")} /></div>
          <div><label htmlFor="model">Model</label><input id="model" required value={form.model} onChange={set("model")} /></div>
          <div><label htmlFor="year">Rok</label><input id="year" type="number" min="1980" max="2027" required value={form.year} onChange={set("year")} /></div>
          <div><label htmlFor="plate">Nr rejestracyjny</label><input id="plate" required value={form.plate} onChange={set("plate")} /></div>
          <button className="btn btn-primary" type="submit">Zapisz</button>
        </form>
      )}

      {cars.length === 0 && <p className="muted">Garaż jest pusty. Dodaj pierwsze auto, żeby umówić wizytę.</p>}
      <div className="grid">
        {cars.map((c) => (
          <article key={c.id} className="card">
            <Plate value={c.plate} />
            <h3>{c.brand} {c.model}</h3>
            <p className="muted">Rocznik {c.year}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
