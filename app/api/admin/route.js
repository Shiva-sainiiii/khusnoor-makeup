import { db, isAdmin, makeToken, sign } from "../../../lib/server";
const no = () => Response.json({ error: "Login karein" }, { status: 401 });
export async function GET(req) {
  if (!(await isAdmin(req))) return no();
  try {
    const [gallery, leads, feedback] = await Promise.all([db("gallery?order=id.desc"), db("leads?order=id.desc&limit=200"), db("feedback?order=id.desc&limit=200").catch(() => [])]);
    return Response.json({ gallery, leads, feedback });
  } catch (e) { return Response.json({ error: e.message }, { status: 500 }); }
}
export async function POST(req) {
  try { return await handle(req); }
  catch (e) { return Response.json({ error: e.message }, { status: 500 }); }
}
async function handle(req) {
  const b = await req.json();
  if (b.action === "login") {
    if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN_SECRET || b.password !== process.env.ADMIN_PASSWORD) {
      await new Promise((r) => setTimeout(r, 1000));
      return Response.json({ error: "Galat password" }, { status: 401 });
    }
    return Response.json({ ok: true }, { headers: { "Set-Cookie": `kn_admin=${await makeToken()}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=86400` } });
  }
  if (!(await isAdmin(req))) return no();
  const timestamp = Math.floor(Date.now() / 1000);
  const cloud = process.env.CLOUDINARY_CLOUD_NAME, api_key = process.env.CLOUDINARY_API_KEY;
  if (b.action === "sign") return Response.json({ cloud, api_key, timestamp, folder: "khusnoor", signature: await sign({ folder: "khusnoor", timestamp }) });
  if (b.action === "logout") return Response.json({ ok: true }, { headers: { "Set-Cookie": "kn_admin=; Path=/; Max-Age=0" } });
  if (b.action === "approve") await db(`feedback?id=eq.${Number(b.id)}`, { method: "PATCH", body: JSON.stringify({ approved: !!b.approved }) });
  if (b.action === "add") {
    if (!/^(gallery|ba|slot:[a-z0-9-]+)$/.test(b.kind)) return Response.json({ error: "Invalid type" }, { status: 400 });
    const { kind, url, public_id, url2, public_id2, caption } = b;
    await db("gallery", { method: "POST", body: JSON.stringify({ kind, url, public_id, url2, public_id2, caption }) });
  }
  if (b.action === "delete" && ["gallery", "leads", "feedback"].includes(b.table)) {
    const id = Number(b.id);
    if (b.table === "gallery") {
      const [row] = await db(`gallery?id=eq.${id}`);
      for (const public_id of [row?.public_id, row?.public_id2].filter(Boolean)) {
        const body = new URLSearchParams({ public_id, timestamp, api_key, signature: await sign({ public_id, timestamp }) });
        await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/destroy`, { method: "POST", body });
      }
    }
    await db(`${b.table}?id=eq.${id}`, { method: "DELETE" });
  }
  return Response.json({ ok: true });
}
