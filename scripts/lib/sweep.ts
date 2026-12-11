// อ่านรูปที่น้องแนบในคอมเมนต์ issue ผัก → แยกว่ารูปไหน "ระยะโต" รูปไหน "ไอคอน"

export type FoundImage = { url: string; kind: "stages" | "icons" };

const ICON = /ไอคอน|icon|ผลผลิต|ซอง|seed packet/i;
const STAGE = /ระยะ|stage|โต|grow/i;

/** หา URL รูปในคอมเมนต์ (markdown ![]() หรือ <img src>) + เดาชนิดจากข้อความก่อนรูป/alt · ไม่มีป้าย → รูปแรกระยะโต รูปสองไอคอน */
export function parseImages(body: string): FoundImage[] {
  const hits: { url: string; label: string; at: number; end: number }[] = [];
  for (const m of body.matchAll(/!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g)) {
    hits.push({ url: m[2], label: m[1], at: m.index!, end: m.index! + m[0].length });
  }
  for (const m of body.matchAll(/<img\b[^>]*>/gi)) {
    const src = /\bsrc="([^"]+)"/i.exec(m[0])?.[1];
    if (src) hits.push({ url: src, label: /\balt="([^"]*)"/i.exec(m[0])?.[1] ?? "", at: m.index!, end: m.index! + m[0].length });
  }
  hits.sort((a, b) => a.at - b.at);
  const labelled = hits.map((h, i) => {
    // ข้อความระหว่างรูปก่อนหน้ากับรูปนี้ (บรรทัดที่น้องพิมพ์ว่า "ระยะโต" / "ไอคอน") + alt
    const ctx = `${body.slice(i ? hits[i - 1].end : 0, h.at)} ${h.label}`;
    const lines = ctx.trim().split("\n");
    const near = `${lines[lines.length - 1] ?? ""} ${lines[lines.length - 2] ?? ""} ${h.label}`;
    return ICON.test(near) ? "icons" : STAGE.test(near) ? "stages" : undefined;
  });
  return hits.map((h, i) => ({
    url: h.url,
    kind: labelled[i] ?? (labelled.includes("stages") ? "icons" : labelled.includes("icons") ? "stages" : i === 0 ? "stages" : "icons"),
  }));
}

/**
 * งานกลุ่ม (art/sets.json): หาว่ารูปไหนเป็นชิ้นไหนจากชื่อที่พิมพ์ไว้เหนือรูป/alt (เช่น "เตียง")
 * ไม่มีป้าย → key = undefined (ไม่เดา — กลุ่มมีหลายชิ้น เดาผิดจะทับงานชิ้นอื่น)
 */
export function parseLabelled(body: string, labels: { key: string; re: RegExp }[]): { url: string; key?: string }[] {
  const hits: { url: string; label: string; at: number; end: number }[] = [];
  for (const m of body.matchAll(/!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g)) hits.push({ url: m[2], label: m[1], at: m.index!, end: m.index! + m[0].length });
  for (const m of body.matchAll(/<img\b[^>]*>/gi)) {
    const src = /\bsrc="([^"]+)"/i.exec(m[0])?.[1];
    if (src) hits.push({ url: src, label: /\balt="([^"]*)"/i.exec(m[0])?.[1] ?? "", at: m.index!, end: m.index! + m[0].length });
  }
  hits.sort((a, b) => a.at - b.at);
  return hits.map((h, i) => {
    const lines = body.slice(i ? hits[i - 1].end : 0, h.at).trim().split("\n");
    const near = `${lines[lines.length - 1] ?? ""} ${lines[lines.length - 2] ?? ""} ${h.label}`;
    // ชื่อยาวก่อน (กัน "หิน" จับ "หินใหญ่")
    const hit = [...labels].sort((a, b) => b.re.source.length - a.re.source.length).find((l) => l.re.test(near));
    return { url: h.url, key: hit?.key };
  });
}
