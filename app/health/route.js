import { db } from "../../lib/server";
export const dynamic = "force-dynamic";
export async function GET() {
  const has = (...k) => k.every((n) => !!process.env[n]);
  let database = "ok";
  try { await Promise.all([db("gallery?select=id&limit=1"), db("leads?select=id&limit=1")]); }
  catch { database = "error"; }
  const config = {
    cloudinary: has("CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"),
    gemini: has("GEMINI_API_KEY"),
    admin: has("ADMIN_PASSWORD", "ADMIN_SECRET"),
  };
  const ok = database === "ok" && Object.values(config).every(Boolean);
  return Response.json({ status: ok ? "ok" : "problem", website: "ok", database, config, time: new Date().toISOString() }, { status: ok ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}
