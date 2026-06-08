import { useState } from "react";
import imageCompression from "browser-image-compression";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob } from "@/lib/file-utils";
import { toast } from "sonner";
import { Loader2, Download } from "lucide-react";

export function ImageCompressor() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [maxSizeMB, setMaxSizeMB] = useState(0.5);

  const run = async () => {
    if (!files[0]) return;
    setBusy(true);
    try {
      const out = await imageCompression(files[0], {
        maxSizeMB,
        maxWidthOrHeight: 4000,
        useWebWorker: true,
      });
      const ratio = Math.round((1 - out.size / files[0].size) * 100);
      downloadBlob(out, "compressed-" + files[0].name);
      toast.success(ratio > 0 ? `Reduced by ${ratio}%` : "Saved");
    } catch (e) {
      console.error(e);
      toast.error("Compression failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="image/*"
        files={files}
        onChange={setFiles}
        hint="JPG, PNG, WebP — up to 50MB"
      />
      <div className="flex items-center gap-3">
        <label className="text-sm font-medium whitespace-nowrap">Target size</label>
        <input
          type="range"
          min={0.05}
          max={5}
          step={0.05}
          value={maxSizeMB}
          onChange={(e) => setMaxSizeMB(parseFloat(e.target.value))}
          className="flex-1 accent-primary"
        />
        <span className="text-sm text-muted-foreground w-16 text-right">
          {maxSizeMB.toFixed(2)} MB
        </span>
      </div>
      <Button onClick={run} disabled={!files.length || busy} size="lg" className="w-full">
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
        {busy ? "Compressing…" : "Compress Image"}
      </Button>
    </div>
  );
}
