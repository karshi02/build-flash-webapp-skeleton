import type { ReactNode } from "react";
import { AdminGuard } from "@/lib/guards";
export default function Layout({ children }: { children: ReactNode }) {
  return <AdminGuard>{children}</AdminGuard>;
}
