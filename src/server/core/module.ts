import type { Router } from "express";
import type { ZodType } from "zod";

/** Domain ตาม docs/core/00-feature-map.md */
export type DomainId = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I";

export interface MessageContext {
  sessionId: string;
  playerId: number | null; // ผูกกับบัญชีเมื่อมี auth
}

export interface MessageDef<T = unknown> {
  /** ชื่อ message ขึ้นต้นด้วย id ของโมดูล เช่น "farming.plant" */
  name: string;
  schema: ZodType<T>;
  handler: (ctx: MessageContext, payload: T) => void | Promise<void>;
}

/**
 * หนึ่ง Domain (หรือกลุ่มฟีเจอร์) = หนึ่งโมดูลใน src/server/modules/<id>/
 * โมดูลไม่ import กันตรงๆ — คุยกันผ่าน services ที่ export จาก index ของตัวเอง
 * หรือ event ภายใน; ตารางของโมดูลอยู่ที่ db/schema/<id>.ts
 */
export interface GameModule {
  id: string;
  domain: DomainId;
  routes?: (router: Router) => void;
  messages?: MessageDef<any>[];
}
