// แปลงภาพจาก Gemini → แผ่นเรียงเฟรม pixel art สำหรับเกม (ผัก/ไอคอน ภาพนิ่งเท่านั้น)
//
//   pnpm pixelize art/inbox/green-onion.png --frames 5 --out public/game/sprites/crops/green-onion-stages.png
//   pnpm pixelize art/inbox/green-onion-icons.png --frames 2 --fit each --out public/game/sprites/crops/green-onion-icons.png
//
// ได้ 2 ไฟล์: ไฟล์เกม (--out) + ภาพตัวอย่างขยาย 8 เท่าข้างรูปดิบใน art/inbox/ (ไม่เข้า git)
// ตัวเลือก: --rows 2 (ภาพต้นทางวาง 2 แถว) · --cell 32x64 (พืชสูง) · --colors 24 · --palette art/palette.hex · --fit each
import { basename, dirname, extname, join } from "node:path";
import { readFileSync } from "node:fs";
import { parsePalette, pixelize, preview } from "./lib/pixelize.js";
import { readImage, writePng } from "./lib/image-io.js";

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const input = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"));
const out = flag("out");
const frames = Number(flag("frames"));
if (!input || !out || !frames) {
  console.error("ใช้: pnpm pixelize <รูปจาก Gemini> --frames <จำนวน> --out <ไฟล์ .png>  (ดูตัวเลือกบนหัวไฟล์ scripts/pixelize.ts)");
  process.exit(1);
}
const [cellW, cellH] = (flag("cell") ?? "32x32").split("x").map(Number);
const paletteFile = flag("palette");

const result = pixelize(await readImage(input), {
  frames,
  rows: Number(flag("rows") ?? 1),
  cellW,
  cellH,
  colors: Number(flag("colors") ?? 24),
  palette: paletteFile ? parsePalette(readFileSync(paletteFile, "utf8")) : undefined,
  fit: flag("fit") === "each" ? "each" : "shared",
});

await writePng(out, result.sheet);
const previewPath = join(dirname(input), `${basename(input, extname(input))}-preview.png`);
await writePng(previewPath, preview(result.sheet, 8, cellW));

console.log(`✅ ${out}  (${result.sheet.w}×${result.sheet.h}, ${result.framesFound} เฟรม, ${result.palette.length} สี)`);
console.log(`👀 ภาพตัวอย่างขยาย 8 เท่า: ${previewPath}`);
for (const w of result.warnings) console.log(`⚠️  ${w}`);
