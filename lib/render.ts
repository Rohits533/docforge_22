"use client";
import * as pdfjsLib from "pdfjs-dist";

// Configure worker from CDN to avoid bundler headaches.
pdfjsLib.GlobalWorkerOptions.workerSrc =
  `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

export async function loadPdfJs(bytes: ArrayBuffer) {
  const loadingTask = pdfjsLib.getDocument({ data: bytes.slice(0) });
  return loadingTask.promise;
}

export async function renderPageToCanvas(pdf: pdfjsLib.PDFDocumentProxy, pageNum: number, canvas: HTMLCanvasElement, scale = 1.4) {
  const page = await pdf.getPage(pageNum);
  const viewport = page.getViewport({ scale });
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext("2d")!;
  await page.render({ canvasContext: ctx, viewport }).promise;
  return { page, viewport };
}

export type HighlightRect = { left: number; top: number; width: number; height: number; active?: boolean };

export async function searchPage(pdf: pdfjsLib.PDFDocumentProxy, pageNum: number, query: string) {
  const page = await pdf.getPage(pageNum);
  const textContent = await page.getTextContent();
  const viewport = page.getViewport({ scale: 1.4 });
  const q = query.trim().toLowerCase();
  const rects: HighlightRect[] = [];
  let fullText = "";
  const items: { str: string; transform: number[]; width: number; height: number }[] = [];

  for (const item of textContent.items as any[]) {
    if (typeof item.str !== "string") continue;
    items.push({ str: item.str, transform: item.transform, width: item.width, height: item.height });
    fullText += item.str + " ";
  }

  if (!q) return { rects, snippet: "", count: 0 };

  const lower = fullText.toLowerCase();
  let idx = 0;
  let count = 0;
  // Approximate: map match position to overlapping text items
  while ((idx = lower.indexOf(q, idx)) !== -1) {
    count++;
    // Find items overlapping char range [idx, idx+q.length)
    let cursor = 0;
    for (const it of items) {
      const start = cursor;
      const end = cursor + it.str.length + 1;
      if (end > idx && start < idx + q.length) {
        const [a, b, c, d, e, f] = it.transform;
        const x = e, y = f;
        const [vx, vy] = viewport.convertToViewportPoint(x, y);
        const w = it.width * 1.4;
        const h = (it.height || 10) * 1.4;
        rects.push({ left: vx, top: vy - h, width: w, height: h });
      }
      cursor = end;
    }
    idx += q.length;
  }
  const snippetStart = Math.max(0, lower.indexOf(q) - 30);
  const snippet = fullText.slice(snippetStart, snippetStart + 120).trim();
  return { rects, snippet, count };
}

export async function extractText(bytes: ArrayBuffer): Promise<string> {
  const pdf = await loadPdfJs(bytes);
  const out: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const text = (content.items as any[]).map((it) => it.str ?? "").join(" ");
    out.push(`--- Page ${i} ---\n${text}`);
  }
  return out.join("\n\n");
}
