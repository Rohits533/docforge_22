"use client";
import { renderPageToCanvas, loadPdfJs } from "./render";
import mammoth from "mammoth";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";

export async function pdfToImages(bytes: ArrayBuffer, mime: "image/png" | "image/jpeg"): Promise<Blob[]> {
  const pdf = await loadPdfJs(bytes);
  const out: Blob[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const canvas = document.createElement("canvas");
    await renderPageToCanvas(pdf, i, canvas, 1.6);
    const blob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), mime, 0.92));
    out.push(blob);
  }
  return out;
}

export async function docxToText(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

export async function xlsxToPdf(file: File): Promise<Uint8Array> {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const csv = XLSX.utils.sheet_to_csv(sheet);
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  doc.setFontSize(10);
  const lines = doc.splitTextToSize(csv, 500);
  let y = 40;
  for (const line of lines) {
    if (y > 800) { doc.addPage(); y = 40; }
    doc.text(line, 40, y); y += 14;
  }
  return new Uint8Array(doc.output("arraybuffer"));
}
