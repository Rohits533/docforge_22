"use client";
import { useEffect, useRef, useState } from "react";
import { Dropzone } from "./Dropzone";
import { PdfViewer } from "./PdfViewer";
import { Text2PdfPanel } from "./Text2PdfPanel";
import { extractText } from "@/lib/render";
import {
  mergePdfs,
  splitPdf,
  rotatePdf,
  watermarkPdf,
  addPageNumbers,
  compressPdf,
} from "@/lib/pdf";
import { pdfToImages } from "@/lib/convert";

type Tool = "merge" | "split" | "text2pdf" | "search" | "convert" | "organize";

const TOOL_LABELS: Record<Tool, string> = {
  merge: "Merge PDF",
  split: "Split PDF",
  text2pdf: "Text to PDF",
  search: "Search PDF",
  convert: "Convert",
  organize: "Rotate / Watermark",
};

type WorkbenchFile = {
  name: string;
  bytes: ArrayBuffer;
  size: number;
};

export function Workbench({
  activeTool,
  setActiveTool,
}: {
  activeTool: string;
  setActiveTool: (t: string) => void;
}) {
  const tool = activeTool as Tool;
  const [files, setFiles] = useState<WorkbenchFile[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const [matchIndex, setMatchIndex] = useState(0);
  const [splitStart, setSplitStart] = useState("1");
  const [splitEnd, setSplitEnd] = useState("1");
  const [watermark, setWatermark] = useState("CONFIDENTIAL");
  const [rotation, setRotation] = useState(90);
  const resultsRef = useRef<Blob | null>(null);

  const firstPdf = files.find((f) => f.name.toLowerCase().endsWith(".pdf"));

  useEffect(() => {
    setMatchIndex(0);
  }, [query]);

  async function onFiles(next: File[]) {
    const prepared = await Promise.all(
      next.map(async (f) => ({
        name: f.name,
        bytes: await f.arrayBuffer(),
        size: f.size,
      }))
    );
    setFiles((prev) => [...prev, ...prepared]);
  }

  function download(
    bytes: Uint8Array | ArrayBuffer | Blob,
    name: string
  ) {
    let blob: Blob;
    if (bytes instanceof Blob) {
      blob = bytes;
    } else if (bytes instanceof ArrayBuffer) {
      blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
    } else {
      blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setMessage("");
    try {
      await action();
      setMessage("Done.");
    } catch (e: any) {
      setMessage(`Error: ${e?.message ?? e}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="bg-white border-y-2 border-black py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <h2 className="font-display font-extrabold text-4xl mr-auto">Workbench</h2>
          {(Object.keys(TOOL_LABELS) as Tool[]).map((t) => (
            <button
              key={t}
              onClick={() => setActiveTool(t)}
              className={`px-4 py-2 border-2 border-black rounded-lg font-bold text-sm shadow-brutal transition ${
                tool === t ? "bg-[#ffe17c]" : "bg-white hover:bg-[#b7c6c2]"
              }`}
            >
              {TOOL_LABELS[t]}
            </button>
          ))}
        </div>

        {tool !== "text2pdf" && (
          <div className="grid md:grid-cols-[1fr_1.2fr] gap-6">
            <div className="space-y-4">
              <Dropzone onFiles={onFiles} accept=".pdf,image/*,.docx,.xlsx" />

              <div className="bg-[#ffe17c] border-2 border-black rounded-xl shadow-brutal p-4">
                <p className="font-display font-extrabold mb-2">Files</p>
                {files.length === 0 && <p className="text-sm">No files yet.</p>}
                <ul className="space-y-2">
                  {files.map((f, i) => (
                    <li
                      key={i}
                      className="bg-white border-2 border-black rounded-md px-3 py-2 text-sm flex justify-between items-center"
                    >
                      <span className="truncate max-w-[60%]">{f.name}</span>
                      <span className="text-xs">{(f.size / 1024).toFixed(1)} KB</span>
                      <button
                        onClick={() =>
                          setFiles((prev) => prev.filter((_, idx) => idx !== i))
                        }
                        className="text-xs font-bold underline"
                      >
                        remove
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {tool === "merge" && (
                <button
                  disabled={busy || files.length < 2}
                  onClick={() =>
                    run(async () => {
                      const out = await mergePdfs(files.map((f) => f.bytes));
                      download(out, "merged.pdf");
                    })
                  }
                  className="btn-push w-full py-3 font-bold disabled:opacity-40"
                >
                  Merge {files.length} files
                </button>
              )}

              {tool === "split" && (
                <div className="bg-[#b7c6c2] border-2 border-black rounded-xl p-4 space-y-3">
                  <p className="font-bold">Extract page range</p>
                  <div className="flex gap-2">
                    <input
                      value={splitStart}
                      onChange={(e) => setSplitStart(e.target.value)}
                      className="w-20 bg-white border-2 border-black rounded-md px-2 py-1"
                    />
                    <span className="self-center">to</span>
                    <input
                      value={splitEnd}
                      onChange={(e) => setSplitEnd(e.target.value)}
                      className="w-20 bg-white border-2 border-black rounded-md px-2 py-1"
                    />
                  </div>
                  <button
                    disabled={busy || !firstPdf}
                    onClick={() =>
                      run(async () => {
                        const outs = await splitPdf(firstPdf!.bytes, [
                          { start: +splitStart - 1, end: +splitEnd - 1 },
                        ]);
                        download(outs[0], "split.pdf");
                      })
                    }
                    className="btn-push w-full py-3 font-bold disabled:opacity-40"
                  >
                    Split & download
                  </button>
                </div>
              )}

              {tool === "organize" && (
                <div className="bg-[#b7c6c2] border-2 border-black rounded-xl p-4 space-y-3">
                  <div className="flex gap-2 items-center">
                    <label className="font-bold text-sm">Rotate</label>
                    <select
                      value={rotation}
                      onChange={(e) => setRotation(+e.target.value)}
                      className="bg-white border-2 border-black rounded-md px-2 py-1"
                    >
                      <option value={90}>90°</option>
                      <option value={180}>180°</option>
                      <option value={270}>270°</option>
                    </select>
                  </div>
                  <button
                    disabled={busy || !firstPdf}
                    onClick={() =>
                      run(async () => {
                        const out = await rotatePdf(firstPdf!.bytes, rotation);
                        download(out, "rotated.pdf");
                      })
                    }
                    className="btn-push w-full py-2 font-bold disabled:opacity-40"
                  >
                    Rotate
                  </button>

                  <div className="flex gap-2 items-center">
                    <label className="font-bold text-sm">Watermark</label>
                    <input
                      value={watermark}
                      onChange={(e) => setWatermark(e.target.value)}
                      className="flex-1 bg-white border-2 border-black rounded-md px-2 py-1"
                    />
                  </div>
                  <button
                    disabled={busy || !firstPdf}
                    onClick={() =>
                      run(async () => {
                        const out = await watermarkPdf(
                          firstPdf!.bytes,
                          watermark
                        );
                        download(out, "watermarked.pdf");
                      })
                    }
                    className="btn-push w-full py-2 font-bold disabled:opacity-40"
                  >
                    Apply watermark
                  </button>

                  <button
                    disabled={busy || !firstPdf}
                    onClick={() =>
                      run(async () => {
                        const out = await addPageNumbers(firstPdf!.bytes);
                        download(out, "numbered.pdf");
                      })
                    }
                    className="btn-push-light w-full py-2 font-bold disabled:opacity-40"
                  >
                    Add page numbers
                  </button>

                  <button
                    disabled={busy || !firstPdf}
                    onClick={() =>
                      run(async () => {
                        const out = await compressPdf(firstPdf!.bytes);
                        download(out, "compressed.pdf");
                      })
                    }
                    className="btn-push-light w-full py-2 font-bold disabled:opacity-40"
                  >
                    Optimize / compress
                  </button>
                </div>
              )}

              {tool === "convert" && (
                <div className="bg-[#b7c6c2] border-2 border-black rounded-xl p-4 space-y-2">
                  <button
                    disabled={busy || !firstPdf}
                    onClick={() =>
                      run(async () => {
                        const t = await extractText(firstPdf!.bytes);
                        download(
                          new Blob([t], { type: "text/plain" }),
                          "extracted.txt"
                        );
                      })
                    }
                    className="btn-push w-full py-2 font-bold disabled:opacity-40"
                  >
                    PDF → Text
                  </button>
                  <button
                    disabled={busy || !firstPdf}
                    onClick={() =>
                      run(async () => {
                        const blobs = await pdfToImages(
                          firstPdf!.bytes,
                          "image/png"
                        );
                        blobs.forEach((b, i) => download(b, `page-${i + 1}.png`));
                      })
                    }
                    className="btn-push w-full py-2 font-bold disabled:opacity-40"
                  >
                    PDF → PNG
                  </button>
                </div>
              )}

              {tool === "search" && (
                <div className="bg-[#b7c6c2] border-2 border-black rounded-xl p-4 space-y-3">
                  <input
                    placeholder="Search text…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full bg-white border-2 border-black rounded-md px-3 py-2"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setMatchIndex((i) => Math.max(0, i - 1))
                      }
                      className="btn-push-light px-3 py-1 text-sm font-bold"
                    >
                      Prev match
                    </button>
                    <button
                      onClick={() => setMatchIndex((i) => i + 1)}
                      className="btn-push-light px-3 py-1 text-sm font-bold"
                    >
                      Next match
                    </button>
                  </div>
                </div>
              )}

              {message && <p className="text-sm font-bold">{message}</p>}
            </div>

            <div>
              {firstPdf ? (
                <PdfViewer
                  bytes={firstPdf.bytes}
                  query={tool === "search" ? query : ""}
                  activeMatch={matchIndex}
                />
              ) : (
                <div className="bg-[#b7c6c2] border-2 border-dashed border-black rounded-xl p-8 text-center">
                  <p className="font-display font-extrabold text-2xl">
                    No PDF loaded
                  </p>
                  <p className="text-sm mt-1">
                    Drop a PDF to preview and search it.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {tool === "text2pdf" && <Text2PdfPanel />}
      </div>
    </section>
  );
}
