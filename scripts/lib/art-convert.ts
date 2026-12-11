import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { parsePalette, pixelize, preview } from "./pixelize.js";
import { readImage, writePng } from "./image-io.js";
import { INBOX, OUT_DIR, PALETTE_FILE, type CropArt } from "./crops.js";

export type ConvertResult = { ok: boolean; out: string; preview: string; lines: string[] };

/** แปลงรูปใน art/inbox/<file> ของผัก → public/game/sprites/crops/<slug>-stages|icons.png + preview */
export async function convertCrop(crop: CropArt, file: string, icons: boolean, rows = 1): Promise<ConvertResult> {
  const palette = existsSync(PALETTE_FILE) ? parsePalette(readFileSync(PALETTE_FILE, "utf8")) : undefined;
  const [cw, ch] = (icons ? "32x32" : crop.cell).split("x").map(Number);
  const frames = icons ? 2 : crop.frames;
  const out = join(OUT_DIR, `${crop.slug}-${icons ? "icons" : "stages"}.png`);
  const prev = join(INBOX, `${crop.slug}${icons ? "-icons" : ""}-preview.png`);
  const what = `${crop.th} ${icons ? "ไอคอน" : "ระยะโต"}`;
  try {
    const r = pixelize(await readImage(join(INBOX, file)), {
      frames,
      rows,
      cellW: cw,
      cellH: ch,
      palette,
      fit: icons ? "each" : "shared",
    });
    await writePng(out, r.sheet);
    await writePng(prev, preview(r.sheet, 8, cw));
    const kb = (statSync(out).size / 1024).toFixed(1);
    return {
      ok: true,
      out,
      preview: prev,
      lines: [
        `✅ ${what}: ${out} (${r.sheet.w}×${r.sheet.h}, ${frames} ช่อง, ${r.palette.length} สี, ${kb} KB)`,
        `   👀 ดูภาพขยาย: ${prev}`,
        ...r.warnings.map((w) => `   ⚠️  ${w}`),
      ],
    };
  } catch (e) {
    return { ok: false, out, preview: prev, lines: [`❌ ${what} (${file}): ${(e as Error).message}`] };
  }
}
