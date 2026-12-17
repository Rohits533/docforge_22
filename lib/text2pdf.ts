import { jsPDF } from "jspdf";

export type Text2PdfOptions = {
  fontSize: number;
  margin: number;
  orientation: "portrait" | "landscape";
  header?: string;
  footer?: string;
};

export function textToPdf(text: string, opts: Text2PdfOptions): Uint8Array {
  const doc = new jsPDF({ orientation: opts.orientation, unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const lineHeight = opts.fontSize * 1.35;
  const maxWidth = pageWidth - opts.margin * 2;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(opts.fontSize);

  let y = opts.margin + (opts.header ? lineHeight : 0);
  if (opts.header) doc.text(opts.header, opts.margin, opts.margin);

  const lines = doc.splitTextToSize(text, maxWidth) as string[];
  for (const line of lines) {
    if (y > pageHeight - opts.margin - (opts.footer ? lineHeight : 0)) {
      if (opts.footer) doc.text(opts.footer, opts.margin, pageHeight - opts.margin);
      doc.addPage();
      y = opts.margin;
    }
    doc.text(line, opts.margin, y);
    y += lineHeight;
  }
  if (opts.footer) doc.text(opts.footer, opts.margin, pageHeight - opts.margin);
  return new Uint8Array(doc.output("arraybuffer"));
}
