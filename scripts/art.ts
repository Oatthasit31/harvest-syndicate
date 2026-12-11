// แปลงรูปผักจาก Gemini ใน art/inbox/ เป็นไฟล์เกม — ขนาด/จำนวนเฟรมอ่านจาก art/crops.json เอง
//
//   pnpm art                  แปลงทุกรูปใน art/inbox/ ที่ตั้งชื่อแล้ว (<ผัก>.png, <ผัก>-icons.png)
//   pnpm art ต้นหอม            เอารูปล่าสุดใน inbox ที่ยังไม่ได้ตั้งชื่อ → ตั้งชื่อเป็น green-onion.png แล้วแปลง
//   pnpm art ต้นหอม --icons    เหมือนกัน แต่เป็นรูปไอคอน (ผลผลิต + ซองเมล็ด)
//   เพิ่ม --rows 2 ถ้า Gemini วางภาพ 2 แถว
// ถ้ามี art/palette.hex (palette ทีม UX) จะใช้ให้อัตโนมัติ
import { existsSync, readdirSync, renameSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { INBOX, PALETTE_FILE, cropList, findCrop, loadCrops, type CropArt } from "./lib/crops.js";
import { convertCrop } from "./lib/art-convert.js";

const args = process.argv.slice(2);
const icons = args.includes("--icons");
const rowsArg = args.indexOf("--rows");
const rows = rowsArg >= 0 ? Number(args[rowsArg + 1]) : 1;
const key = args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--rows");
const palette = existsSync(PALETTE_FILE);

const IMG = /\.(png|jpe?g)$/i;
const crops = loadCrops();
const named = (f: string) => crops.some((c) => f === `${c.slug}${extname(f)}` || f === `${c.slug}-icons${extname(f)}`);
const isOurs = (f: string) => f.includes("-preview.") || f.startsWith("try-");

type Job = { crop: CropArt; file: string; icons: boolean };
const jobs: Job[] = [];

if (!existsSync(INBOX)) {
  console.error(`ยังไม่มีโฟลเดอร์ ${INBOX}/ — โหลดรูปจาก Gemini มาไว้ที่นั่นก่อน`);
  process.exit(1);
}

if (key) {
  const crop = findCrop(key);
  if (!crop) {
    console.error(`ไม่รู้จัก "${key}" — ผักที่มี:\n${cropList()}`);
    process.exit(1);
  }
  const want = `${crop.slug}${icons ? "-icons" : ""}`;
  let file = readdirSync(INBOX).find((f) => IMG.test(f) && f.replace(IMG, "") === want);
  if (!file) {
    // รูปล่าสุดที่ยังไม่ได้ตั้งชื่อเป็นผักตัวไหน → ตั้งชื่อให้
    const fresh = readdirSync(INBOX)
      .filter((f) => IMG.test(f) && !named(f) && !isOurs(f))
      .sort((a, b) => statSync(join(INBOX, b)).mtimeMs - statSync(join(INBOX, a)).mtimeMs);
    if (!fresh.length) {
      console.error(`ไม่เจอรูปใหม่ใน ${INBOX}/ — โหลดรูปจาก Gemini มาไว้ก่อน (ดู prompt: pnpm art:prompt ${crop.slug})`);
      process.exit(1);
    }
    file = `${want}${extname(fresh[0]).toLowerCase()}`;
    renameSync(join(INBOX, fresh[0]), join(INBOX, file));
    console.log(`📝 ตั้งชื่อ ${fresh[0]} → ${file}`);
  }
  jobs.push({ crop, file, icons });
} else {
  for (const f of readdirSync(INBOX).filter((f) => IMG.test(f) && named(f))) {
    const base = f.replace(IMG, "");
    const isIcons = base.endsWith("-icons");
    jobs.push({ crop: findCrop(base.replace(/-icons$/, ""))!, file: f, icons: isIcons });
  }
  if (!jobs.length) {
    console.error(`ไม่มีรูปที่ตั้งชื่อเป็นผักใน ${INBOX}/ — ใช้ pnpm art <ผัก> เพื่อเลือกรูปล่าสุด\n${cropList()}`);
    process.exit(1);
  }
}

let failed = 0;
for (const { crop, file, icons: isIcons } of jobs) {
  const r = await convertCrop(crop, file, isIcons, rows);
  if (!r.ok) failed++;
  for (const l of r.lines) console.log(l);
}
if (!palette) console.log("ℹ️  ยังไม่มี art/palette.hex (รอ UX ล็อก) — ลดสีอัตโนมัติไปก่อน");
process.exit(failed ? 1 : 0);
