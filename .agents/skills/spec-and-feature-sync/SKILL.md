---
name: spec-and-feature-sync
description: >-
  Use this skill whenever adding, removing, renaming, or changing the status
  of any feature or design doc in Harvest Syndicate so docs/core/00-feature-map.md
  and README.md remain 100% consistent.
---

# Spec & Feature Map Synchronization

ใช้ Skill นี้ทุกครั้งที่มีการเพิ่ม/แก้/เปลี่ยนสถานะฟีเจอร์ (`A1..I6`) หรือสร้าง/ย้ายไฟล์เอกสารใน `docs/`

## ขั้นตอนการทำงาน (Steps)

1. **อัปเดตเอกสารสเปกปลายทาง (`docs/*.md`):**
   - เขียนรายละเอียดที่ชัดเจน, แยกระหว่างสิ่งที่ตัดสินใจแล้วกับส่วนที่ยังต้องถก (`ยังไม่จบ` / `ยังไม่กลม` / `ต้องทำสูตร`)
2. **อัปเดต `docs/core/00-feature-map.md`:**
   - ใช้สถานะมาตรฐาน 5 แบบเท่านั้น:
     - `ชัดระดับแนวคิด`
     - `ต้องทำสูตร`
     - `เสนอเพิ่ม`
     - `ยังไม่กลม`
     - `ยังไม่จบ`
3. **อัปเดต `README.md` ให้ตรงกัน:**
   - อัปเดตตาราง **Domain Features Breakdown** ให้มี ID, ชื่อฟีเจอร์, และสถานะตรงกับ `docs/core/00-feature-map.md`
   - อัปเดตตาราง **Feature Status Overview** (จำนวนรวมและจำนวนแยกตามสถานะทั้ง 5 สี)
   - หากมีการเพิ่มไฟล์ใหม่ใน `docs/` ให้อัปเดตผัง **โครงสร้าง Repository** ใน `README.md`
   - **ทุกครั้งที่ทีมเคาะ/ตัดสินใจเรื่องใด** (ปิด Open Question, เปลี่ยนตัวเลข/กติกา, เพิ่ม-ตัดฟีเจอร์, เปลี่ยน Tech Stack) ต้องแก้ `README.md` ใน PR เดียวกัน: ตารางสถานะ Open Questions, แถวฟีเจอร์, จำนวนรวม, ผังโครงสร้าง และ Milestone — ห้ามทิ้งไว้ทำทีหลัง
4. **อัปเดต `docs/core/01-open-questions.md` (ถ้ามีผลต่อ `Q1–Q10`):**
   - ปิดคำถามที่ตอบแล้วหรือเพิ่มประเด็นใหม่ที่ยังไม่จบ
5. **รันสคริปต์ตรวจสอบอัตโนมัติ (Validation Step):**
   ```bash
   python3 .agents/skills/spec-and-feature-sync/scripts/verify-docs.py
   ```
   - ต้องผ่าน (`exit code 0`) ก่อน Commit เสมอ
