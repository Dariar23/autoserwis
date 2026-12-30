// ============================================================================
// TO JEST STRONA DLA CIEBIE – kreator rezerwacji wizyty.
// Wygląd (CSS) jest gotowy, brakuje logiki. Zaimplementuj kroki po kolei:
//
//  TODO 1. Stan: krok (1–4), wybrane auto, wybrane usługi, data, godzina.
//  TODO 2. Pobierz auta i usługi w useEffect (api.getCars, api.getServices).
//  TODO 3. Krok 1: lista aut do wyboru (radio), przycisk "Dalej" aktywny dopiero po wyborze.
//  TODO 4. Krok 2: checkboxy usług. Policz łączną cenę i czas (reduce).
//  TODO 5. Krok 3: <input type="date"> + siatka godzin 8:00–16:00 co godzinę.
//          Zajęte godziny pobierz przez api.getTakenSlots(date) i zablokuj (disabled).
//  TODO 6. Krok 4: podsumowanie + przycisk "Potwierdź" -> api.createAppointment(...) -> navigate("/wizyty").
//  TODO 7. (po podłączeniu serwera) obsłuż błąd, gdy ktoś zajął termin w międzyczasie.
// ============================================================================
import { Link } from "react-router-dom";

const HOURS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];

export default function Booking() {
  // TODO 1: tutaj dodaj useState / useEffect

  return (
    <section className="page">
      <h1>Nowa wizyta</h1>

      <ol className="stepper" aria-label="Kroki rezerwacji">
        <li aria-current="step">Samochód</li>
        <li>Usługi</li>
        <li>Termin</li>
        <li>Podsumowanie</li>
      </ol>

      <div className="booking">
        <div className="panel">
          <h2>Krok 1: wybierz samochód</h2>
          <p className="muted">Tu wyrenderuj listę aut (TODO 3).</p>

          {/* Przykład siatki godzin do użycia w kroku 3 */}
          <div className="slots">
            {HOURS.map((h) => (
              <button key={h} type="button" className="slot" disabled={false}>{h}</button>
            ))}
          </div>

          <div className="row">
            <Link to="/wizyty" className="btn btn-ghost">Anuluj</Link>
            <button className="btn btn-primary" disabled>Dalej</button>
          </div>
        </div>

        <aside className="panel summary" aria-label="Podsumowanie">
          <h2>Podsumowanie</h2>
          <p className="muted">Auto: –</p>
          <p className="muted">Usługi: –</p>
          <p className="muted">Termin: –</p>
          <p><strong>Razem: 0 zł</strong></p>
        </aside>
      </div>
    </section>
  );
}
