// กวาดรูปที่น้องแนบในคอมเมนต์ issue ผัก (#89–#104) → โหลดลง art/inbox/ → แปลงเป็นไฟล์เกม (pnpm art:sweep)
//
//   pnpm art:sweep              ดูทุก issue ผัก เอาเฉพาะคอมเมนต์ที่ยังไม่เคยกวาด
//   pnpm art:sweep 89           เฉพาะ issue/ผักนี้ (ชื่อไทย/slug/เลข issue)
//   pnpm art:sweep --all        กวาดใหม่หมด (ไม่สนว่าเคยกวาดแล้ว)
// ต้องมี gh ที่ล็อกอินแล้ว · จำว่ากวาดคอมเมนต์ไหนไปแล้วใน art/inbox/.sweep.json (ไม่เข้า git)
// ได้ไฟล์ art/inbox/<slug>[-icons].source.json บอกว่ารูปมาจากใคร (ใช้ใส่ Co-authored-by ใน PR)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { INBOX, cropList, findCrop, loadCrops, type CropArt } from "./lib/crops.js";
import { convertCrop } from "./lib/art-convert.js";
import { parseImages } from "./lib/sweep.js";

type Comment = { id: number; body: string; html_url: string; user: { login: string; id: number } };

const args = process.argv.slice(2);
const all = args.includes("--all");
const key = args.find((a) => !a.startsWith("--"));
let crops: CropArt[] = loadCrops();
if (key) {
  const c = findCrop(key);
  if (!c) {
    console.error(`ไม่รู้จัก "${key}" — ผักที่มี:\n${cropList()}`);
    process.exit(1);
  }
  crops = [c];
}

const gh = (...a: string[]) => execFileSync("gh", a, { encoding: "utf8", maxBuffer: 64 << 20 });
const repo = gh("repo", "view", "--json", "nameWithOwner", "-q", ".nameWithOwner").trim();
let token: string | undefined;

mkdirSync(INBOX, { recursive: true });
const stateFile = join(INBOX, ".sweep.json");
const done: Record<string, string> = existsSync(stateFile) ? JSON.parse(readFileSync(stateFile, "utf8")) : {};

async function download(url: string): Promise<Buffer> {
  let res = await fetch(url);
  if (!res.ok) {
    // repo private หรือไฟล์ต้องล็อกอิน → ลองใหม่ด้วย token ของ gh
    token ??= gh("auth", "token").trim();
    res = await fetch(url, { headers: { Authorization: `token ${token}` } });
  }
  if (!res.ok) throw new Error(`โหลดรูปไม่ได้ (${res.status}) ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

let found = 0;
let failed = 0;
for (const crop of crops) {
  const lines = gh("api", "--paginate", `repos/${repo}/issues/${crop.issue}/comments`, "--jq", ".[] | {id, body, html_url, user: {login: .user.login, id: .user.id}}");
  const comments: Comment[] = lines.split("\n").filter(Boolean).map((l) => JSON.parse(l));
  // คอมเมนต์ใหม่สุดชนะ (น้องส่งแก้รอบใหม่ได้)
  const latest = new Map<"stages" | "icons", { url: string; c: Comment }>();
  for (const c of comments) {
    if (!all && done[c.id]) continue;
    for (const img of parseImages(c.body ?? "")) latest.set(img.kind, { url: img.url, c });
  }
  for (const [kind, { url, c }] of latest) {
    found++;
    const icons = kind === "icons";
    const base = `${crop.slug}${icons ? "-icons" : ""}`;
    console.log(`\n📥 #${crop.issue} ${crop.th} ${icons ? "ไอคอน" : "ระยะโต"} จาก @${c.user.login} — ${c.html_url}`);
    try {
      writeFileSync(join(INBOX, `${base}.png`), await download(url));
      writeFileSync(
        join(INBOX, `${base}.source.json`),
        JSON.stringify({ issue: crop.issue, author: c.user.login, coAuthor: `${c.user.login} <${c.user.id}+${c.user.login}@users.noreply.github.com>`, comment: c.html_url }, null, 2),
      );
      const r = await convertCrop(crop, `${base}.png`, icons);
      if (!r.ok) failed++;
      for (const l of r.lines) console.log(l);
    } catch (e) {
      failed++;
      console.log(`❌ ${(e as Error).message}`);
    }
  }
  for (const c of comments) if (parseImages(c.body ?? "").length) done[c.id] = c.html_url;
}
writeFileSync(stateFile, JSON.stringify(done, null, 2));
console.log(found ? `\nกวาดได้ ${found} รูป${failed ? ` · พัง ${failed}` : ""}` : "ไม่มีรูปใหม่ในคอมเมนต์ issue ผัก");
process.exit(failed ? 1 : 0);
