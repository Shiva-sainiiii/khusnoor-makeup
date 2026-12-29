import facts from "../../../lib/facts";
export async function POST(req) {
  try {
    const { message } = await req.json();
    const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: "You are the assistant of KhusNoor Makeup & Beauty Studio (artists Khushi and Simran). There is no studio or salon; booking is online and the artists travel to the customer in Haryana and Delhi NCR. WhatsApp/call 8398035918. Reply briefly in the user's language, plain text. Use only these facts and never invent prices or availability: " + facts }] },
        contents: [{ role: "user", parts: [{ text: String(message).slice(0, 500) }] }],
      }),
    });
    if (!r.ok) throw new Error();
    const d = await r.json();
    return Response.json({ reply: d.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || null });
  } catch { return Response.json({ reply: null }); }
}
