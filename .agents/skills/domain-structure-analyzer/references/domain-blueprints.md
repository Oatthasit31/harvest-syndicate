# Domain Architecture Blueprints (`A–I`)

เอกสารอ้างอิงสำหรับ Skill `domain-structure-analyzer`: สรุปโครงสร้าง ขอบเขต Ownership และจุดที่ยังต้องเคาะของทั้ง **9 Domains (57 ระบบย่อย)** ใน *Harvest Syndicate* *(ตัด `A4` Safe Hibernation ออกแล้ว และเพิ่ม `E5` เสนอใหม่)*

---

## Domain A: Core World, Time & Seasons *(4 ระบบ: `A1, A2, A3, A5` — ตัด `A4` ออกแล้ว)*
- **เอกสารหลัก:** `docs/core/14-time-and-core-decisions.md`, `docs/game-design/11-endgame-systems.md`, `docs/game-design/17-dynamic-market-and-economy-spec.md`
- **สถานะปัจจุบัน (มติเจ้าของงาน รอทีมรีวิว/ยืนยัน):** `A1` (`ชัดระดับแนวคิด`: Persistent 24/7, ล็อก `1 วัน = 30 นาทีจริง` = กลางวัน 20 + กลางคืน 10, No Menu-Pause, บิล 24 ชม.), `A2` (`ชัดระดับแนวคิด`: 4 ฤดู, `1 ฤดู = 144 วันเกม / 72 ชม.จริง`, ผ่อนผันพืชเปลี่ยนฤดู `6–12 ชม.จริง`, ฤดูหนาวปลูกเฉพาะพืชเมืองหนาวกำไรต่ำ, ฝนรดน้ำฟรี + ฝน/พายุลดระยะตรวจจับตำรวจและหมา), `A3` (`ชัดระดับแนวคิด`: วิกฤตทุก 4 ฤดู/12 วันจริง ภารกิจร่วมเมือง + ภัยลงฟาร์มรายคน เตือน `12 ชม.` + รับมือ `12 ชม.`, พลาดเสียหายผลผลิต+สิ่งปลูกสร้างชำรุดต้องซ่อม), `A5` (`ชัดระดับแนวคิด`: Soft Reset ทุก `36 วันจริง`/3 ปีเกม, เก็บสูตรคราฟหายากบางส่วน/สัตว์คู่ใจ/แฟชั่น/ของแต่งบ้าน/Museum, รีเซ็ตเลเวลทักษะและกิ่งพันธุ์เทพ, เงินรีเซ็ตแปลงแต้มเกียรติยศแลก Cosmetic/ฉายาเท่านั้น — `Q8` ปิดแล้ว) | **ตัดออก:** `A4` (Safe Hibernation)
- **Ownership:**
  - `src/shared/`: `WorldClock` (`30m/day`), `SeasonEnum`, `WeatherState`, `CalamityConfig`, `CharterCycleConfig` (`36d`)
  - `src/server/`: In-Memory World Clock Daemon, Seasonal Transition & Grace-Period Job, Annual Calamity Coordinator, Soft Reset Migration Script
  - `src/client/`: Day/Night Tint Shader, Weather Particles (ฝน/หิมะ/พายุ), กล่องเวลา/ฤดูมุมขวาบน, Calamity Alert HUD
  - `Art`: 4-Season Tile Palettes, Weather Overlays, Damaged Building States
- **จุดที่เปิดไว้จูนตอนเทส:** `%` ลดระยะตรวจจับตำรวจ/หมาตอนฝน/พายุ (`A2`), `%` เพดานเสียหายและสูตรค่าซ่อมวิกฤตประจำปี (`A3`), รายการสูตรคราฟหายากที่ติดตัวและอัตราแปลงแต้มเกียรติยศ (`A5`)

---

