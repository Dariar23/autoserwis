// MOCK API – dane są tylko w pamięci przeglądarki (znikają po odświeżeniu strony).
// Twoje zadanie: zamienić te funkcje na prawdziwe fetch("/api/...") do serwera Express.
// Zachowaj nazwy i typy zwracane, wtedy reszta aplikacji nie wymaga zmian.
import type { Appointment, Car, NewAppointment, Service, User } from "../types";

const wait = <T,>(v: T, ms = 250) => new Promise<T>((r) => setTimeout(() => r(v), ms));

const services: Service[] = [
  { id: 1, name: "Wymiana oleju", description: "Olej, filtr oleju i kontrola płynów.", price: 180, durationMin: 45 },
  { id: 2, name: "Przegląd okresowy", description: "Pełna kontrola układów zgodnie z zaleceniami producenta.", price: 350, durationMin: 120 },
  { id: 3, name: "Hamulce", description: "Klocki, tarcze i płyn hamulcowy.", price: 420, durationMin: 90 },
  { id: 4, name: "Wymiana opon", description: "Sezonowa wymiana z wyważeniem kół.", price: 120, durationMin: 60 },
  { id: 5, name: "Diagnostyka komputerowa", description: "Odczyt błędów i test czujników.", price: 150, durationMin: 45 },
  { id: 6, name: "Klimatyzacja", description: "Odgrzybianie i uzupełnienie czynnika.", price: 260, durationMin: 60 },
];

let cars: Car[] = [
  { id: 1, brand: "Volkswagen", model: "Golf VII", year: 2015, plate: "KR 4821A" },
  { id: 2, brand: "Toyota", model: "Yaris", year: 2019, plate: "KR 93K12" },
];

let appointments: Appointment[] = [
  { id: 1, carId: 1, serviceIds: [1], date: "2027-01-12", time: "10:00", status: "BOOKED" },
  { id: 2, carId: 2, serviceIds: [3, 5], date: "2026-11-03", time: "14:00", status: "DONE" },
  { id: 3, carId: 1, serviceIds: [2], date: "2026-06-18", time: "09:00", status: "DONE" },
  { id: 4, carId: 1, serviceIds: [4], date: "2026-03-02", time: "12:00", status: "CANCELLED" },
];

export const api = {
  login: async (email: string, password: string): Promise<User> => {
    if (!password) throw new Error("Podaj hasło.");
    return wait({ id: 1, name: "Anna Kowalska", email, role: "CLIENT" });
  },
  register: async (name: string, email: string, password: string): Promise<User> => {
    if (password.length < 6) throw new Error("Hasło musi mieć co najmniej 6 znaków.");
    return wait({ id: 1, name, email, role: "CLIENT" });
  },
  getServices: () => wait(services),
  getCars: () => wait([...cars]),
  addCar: async (car: Omit<Car, "id">): Promise<Car> => {
    const created = { ...car, id: Date.now() };
    cars = [...cars, created];
    return wait(created);
  },
  getAppointments: () => wait([...appointments]),
  cancelAppointment: async (id: number) => {
    appointments = appointments.map((a) => (a.id === id ? { ...a, status: "CANCELLED" as const } : a));
    return wait(true);
  },
  // TODO (Booking.tsx): zwróć zajęte godziny dla danego dnia. Docelowo licz je na serwerze.
  getTakenSlots: async (date: string): Promise<string[]> =>
    wait(appointments.filter((a) => a.date === date && a.status !== "CANCELLED").map((a) => a.time)),
  createAppointment: async (data: NewAppointment): Promise<Appointment> => {
    const created: Appointment = { ...data, id: Date.now(), status: "BOOKED" };
    appointments = [...appointments, created];
    return wait(created);
  },
};
