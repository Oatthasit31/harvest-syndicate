---
name: domain-lock-impact
description: >-
  Use this skill whenever designing, changing, or finalizing/locking any game
  domain (A-I), resolving an Open Question (Q1-Q9), or reviewing cross-system
  impacts in Harvest Syndicate.
---

# Domain Lock & Cross-System Impact Analysis

ใช้ Skill นี้ทุกครั้งก่อนจะ **"เคาะ" (Lock/Finalize)** กติกาหรือสเปกของ Domain ใดก็ตาม เพื่อไม่ให้ทีมแก้ระบบหนึ่งแล้วไปทำลายเศรษฐกิจหรือสมดุลของอีก Domain โดยไม่รู้ตัว

## ขั้นตอนการทำงาน (Steps)

1. **อ่านสถานะและคำถามที่เปิดอยู่:**
   - อ่าน `docs/core/00-feature-map.md` เพื่อดู ID (`A1..I6`) และสถานะปัจจุบันของ Domain ที่กำลังทำ
   - อ่าน `docs/core/01-open-questions.md` ว่าตรงกับข้อ `Q1–Q9` ใดบ้าง
2. **เช็กแผนผังผลกระทบข้ามระบบ:**
   - อ่าน `docs/core/13-domain-dependency-matrix.md` ในแถวของ Domain ที่กำลังเคาะ
   - ไล่ตรวจทั้ง **Upstream** (ระบบต้นน้ำที่ต้องยึดเป็นฐาน เช่น `A1` เวลา, `G1` Colyseus/Postgres) และ **Downstream** (ระบบปลายน้ำที่จะโดนผลกระทบ)
3. **ตรวจสอบ Pre-Lock Checklist 5 ข้อ** (จาก `docs/core/13-domain-dependency-matrix.md`):
   - Alt-Account / Collusion Exploit (`Q4`)
   - Wealth Sink & Newcomer Impact (ช่วยดึงเงินกลับสู่ระบบหรือยิ่งกดคนใหม่?)
   - Cozy vs Hardcore Balance (`Q3`)
   - Server Authority & No Menu-Pause (`G1`, `12-tech-stack-and-art-pipeline.md`)
   - Art / UI Impact (`05-art-controls-ui-spec.md`, `12-tech-stack-and-art-pipeline.md`)
4. **สรุปผลกระทบให้ทีมเห็นชัดเจน (Output Format):**
   ทุกครั้งที่เสนอหรือเคาะ Domain ต้องสรุปรายการนี้ให้ทีม/ผู้ใช้ทราบ:
   - **สิ่งที่เคาะ/เปลี่ยน:** (ระบุ Feature ID และกติกาที่สรุป)
   - **Domain ที่โดนผลกระทบตาม:** (ระบุ ID เช่น `C4`, `D2`, `H5` พร้อมเหตุผลว่ากระทบอย่างไร)
   - **ความเสี่ยง/ช่องโหว่ใหม่ที่ต้องปิด:**
   - **ไฟล์เอกสารที่ต้องอัปเดตตาม:**
5. **ซิงก์เอกสาร:**
   - หลังแก้เอกสารแล้ว ให้ทำตามขั้นตอนใน skill `spec-and-feature-sync` และรันสคริปต์ตรวจสอบความตรงกัน