## Domain B: Farming, Crafting & Land *(7 ระบบ: `B1–B7`)*
- **เอกสารหลัก:** `docs/benchmarks/02-hayday-benchmark.md`, `docs/game-design/15-storage-backpack-and-map-layout.md`, `docs/game-design/16-character-actions-and-crafting.md`
- **สถานะปัจจุบัน (ครบทุกตัว `ชัดระดับแนวคิด` · มติเจ้าของงาน รอทีมรีวิว/ยืนยัน):** `B1` (ไม่รดน้ำแค่หยุดโตไม่เหี่ยวตาย, คุณภาพ 3 ขั้น ปกติ/เงิน/ทอง), `B2` (ไม้ยืนต้นอายุขัยจำกัดรอบแล้วเหี่ยวต้องโค่นด้วยขวาน/เลื่อย), `B3` (พันธุกรรม 6 ช่องยีนแบบ Rust `G/Y/H` + ยีนเสีย `W/X` ข่มแรงกว่า, ผสมข้ามพันธุ์ข้างเคียง, ตัดกิ่งโคลนปลูกซ้ำได้, รีเซ็ตทุก `36 วันจริง` + โจรแอบตัดกิ่งได้), `B4` (Silo/Barn สด-เน่า ขโมยไม่ได้ + Backpack + Shipping Bin ตัดรอบ `6 ชม.` และแยกไม่นับรวมเพดาน `25%`), `B5` (มีค่าความหิว Hunger บังคับกิน + เครื่องแปรรูปเวลาจริงต่อแม้ออฟไลน์ตั้งคิวจำกัดช่อง — `Q5` ข้อ 1 ปิดแล้ว), `B6` (แผนที่ 3 ชั้น, แปลงเริ่มต้นเสี่ยงต่ำโดยธรรมชาติขยายเกินพื้นฐานไม่ได้, ไม่ออนไลน์ `14 วันจริง` ย้าย Archive — `Q3` ปิดแล้ว), `B7` (ปลดสูตรตามทักษะ + ซื้อพิมพ์เขียว, สปริงเกอร์เติมน้ำ/Upkeep 24 ชม. `Q9` ปิดแล้ว, เครื่องมือชาร์จ `1x3`/`3x3` ยังกิน Stamina เกือบเท่าทำทีละช่อง)
- **Ownership:**
  - `src/shared/`: Crop Growth, 3-Tier Quality & Freshness Formulas, Rust 6-Slot Genetics Engine (`G/Y/H/W/X`), Hunger & Processing Queue Rules, Silo/Barn/Backpack Schemas, Crafting/Cooking Recipes
  - `src/server/`: PostgreSQL Plot/Tile & Genetics States, Shipping Bin Staggered Cutoff Worker (`6h`), Processing Real-Time Queue Worker, District Plot Allocator & 14-Day Archive Job
  - `src/client/`: Tile Grid Hitbox, Plant Growth & Genetics 6-Slot Tooltip UI, Hunger Bar HUD, Silo/Barn/Backpack UI, Workbench & Cooking UI
  - `Art`: Crop 4–5 Growth Stages + Withered/Stale State, Fruit Trees + Dead Stumps, Genetics Icons, Craftable Objects (`16x16`–`32x32 px`)
- **จุดที่เปิดไว้จูนตอนเทส:** ตัวคูณราคาเกรดคุณภาพ (`B1`), จำนวนรอบเก็บเกี่ยวไม้ยืนต้น (`B2`), เวลาร่ายตัดกิ่งโคลน (`B3`), อัตราความหิว/กติกาตอนออฟไลน์และช่องคิวเครื่องแปรรูป (`B5`)

---

