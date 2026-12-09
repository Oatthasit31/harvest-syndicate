# src/client/ — เกมฝั่งเบราว์เซอร์ (Phaser 3 + Preact)

ตอนนี้มีแค่ `main.ts` (scaffold) — **FE ยังไม่เริ่ม** โครงด้านล่างคือที่วางไฟล์เมื่อเริ่มเฟส M1

| โฟลเดอร์ (สร้างเมื่อเริ่มใช้) | หน้าที่ |
| :--- | :--- |
| `scenes/` | Phaser Scene: `Boot` (โหลด asset), `World` (แมปกลางแจ้ง), การเปลี่ยนแมปเข้า/ออกอาคาร |
| `net/` | ตัวเชื่อม Colyseus + ส่ง `<module>.<action>` และรับ `ack` ตาม protocol ใน [`docs/tech/19`](../../docs/tech/19-tech-foundation.md) |
| `ui/` | Preact overlay (HUD, กระเป๋า, ตลาด, แชท) ฟอนต์ไทยปกติ |
| `systems/` | ระบบฝั่งจอ: กล้อง, Y-sort, แสงกลางวัน/กลางคืน, input |

กติกา: Client ส่ง "เจตนา" ไม่ส่งผลลัพธ์ · ชนิดข้อมูลใช้ร่วมจาก `src/shared` · ห้ามคำนวณเงิน/ของเองฝั่ง Client
