const personas = [
  { tag: "Students", color: "#b7c6c2", text: "Merge readings, split syllabi, search lecture PDFs instantly." },
  { tag: "Teams", color: "#ffe17c", text: "Convert notes to clean PDFs and stamp every deliverable." },
  { tag: "Builders", color: "#272727", text: "Ship docs fast with zero-upload tooling and AI guidance." },
];
export function Personas() {
  return (
    <>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-6">
          {personas.map((p) => (
            <div
              key={p.tag}
              className={`border-2 border-black rounded-2xl p-6 ${p.color === "#272727" ? "text-white shadow-brutal-lg" : p.color === "#ffe17c" ? "shadow-brutal-lg" : ""}`}
              style={{ background: p.color }}
            >
              <span className="inline-block bg-white text-black border-2 border-black rounded-full px-3 py-1 text-xs font-bold">
                {p.tag}
              </span>
              <p className="mt-4 font-bold">{p.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[#b7c6c2] border-y-2 border-black py-20">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-6">
          {[
            { name: "Ava M.", quote: "Search & highlight saved me hours on research." },
            { name: "Dre O.", quote: "The UI Copilot literally told me which tool to use." },
            { name: "Kai R.", quote: "Local-first is a must for my contracts." },
          ].map((t) => (
            <div key={t.name} className="bg-white border-2 border-black rounded-tl-md rounded-tr-3xl rounded-br-md rounded-bl-3xl p-6 shadow-brutal">
              <div className="text-[#ffbc2e] text-lg">★★★★★</div>
              <p className="mt-3 font-bold">“{t.quote}”</p>
              <p className="mt-3 text-sm">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
