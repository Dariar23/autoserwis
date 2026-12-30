export type Role = "CLIENT" | "MECHANIC" | "ADMIN";
export type User = { id: number; name: string; email: string; role: Role };
export type Car = { id: number; brand: string; model: string; year: number; plate: string };
export type Service = { id: number; name: string; description: string; price: number; durationMin: number };

export type Status = "BOOKED" | "ACCEPTED" | "IN_PROGRESS" | "WAITING_PARTS" | "READY" | "DONE" | "CANCELLED";
export const STATUS_LABEL: Record<Status, string> = {
  BOOKED: "Zarezerwowane", ACCEPTED: "Przyjęte", IN_PROGRESS: "W trakcie",
  WAITING_PARTS: "Oczekuje na części", READY: "Gotowe", DONE: "Wydane", CANCELLED: "Anulowane",
};

export type Appointment = {
  id: number; carId: number; serviceIds: number[];
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: Status;
};
export type NewAppointment = Omit<Appointment, "id" | "status">;