## Domain C: Dynamic Economy, Shops, Tax & Export *(8 ระบบ: `C1–C8`)*
- **เอกสารหลัก:** `docs/game-design/03-economy-tax-pawn.md`, `docs/game-design/10-town-shops-and-events.md`, `docs/game-design/11-endgame-systems.md`, `docs/game-design/17-dynamic-market-and-economy-spec.md`
- **สถานะปัจจุบัน (ครบทุกตัว `ชัดระดับแนวคิด` · `Q4` ปิดครบ 100% · มติเจ้าของงาน รอทีมรีวิว/ยืนยัน):** `C1` (Hybrid Integral Slippage, Recovery 24–36 ชม., Demand Quotas, `own_produced_credit` Bulk Tax), `C2` (Price Floor Quota + บอร์ด/แผงเช่าในเมืองมีค่าธรรมเนียม + แผงหน้าฟาร์มแบบ Hay Day ปลอดภาษีพร้อมใบปลิวในเมือง แต่จำกัดช่อง/ผู้ซื้อเดินมาซื้อเอง/โดนขโมยได้และแยกเพดาน `25%`), `C3` (Cold Storage 8%/24 ชม. & Progressive Land Upkeep), `C4` (รอบบิล 24 ชม., NPC ยึดตามยอดค้างยกเว้นแปลงเริ่มต้น 1 แปลง/เครื่องมือพื้นฐาน/สัตว์คู่ใจ/แฟชั่น ผู้เล่นเลือกของได้ `-25%` คิด `75%` + ค่าปรับ; ลานประมูลห้ามเจ้าของเดิม/เพื่อนสหกรณ์ร่วม + เปิดขั้นต่ำ `70–80%` + ค่าธรรมเนียม `10%`), `C5` (จำกัดโควตาป้ายเมืองรายวัน + เก็บของป่า/ตกปลาพื้นฐาน + รับจ้างผู้เล่นอื่นยกเว้นเกณฑ์ `Q4` + อาหารราคาถูกกันหิว), `C6` (ร้าน NPC, พ่อค้าเร่ & ตลาดมืด), `C7` (Port Export + คาราวานเปิดปล้น `24/7` เฉพาะส่วนที่ขนไหวสูงสุด `30–50%`), `C8` (Futures เบี้ยวสัญญายึดมัดจำคืนผู้ซื้อ + ติดป้ายเสียเครดิตชั่วคราว; ประกันภัยพิบัติ & คาราวานจ่ายชดเชยไม่เกิน `50–70%` ซื้อและจ่ายเบี้ยล่วงหน้า)
- **Ownership:**
  - `src/shared/`: Supply/Demand Integral Curves, Bulk Tax + `own_produced_credit` Rules, Anti-Alt Thresholds (`6h` age + `50` stamina/24h), Upkeep Cost Calculator, Pawn/Seizure (`-25%`) & Auction (`10%` fee) Rules, Insurance & Futures Validators
  - `src/server/`: PostgreSQL ACID Ledger (Wallet, Orders, Roadside Stalls, Pawn Contracts, Seizure, Auction Bids, Futures, Insurance) + Weekly Meta Telemetry, In-Memory Price Cache, 24h Billing Cron
  - `src/client/`: Preact / HTML+CSS UI Overlay สำหรับ Market Board, Roadside Stall & Town Flyer UI, Bulk Tax Preview, Pawn/Seizure/Auction House, Insurance/Futures Modals (ฟอนต์ไทยคมชัด)
- **จุดที่เปิดไว้จูนตอนเทส:** จำนวนช่องและเวลาร่ายขโมยแผงหน้าฟาร์ม (`C2`), อัตราค่าปรับและลำดับยึดอัตโนมัติตอนออฟไลน์ (`C4`), ระยะเวลาติดป้ายเสียเครดิต Futures และอัตราเบี้ยประกัน (`C8`), โควตาป้ายเมืองรายวัน (`C5`)

---

