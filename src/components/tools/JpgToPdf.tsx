import { useState } from "react";
import { jsPDF } from "jspdf";
import { Button } from "@/components/ui/button";
import { FileDropzone } from "@/components/FileDropzone";
import { downloadBlob, loadImage, readFileAsDataURL } from "@/lib/file-utils";
import { toast } from "sonner";
import { Loader2, Download } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function JpgToPdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [format, setFormat] = useState<"a4" | "letter" | "fit">("a4");

  const run = async () => {
    if (!files.length) return;
    setBusy(true);
    try {
      const pdf = new jsPDF({
        unit: "pt",
        format: format === "fit" ? "a4" : format,
        orientation: "portrait",
      });
      for (let i = 0; i < files.length; i++) {
        const dataUrl = await readFileAsDataURL(files[i]);
        const img = await loadImage(dataUrl);
        if (i > 0) pdf.addPage();
        let pageW = pdf.internal.pageSize.getWidth();
        let pageH = pdf.internal.pageSize.getHeight();
        if (format === "fit") {
          pdf.deletePage(pdf.getNumberOfPages());
          pdf.addPage([img.width, img.height]);
          pageW = img.width;
          pageH = img.height;
        }
        const ratio = Math.min(pageW / img.width, pageH / img.height);
        const w = img.width * ratio;
        const h = img.height * ratio;
        const x = (pageW - w) / 2;
        const y = (pageH - h) / 2;
        const type = files[i].type.includes("png") ? "PNG" : "JPEG";
        pdf.addImage(dataUrl, type, x, y, w, h);
      }
      const blob = pdf.output("blob");
      downloadBlob(blob, "images.pdf");
      toast.success("PDF generated");
    } catch (e) {
      console.error(e);
      toast.error("Failed to create PDF");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="image/jpeg,image/png,image/webp"
        multiple
        files={files}
        onChange={setFiles}
        hint="JPG, PNG, or WebP — pages will follow file order"
      />
      <div>
        <label className="text-sm font-medium mb-2 block">Page size</label>
        <Select value={format} onValueChange={(v) => setFormat(v as "a4" | "letter" | "fit")}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a4">A4</SelectItem>
            <SelectItem value="letter">US Letter</SelectItem>
            <SelectItem value="fit">Fit image size</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button onClick={run} disabled={!files.length || busy} size="lg" className="w-full">
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
        {busy ? "Building…" : "Create PDF"}
      </Button>
    </div>
  );
}
