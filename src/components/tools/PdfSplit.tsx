import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, readFileAsArrayBuffer } from "@/lib/file-utils";
import { toast } from "sonner";
import { Loader2, Download } from "lucide-react";

function parseRanges(input: string, total: number): number[][] {
  if (!input.trim()) return Array.from({ length: total }, (_, i) => [i]);
  return input
    .split(",")
    .map((r) => r.trim())
    .filter(Boolean)
    .map((r) => {
      const [a, b] = r.split("-").map((n) => parseInt(n, 10));
      const start = Math.max(1, a) - 1;
      const end = (b ? Math.min(total, b) : a) - 1;
      const arr: number[] = [];
      for (let i = start; i <= end; i++) arr.push(i);
      return arr;
    });
}

export function PdfSplit() {
  const [files, setFiles] = useState<File[]>([]);
  const [ranges, setRanges] = useState("");
  const [busy, setBusy] = useState(false);

  const run = async () => {
    if (!files[0]) return;
    setBusy(true);
    try {
      const buf = await readFileAsArrayBuffer(files[0]);
      const src = await PDFDocument.load(buf);
      const groups = parseRanges(ranges, src.getPageCount());
      const zip = new JSZip();
      const base = files[0].name.replace(/\.pdf$/i, "");
      for (let g = 0; g < groups.length; g++) {
        const out = await PDFDocument.create();
        const pages = await out.copyPages(src, groups[g]);
        pages.forEach((p) => out.addPage(p));
        const bytes = await out.save();
        zip.file(
          `${base}-${groups[g].map((n) => n + 1).join("_")}.pdf`,
          new Uint8Array(bytes),
        );
      }
      const blob = await zip.generateAsync({ type: "blob" });
      downloadBlob(blob, `${base}-split.zip`);
      toast.success(`Created ${groups.length} files`);
    } catch (e) {
      console.error(e);
      toast.error("Split failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone accept="application/pdf" files={files} onChange={setFiles} hint="One PDF file" />
      <div>
        <label className="text-sm font-medium mb-2 block">Ranges (optional)</label>
        <Input
          value={ranges}
          onChange={(e) => setRanges(e.target.value)}
          placeholder="e.g. 1-3, 5, 7-9 — leave empty to split every page"
        />
        <p className="text-xs text-muted-foreground mt-1">
          Empty = split each page into its own file.
        </p>
      </div>
      <Button onClick={run} disabled={!files.length || busy} size="lg" className="w-full">
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
        {busy ? "Splitting…" : "Split PDF"}
      </Button>
    </div>
  );
}
