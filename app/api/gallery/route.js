import { db } from "../../../lib/server";
import SLOTS from "../../../lib/slots";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const rows = await db("gallery?select=url,url2,caption,kind&order=id.desc&limit=100");
    return Response.json(rows.map((r) => { const s = SLOTS.find((x) => "slot:" + x[0] === r.kind); return s ? { ...r, sel: `${s[2]} img[src="${s[3]}"]` } : r; }));
  } catch { return Response.json([]); }
}
