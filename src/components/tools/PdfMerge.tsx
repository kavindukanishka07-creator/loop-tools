import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, readFileAsArrayBuffer } from "@/lib/file-utils";
import { toast } from "sonner";
import { Loader2, Download } from "lucide-react";

export function PdfMerge() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);

  const run = async () => {
    if (files.length < 2) {
      toast.error("Add at least 2 PDFs");
      return;
    }
    setBusy(true);
    try {
      const out = await PDFDocument.create();
      for (const f of files) {
        const buf = await readFileAsArrayBuffer(f);
        const src = await PDFDocument.load(buf);
        const pages = await out.copyPages(src, src.getPageIndices());
        pages.forEach((p) => out.addPage(p));
      }
      const bytes = await out.save();
      downloadBlob(new Blob([bytes as BlobPart], { type: "application/pdf" }), "merged.pdf");
      toast.success(`Merged ${files.length} PDFs`);
    } catch (e) {
      console.error(e);
      toast.error("Merge failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="application/pdf"
        multiple
        files={files}
        onChange={setFiles}
        hint="Files will be merged in the order shown"
      />
      <Button onClick={run} disabled={files.length < 2 || busy} size="lg" className="w-full">
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
        {busy ? "Merging…" : "Merge PDFs"}
      </Button>
    </div>
  );
}
