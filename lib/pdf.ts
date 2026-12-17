import { PDFDocument, rgb, StandardFonts, degrees } from "pdf-lib";

export async function loadPdf(bytes: ArrayBuffer) {
  return PDFDocument.load(bytes, { ignoreEncryption: true });
}

export async function mergePdfs(files: ArrayBuffer[]): Promise<Uint8Array> {
  const out = await PDFDocument.create();
  for (const bytes of files) {
    const src = await PDFDocument.load(bytes, { ignoreEncryption: true });
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach((p) => out.addPage(p));
  }
  return out.save();
}

export async function splitPdf(bytes: ArrayBuffer, ranges: { start: number; end: number }[]): Promise<Uint8Array[]> {
  const src = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const outs: Uint8Array[] = [];
  for (const r of ranges) {
    const out = await PDFDocument.create();
    const idx: number[] = [];
    for (let i = r.start; i <= Math.min(r.end, src.getPageCount() - 1); i++) idx.push(i);
    const pages = await out.copyPages(src, idx);
    pages.forEach((p) => out.addPage(p));
    outs.push(await out.save());
  }
  return outs;
}

export async function rotatePdf(bytes: ArrayBuffer, angle: number): Promise<Uint8Array> {
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  doc.getPages().forEach((p) => p.setRotation(degrees(angle)));
  return doc.save();
}

export async function watermarkPdf(bytes: ArrayBuffer, text: string, opacity = 0.2): Promise<Uint8Array> {
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    const size = Math.min(width, height) / 6;
    page.drawText(text, {
      x: width / 4, y: height / 3, size, font,
      color: rgb(0.8, 0.1, 0.1), opacity, rotate: degrees(30),
    });
  }
  return doc.save();
}

export async function addPageNumbers(bytes: ArrayBuffer): Promise<Uint8Array> {
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const font = await doc.embedFont(StandardFonts.Helvetica);
  doc.getPages().forEach((page, i) => {
    page.drawText(`${i + 1} / ${doc.getPageCount()}`, {
      x: page.getWidth() - 60, y: 20, size: 10, font, color: rgb(0.1, 0.1, 0.1),
    });
  });
  return doc.save();
}

export async function compressPdf(bytes: ArrayBuffer): Promise<Uint8Array> {
  // pdf-lib re-save drops some redundant object streams; approximate optimization.
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  return doc.save({ useObjectStreams: true });
}

export async function imagesToPdf(images: { bytes: ArrayBuffer; type: string }[]): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  for (const img of images) {
    const embedded = img.type === "image/png"
      ? await doc.embedPng(img.bytes)
      : await doc.embedJpg(img.bytes);
    const page = doc.addPage([embedded.width, embedded.height]);
    page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
  }
  return doc.save();
}
