# Build & Flash Web (Skeleton)

โครง Next.js (App Router) + Tailwind + React Query พร้อมโครงหน้า/Guard ให้รันได้ทันที (mock auth)

## ติดตั้ง & รัน
```bash
# 1) ติดตั้ง
pnpm i    # หรือ npm i / yarn

# 2) Dev
pnpm dev  # http://localhost:3000
```

> หมายเหตุ: ระบบนี้เป็น **สเกลตัน** สำหรับเริ่มโปรเจกต์จริง
> - Login เป็น mock (เก็บใน localStorage) เพื่อเดโม RBAC
> - หน้า Playground, Admin, Dashboard เป็น stub
> - คุณสามารถต่อ API จริง, เพิ่ม Editor (Monaco), และ WebUSB/Serial ได้ภายหลัง
