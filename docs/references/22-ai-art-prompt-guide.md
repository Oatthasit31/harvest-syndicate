# 22 — AI Art Prompt Guide (บรีฟ AI สำหรับภาพ Concept / Mood + ภาพนิ่งผัก/ไอคอน)

> **สถานะ:** ไฟล์อ้างอิง — **ไม่ได้เปลี่ยนทิศทางงานภาพ** (Art Direction ยังเป็นของทีม UX และยังโหวตอยู่ที่ [Art Direction Board](../art-direction/index.html); สเปกปัจจุบันอยู่ที่ [`docs/05`](../05-art-controls-ui-spec.md))
> ดัดแปลงจากบรีฟ "ภาพสไตล์เกมฟาร์ม pixel 16-bit" ที่เจ้าของงานส่งมา (2026-12-10): **ตัดชื่อเกมอื่นออกจาก prompt ทั้งหมด** และเพิ่มสเปกเฉพาะของ Harvest Syndicate

## ✅ กติกาการใช้ภาพจาก AI (มติเจ้าของงาน 2026-12-10 · แก้ข้อ 2 และ 4 เมื่อ 2026-12-11)

1. **นอกจากภาพนิ่งในข้อ 2 ใช้ได้เฉพาะเป็น concept / mood / reference** — ช่วยหาไอเดียองค์ประกอบ สี การจัดฉาก
2. **ภาพนิ่ง (ผัก ระยะโต ไอคอนไอเทม) ใช้ภาพ Gemini ได้ แต่ต้องผ่าน `pnpm pixelize` เสมอ** — สคริปต์ย่อลง grid `32×32` (พืชสูง `32×64`) ตัดพื้นหลัง ลดสี ตัดขอบเบลอ ให้ตรงสเปก [`docs/05`](../05-art-controls-ui-spec.md) → ดูภาพตัวอย่างที่ขนาดจริง ถ้ามีจุดเพี้ยนค่อยเก็บงานด้วยโปรแกรมวาดฟรี (เช่น Pixelorama) *(มติเจ้าของงาน 2026-12-11 — ขั้นตอนใน [ข้อ 5](#5-ขั้นตอนจากภาพ-ai--asset-จริง))* · **ตัวละคร สัตว์ และภาพที่ขยับ ยังต้องวาดเองบน grid** เพราะ AI วาดท่าเดินแต่ละเฟรมไม่ตรงกัน (ผลทดลองกะหล่ำใน [`23`](23-gemini-asset-brief-pack.md))
3. **ห้ามใส่ชื่อเกม / ศิลปิน / แบรนด์ / ตัวละครของคนอื่นใน prompt** (เช่น "...style", "inspired by ...") — AI มักลอกหน้าตางานต้นฉบับมาใกล้เกินไป ซึ่งขัด [`LICENSE`](../../LICENSE) และกฎ "ห้ามงานคัดลอกจากเกมอื่น" ใน [`art/README.md`](../../art/README.md)
4. **ห้าม commit รูปดิบจาก AI** — รูปที่โหลดจาก Gemini ใส่ไว้ใน `art/inbox/` (ไม่เข้า git) · commit ได้เฉพาะไฟล์ที่ผ่าน `pnpm pixelize` แล้ว · ภาพ concept ที่จะแชร์ให้ทีมดู ให้แนบใน Issue / PR comment และระบุว่า "AI concept"

---

> 📌 **ตัวอย่างที่ใช้แล้ว:** Key Art บนสุดของ README (`docs/assets/keyart-ai-concept.jpg`) เจนจากบรีฟแบบ A+B ด้านล่างด้วย AI ภายนอก แล้วใส่ป้ายชื่อเกม/ป้าย "AI CONCEPT" ทับ — ใช้เป็นภาพอารมณ์เกมเท่านั้น ภาพ pixel ใต้ภาพนั้นเป็นแบบร่างตามสเปก 32px Hi-bit (`docs/05`) จาก `scripts/make-cover.py`

## 1. คีย์เวิร์ดหลัก (ใส่ทุก prompt)

| กลุ่ม | คีย์เวิร์ด |
| :--- | :--- |
| สไตล์ | `hi-bit pixel art`, `detailed hi-bit shading`, `retro game graphics`, `crisp pixels`, `no anti-aliasing`, `limited color palette` |
| มุมมอง & ขนาด | `3/4 top-down 2D view`, `orthographic RPG tilemap`, `32x32 pixel tile grid`, `32x64 pixel characters` |
| อารมณ์ | `cozy farming sim`, `warm vibrant colors`, `nostalgic`, `hand-crafted pixel aesthetic` |
| ความเป็นเกมเรา | `farm by day, scheme by night`, `small town market`, `lantern-lit night`, `light-hearted thief and town guard` |

**เส้นขอบ (ทีม UX ยังไม่เลือก — ลองได้ทั้งสองแบบ):** `dark pixel outlines` หรือ `colored outlines (darker shade of each object), no black outlines`

## 2. Negative Prompt (ใส่เสมอ)

```text
3d render, realistic, photo, blurry, smooth shading, anti-aliasing, gradient mesh, vector art, modern HD graphics, watercolor, oil painting, text, watermark, logo, copyrighted characters
```

## 3. ตัวอย่างบรีฟตามประเภทงาน (Copy & Paste)

### A. ฟาร์มกลางวัน
```text
hi-bit pixel art game screenshot, cozy farming sim, 3/4 top-down view on a 32x32 tile grid. A small wooden farmhouse with a red roof, tilled soil rows with cabbages, corn, pumpkins and tomatoes, wooden fences, a shipping crate beside a dirt path, a small pond, apple trees, chickens wandering, warm golden afternoon light, limited retro palette, crisp pixels, no anti-aliasing --ar 16:9
```

### B. กลางคืนสายมืด (เอกลักษณ์ของเกม)
```text
hi-bit pixel art game screenshot, 3/4 top-down view, the same farm at night under blue moonlight, a hooded thief sneaking between crop rows carrying a sack, a lantern post casting a warm circle of light, fireflies, a town guard with a torch at the far edge, tense but light-hearted mood, limited palette, crisp pixels --ar 16:9
```

### C. ตัวละคร (sprite 32×64 + เลเยอร์แต่งตัว)
```text
hi-bit pixel art character sprite sheet, chibi proportions, 32x64 pixel character, young farmer in a straw hat, denim overalls and plaid shirt holding a watering can, 4 directions (front, back, left, right) with 4-frame walk cycle, separate layers for body, clothes, hair and hat, solid flat background, crisp pixels
```

### D. รูปโปรไฟล์ตอนคุย (NPC)
```text
hi-bit pixel art dialogue portrait, bust shot of a friendly market stall owner, apron and rolled sleeves, warm smile, expressive pixel eyes, soft pixel shading, limited palette, simple wooden frame --ar 1:1
```

### E. ไอคอนไอเทม 32×32
```text
hi-bit pixel art icon set on a 32x32 grid, farm crops and goods: cabbage, corn, pumpkin, tomato, egg, milk bottle, seed packet, watering can, hoe, coin pouch, lottery ticket, readable silhouettes, crisp pixels, neutral background --ar 1:1
```

### F. ภายในอาคาร (ร้านเมล็ดพันธุ์แบบเดินเข้าไป — มติ Audit M1 ข้อ 2)
```text
hi-bit pixel art interior, 3/4 top-down RPG view, cozy village seed shop, wooden counter with a shopkeeper, shelves of seed packets sorted by season, sacks of grain, potted seedlings, chalkboard price list, warm lamp light, wooden floorboards, crisp pixels --ar 4:3
```

### G. จัตุรัสเมือง (บอร์ดอันดับ / หวยเมือง)
```text
hi-bit pixel art town square, 3/4 top-down view, cobblestone plaza with a wooden leaderboard notice board, a small lottery kiosk, market stalls with awnings, a bank building with columns, villagers walking, festive bunting, warm daylight, crisp pixels --ar 16:9
```

## 4. คีย์เวิร์ดฤดู (ใช้กับ palette swap 4 ฤดูใน `docs/05`)

| ฤดู | คีย์เวิร์ด |
| :--- | :--- |
| ใบไม้ผลิ | `spring, pastel blossoms, fresh green grass` |
| ร้อน | `lush sunny summer, saturated greens, bright light` |
| ใบไม้ร่วง | `autumn, orange and brown foliage, falling leaves` |
| หนาว | `snowy winter, frosted trees, cold blue shadows` |

*(ถ้าทีมโหวตแนว "Thai Village Pixel 16px" บนบอร์ด เพิ่ม: `Thai rural village, raised wooden stilt houses, rice paddies, mango and banana trees`)*

## 5. ขั้นตอนจากภาพ AI → asset จริง

**ภาพนิ่ง (ผัก ระยะโต ไอคอน) — มติ 2026-12-11:**

**ทางหลัก (น้องใช้แค่เบราว์เซอร์):** เปิด issue ผัก (#89–#104) → โหลด **ภาพแม่แบบ** (กะหล่ำ #90 — ลิงก์อยู่ใน issue และ `art/crops.json` → `anchor`) แนบเข้า Gemini พร้อม prompt 2 อันในนั้น ให้มุม/เส้นขอบ/แสงตรงกันทุกผัก → **คอมเมนต์ใน issue แนบ 2 รูป** พิมพ์ "ระยะโต" ก่อนรูปแรก "ไอคอน" ก่อนรูปที่สอง → เจ้าของงานสั่ง AI กวาด (`pnpm art:sweep`) → AI ดูภาพ ตอบในคอมเมนต์ ผ่านแล้วเปิด PR ให้โดยใส่ชื่อน้องเป็น co-author · ขั้นตอนฝั่ง AI ใน skill [`crop-art`](../../.agents/skills/crop-art/SKILL.md)

**ทางสำรอง (น้องมี repo + AI ในเครื่อง):** น้องทำข้อ 1–2 ที่เหลือให้ AI ทำตาม skill เดียวกัน
1. `pnpm art:prompt <ผัก>` (เช่น `ต้นหอม`) → ก๊อป prompt ไปวางใน Gemini บนเบราว์เซอร์ — prompt สั่ง **พื้นหลังบานเย็น `#FF00FF`** (บีตรูตใช้ฟ้า `#00FFFF` เพราะตัวผักเป็นสีบานเย็น), **วาดแค่ต้นผักไม่มีช่องดิน** (ดินเป็น tile แยก #107), **มุมกล้อง 3/4 ที่ระบุชัด** (ไม่ใช่ isometric/มองตรงลง) และให้แต่ละระยะ **วางห่างกัน** ไว้แล้ว
2. เลือกรูปที่ชอบ → โหลดไว้ใน `art/inbox/` (ชื่ออะไรก็ได้ · Gemini มักให้ WEBP ที่ชื่อ .png ใช้ได้เลย)
3. `pnpm art <ผัก>` (ไอคอน: `--icons`) → ได้ `public/game/sprites/crops/<slug>-stages.png` / `-icons.png` ขนาด/จำนวนเฟรมอ่านจาก [`art/crops.json`](../../art/crops.json) เอง
4. ดู `art/inbox/<slug>-preview.png` (ขยาย 8 เท่า) — โอเคแล้วเปิด PR `Closes #<issue>` · เพี้ยนมากให้เจนใหม่ · แก้มือด้วย Pixelorama เฉพาะจุดเล็ก ๆ ถ้าอยากทำ
5. เมื่อ UX ล็อก palette แล้ว วางไว้ที่ `art/palette.hex` → `pnpm art` จะใช้ให้อัตโนมัติ (ตอนนี้ลดสีเหลือ ≤ `24` สีเอง)

**ตัวละคร / สัตว์ / ภาพที่ขยับ:**
1. เจน concept หลายแบบ → เลือกองค์ประกอบ/สีที่ชอบ (แนบใน Issue ให้ทีมดู)
2. ทีม UX กำหนด palette จริง (จำนวนสีจำกัด) และขนาดตาม `docs/05`
3. **วาดใหม่** บน grid 32px ด้วยโปรแกรมวาดฟรี (ห้าม trace/ลดสีจากภาพ AI ตรงๆ)
4. Export ไป `public/game/` ตาม [`art/README.md`](../../art/README.md)

> ทำทีละชิ้นแบบมี checklist: ดู [`23-gemini-asset-brief-pack.md`](23-gemini-asset-brief-pack.md) (prompt ให้ Gemini ทำบรีฟ + prompt ภาพ ref ตามประเภท + Issue template "Art Asset")
