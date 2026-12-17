"use client";
import { useEffect, useRef, useState } from "react";
import { loadPdfJs, renderPageToCanvas, searchPage, HighlightRect } from "@/lib/render";

export function PdfViewer({ bytes, query, activeMatch }: { bytes: ArrayBuffer; query: string; activeMatch: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pageNum, setPageNum] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [rects, setRects] = useState<HighlightRect[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const pdf = await loadPdfJs(bytes);
      if (cancelled) return;
      setNumPages(pdf.numPages);
      setPageNum(1);
    })();
    return () => { cancelled = true; };
  }, [bytes]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!canvasRef.current) return;
      const pdf = await loadPdfJs(bytes);
      const canvas = canvasRef.current;
      await renderPageToCanvas(pdf, pageNum, canvas, 1.4);
      if (query.trim()) {
        const { rects } = await searchPage(pdf, pageNum, query);
        if (!cancelled) setRects(rects);
      } else {
        setRects([]);
      }
    })();
    return () => { cancelled = true; };
  }, [bytes, pageNum, query]);

  return (
    <div className="bg-white border-2 border-black rounded-xl shadow-brutal p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="font-bold text-sm">Page {pageNum} / {numPages || "—"}</span>
        <div className="flex gap-2">
          <button onClick={() => setPageNum((p) => Math.max(1, p - 1))} className="btn-push-light px-3 py-1 text-sm font-bold">Prev</button>
          <button onClick={() => setPageNum((p) => Math.min(numPages || 1, p + 1))} className="btn-push-light px-3 py-1 text-sm font-bold">Next</button>
        </div>
      </div>
      <div className="relative inline-block border-2 border-black">
        <canvas ref={canvasRef} />
        {rects.map((r, i) => (
          <span
            key={i}
            className={`pdf-highlight ${i === activeMatch % Math.max(1, rects.length) ? "pdf-highlight-active" : ""}`}
            style={{ left: r.left, top: r.top, width: r.width, height: r.height }}
          />
        ))}
      </div>
    </div>
  );
}
