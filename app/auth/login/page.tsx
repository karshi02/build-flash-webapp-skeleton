"use client";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
export default function Page() {
  const { login } = useAuth();
  const [email,setEmail] = useState("demo@user.com");
  const [role,setRole] = useState<"USER"|"ADMIN">("USER");
  return (
    <section className="space-y-4 max-w-sm">
      <h1 className="text-2xl font-bold">Login (Mock)</h1>
      <input className="w-full border p-2 rounded" value={email} onChange={e=>setEmail(e.target.value)} />
      <select className="w-full border p-2 rounded" value={role} onChange={e=>setRole(e.target.value as any)}>
        <option value="USER">USER</option>
        <option value="ADMIN">ADMIN</option>
      </select>
      <button className="px-4 py-2 rounded bg-black text-white" onClick={()=>login({email, role})}>Login</button>
    </section>
  );
}
