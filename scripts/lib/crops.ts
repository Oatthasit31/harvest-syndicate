import { readFileSync } from "node:fs";

export type CropArt = { slug: string; th: string; brief: string; issue: number; frames: number; cell: string; bg?: "magenta" | "cyan" };

export const CROPS_FILE = "art/crops.json";
export const BRIEF_FILE = "docs/proposals/issue-49-crop-16-names-and-briefs.md";
export const INBOX = "art/inbox";
export const OUT_DIR = "public/game/sprites/crops";
export const PALETTE_FILE = "art/palette.hex";

export type Anchor = { from: string; comment: string; stages: string; icons: string };

export function loadCrops(): CropArt[] {
  return (JSON.parse(readFileSync(CROPS_FILE, "utf8")) as { crops: CropArt[] }).crops;
}

/** ภาพแม่แบบที่ทุกคนแนบเข้า Gemini (art/crops.json → anchor) */
export function loadAnchor(): Anchor | undefined {
  return (JSON.parse(readFileSync(CROPS_FILE, "utf8")) as { anchor?: Anchor }).anchor;
}

/** หาผักจาก slug หรือชื่อไทย หรือเลข issue */
export function findCrop(key: string): CropArt | undefined {
  const k = key.replace(/^#/, "").trim().toLowerCase();
  return loadCrops().find((c) => c.slug === k || c.th === key.trim() || String(c.issue) === k);
}

export function cropList(): string {
  return loadCrops()
    .map((c) => `  ${c.slug.padEnd(14)} ${c.th} (#${c.issue})`)
    .join("\n");
}

// เส้นขอบ: UX ยังไม่เลือก (docs/references/23 🟡) — ใช้แนวใน docs/05 (เส้นขอบสี ไม่ใช่ดำ) ไปก่อน
const OUTLINE = "colored outlines, darker shade of each object";
const SEPARATE =
  "Each stage or item is drawn separately with clear empty background space between them, all on one horizontal row, nothing overlapping. Every stage uses the exact same camera angle and scale.\nIf a reference image is attached: match its camera angle, pixel size, outline style, shading and lighting exactly, but draw the crop described above (do not copy the reference crop).";
// สีพื้นหลังที่ไม่มีในผักชนิดนั้น — สคริปต์ตัดพื้นหลังจากสีขอบภาพเอง ใช้สีไหนก็ได้
const BG = { magenta: "pure magenta (#FF00FF)", cyan: "pure cyan (#00FFFF)" };

/** prompt 2 อัน (ระยะโต, ไอคอน) ของผักจากบรีฟ พร้อมวางใน Gemini */
/**
 * บทเรียนจากรอบกวาดแรก (2026-12-11):
 * - แตงกวา #93 / ถั่วลันเตา #103: ผลสีเขียวกลืนกับใบเมื่อย่อเหลือ 32 px → บังคับผลใหญ่ สีอ่อนกว่าใบ อยู่หน้าใบ
 * - ผักเก็บซ้ำ (6 เฟรม) ได้มาแค่ 5 ระยะเพราะ prompt ไม่ได้ขอเฟรมหลังเก็บผล → เติมระยะที่ 6 ให้อัตโนมัติ
 */
const READABLE =
  "Keep it readable when shrunk to a tiny game sprite: in the ready-to-harvest stage the crop itself must be large, clearly lighter or brighter than the leaves, and placed in FRONT of the leaves (leaves a darker green), so it is obvious which stage is ready.";
const REGROW =
  "Draw SIX stages, not five: after the ready-to-harvest stage add a sixth stage at the far right, regrowing after harvest (the same full-grown plant with its leaves and a few blossoms, but no fruit).";

export function cropPrompts(crop: CropArt): { stages: string; icons: string } {
  const doc = readFileSync(BRIEF_FILE, "utf8");
  const start = doc.indexOf(`### ${crop.brief} `);
  const end = doc.indexOf("\n### ", start + 1);
  const section = doc.slice(start, end < 0 ? undefined : end);
  const blocks = [...section.matchAll(/```text\n([\s\S]*?)```/g)].map((m) => m[1].trim());
  if (start < 0 || blocks.length < 2) throw new Error(`หา prompt ของ ${crop.th} ในบรีฟหัวข้อ ${crop.brief} ไม่เจอ (${BRIEF_FILE})`);
  const fill = (p: string) =>
    `${p.replaceAll("{OUTLINE}", OUTLINE).replaceAll(BG.magenta, BG[crop.bg ?? "magenta"])}\n${SEPARATE}`;
  const stageExtra = [READABLE, ...(crop.frames === 6 ? [REGROW] : [])].join("\n");
  return { stages: fill(blocks[0]).replace(SEPARATE, `${stageExtra}\n${SEPARATE}`), icons: fill(blocks[1]) };
}
