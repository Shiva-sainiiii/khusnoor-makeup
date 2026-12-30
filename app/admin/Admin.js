"use client";
import { useEffect, useState } from "react";
import SLOTS from "../../lib/slots";
const TABS = [["gallery", "Gallery"], ["ba", "Before / After"], ["site", "Website photos"], ["leads", "Enquiries"], ["feedback", "Feedback"]];
const call = async (body) => {
  const r = await fetch("/api/admin", body ? { method: "POST", body: JSON.stringify(body) } : undefined);
  const d = await r.json();
  if (!r.ok) throw new Error(d.error);
  return d;
};
async function send(file) {
  const s = await call({ action: "sign" });
  const fd = new FormData();
  fd.append("file", file);
  for (const k of ["api_key", "timestamp", "folder", "signature"]) fd.append(k, s[k]);
  const u = await (await fetch(`https://api.cloudinary.com/v1_1/${s.cloud}/image/upload`, { method: "POST", body: fd })).json();
  if (!u.secure_url) throw new Error(u.error?.message || "Upload failed");
  return u;
}
export default function Admin() {
  const [data, setData] = useState(null), [msg, setMsg] = useState(""), [busy, setBusy] = useState(false), [tab, setTab] = useState("gallery"), [slot, setSlot] = useState(SLOTS[0][0]);
  const load = () => call().then(setData);
  useEffect(() => { load().catch(() => {}); }, []);
  const run = async (fn) => { setBusy(true); setMsg("Please wait..."); try { await fn(); await load(); setMsg("Saved"); } catch (e) { setMsg(e.message); } setBusy(false); };
  const del = (table, id) => confirm("Delete karna hai?") && run(() => call({ action: "delete", table, id }));
  if (!data) return (
    <form className="adm" onSubmit={(e) => { e.preventDefault(); const password = e.target.p.value; run(() => call({ action: "login", password })); }}>
      <img src="/avatar.png" alt="" width="72" height="72" /><h2>Admin login</h2><input name="p" type="password" placeholder="Password" required /><button className="btn" disabled={busy}>Login</button><p>{msg}</p>
    </form>
  );
  const upload = (e) => {
    e.preventDefault();
    const f = e.target;
    run(async () => {
      const a = await send(f.a.files[0]);
      const b = tab === "ba" ? await send(f.b.files[0]) : null;
      await call({ action: "add", kind: tab === "site" ? "slot:" + slot : tab, url: a.secure_url, public_id: a.public_id, url2: b?.secure_url, public_id2: b?.public_id, caption: f.caption?.value });
      f.reset();
    });
  };
  const list = data.gallery.filter((g) => (tab === "site" ? g.kind === "slot:" + slot : g.kind === tab));
  return (
    <main className="adm">
      <header><img src="/avatar.png" alt="" width="48" height="48" /><h2>KhusNoor Admin</h2><a href="/" target="_blank">View site</a><button onClick={async () => { await call({ action: "logout" }); location.reload(); }}>Logout</button></header>
      <nav className="adm-tabs">{TABS.map(([k, n]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => { setTab(k); setMsg(""); }}>{n}</button>)}</nav>
      {tab === "feedback" ? (
        <>
          {!data.feedback?.length && <p>Abhi koi feedback nahi.</p>}
          {data.feedback?.map((x) => <div className="adm-card" key={x.id}><b>{x.name}</b> · {x.service} · {"★".repeat(x.rating)}<p>{x.message}</p><button onClick={() => run(() => call({ action: "approve", id: x.id, approved: !x.approved }))}>{x.approved ? "Hide from website" : "Show on website"}</button> <button onClick={() => del("feedback", x.id)}>Delete</button></div>)}
        </>
      ) : tab === "leads" ? (
        <>
          {data.leads.length === 0 && <p>Abhi koi enquiry nahi.</p>}
          {data.leads.map((l) => <div className="adm-card" key={l.id}><b>{l.name}</b> · {l.service}<br />Date: {l.date || "-"} · {l.location}<br /><small>{new Date(l.created_at).toLocaleString("en-IN")}</small> <button onClick={() => del("leads", l.id)}>Delete</button></div>)}
        </>
      ) : (
        <>
          <form className="adm-card" onSubmit={upload} key={tab}>
            {tab === "site" && <><select value={slot} onChange={(e) => setSlot(e.target.value)}>{SLOTS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select><figure><img src={list[0]?.url || SLOTS.find((s) => s[0] === slot)[3]} alt="" /><figcaption>Abhi website par</figcaption></figure></>}
            <label>{tab === "ba" ? "Before photo" : "Photo"}<input name="a" type="file" accept="image/*" required /></label>
            {tab === "ba" && <label>After photo<input name="b" type="file" accept="image/*" required /></label>}
            {tab !== "site" && <input name="caption" placeholder={tab === "ba" ? "Title, e.g. Bridal look" : "Caption"} />}
            <button className="btn" disabled={busy}>Upload</button>
          </form>
          <div className="adm-grid">{list.map((g) => <figure key={g.id}><img src={g.url} alt="" />{g.url2 && <img src={g.url2} alt="" />}<figcaption>{g.caption}</figcaption><button onClick={() => del("gallery", g.id)}>Delete</button></figure>)}</div>
        </>
      )}
      <p role="status">{msg}</p>
    </main>
  );
}
