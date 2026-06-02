import type { ComponentType, SVGProps } from "react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

/**
 * Ornate "industrial" icon frame inspired by the red glowing technical
 * iconography from the reference. Wraps any SVG icon component in a rounded
 * square with concentric red borders, corner brackets, tick marks, and a soft glow.
 */
export function ComplexIcon({
  icon: Icon,
  size = 80,
  className = "",
}: {
  icon: IconComponent;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* glow */}
      <div
        className="absolute inset-0 rounded-[20%] bg-primary/20 blur-xl"
        aria-hidden
      />
      {/* outer ornate frame */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full text-primary"
        fill="none"
        stroke="currentColor"
        aria-hidden
      >
        {/* outer rounded square */}
        <rect x="3" y="3" width="94" height="94" rx="18" ry="18" strokeWidth="1.5" opacity="0.9" />
        {/* inner rounded square */}
        <rect x="9" y="9" width="82" height="82" rx="14" ry="14" strokeWidth="0.6" opacity="0.55" />
        {/* faint third frame */}
        <rect x="14" y="14" width="72" height="72" rx="10" ry="10" strokeWidth="0.4" opacity="0.3" />

        {/* corner brackets */}
        {[
          [6, 6, 14, 6, 6, 14],
          [94, 6, 86, 6, 94, 14],
          [6, 94, 14, 94, 6, 86],
          [94, 94, 86, 94, 94, 86],
        ].map(([x1, y1, x2, y2, x3, y3], i) => (
          <g key={i} strokeWidth="1.4">
            <line x1={x1} y1={y1} x2={x2} y2={y2} />
            <line x1={x1} y1={y1} x2={x3} y2={y3} />
          </g>
        ))}

        {/* tick marks on edges */}
        {Array.from({ length: 6 }).map((_, i) => {
          const t = 25 + i * 10;
          return (
            <g key={i} strokeWidth="0.5" opacity="0.6">
              <line x1={t} y1="3" x2={t} y2="6" />
              <line x1={t} y1="94" x2={t} y2="97" />
              <line x1="3" y1={t} x2="6" y2={t} />
              <line x1="94" y1={t} x2="97" y2={t} />
            </g>
          );
        })}

        {/* circuit decorations */}
        <g strokeWidth="0.5" opacity="0.4">
          <path d="M 14 50 L 22 50 L 22 56 L 28 56" />
          <path d="M 86 50 L 78 50 L 78 44 L 72 44" />
          <circle cx="22" cy="50" r="0.8" fill="currentColor" />
          <circle cx="78" cy="50" r="0.8" fill="currentColor" />
        </g>
      </svg>

      {/* centered icon */}
      <Icon
        className="relative text-primary drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]"
        strokeWidth={1.6}
        style={{ width: size * 0.45, height: size * 0.45 }}
      />
    </div>
  );
}
