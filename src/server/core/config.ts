import { z } from "zod";

try { process.loadEnvFile(); } catch { /* ไม่มี .env — ใช้ค่า default */ }

const list = (def: string) => z.string().default(def).transform((v) => v.split(",").map((x) => x.trim()).filter(Boolean));
const flag = z.enum(["0", "1", "true", "false", ""]).default("0").transform((v) => v === "1" || v === "true");

export const config = z.object({
  PORT: z.coerce.number().default(2567),
  DATABASE_URL: z.string().default("postgres://harvest:harvest@localhost:5432/harvest"),
  /** ใช้ครั้งเดียวตอนสร้างโลกใหม่ (DB ว่าง) — ปกติไม่ต้องตั้ง: ใช้เวลาตัดรอบ 04:00 ล่าสุด · หลังจากนั้นอ่านจาก world_meta */
  WORLD_EPOCH: z.string().datetime({ offset: true }).optional(),
  // เดิน (#38) — ⚠️ ความเร็ว/กล่องชนยังไม่เคาะ: ค่าชั่วคราวให้ลองบนเครื่อง [จูน] ตอน playtest แล้วย้ายเข้า BALANCE เมื่อเคาะ
  MOVE_SPEED_TILES_PER_SEC: z.coerce.number().positive().default(4),
  MOVE_HITBOX_W_PX: z.coerce.number().positive().default(20),
  MOVE_HITBOX_H_PX: z.coerce.number().positive().default(12),
  /** แมป/จุดเกิดของผู้เล่นใหม่ (dev ไม่ตั้ง = dev-sandbox) */
  START_ZONE: z.string().optional(),
  START_SPAWN: z.string().default("start"),
  /** หลุดเน็ตแล้วรอกลับเข้าห้องได้กี่วินาที (ตัวละครค้างในโลก ขยับไม่ได้) [จูน] */
  RECONNECT_SECONDS: z.coerce.number().int().min(0).default(30),
  SCHEDULER_TICK_SECONDS: z.coerce.number().int().min(1).default(30),
  // ขีดจำกัดทางเทคนิค (กัน spam/payload ยักษ์ — ไม่ใช่ค่าบาลานซ์เกม) [จูน] ตามที่วัดจริง
  WS_MAX_PAYLOAD_BYTES: z.coerce.number().int().min(256).default(4096),
  CMD_RATE_PER_SEC: z.coerce.number().positive().default(20),
  CMD_BURST: z.coerce.number().int().min(1).default(40),
  CMD_QUEUE_MAX: z.coerce.number().int().min(1).default(16),
  /** รูปแบบ log (#43): json (production ค่าเริ่ม) / pretty (dev ค่าเริ่ม) — อ่านใน core/log.ts */
  LOG_FORMAT: z.enum(["json", "pretty"]).optional(),
  /** ปิด server: รอผู้เล่นออก + งานตามรอบจบได้นานสุดกี่วินาที แล้วบังคับปิด (ค่าเทคนิค) */
  SHUTDOWN_TIMEOUT_SECONDS: z.coerce.number().positive().default(10),

  // ล็อกอิน (#37) — ค่าเทคนิค ไม่ใช่ค่าบาลานซ์เกม
  /** OAuth client จาก Google Cloud Console (ไม่ตั้ง = ปุ่ม Google Login ใช้ไม่ได้ ตอบ account.google_not_configured) */
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  /** redirect URI ที่ลงทะเบียนไว้ใน Google (คั่นด้วย ,) — เลือกอันที่ origin ตรงกับที่ผู้เล่นเข้ามา (รองรับหลายที่อยู่ เช่น ts.net + LAN) */
  GOOGLE_REDIRECT_URIS: list("http://localhost:5173/api/auth/google/callback,http://localhost:2567/api/auth/google/callback"),
  /** origin ที่ยอมให้เรียก API ด้วย cookie และต่อ WebSocket (คั่นด้วย ,) */
  AUTH_ALLOWED_ORIGINS: list("http://localhost:5173,http://localhost:2567"),
  /** อยู่หลัง proxy (Tailscale Funnel) → เชื่อ X-Forwarded-Proto/Host · เครื่อง dev ไม่ต้องตั้ง */
  TRUST_PROXY: flag,
  /** อายุ session ล็อกอิน (วัน) [จูน] */
  SESSION_TTL_DAYS: z.coerce.number().positive().default(30),
  /** ปุ่มล็อกอินแบบไม่ผ่าน Google สำหรับลองบนเครื่อง/สคริปต์ try — production เปิดไม่ได้ (บูตไม่ผ่าน) */
  DEV_LOGIN: flag,
  /** ความยาวชื่อตัวละคร — ⚠️ ยังไม่เคาะ ค่าชั่วคราว [จูน] */
  CHARACTER_NAME_MIN: z.coerce.number().int().min(1).default(2),
  CHARACTER_NAME_MAX: z.coerce.number().int().min(1).default(16),
  /** ลบตัวละครแล้วต้องรอกี่ชม.จึงลบตัวใหม่ได้อีก (มติ 19 ข้อ 0.5 "ลบซ้ำต้องรอ") — ⚠️ ตัวเลขยังไม่เคาะ ค่าเริ่ม 0 = ยังไม่กัน [จูน] */
  CHARACTER_DELETE_COOLDOWN_HOURS: z.coerce.number().min(0).default(0),
}).parse(process.env);

/** กันตั้งค่าอันตรายใน production (เทสต์ได้โดยไม่ต้องแก้ process.env) */
export function assertSafeConfig(c: { DEV_LOGIN: boolean }, nodeEnv: string | undefined) {
  if (nodeEnv === "production" && c.DEV_LOGIN) throw new Error("DEV_LOGIN เปิดใน production ไม่ได้");
}
assertSafeConfig(config, process.env.NODE_ENV);
