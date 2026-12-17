"use client";
const tools = [
  { key: "merge", title: "Merge PDF", desc: "Combine files in any order." },
  { key: "split", title: "Split PDF", desc: "Extract page ranges." },
  { key: "text2pdf", title: "Text to PDF", desc: "Type or paste and export." },
  { key: "search", title: "PDF Search", desc: "Find & highlight text." },
  { key: "convert", title: "PDF to Text/Image", desc: "Extract text or JPG/PNG." },
  { key: "organize", title: "Rotate & Watermark", desc: "Fix orientation, stamp files." },
];
export function ToolsGrid({ onPick }: { onPick: (k: string) => void }) {
  return (
    <section id="tools" className="bg-[#ffe17c] border-y-2 border-black py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="font-display font-extrabold text-5xl mb-10">Pick a tool</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {tools.map((t) => (
            <button
              key={t.key}
              onClick={() => onPick(t.key)}
              className="text-left bg-white border-2 border-black rounded-xl shadow-brutal p-6 group hover:-translate-y-1 transition"
            >
              <div className="w-16 h-16 bg-[#b7c6c2] group-hover:bg-[#ffe17c] border-2 border-black rounded-lg flex items-center justify-center font-display font-extrabold text-xl">
                {t.title[0]}
              </div>
              <h3 className="font-display font-extrabold text-2xl mt-4">{t.title}</h3>
              <p className="text-sm mt-1">{t.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
