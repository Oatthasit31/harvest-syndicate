---
name: domain-structure-analyzer
description: >-
  Use this skill when a new team member or AI agent onboards onto Harvest
  Syndicate, analyzes the architecture or boundaries of any Domain (A-I),
  splits a Domain into src/shared, src/server, src/client, and art tasks, or
  prepares a Domain spec before implementation.
---

# Domain Structure Analyzer & Teammate Onboarding

ใช้ Skill นี้เมื่อมีสมาชิกใหม่หรือ AI เข้ามาช่วยรับผิดชอบ Domain ใดๆ (`A–I`) เพื่อให้เห็นโครงสร้าง ขอบเขตความรับผิดชอบ และจุดเชื่อมต่อข้ามระบบตรงกันตั้งแต่ต้น

## ขั้นตอนการทำงาน (Steps)

1. **โหลดแผนที่และกฎกลาง:**
   - อ่าน `AGENTS.md` และ `docs/core/00-feature-map.md`
   - เปิดดูโครงสร้างเฉพาะของ Domain เป้าหมายใน [`references/domain-blueprints.md`](references/domain-blueprints.md)
2. **ตรวจ Open Questions และเอกสารหลักของ Domain นั้น:**
   - อ่าน `docs/core/01-open-questions.md` ในข้อ `Q1–Q9` ที่ผูกกับ Domain เป้าหมาย
   - อ่านเอกสาร `docs/*.md` ที่อ้างถึงใน Blueprint ของ Domain นั้นก่อนเสนอหรือแก้ไข
3. **แยกขอบเขตงานออกเป็น 5 ชั้น (Architecture Slice):**
   - **`src/shared/`:** Data Schemas (Zod), Balance Config, สูตรคำนวณที่ใช้ร่วมกัน
   - **`src/server/` (`Embedded Colyseus` + `PostgreSQL` + In-Memory RAM):** Room Real-Time (`20 Hz`) vs ACID Transaction & Weekly Meta Telemetry, Anti-Cheat Validation
   - **`src/client/` (`Phaser 3` + `Preact / HTML+CSS UI`):** Tilemap/Sprite Rendering, Input Intents, HUD/Modal Overlay ภาษาไทย
   - **Art & Tiled (`Aseprite` + `.tmj`):** Sprite ขนาดมาตรฐาน, Animation States, Tiled Map Layers
   - **Cross-Domain Handshakes:** Event/Contract ที่รับจาก Domain อื่น และส่งออกไป Domain อื่น
4. **ตรวจผลกระทบและความสมดุล (Mandatory Cross-Check):**
   - เรียกใช้ขั้นตอนใน `domain-lock-impact` (`docs/core/13-domain-dependency-matrix.md`) เพื่อระบุว่าหากเคาะ Domain นี้จะมีผลกระทบต่อระบบไหนบ้าง
   - หากมีตัวเลขเศรษฐกิจ รางวัล หรือบทลงโทษ ให้ตรวจตาม `balance-and-exploit-check`
   - ดูแนวทางเทียบจาก `Impact Guide` ใน `docs/core/01-open-questions.md` (`Q1–Q9`) ด้วยว่าทางเลือกที่เสนอส่งผลข้างเคียงอะไรบ้าง
5. **รูปแบบรายงานวิเคราะห์สำหรับทีม (Output Template):**
   สรุปผลให้ทีมอ่านง่ายตามหัวข้อนี้:
   - **1) สถานะปัจจุบันของ Domain (`ชัดแล้ว` vs `ยังค้าง/ต้องเคาะ`)**
   - **2) ขอบเขต Ownership (`src/shared` / `src/server` / `src/client` / `Art`)**
   - **3) จุดเชื่อมต่อกับ Domain อื่น (Upstream Inputs & Downstream Outputs)**
   - **4) รายการที่ทีมต้องตัดสินใจก่อนลงมือเขียนโค้ด (Blockers & Trade-offs)**
   - **5) แผนแตก Task / Branch ย่อย** *(และเมื่อแก้เอกสารเสร็จให้ตรวจตาม `spec-and-feature-sync`)*