## Domain D: Risk-Reward, Crime, Defense & Jail *(7 ระบบ: `D1–D7`)*
- **เอกสารหลัก:** `docs/game-design/09-crime-defense-and-jail.md`, `docs/game-design/04-risk-social-world.md`, `docs/core/14-time-and-core-decisions.md`
- **สถานะปัจจุบัน (ครบทุกตัว `ชัดระดับแนวคิด` · `Q2`/`Q4` ปิดครบ 100% · มติเจ้าของงาน รอทีมรีวิว/ยืนยัน):** `D1` (ร่ายผัก `20 วิ`, Shipping Bin `45 วิ`, แผงหน้าฟาร์ม/ตัดกิ่ง/ผลผลิตปศุสัตว์ที่ยังไม่เก็บ/ของในลอบดักปลาขโมยได้ แต่ห้ามขโมยตัวสัตว์/ตัวลอบ/โกดัง Silo-Barn; เพดาน `25%`/ฟาร์มเหยื่อ/`24 ชม.จริง` นับรวมทุกไอดี + เกราะ `4–6 ชม.` นับตอนออฟไลน์), `D2` (หมาสัญญาจ้างรัศมี/รั้ว/กับดัก; เพดานป้องกัน 4 ขั้น: ปกติ `65%` · เงิน `45%` · ทอง `30%` · แรร์/ยีนเทพ `15%` ทำงานภายในกรอบเพดาน `25%`), `D3` (Light PvP ตีกันได้ทุกที่ — ป้องกันตัวในแปลงหรือตีคนที่เพิ่งร่ายขโมยใน `60 วินาที` ไม่ขึ้นค่าหัว; เปิดก่อนในเมือง/หน้าสถานีตำรวจขึ้นค่าหัวและตำรวจไล่จับทันที), `D4` (ค่าหัว 3 ระดับ เบา/กลาง/หนัก, ไม่ลดเอง, ล้างค่าหัว `1.5–2.0x` มูลค่าเสียหาย หรือติดคุกครบกำหนดล้างหมด; รางวัลค่าหัวหักค่าธรรมเนียม `30–50%` + ห้ามเพื่อนสหกรณ์รับ + ตัวหลักยังติดคุกและจ่ายส่วนต่างเต็ม), `D5` (สายขาว/มืดจากการกระทำ), `D6` (เพดานรายได้ขโมย NPC/`24 ชม.จริง`, งัดร้าน/โกดัง NPC กลางคืนร่าย `1–3 นาที`, ของร้อน `60 นาทีจริง` นับเฉพาะตอนออนไลน์ต่อล็อต), `D7` (ตำรวจ Cone of Vision; ไม่จับตอนออฟไลน์ค่าหัวค้างรอจับ; ติดคุก `3–15 นาทีจริง`; งานในคุกลดโทษอย่างเดียวไม่จ่ายเงินสด; ประกันตัวทวีคูณเมื่อโดนจับซ้ำใน `24 ชม.` สารวัตรปรับได้ `±5–10%`; แหกคุก `5 รอบ`/ครั้ง พลาดเพิ่มโทษในเพดาน `15 นาที`, สำเร็จค่าหัวเพิ่ม)
- **Ownership:**
  - `src/shared/`: Steal Channeling Config, Damage Cap (`25%`/victim farm) & Defense Rarity Cap (`65/45/30/15%`), Self-Defense Window (`60s`), Knockback/Slow Combat Constants, Stolen/Hot Online-Only Timer (`60m`), Jail (`3–15m`) & Bounty Anti-Alt Rules
  - `src/server/`: Colyseus AI (หมาเฝ้าแปลง, ตำรวจ Cone of Vision & Chase + Weather Penalty), Channeling Validation & Interrupt, NPC Heist Daily Cap, Jail Timer & Prison Labor Sync
  - `src/client/`: Stealth Tint/Indicator, Channeling Progress Bar, Raid Toast Alerts, Cone of Vision ไฟฉายตำรวจ
  - `Art`: `Sneak`, `Channel_Interact`, `Hurt_Knockback`, Rope Trap, Guard Dog, Police Officer, Jail Cells
