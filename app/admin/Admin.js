"use client";
import { useEffect, useState } from "react";
const call = async (body) => {
  const r = await fetch("/api/admin", body ? { method: "POST", body: JSON.stringify(body) } : undefined);
  const d = await r.json();
  if (!r.ok) throw new Error(d.error);
  return d;
};
export default function Admin() {
  const [data, setData] = useState(null), [msg, setMsg] = useState("");
  const load = () => call().then(setData);
  useEffect(() => { load().catch(() => {}); }, []);
  const run = async (fn) => { try { setMsg("Please wait..."); await fn(); await load(); setMsg("Done"); } catch (e) { setMsg(e.message); } };
  const del = (table, id) => confirm("Delete karna hai?") && run(() => call({ action: "delete", table, id }));
  const box = { maxWidth: 760, margin: "0 auto", padding: 20, display: "grid", gap: 14 };
  if (!data) return (
    <form style={box} onSubmit={(e) => { e.preventDefault(); const password = e.target.p.value; run(() => call({ action: "login", password })); }}>
      <h2>Admin login</h2><input name="p" type="password" placeholder="Password" required /><button className="btn">Login</button><p>{msg}</p>
    </form>
  );
  const upload = (e) => {
    e.preventDefault();
    const f = e.target, file = f.file.files[0], caption = f.caption.value;
    run(async () => {
      const s = await call({ action: "sign" });
      const fd = new FormData();
      fd.append("file", file);
      for (const k of ["api_key", "timestamp", "folder", "signature"]) fd.append(k, s[k]);
      const u = await (await fetch(`https://api.cloudinary.com/v1_1/${s.cloud}/image/upload`, { method: "POST", body: fd })).json();
      if (!u.secure_url) throw new Error(u.error?.message || "Upload failed");
      await call({ action: "add", url: u.secure_url, public_id: u.public_id, caption });
      f.reset();
    });
  };
  return (
    <main style={box}>
      <h2>Photo upload</h2>
      <form onSubmit={upload} style={{ display: "grid", gap: 8 }}><input name="file" type="file" accept="image/*" required /><input name="caption" placeholder="Caption" /><button className="btn">Upload</button></form>
      <p>{msg}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {data.gallery.map((g) => <figure key={g.id} style={{ margin: 0, width: 140 }}><img src={g.url} alt={g.caption || ""} style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }} /><button onClick={() => del("gallery", g.id)}>Delete</button></figure>)}
      </div>
      <h2>Booking enquiries</h2>
      {data.leads.length === 0 && <p>Abhi koi enquiry nahi.</p>}
      {data.leads.map((l) => <div key={l.id} style={{ borderBottom: "1px solid var(--line)", paddingBottom: 8 }}><b>{l.name}</b>, {l.service}<br />Date: {l.date || "-"}, Location: {l.location}<br /><button onClick={() => del("leads", l.id)}>Delete</button></div>)}
    </main>
  );
}
