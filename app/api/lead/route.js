import { db } from "../../../lib/server";
export async function POST(req) {
  try {
    const b = await req.json();
    const row = Object.fromEntries(["name", "service", "date", "location"].map((k) => [k, String(b[k] || "").slice(0, 200)]));
    await db("leads", { method: "POST", body: JSON.stringify(row) });
    return Response.json({ ok: true });
  } catch { return Response.json({ ok: false }, { status: 500 }); }
}
