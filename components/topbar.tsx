"use client";
import Link from "next/link";
export function TopBar({ onAssistant }: { onAssistant: () => void }) {
  return (
    <header className="sticky top-0 z-30 h-20 bg-[#ffe17c] border-b-2 border-black">
      <div className="mx-auto max-w-7xl h-full px-6 flex items-center justify-between gap-4">
        <Link href="#" className="flex items-center gap-3">
          <span className="w-10 h-10 bg-black flex items-center justify-center rounded-md">
            <svg viewBox="0 0 24 24" className="w-6 h-6"><path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="#ffe17c"/></svg>
          </span>
          <span className="font-display font-extrabold text-2xl">DocForge</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 font-bold text-sm">
          <a href="#tools">All Tools</a>
          <a href="#workbench">Text Search</a>
          <a href="#workbench">Text to PDF</a>
          <a href="#workbench">Merge & Convert</a>
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={onAssistant} className="btn-push-light px-4 py-2 text-sm font-bold">UI Assistant</button>
          <a href="#workbench" className="btn-push px-4 py-2 text-sm font-bold">Open Workbench</a>
        </div>
      </div>
    </header>
  );
}
