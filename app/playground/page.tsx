"use client";
import { AuthGuard } from "@/lib/guards";
import { useState } from "react";

export default function Page() {
  return (
    <AuthGuard>
      <PlaygroundInner />
    </AuthGuard>
  );
}

function PlaygroundInner() {
  const [board, setBoard] = useState("ESP32_DEV");
  const [template, setTemplate] = useState("blink-led");
  const [status, setStatus] = useState<"IDLE"|"BUILDING"|"SUCCESS">("IDLE");
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Playground (Build & Flash)</h1>
      <div className="grid gap-2 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-sm">Board</span>
          <select className="border rounded p-2" value={board} onChange={e=>setBoard(e.target.value)}>
            <option value="UNO">Arduino Uno</option>
            <option value="ESP32_DEV">ESP32 Dev</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm">Template</span>
          <select className="border rounded p-2" value={template} onChange={e=>setTemplate(e.target.value)}>
            <option value="blink-led">Blink LED</option>
            <option value="wifi-scan">WiFi Scan (ESP32)</option>
          </select>
        </label>
      </div>
      <div className="flex gap-2">
        <button className="px-4 py-2 rounded bg-black text-white" onClick={()=>{setStatus("BUILDING"); setTimeout(()=>setStatus("SUCCESS"),1200);}}>Build</button>
        <button className="px-4 py-2 rounded border">Flash (Mock)</button>
      </div>
      <p className="text-sm">Status: <span className="badge">{status}</span></p>
    </section>
  )
}