- **จุดที่เปิดไว้จูนตอนเทส:** ตัวเลขค่าหัวตั้งต้น 3 ระดับ, ตัวเลขเพดานรายได้ขโมย NPC/`24 ชม.`, ตัวคูณประกันตัวทวีคูณ, นิยามฐาน/หน้าต่างเพดาน `25%`, เวลาร่ายย่อย (แผงหน้าฟาร์ม/ตัดกิ่ง/ลอบดักปลา/ผลผลิตปศุสัตว์) และ `%` ลดระยะตรวจจับตอนฝน/พายุ

---

## Domain E: Character Status, Dressing, Decoration & Forest Quests *(5 ระบบ: `E1–E5`)*
- **เอกสารหลัก:** `docs/game-design/04-risk-social-world.md`, `docs/05-art-controls-ui-spec.md`, `docs/game-design/08-fishing-and-foraging.md`, `docs/game-design/18-home-and-building-decoration.md`
- **สถานะปัจจุบัน (มติเจ้าของงาน รอทีมรีวิว/ยืนยัน · ปิด `Q10` ครบ 100%):** `E1` (`ชัดระดับแนวคิด`: คุมเพดานโบนัสเบาๆ ลด Stamina ≤ `20–30%` + เพิ่มโอกาสคุณภาพสูง ไม่คูณผลผลิตหลายเท่า + รีเซ็ตทุก `36 วันจริง`), `E2` (`ชัดระดับแนวคิด`: แต่งตัว/บ้าน/คฤหาสน์ Modular Sprites), `E3` (`ชัดระดับแนวคิด`: ป่าลึกพลาดท่าหล่นเฉพาะของรอบนั้นและเสบียง ไม่เสียเครื่องมือหลัก/สัตว์คู่ใจ; แลกซื้อขายชิ้นส่วนเบาะแสได้ + เปลี่ยน/รีเซ็ตเควสต์ลับทุก `36 วันจริง` เก็บฉายา/พิพิธภัณฑ์ถาวร), `E4` (`ชัดระดับแนวคิด`: Cosmetic เป็นหลัก + Comfort Item จำกัดเพดานซื้อร้านช่างราคาคงที่; ตั้งสิทธิ์เยี่ยมบ้านได้ห้ามโจรหลบตำรวจ; ของหายากกิจกรรมติดตัวถาวรเมื่อวาง/รับครั้งแรก เฟอร์นิเจอร์ทั่วไปขายตลาดได้) | **ค้าง (`เสนอเพิ่ม` · `Q11`):** `E5` (สุขภาพผู้เล่น & เจ็บป่วยจากสภาพอากาศ — รอเคาะ)
- **Ownership:**
  - `src/shared/`: Skill XP Curves & Stamina Reduction Caps (`≤ 20–30%`), Secret Quest Clue Flags, Decoration/Comfort Item Caps & Binding Rules
  - `src/server/`: Player Profile & Cosmetic/Placed Items Ownership (PG), Visit Permission & Police Pursuit Guard, Expedition Loot & Clue State
  - `src/client/`: Modular Paper-Doll Layer Composer (`32x32 px`), Status/Skill Window, Cosmetic Wardrobe, Decoration Edit UI
  - `Art`: `32x32 px` Modular Layers (`Body`, `Pants`, `Shirt`, `Hair`, `Hat`, `Tool`), Furniture & Comfort Sprites (`16x16` multiples + Palette Swap)
- **Blockers ที่ต้องเคาะ:** `E5` / `Q11` (สุขภาพผู้เล่น & เจ็บป่วยจากสภาพอากาศ + โรงพยาบาล/NPC หมอ); *จุดเปิดไว้จูน:* เส้นโค้ง XP ของ `E1`, เพดาน Comfort Item ของ `E4`, อัตราของหล่นในป่าลึก `E3`

---

