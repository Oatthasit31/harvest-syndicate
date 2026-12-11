// พิมพ์ prompt พร้อมวางใน Gemini ของผักชนิดหนึ่ง (pnpm art:prompt ต้นหอม · หรือ green-onion · หรือ 89)
import { cropList, cropPrompts, findCrop, loadAnchor } from "./lib/crops.js";

const key = process.argv[2];
const crop = key ? findCrop(key) : undefined;
if (!crop) {
  console.error(`ใช้: pnpm art:prompt <ผัก>\n${cropList()}`);
  process.exit(1);
}
const p = cropPrompts(crop);
const anchor = loadAnchor();
console.log(`🌱 ${crop.th} (${crop.slug}) · issue #${crop.issue} · ${crop.frames} ระยะ · ช่อง ${crop.cell}\n`);
if (anchor) console.log(`📎 แนบภาพแม่แบบเข้า Gemini ด้วย (${anchor.from}): ระยะโต ${anchor.stages} · ไอคอน ${anchor.icons}\n`);
console.log(`━━ รูปที่ 1: ระยะโต ━━\n\n${p.stages}\n`);
console.log(`━━ รูปที่ 2: ไอคอน (ผลผลิต + ซองเมล็ด) ━━\n\n${p.icons}\n`);
console.log(`ส่งงาน: คอมเมนต์ใน issue #${crop.issue} แนบ 2 รูป (หรือโหลดไว้ใน art/inbox/ แล้วรัน pnpm art ${crop.slug})`);
