export function ProblemSolution() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-8">
        <div className="bg-[#f4f4f5] border-2 border-dashed border-gray-400/70 rounded-3xl p-8">
          <p className="font-display font-extrabold text-sm uppercase tracking-widest text-gray-500">The old way</p>
          <h3 className="font-display font-extrabold text-4xl mt-3">Bloated PDF tools.</h3>
          <ul className="mt-6 space-y-3 text-sm">
            <li>• Uploads to random servers</li>
            <li>• Slow page-by-page search</li>
            <li>• Paywalls for basic actions</li>
            <li>• Confusing multi-step UI</li>
          </ul>
        </div>
        <div className="bg-[#ffe17c] border-2 border-black rounded-3xl shadow-brutal-lg p-8">
          <p className="font-display font-extrabold text-sm uppercase tracking-widest">The DocForge way</p>
          <h3 className="font-display font-extrabold text-4xl mt-3">Instant + guided.</h3>
          <ul className="mt-6 space-y-3 text-sm font-bold">
            <li>✓ 100% local PDF manipulation</li>
            <li>✓ Instant in-file search & highlight</li>
            <li>✓ AI UI Copilot that shows you what to do</li>
            <li>✓ Zero sign-up, one-click download</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
