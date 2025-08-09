"use client";
import { useAuth } from "./auth";
import Link from "next/link";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { session } = useAuth();
  if (!session) {
    return (
      <div className="space-y-3">
        <h2 className="text-xl font-semibold">ต้องล็อกอินก่อน</h2>
        <Link href="/auth/login" className="px-3 py-2 rounded bg-black text-white inline-block">ไปหน้า Login</Link>
      </div>
    );
  }
  return <>{children}</>;
}

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { session } = useAuth();
  if (!session) {
    return (
      <div className="space-y-3">
        <h2 className="text-xl font-semibold">ต้องล็อกอินก่อน</h2>
        <Link href="/auth/login" className="px-3 py-2 rounded bg-black text-white inline-block">ไปหน้า Login</Link>
      </div>
    );
  }
  if (session.role !== "ADMIN") {
    return <p className="text-sm">ต้องเป็น ADMIN เท่านั้น</p>;
  }
  return <>{children}</>;
}
