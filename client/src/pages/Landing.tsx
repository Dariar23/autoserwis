import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/mockApi";
import Plate from "../components/Plate";
import type { Service } from "../types";

export default function Landing() {
  const [services, setServices] = useState<Service[]>([]);
  useEffect(() => { api.getServices().then(setServices); }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Umów wizytę w warsztacie, zanim zapali się kontrolka.</h1>
          <p>Wybierz usługę, zobacz wolne godziny i zarezerwuj termin w minutę. Status naprawy sprawdzisz online.</p>
          <Link to="/wizyty/nowa" className="btn btn-primary btn-lg">Umów wizytę</Link>
        </div>
        <div className="hero-plate" aria-hidden="true">
          <Plate value="KR 2027A" />
          <span>Twoja następna wizyta</span>
        </div>
      </section>

      <section className="section">
        <h2>Usługi i ceny</h2>
        <div className="grid">
          {services.map((s) => (
            <article key={s.id} className="card">
              <h3>{s.name}</h3>
              <p className="muted">{s.description}</p>
              <p className="card-meta"><strong>od {s.price} zł</strong><span>{s.durationMin} min</span></p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Jak to działa</h2>
        <ol className="steps">
          <li><strong>Dodaj auto</strong>Marka, model i numer rejestracyjny. Raz na zawsze.</li>
          <li><strong>Wybierz termin</strong>Widzisz tylko wolne godziny, bez dzwonienia.</li>
          <li><strong>Śledź naprawę</strong>Od przyjęcia po wydanie, status zawsze na ekranie.</li>
        </ol>
      </section>
    </>
  );
}
