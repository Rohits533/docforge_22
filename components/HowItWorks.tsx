const steps = [
  { n: 1, color: "#b7c6c2", title: "Upload or Type", desc: "Drop a PDF or paste text into the editor." },
  { n: 2, color: "#ffe17c", title: "Search & Convert", desc: "Use tools or ask the UI Copilot." },
  { n: 3, color: "#ffffff", title: "Download", desc: "One click, no sign-up, no upload." },
];
export function HowItWorks() {
  return (
    <section className="bg-[#171e19] text-white py-20 border-y-2 border-black">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="font-display font-extrabold text-5xl mb-12">How it works</h2>
        <div className="relative grid md:grid-cols-3 gap-8">
          <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-[#272727]" />
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <div
                className="w-24 h-24 rounded-full border-4 flex items-center justify-center font-display font-extrabold text-4xl text-black"
                style={{ borderColor: s.color, background: s.color }}
              >
                {s.n}
              </div>
              <h3 className="font-display font-extrabold text-2xl mt-4">{s.title}</h3>
              <p className="text-sm opacity-80 mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
