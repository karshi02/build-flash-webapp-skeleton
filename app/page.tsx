export default function Page() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Landing</h1>
      <p>ระบบตัวอย่าง Next.js + React Query + Tailwind พร้อมโครงหน้าและ Guard</p>
      <ul className="list-disc pl-5">
        <li>เลือกบอร์ด / เทมเพลต</li>
        <li>Build → Flash ผ่านเบราว์เซอร์ (stub)</li>
        <li>Dashboard & Admin (mock RBAC)</li>
      </ul>
    </section>
  );
}
