import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { downloadBlob } from "@/lib/file-utils";
import { toast } from "sonner";
import { Download } from "lucide-react";

export function QrCodeGenerator() {
  const [text, setText] = useState("https://loop.tools");
  const [fg, setFg] = useState("#0f0f23");
  const [bg, setBg] = useState("#ffffff");
  const [size, setSize] = useState(512);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !text.trim()) return;
    QRCode.toCanvas(
      canvasRef.current,
      text,
      {
        width: size,
        margin: 2,
        errorCorrectionLevel: "H",
        color: { dark: fg, light: bg },
      },
      (err) => err && console.error(err),
    );
  }, [text, fg, bg, size]);

  const download = () => {
    if (!canvasRef.current) return;
    canvasRef.current.toBlob((b) => {
      if (b) {
        downloadBlob(b, "qr-code.png");
        toast.success("Downloaded");
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Content</label>
            <Textarea
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="URL or text to encode"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium mb-1 block">Foreground</label>
              <input
                type="color"
                value={fg}
                onChange={(e) => setFg(e.target.value)}
                className="w-full h-10 rounded-md border border-border cursor-pointer"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Background</label>
              <input
                type="color"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="w-full h-10 rounded-md border border-border cursor-pointer"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Size: {size}px</label>
            <Input
              type="range"
              min={128}
              max={1024}
              step={32}
              value={size}
              onChange={(e) => setSize(parseInt(e.target.value))}
              className="accent-primary"
            />
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-6 grid place-items-center">
          <canvas ref={canvasRef} className="max-w-full h-auto rounded-md" />
        </div>
      </div>
      <Button onClick={download} size="lg" className="w-full">
        <Download className="size-4" />
        Download PNG
      </Button>
    </div>
  );
}
