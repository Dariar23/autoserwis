import { createContext, useContext, useState, ReactNode } from "react";
import { api } from "../api/mockApi";
import type { User } from "../types";

type Ctx = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};
const AuthContext = createContext<Ctx | null>(null);

// TODO: gdy serwer zwraca token JWT, zapisz go tutaj (localStorage) i dołączaj do zapytań w nagłówku Authorization.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const value: Ctx = {
    user,
    login: async (e, p) => setUser(await api.login(e, p)),
    register: async (n, e, p) => setUser(await api.register(n, e, p)),
    logout: () => setUser(null),
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth musi być użyty wewnątrz AuthProvider");
  return ctx;
}
