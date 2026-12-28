const enc = new TextEncoder();
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
export async function db(path, init = {}) {
  const key = process.env.SUPABASE_SERVICE_KEY;
  const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${path}`, { ...init, cache: "no-store", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" } });
  if (!r.ok) throw new Error("Database error " + r.status);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
async function mac(msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(process.env.ADMIN_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}
export const makeToken = async () => { const exp = Date.now() + 864e5; return `${exp}.${await mac(String(exp))}`; };
export async function isAdmin(req) {
  const [exp, sig] = (req.cookies.get("kn_admin")?.value || "").split(".");
  return !!process.env.ADMIN_SECRET && Number(exp) > Date.now() && sig === (await mac(exp));
}
export async function sign(params) {
  const s = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join("&");
  return hex(await crypto.subtle.digest("SHA-1", enc.encode(s + process.env.CLOUDINARY_API_SECRET)));
}