## Domain F: Town Hub, Society, Politics & Events *(9 ระบบ: `F1–F9`)*
- **เอกสารหลัก:** `docs/game-design/10-town-shops-and-events.md`, `docs/game-design/11-endgame-systems.md`, `docs/game-design/04-risk-social-world.md`
- **สถานะปัจจุบัน (ครบทุกตัว `ชัดระดับแนวคิด` · มติเจ้าของงาน รอทีมรีวิว/ยืนยัน):** `F1` (สหกรณ์จำกัด `10–20 คน`, สัญญาจ้าง `Escrow`, ปล่อยกู้กัน Alt 5 ชั้น: เกณฑ์บัญชี `Q4`, ค่าธรรมเนียมเมือง `5–10%`+กรอบดอกเบี้ย, เพดานตามทรัพย์สิน/รายได้, เบี้ยวหนี้ NPC ยึดเข้าลานประมูล `-25%`+ค่าปรับจ่ายเงินสดคืนเจ้าหนี้ ห้ามโอนของตรง, เพดานคู่บัญชี/24 ชม.+Telemetry), `F2` (เลือกตั้งจากผู้เล่น Active วาระ `12 วันจริง`/3 วาระต่อยุค 36 วัน, ปรับภาษี/ค่าประกันได้ในกรอบแคบ `±5–10%`), `F3` (Town Eras ปลดล็อกท่าเรือ/สะพาน/อาคารร่วมกันทั้งเซิร์ฟและรีเซ็ตทุก `36 วันจริง`), `F4` (Living Records & Chronicle), `F5` (แข่งสหกรณ์รายฤดู — หลัง MVP), `F6` (Town Hub & Facilities), `F7` (เทศกาล 4 ฤดู & World Events — หลัง MVP), `F8` (เอาครบ 3 ระบบ: สายลับ, คว่ำบาตรขึ้นค่าธรรมเนียม, โหวตถอดถอนกลางวาระ), `F9` (Museum สลักชื่อถาวรข้ามยุค & Founder Monuments — หลัง MVP)
- **Ownership:**
  - `src/shared/`: Coop Size (`10–20`), Contract Escrow & 5-Layer Loan Schemas, Town Era Thresholds, Election Term (`12d`) & Policy Bounds (`±5–10%`), Event Calendar Definitions
  - `src/server/`: Persistent Town Hub Colyseus Room, Contract Escrow & Loan Seizure-to-Auction Enforcement (PG), Town Era Pool & Reset Job, Chronicle Recorder
  - `src/client/`: Tiled Map ของ Town Hub (`F6`), Notice Board / Guild / Election / Impeachment / Museum UI Overlays
- **จุดที่เปิดไว้จูนตอนเทส:** เกณฑ์จำนวนรายชื่อโหวตถอดถอน (`F8`), กรอบดอกเบี้ยและเพดานคู่บัญชี/24 ชม. (`F1`), งบและจำนวนวัสดุอัปเกรด Town Era (`F3`)

---

## Domain G: Web 2D Multiplayer Infrastructure, Actions & UX *(4 ระบบ: `G1–G4`)*
- **เอกสารหลัก:** `docs/05-art-controls-ui-spec.md`, `docs/tech/12-tech-stack-and-art-pipeline.md`, `docs/game-design/16-character-actions-and-crafting.md`
- **สถานะปัจจุบัน (ครบทุกตัว `ชัดระดับแนวคิด` · มติเจ้าของงาน รอทีมรีวิว/ยืนยัน):** `G1` (Single Node/Colyseus App + PG, No Redis, No Menu-Pause), `G2` (Phaser 3 + Hybrid Thai HUD), `G3` (เอาครบทั้งหมด — **ยืนยันธุรกรรม 2 ครั้งลงตั้งแต่ MVP**; Farm Edit Mode, ค้นหาไอเทม, Scenic Mode ทยอยลงหลัง MVP), `G4` (Action/Tool Matrix & Animation States)
- **Ownership:**
  - `src/shared/`: Input Intent Payloads, Validation Helpers, Shared Tile/Map Constants
  - `src/server/`: Embedded Colyseus Room Lifecycle, Zone Teleport/Handshake (Town ↔ Farm District ↔ Wilds), Rate Limiter, Weekly Telemetry Views
  - `src/client/`: Phaser 3 Boot/Scene Pipeline, Camera Pixel-Perfect (`pixelArt: true`), Hotbar/HUD Preact Overlay, 2-Step Confirm Modals (MVP), Edit/Search/Scenic UI (Post-MVP)
