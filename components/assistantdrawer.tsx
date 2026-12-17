"use client";
import { useState } from "react";

const CHIPS = [
  "How do I search text across pages?",
  "Best settings for Text to PDF?",
  "Which tool merges & rotates?",
  "How do I extract page 2–5?",
];

type Msg = { role: "user" | "assistant"; text: string };

export function AssistantDrawer({
  open, onClose, context,
}: { open: boolean; onClose: () => void; context: { activeTool: string } }) {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", text: "Hi! I'm your UI Copilot. Ask me which tool to use or how to navigate DocForge." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(text: string) {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/gemini-ui-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: messages, context }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", text: data.reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", text: "Network error — try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md z-50 bg-white border-l-2 border-black shadow-brutal-xl transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-16 bg-[#ffe17c] border-b-2 border-black px-4 flex items-center justify-between">
          <p className="font-display font-extrabold text-xl">UI Copilot</p>
          <button onClick={onClose} className="btn-push-light px-3 py-1 text-sm font-bold">Close</button>
        </div>

        <div className="p-4 space-y-3 h-[calc(100%-16rem)] overflow-y-auto">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`p-3 rounded-lg border-2 border-black max-w-[85%] ${
                m.role === "user" ? "bg-[#b7c6c2] ml-auto" : "bg-[#ffe17c]"
              }`}
            >
              <p className="text-sm">{m.text}</p>
            </div>
          ))}
          {loading && <p className="text-xs opacity-60">Copilot is thinking…</p>}
        </div>

        <div className="p-4 border-t-2 border-black space-y-3">
          <div className="flex flex-wrap gap-2">
            {CHIPS.map((c) => (
              <button
                key={c}
                onClick={() => send(c)}
                className="text-xs bg-white border-2 border-black rounded-full px-3 py-1 font-bold shadow-brutal hover:bg-[#b7c6c2]"
              >
                {c}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about the UI…"
              className="flex-1 bg-white border-2 border-black rounded-md px-3 py-2 text-sm"
            />
            <button disabled={loading} className="btn-push px-4 py-2 text-sm font-bold disabled:opacity-40">Send</button>
          </form>
        </div>
      </aside>
    </>
  );
}
