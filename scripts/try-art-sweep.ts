// ลองตัวแยกรูปจากคอมเมนต์ (pnpm try:art-sweep) — ไม่ต่อเน็ต ไม่แตะ GitHub
import { parseImages } from "./lib/sweep.js";

const A = "https://github.com/user-attachments/assets/aaa";
const B = "https://github.com/user-attachments/assets/bbb";
const cases: [string, string, string][] = [
  ["มีป้ายตามที่ issue สอน", `ระยะโต\n![image](${A})\n\nไอคอน\n![image](${B})`, "stages,icons"],
  ["ป้ายสลับลำดับ", `ไอคอนครับ\n![image](${B})\nระยะโต\n![image](${A})`, "icons,stages"],
  ["ไม่มีป้าย 2 รูป → ตามลำดับ", `ส่งงานครับ\n![image](${A}) ![image](${B})`, "stages,icons"],
  ["รูปเดียวไม่มีป้าย → ระยะโต", `แก้ใหม่ครับ\n![image](${A})`, "stages"],
  ["รูปเดียวบอกว่าไอคอน", `ส่งไอคอนใหม่\n![image](${B})`, "icons"],
  ["แบบ <img> ของ GitHub", `ระยะโต <img width="512" alt="Image" src="${A}" />\nไอคอน <img alt="Image" src="${B}">`, "stages,icons"],
  ["มีป้ายแค่รูปที่สอง", `![image](${A})\nอันนี้ไอคอน\n![image](${B})`, "stages,icons"],
  ["ไม่มีรูป", "รับครับ", ""],
];
let pass = 0;
for (const [name, body, want] of cases) {
  const got = parseImages(body).map((i) => i.kind).join(",");
  const ok = got === want;
  if (ok) pass++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : ` (ได้ ${got || "-"} ต้องการ ${want || "-"})`}`);
}
console.log(`\n${pass}/${cases.length} ผ่าน`);
process.exit(pass === cases.length ? 0 : 1);