- **สถานะ Blockers:** Scope ของ **MVP Vertical Slice (`Q7`)** และเงื่อนไขกัน Alt-Account (`Q4`) **ปิดครบแล้ว ✅** — พร้อมเดินหน้าหลังทีมรีวิวยืนยันมติและปิดข้อ Design Review / `Q11`

---

## Domain H: Productive Livestock & Companion Pets *(7 ระบบ: `H1–H7`)*
- **เอกสารหลัก:** `docs/game-design/06-livestock-and-pets.md`, `docs/game-design/17-dynamic-market-and-economy-spec.md`, `docs/game-design/18-home-and-building-decoration.md`
- **สถานะปัจจุบัน (ครบทุกตัว `ชัดระดับแนวคิด` · ปิด `Q5` & `Q10` ครบ 100% · มติเจ้าของงาน รอทีมรีวิว/ยืนยัน):** `H1` (โรงเรือน/ทุ่งหญ้า Upkeep ต่อเนื่อง รีเซ็ตทุกยุค `36 วันจริง`), `H2` (สูตรอาหารสัตว์ `Fresh 1:1 / Stale 1.35:1` vs NPC `1.15x`), `H3` (โจรขโมยได้เฉพาะผลผลิตที่ยังไม่เก็บ ขโมยตัวสัตว์ไม่ได้; NPC ยึดตัวปศุสัตว์เข้าลานประมูลได้; ละเลยอาหาร/ตากฝนหนาว → เครียด → ผลผลิตตก → ป่วยซื้อยา → ปล่อยป่วยเกิน `48–72 ชม.จริง` ตาย; รีเซ็ตทุกยุค `36 วันจริง`), `H4` (สัตว์เลี้ยงคู่ใจ Cozy/Cosmetics ติดตัวถาวร), `H5` (Light Utility เฉพาะพันธุ์: หมาเห่าเตือนไม่กัดไม่ทับ `D2`, แมวลดของเน่าโกดังเล็กน้อย, หนูเก็บเศษของตก, นกแจ้งเตือนราคาข้ามแผนที่; เลี้ยงได้สูงสุด `3–4 ตัว`/คน พาเดินตามทีละ 1 ตัว), `H6` (เปิดครบ 3 ช่องทาง ร้านเมือง/ผสมพันธุ์แรร์/เชื่องสัตว์ป่าแรร์, สัตว์แรร์ผสมขายตลาดผู้เล่นได้มีค่าธรรมเนียม+เกณฑ์ `Q4`; ห้ามฆ่า/ขโมย ค้างดูแลย้ายศูนย์พักพิงจ่ายค่าไถ่รับกลับ), `H7` (ม้า & คอกม้า: เริ่มจากเลี้ยงอวด/แต่งอาน + ช่วยเพิ่มน้ำหนัก/ช่องขนของตอนส่งสินค้า ห้ามขี่หนีในแปลงคนอื่น/ป่าลึก; ม้าและอานตกแต่งเก็บข้ามยุค `36 วันจริง` ได้)
- **Ownership:**
  - `src/shared/`: Animal Types (Coop/Barn/Apiary vs Companion vs Horse), Feed & Sickness Timers (`48–72h` untreated lethal), Pet Cap (`3–4`, active follower `1`), Pet Bond & Horse Saddle Carry-Over Rules
  - `src/server/`: Livestock Health/Hunger/Seizure Job, Pet Follow/Emote/Utility State, Shelter Recovery Logic (`H6`), Horse Cargo Bonus Validator
  - `src/client/` & `Art`: Animal Sprites (`8x8`–`32x32 px`), Shoulder-Pet Layer (หนู/นก), Pet Hats/Collars, Horse & Stable Palette Variants
