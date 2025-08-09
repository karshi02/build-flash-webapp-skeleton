"use client";
import { createContext, useContext, useEffect, useState } from "react";

type Role = "USER" | "ADMIN";
type Session = { email: string; role: Role } | null;

const Ctx = createContext<{
  session: Session;
  login: (s: { email: string; role: Role }) => void;
  logout: () => void;
}>({ session: null, login: () => {}, logout: () => {} });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session>(null);

  useEffect(() => {
    const raw = localStorage.getItem("demo_session");
    if (raw) setSession(JSON.parse(raw));
  }, []);

  const login = (s: { email: string; role: Role }) => {
    localStorage.setItem("demo_session", JSON.stringify(s));
    setSession(s);
  };
  const logout = () => {
    localStorage.removeItem("demo_session");
    setSession(null);
  };

  return <Ctx.Provider value={{ session, login, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  return useContext(Ctx);
}
