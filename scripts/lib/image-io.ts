import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import sharp from "sharp";
import type { Rgba } from "./pixelize.js";

/** อ่าน PNG / JPG / WEBP (Gemini มักให้ WEBP ที่ตั้งชื่อเป็น .png) → RGBA */
export async function readImage(path: string): Promise<Rgba> {
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { w: info.width, h: info.height, data: new Uint8Array(data) };
}

export async function writePng(path: string, img: Rgba) {
  mkdirSync(dirname(path), { recursive: true });
  await sharp(Buffer.from(img.data), { raw: { width: img.w, height: img.h, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile(path);
}