- **จุดที่เปิดไว้จูนตอนเทส:** ค่ายาปศุสัตว์และอัตราเครียด (`H3`), ตัวเลขบัฟเบาๆ ของแมว/หนู/หมา (`H5`), ค่าไถ่ศูนย์พักพิงและค่าธรรมเนียมขายสัตว์แรร์ (`H6`), จำนวนช่อง/น้ำหนักขนของที่ม้าเพิ่ม (`H7`)

---

## Domain I: Fishing, Foraging, Mining & Gathering *(6 ระบบ: `I1–I6`)*
- **เอกสารหลัก:** `docs/game-design/08-fishing-and-foraging.md`, `docs/benchmarks/07-stardew-benchmark.md`, `docs/game-design/11-endgame-systems.md`
- **สถานะปัจจุบัน (ครบทุกตัว `ชัดระดับแนวคิด` · ปิด `Q6` ครบ 100% · มติเจ้าของงาน รอทีมรีวิว/ยืนยัน):** `I1` (ตกปลา Stardew-style ไม่หยุดเวลา + เชื่อมวัตถุดิบหลักปุ๋ยปลา/อาหาร/Town Era), `I2` (Crab Pot/Panning/Fish Pond — เอาครบทยอยลงหลัง MVP; ลอบดักในแม่น้ำสาธารณะแอบขโมยของข้างในได้ร่ายช้า+ทิ้งร่องรอย แต่ขโมย/ทำลายตัวลอบไม่ได้), `I3` (Casual Foraging/Mushroom Log/Green Rain — เอาครบทยอยลงหลัง MVP; สมุนไพรเป็นวัตถุดิบยาโรคสัตว์/พืชและ Town Era), `I4` (Fish Smoker/Dehydrator — เอาครบทยอยลงหลัง MVP), `I5` (แม่น้ำเมืองปลอดภัย; บึงป่าลึกและเต็นท์ค้างคืนดักปล้นได้ หล่นเฉพาะของรอบนั้นและเสบียง ไม่เสียเครื่องมือหลัก; ท่าเรือทะเลและสะพานป่าลึกปลดล็อกร่วมผ่าน Town Era และรีเซ็ตทุก `36 วันจริง`), `I6` (เหมืองเมืองปลอดภัย vs โบราณสถานใต้ป่าเปิดปะทะ `24/7` — กฎเดียวกับป่าลึก โดนตี/หมดแรงทำแร่และโบราณวัตถุที่ขุดรอบนั้นหล่นบางส่วนหรือทั้งหมด ไม่เสียเครื่องมือหลักและสัตว์คู่ใจ)
- **Ownership:**
  - `src/shared/`: Fish/Forage/Ore Loot Tables (Season + Weather + Time), Fishing Minigame Params, Node Respawn Rules, Deep Zone Loot Drop Rules
  - `src/server/`: Server-Authoritative Loot & Spawn Nodes, Crab Pot Ownership/Theft Check, Tent Kit & Ruins PvE+PvP Room
  - `src/client/`: Fishing Minigame UI, Water Sparkle (Panning), Mine/Ruins Lighting
- **จุดที่เปิดไว้จูนตอนเทส:** เวลาร่ายขโมยของในลอบดักปลา (`I2`/`I5`), อัตราดรอปของที่หล่นเมื่อพลาดท่าในป่าลึก/บึง/โบราณสถาน (`I5`/`I6`), สัดส่วนสมุนไพร/ปุ๋ยปลา/ชิ้นส่วน Town Era (`Q6`)
