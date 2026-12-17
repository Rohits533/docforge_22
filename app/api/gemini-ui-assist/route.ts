import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are the DocForge UI Copilot. You ONLY answer questions about:
- how to navigate the DocForge interface,
- which PDF tool to use for a task,
- explaining controls/options (font size, margins, orientation, watermark, rotate, split ranges, search/highlight),
- workflow/layout help.
Never give legal/medical/financial advice or discuss unrelated topics. Be concise (<=120 words), plain language, and reference exact UI labels. If asked something outside scope, politely redirect to DocForge tools.`;

export async function POST(req: NextRequest) {
  try {
    const { message, history = [], context = {} } = await req.json();
    const key = process.env.GEMINI_API_KEY;

    if (!key) {
      return NextResponse.json({
        reply:
          "The Gemini Copilot isn't configured yet (no GEMINI_API_KEY). Meanwhile: use the Workbench tab bar to switch tools. For text search, pick 'Search PDF' and type in the search box. For Text→PDF, open the 'Text to PDF' tab and press 'Generate PDF'.",
        fallback: true,
      });
    }

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const contents = [
      { role: "user", parts: [{ text: `Active tool context: ${JSON.stringify(context)}` }] },
      ...history.map((h: { role: string; text: string }) => ({
        role: h.role === "assistant" ? "model" : "user",
        parts: [{ text: h.text }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          generationConfig: { temperature: 0.4, maxOutputTokens: 220 },
        }),
      }
    );

    if (!res.ok) {
      const txt = await res.text();
      return NextResponse.json({ reply: `Copilot error (${res.status}). Try again shortly.`, detail: txt }, { status: 200 });
    }

    const data = await res.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "I couldn't generate a reply.";
    return NextResponse.json({ reply });
  } catch (e: any) {
    return NextResponse.json({ reply: `Copilot unavailable: ${e.message}` }, { status: 200 });
  }
}
