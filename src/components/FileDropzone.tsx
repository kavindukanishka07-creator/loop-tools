import { useCallback, useState } from "react";
import { Upload, X, FileIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  accept: string;
  multiple?: boolean;
  files: File[];
  onChange: (files: File[]) => void;
  hint?: string;
}

export function FileDropzone({ accept, multiple = false, files, onChange, hint }: Props) {
  const [dragging, setDragging] = useState(false);

  const handleFiles = useCallback(
    (incoming: FileList | null) => {
      if (!incoming) return;
      const arr = Array.from(incoming);
      onChange(multiple ? [...files, ...arr] : arr.slice(0, 1));
    },
    [files, multiple, onChange],
  );

  const remove = (i: number) => onChange(files.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-4">
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-card px-6 py-12 cursor-pointer transition-all",
          "hover:border-primary/60 hover:bg-accent/30",
          dragging && "border-primary bg-accent/40 scale-[1.01]",
        )}
      >
        <div className="grid place-items-center size-14 rounded-full bg-gradient-hero text-primary-foreground shadow-glow">
          <Upload className="size-6" />
        </div>
        <div className="text-center">
          <p className="font-medium">Drop {multiple ? "files" : "a file"} here or click to browse</p>
          {hint && <p className="text-sm text-muted-foreground mt-1">{hint}</p>}
        </div>
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </label>

      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((f, i) => (
            <li
              key={i}
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2"
            >
              <FileIcon className="size-4 text-primary shrink-0" />
              <span className="text-sm truncate flex-1">{f.name}</span>
              <span className="text-xs text-muted-foreground shrink-0">
                {(f.size / 1024).toFixed(1)} KB
              </span>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  remove(i);
                }}
                className="text-muted-foreground hover:text-destructive transition-colors"
                aria-label="Remove file"
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
