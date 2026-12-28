import { db } from "../../../lib/server";
export const dynamic = "force-dynamic";
export async function GET() {
  try { return Response.json(await db("gallery?select=url,caption&order=id.desc&limit=30")); }
  catch { return Response.json([]); }
}
