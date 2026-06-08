import { useState } from "react";
import JSZipLike from "jszip";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, readFileAsArrayBuffer } from "@/lib/file-utils";
import { toast } from "sonner";
import { Loader2, Download } from "lucide-react";

// We dynamically import pdfjs to avoid SSR issues.
async function getPdfJs() {
  const pdfjs = await import("pdfjs-dist");
  const worker = (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")) as { default: string };
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  return pdfjs;
}

export function PdfToJpg() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [quality, setQuality] = useState(0.92);

  const run = async () => {
    if (!files[0]) return;
    setBusy(true);
    try {
      const pdfjs = await getPdfJs();
      const buf = await readFileAsArrayBuffer(files[0]);
      const pdf = await pdfjs.getDocument({ data: buf }).promise;
      const images: { name: string; blob: Blob }[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d")!;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        const blob: Blob = await new Promise((r) =>
          canvas.toBlob((b) => r(b!), "image/jpeg", quality),
        );
        images.push({ name: `page-${String(i).padStart(3, "0")}.jpg`, blob });
      }

      if (images.length === 1) {
        downloadBlob(images[0].blob, images[0].name);
      } else {
        // Build a zip
        const Zip = (await import("jszip")).default as typeof JSZipLike;
        const zip = new Zip();
        images.forEach((img) => zip.file(img.name, img.blob));
        const out = await zip.generateAsync({ type: "blob" });
        downloadBlob(out, files[0].name.replace(/\.pdf$/i, "") + "-images.zip");
      }
      toast.success(`Converted ${images.length} page${images.length > 1 ? "s" : ""}`);
    } catch (e: unknown) {
      console.error(e);
      toast.error("Failed to convert PDF");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="application/pdf"
        files={files}
        onChange={setFiles}
        hint="PDF files only"
      />
      <div className="flex items-center gap-3">
        <label className="text-sm font-medium">Quality</label>
        <input
          type="range"
          min={0.5}
          max={1}
          step={0.02}
          value={quality}
          onChange={(e) => setQuality(parseFloat(e.target.value))}
          className="flex-1 accent-primary"
        />
        <span className="text-sm text-muted-foreground w-10">{Math.round(quality * 100)}</span>
      </div>
      <Button onClick={run} disabled={!files.length || busy} size="lg" className="w-full">
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
        {busy ? "Converting…" : "Convert to JPG"}
      </Button>
    </div>
  );
}
