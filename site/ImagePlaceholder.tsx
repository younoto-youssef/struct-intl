import { ImageIcon } from "lucide-react";

export function ImagePlaceholder({
  label = "Image placeholder",
  hint,
  aspect = "16 / 9",
  className = "",
}: {
  label?: string;
  hint?: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-primary/40 bg-card/40 ${className}`}
      style={{ aspectRatio: aspect }}
    >
      <div className="absolute inset-0 bg-grid-fine opacity-40" />
      <div className="relative flex flex-col items-center gap-2 p-6 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-primary">
          <ImageIcon className="h-5 w-5" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{label}</p>
        {hint && <p className="max-w-xs text-xs text-muted-foreground">{hint}</p>}
      </div>
    </div>
  );
}
