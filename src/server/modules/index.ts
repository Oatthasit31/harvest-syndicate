import { registerModule } from "../core/registry.js";
import { worldModule } from "./world/index.js";

// เพิ่มโมดูลของแต่ละ Domain ที่นี่ (หนึ่งบรรทัดต่อโมดูล) — ดู docs/tech/19-tech-foundation.md
export function registerAllModules() {
  registerModule(worldModule);
}
