import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, readFileAsArrayBuffer } from "@/lib/file-utils";
import { toast } from "sonner";
import { Loader2, Download } from "lucide-react";

export function PdfCompress() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ before: number; after: number } | null>(null);

  const run = async () => {
    if (!files[0]) return;
    setBusy(true);
    setResult(null);
    try {
      const buf = await readFileAsArrayBuffer(files[0]);
      const src = await PDFDocument.load(buf, { ignoreEncryption: true });
      const out = await src.save({
        useObjectStreams: true,
        addDefaultPage: false,
      });
      const before = files[0].size;
      const after = out.byteLength;
      setResult({ before, after });
      downloadBlob(
        new Blob([out as BlobPart], { type: "application/pdf" }),
        files[0].name.replace(/\.pdf$/i, "") + "-compressed.pdf",
      );
      toast.success(
        after < before
          ? `Reduced by ${Math.round(((before - after) / before) * 100)}%`
          : "PDF saved (already optimised)",
      );
    } catch (e) {
      console.error(e);
      toast.error("Compression failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone accept="application/pdf" files={files} onChange={setFiles} hint="One PDF file" />
      {result && (
        <div className="rounded-lg border border-border bg-card p-4 text-sm grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-muted-foreground text-xs">Before</div>
            <div className="font-semibold">{(result.before / 1024).toFixed(1)} KB</div>
          </div>
          <div>
            <div className="text-muted-foreground text-xs">After</div>
            <div className="font-semibold">{(result.after / 1024).toFixed(1)} KB</div>
          </div>
          <div>
            <div className="text-muted-foreground text-xs">Saved</div>
            <div className="font-semibold text-success">
              {Math.max(0, Math.round(((result.before - result.after) / result.before) * 100))}%
            </div>
          </div>
        </div>
      )}
      <Button onClick={run} disabled={!files.length || busy} size="lg" className="w-full">
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
        {busy ? "Compressing…" : "Compress PDF"}
      </Button>
    </div>
  );
}
