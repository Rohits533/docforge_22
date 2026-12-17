export function Hero() {
  return (
    <section className="bg-dots border-b-2 border-black">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block bg-white border-2 border-black rounded-full px-4 py-1 text-xs font-bold shadow-brutal">
            Client-side · Private · Fast
          </span>
          <h1 className="font-display font-extrabold text-6xl md:text-8xl mt-6 leading-[0.9]">
            Forge <span className="text-stroke">PDFs</span><br/>in seconds.
          </h1>
          <p className="mt-6 max-w-md text-lg">
            Merge, split, search, convert and generate PDFs right in your browser — with an AI
            UI Copilot that shows you exactly what to click next.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#workbench" className="btn-push px-6 py-3 font-bold">Open Workbench</a>
            <a href="#tools" className="btn-push-light px-6 py-3 font-bold">Browse Tools</a>
          </div>
        </div>
        <div className="bg-white border-2 border-black rounded-2xl shadow-brutal-xl overflow-hidden">
          <div className="h-10 bg-black flex items-center gap-2 px-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"/>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"/>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"/>
            <span className="ml-3 text-[#b7c6c2] text-xs font-bold">docforge.app / workbench</span>
          </div>
          <div className="p-6 grid grid-cols-2 gap-4">
            <div className="col-span-2 bg-[#b7c6c2] border-2 border-black rounded-xl p-4">
              <p className="text-xs font-bold mb-2">SEARCH</p>
              <input readOnly value="invoice 2024" className="w-full bg-white border-2 border-black rounded-lg px-3 py-2 text-sm"/>
              <p className="mt-2 text-xs">7 matches · 3 pages</p>
            </div>
            <div className="bg-[#ffe17c] border-2 border-black rounded-xl p-4 h-24 flex items-end font-display font-extrabold text-xl">Merge</div>
            <div className="bg-[#171e19] text-white border-2 border-black rounded-xl p-4 h-24 flex items-end font-display font-extrabold text-xl">Convert</div>
          </div>
        </div>
      </div>
    </section>
  );
}
