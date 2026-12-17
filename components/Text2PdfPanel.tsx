"use client";
import { useState } from "react";
import { textToPdf } from "@/lib/text2pdf";

export function Text2PdfPanel() {
  const [text, setText] = useState("");
  const [fontSize, setFontSize] = useState(12);
  const [margin, setMargin] = useState(50);
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [header, setHeader] = useState("");
  const [footer, setFooter] = useState("");

  function generate() {
    const out = textToPdf(text || " ", { fontSize, margin, orientation, header, footer });
    const blob = new Blob([new Uint8Array(out)], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "text.pdf";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid md:grid-cols-[1.3fr_1fr] gap-6">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your text here…"
        className="min-h-[420px] bg-white border-2 border-black rounded-xl shadow-brutal p-4 font-body"
      />
      <div className="bg-[#ffe17c] border-2 border-black rounded-xl shadow-brutal-lg p-6 space-y-4">
        <p className="font-display font-extrabold text-2xl">Export settings</p>
        <label className="block text-sm font-bold">
          Font size ({fontSize}pt)
          <input
            type="range"
            min={8}
            max={24}
            value={fontSize}
            onChange={(e) => setFontSize(+e.target.value)}
            className="w-full"
          />
        </label>
        <label className="block text-sm font-bold">
          Margin ({margin}pt)
          <input
            type="range"
            min={20}
            max={100}
            value={margin}
            onChange={(e) => setMargin(+e.target.value)}
            className="w-full"
          />
        </label>
        <label className="block text-sm font-bold">
          Orientation
          <select
            value={orientation}
            onChange={(e) => setOrientation(e.target.value as any)}
            className="w-full bg-white border-2 border-black rounded-md px-2 py-1 mt-1"
          >
            <option value="portrait">Portrait</option>
            <option value="landscape">Landscape</option>
          </select>
        </label>
        <label className="block text-sm font-bold">
          Header
          <input
            value={header}
            onChange={(e) => setHeader(e.target.value)}
            className="w-full bg-white border-2 border-black rounded-md px-2 py-1 mt-1"
          />
        </label>
        <label className="block text-sm font-bold">
          Footer
          <input
            value={footer}
            onChange={(e) => setFooter(e.target.value)}
            className="w-full bg-white border-2 border-black rounded-md px-2 py-1 mt-1"
          />
        </label>
        <button onClick={generate} className="btn-push w-full py-3 font-bold">
          Generate PDF
        </button>
      </div>
    </div>
  );
}