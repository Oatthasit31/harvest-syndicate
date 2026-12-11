// พิมพ์ prompt พร้อมวางใน Gemini ของผักชนิดหนึ่ง (pnpm art:prompt ต้นหอม · หรือ green-onion · หรือ 89)
import { cropList, cropPrompts, findCrop, loadAnchor } from "./lib/crops.js";
import { cellOf, findSet, setList, sheetPrompt, SEASONS_TH } from "./lib/sets.js";

const key = process.argv[2];
const crop = key ? findCrop(key) : undefined;
const set = key && !crop ? findSet(key) : undefined;
if (set) {
  // งานกลุ่ม: พิมพ์ prompt ทุกชิ้น (หรือชิ้นเดียว: pnpm art:prompt <กลุ่ม> <ชิ้น>)
  const only = process.argv[3];
  const anchor = loadAnchor();
  console.log(`🧩 ${set.th} (${set.slug}) · issue #${set.issue || "ยังไม่เปิด"} · ${set.sheets.length} ชิ้น\n`);
  if (anchor) console.log(`📎 แนบภาพแม่แบบเข้า Gemini ด้วย (มุมกล้อง/ขนาดพิกเซล): ${anchor.stages}\n`);
  for (const sh of set.sheets.filter((x) => !only || x.slug === only || x.th === only)) {
    const [w, h] = cellOf(sh);
    const shape = `${sh.variants.length} แบบ${sh.seasons ? ` × 4 ฤดู (${SEASONS_TH.join("/")})` : ""}`;
    console.log(`━━ ${sh.th} (${sh.slug}) · ช่อง ${w}×${h} · ${shape} ━━\n\n${sheetPrompt(sh)}\n`);
  }
  console.log(`ส่งงาน: คอมเมนต์ใน issue #${set.issue} พิมพ์ชื่อชิ้น (เช่น "${set.sheets[0].th}") ไว้เหนือรูปทุกรูป`);
  process.exit(0);
}
if (!crop) {
  console.error(`ใช้: pnpm art:prompt <ผัก|กลุ่ม>\n${cropList()}\nงานกลุ่ม:\n${setList()}`);
  process.exit(1);
}
const p = cropPrompts(crop);
const anchor = loadAnchor();
console.log(`🌱 ${crop.th} (${crop.slug}) · issue #${crop.issue} · ${crop.frames} ระยะ · ช่อง ${crop.cell}\n`);
if (anchor) console.log(`📎 แนบภาพแม่แบบเข้า Gemini ด้วย (${anchor.from}): ระยะโต ${anchor.stages} · ไอคอน ${anchor.icons}\n`);
console.log(`━━ รูปที่ 1: ระยะโต ━━\n\n${p.stages}\n`);
console.log(`━━ รูปที่ 2: ไอคอน (ผลผลิต + ซองเมล็ด) ━━\n\n${p.icons}\n`);
console.log(`ส่งงาน: คอมเมนต์ใน issue #${crop.issue} แนบ 2 รูป (หรือโหลดไว้ใน art/inbox/ แล้วรัน pnpm art ${crop.slug})`);
