import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, loadImage, readFileAsDataURL } from "@/lib/file-utils";
import { toast } from "sonner";
import { Loader2, Download } from "lucide-react";

export function ImageResizer() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [w, setW] = useState(1280);
  const [h, setH] = useState(720);
  const [lock, setLock] = useState(true);
  const [ratio, setRatio] = useState(16 / 9);

  useEffect(() => {
    if (!files[0]) return;
    (async () => {
      const img = await loadImage(await readFileAsDataURL(files[0]));
      setW(img.width);
      setH(img.height);
      setRatio(img.width / img.height);
    })();
  }, [files]);

  const setWidth = (n: number) => {
    setW(n);
    if (lock) setH(Math.round(n / ratio));
  };
  const setHeight = (n: number) => {
    setH(n);
    if (lock) setW(Math.round(n * ratio));
  };

  const run = async () => {
    if (!files[0]) return;
    setBusy(true);
    try {
      const img = await loadImage(await readFileAsDataURL(files[0]));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d")!;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, w, h);
      const ext = files[0].type.includes("png") ? "png" : "jpg";
      const mime = ext === "png" ? "image/png" : "image/jpeg";
      const blob: Blob = await new Promise((r) =>
        canvas.toBlob((b) => r(b!), mime, 0.92),
      );
      downloadBlob(blob, `resized-${w}x${h}.${ext}`);
      toast.success("Resized");
    } catch (e) {
      console.error(e);
      toast.error("Resize failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone accept="image/*" files={files} onChange={setFiles} />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium mb-1 block">Width (px)</label>
          <Input type="number" min={1} value={w} onChange={(e) => setWidth(parseInt(e.target.value) || 0)} />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Height (px)</label>
          <Input type="number" min={1} value={h} onChange={(e) => setHeight(parseInt(e.target.value) || 0)} />
        </div>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
        <span className="text-sm font-medium">Lock aspect ratio</span>
        <Switch checked={lock} onCheckedChange={setLock} />
      </div>
      <Button onClick={run} disabled={!files.length || busy} size="lg" className="w-full">
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
        {busy ? "Resizing…" : "Resize Image"}
      </Button>
    </div>
  );
}
