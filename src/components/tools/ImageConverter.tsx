import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, loadImage, readFileAsDataURL } from "@/lib/file-utils";
import { toast } from "sonner";
import { Loader2, Download } from "lucide-react";

interface Props {
  from: "png" | "jpg";
  to: "png" | "jpg";
}

export function ImageConverter({ from, to }: Props) {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [bg, setBg] = useState("#ffffff");

  const run = async () => {
    if (!files[0]) return;
    setBusy(true);
    try {
      const url = await readFileAsDataURL(files[0]);
      const img = await loadImage(url);
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      if (to === "jpg") {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);
      const mime = to === "jpg" ? "image/jpeg" : "image/png";
      const blob: Blob = await new Promise((r) =>
        canvas.toBlob((b) => r(b!), mime, to === "jpg" ? 0.95 : undefined),
      );
      const base = files[0].name.replace(/\.[^.]+$/, "");
      downloadBlob(blob, `${base}.${to}`);
      toast.success("Converted");
    } catch (e) {
      console.error(e);
      toast.error("Conversion failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept={from === "png" ? "image/png" : "image/jpeg"}
        files={files}
        onChange={setFiles}
        hint={`${from.toUpperCase()} only`}
      />
      {to === "jpg" && (
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium">Background color</label>
          <input
            type="color"
            value={bg}
            onChange={(e) => setBg(e.target.value)}
            className="size-10 rounded-md border border-border cursor-pointer"
          />
          <span className="text-sm text-muted-foreground">Used to replace transparency</span>
        </div>
      )}
      <Button onClick={run} disabled={!files.length || busy} size="lg" className="w-full">
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
        {busy ? "Converting…" : `Convert to ${to.toUpperCase()}`}
      </Button>
    </div>
  );
}
