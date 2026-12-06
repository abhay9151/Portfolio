// Proxies chat requests to Google Gemini so no API key is exposed in the browser.
// Uses your own GEMINI_API_KEY if set in Netlify env vars; otherwise Netlify AI Gateway supplies it automatically.
const MODEL = "gemini-3.5-flash-lite";

export default async (req) => {
  if (req.method !== "POST") return new Response("POST only", { status: 405 });
  try {
    const { systemInstruction, contents } = await req.json();
    const base = (process.env.GOOGLE_GEMINI_BASE_URL || "https://generativelanguage.googleapis.com").replace(/\/$/, "");
    const r = await fetch(`${base}/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY || "" },
      body: JSON.stringify({
        systemInstruction,
        contents: (contents || []).slice(-12),
        generationConfig: { maxOutputTokens: 1500, temperature: 0.5 },
      }),
    });
    return new Response(await r.text(), { status: r.status, headers: { "Content-Type": "application/json" } });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
};

export const config = { path: "/.netlify/functions/chat" };
