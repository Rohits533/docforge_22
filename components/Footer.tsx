export function Footer() {
  const builder = {
    name: "Rohit Savan",
    github: "https://github.com/Rohits533",
    linkedin: "https://www.linkedin.com/in/rohit-savan-34465639b/", // update if your LinkedIn slug differs
    email: "mailto:rohitsavan360@gmail.com",
  };

  const cols = [
    { h: "Product", items: ["Merge PDF", "Split PDF", "Text to PDF", "Search"] },
    { h: "Convert", items: ["PDF → Text", "PDF → Image", "Image → PDF", "DOCX → PDF"] },
    { h: "Resources", items: ["Docs", "Changelog", "Privacy", "Status"] },
    { h: "Company", items: ["About", "Contact", "Terms", "Security"] },
  ];

  return (
    <footer className="bg-[#171e19] text-white pt-16 pb-10 border-t-2 border-black">
      <div className="mx-auto max-w-7xl px-6">
        {/* Builder / Contact Strip */}
        <div className="bg-[#ffe17c] text-black border-2 border-black rounded-2xl shadow-brutal-lg p-6 md:p-8 mb-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="inline-block bg-white border-2 border-black rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider shadow-brutal">
              Built by
            </span>
            <h3 className="font-display font-extrabold text-3xl md:text-4xl mt-3 leading-none">
              {builder.name}
            </h3>
            <p className="text-sm mt-2 max-w-md font-medium">
              Designed & engineered this local-first PDF toolkit with Next.js, TypeScript, Tailwind CSS, pdf-lib & Gemini API.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={builder.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-push-light px-4 py-2 text-sm font-bold"
            >
              GitHub ↗
            </a>
            <a
              href={builder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-push px-4 py-2 text-sm font-bold"
            >
              LinkedIn ↗
            </a>
            <a
              href={builder.email}
              className="btn-push-light px-4 py-2 text-sm font-bold"
            >
              Email ↗
            </a>
          </div>
        </div>

        {/* 4-column links */}
        <div className="grid md:grid-cols-4 gap-10">
          {cols.map((c) => (
            <div key={c.h}>
              <p className="font-display font-extrabold text-lg mb-3">{c.h}</p>
              <ul className="space-y-2 text-sm opacity-80">
                {c.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t-2 border-[#272727] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs opacity-70 font-bold">
            Built with ❤️ by <span className="text-[#ffe17c]">Rohit Savan</span>
          </p>
          <div className="flex gap-3">
            <a
              href={builder.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-[#272727] border-2 border-gray-300 rounded-md flex items-center justify-center text-xs font-bold hover:bg-[#ffe17c] hover:text-black hover:border-black transition"
            >
              GH
            </a>
            <a
              href={builder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-[#272727] border-2 border-gray-300 rounded-md flex items-center justify-center text-xs font-bold hover:bg-[#ffe17c] hover:text-black hover:border-black transition"
            >
              in
            </a>
            <a
              href={builder.email}
              className="w-10 h-10 bg-[#272727] border-2 border-gray-300 rounded-md flex items-center justify-center text-xs font-bold hover:bg-[#ffe17c] hover:text-black hover:border-black transition"
            >
              @
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}