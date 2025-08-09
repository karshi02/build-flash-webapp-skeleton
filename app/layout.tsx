import "./globals.css";
import type { ReactNode } from "react";
// import { Providers } from "@/components/providers";
import { Providers } from "../components/providers";
import Link from "next/link";

export const metadata = {
  title: "Build & Flash Web",
  description: "WebUSB/WebSerial build & flash playground"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <body>
        <Providers>
          <header className="nav">
            <div className="container flex items-center justify-between h-14">
              <Link href="/" className="font-semibold">Build&Flash</Link>
              <nav className="flex gap-2 text-sm">
                <Link href="/boards">Boards</Link>
                <Link href="/templates">Templates</Link>
                <Link href="/playground">Playground</Link>
                <Link href="/dashboard">Dashboard</Link>
                <Link href="/admin">Admin</Link>
                <Link href="/auth/login">Login</Link>
              </nav>
            </div>
          </header>
          <main className="container py-6">{children}</main>
          <footer className="container py-10 text-xs text-gray-500">© {new Date().getFullYear()} Build&Flash</footer>
        </Providers>
      </body>
    </html>
  )
}
