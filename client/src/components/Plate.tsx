// Tablica rejestracyjna w polskim stylu – główny element wizualny aplikacji.
export default function Plate({ value }: { value: string }) {
  return (
    <span className="plate" aria-label={`Numer rejestracyjny ${value}`}>
      <span className="plate-eu" aria-hidden="true">PL</span>
      <span className="plate-no">{value}</span>
    </span>
  );
}
