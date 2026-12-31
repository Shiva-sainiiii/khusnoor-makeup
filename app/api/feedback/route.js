import { db } from "../../../lib/server";
export const dynamic = "force-dynamic";
export async function GET() {
  try { return Response.json(await db("feedback?select=name,service,rating,message&approved=is.true&order=id.desc&limit=200")); }
  catch { return Response.json([]); }
}
export async function POST(req) {
  try {
    const b = await req.json();
    if (b.website) return Response.json({ ok: true }); // spam bot
    const cut = (v, n) => String(v || "").trim().slice(0, n);
    const row = { name: cut(b.name, 60), service: cut(b.service, 60), message: cut(b.message, 500), rating: Number(b.rating), approved: true };
    if (!row.name || !row.message || ![1, 2, 3, 4, 5].includes(row.rating)) return Response.json({ ok: false }, { status: 400 });
    await db("feedback", { method: "POST", body: JSON.stringify(row) });
    return Response.json({ ok: true });
  } catch { return Response.json({ ok: false }, { status: 500 }); }
}
