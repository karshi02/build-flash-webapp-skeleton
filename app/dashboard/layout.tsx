import type { ReactNode } from "react";
import { AuthGuard } from "@/lib/guards";
export default function Layout({ children }: { children: ReactNode }) {
  return <AuthGuard>{children}</AuthGuard>;
}
