export function Footer() {
  const cols = [
    { h: "Product", items: ["Merge PDF", "Split PDF", "Text to PDF", "Search"] },
    { h: "Convert", items: ["PDF → Text", "PDF → Image", "Image → PDF", "DOCX → PDF"] },
    { h: "Resources", items: ["Docs", "Changelog", "Privacy", "Status"] },
    { h: "Company", items: ["About", "Contact", "Terms", "Security"] },
  ];
  return (
    <footer className="bg-[#171e19] text-white pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-4 gap-10">
        {cols.map((c) => (
          <div key={c.h}>
            <p className="font-display font-extrabold text-lg mb-3">{c.h}</p>
            <ul className="space-y-2 text-sm opacity-80">
              {c.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-7xl px-6 mt-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs opacity-60">© {new Date().getFullYear()} DocForge. Local-first PDFs.</p>
        <div className="flex gap-3">
          {["X", "G", "in", "gh"].map((s) => (
            <a key={s} href="#" className="w-10 h-10 bg-[#272727] border-2 border-gray-300 rounded-md flex items-center justify-center text-sm font-bold hover:bg-[#ffe17c] hover:text-black transition">
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
