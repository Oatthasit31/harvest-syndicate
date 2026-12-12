import type { BALANCE } from "./balance-config.js";

// ⚠️ stub ของ #75 (ให้เทสเห็นแดงจาก assertion ก่อน) — ของจริงตามมาใน commit ถัดไป
export type StaminaAction = keyof typeof BALANCE.stamina.cost;
export interface StaminaState { value: number; updatedAtMs: number }
export interface StaminaOpts { regenBlocked?: boolean }
export type SpendResult = { ok: true; next: StaminaState } | { ok: false; code: "NOT_ENOUGH" };
export interface StaminaSpendRecord { action: StaminaAction; amount: number; atMs: number }

export const staminaNow = (s: StaminaState, _nowMs: number, _opts?: StaminaOpts): number => s.value;
export const settleStamina = (s: StaminaState, _nowMs: number, _opts?: StaminaOpts): StaminaState => ({ ...s });
export const spend = (_s: StaminaState, _action: StaminaAction, _nowMs: number, _opts?: StaminaOpts): SpendResult => ({ ok: false, code: "NOT_ENOUGH" });
export const staminaSpentInWindow = (_records: readonly StaminaSpendRecord[], _nowMs: number, _windowMs: number, _actions?: readonly StaminaAction[]): number => 0;
