/**
 * Engineering-specific iconography. Each icon is a detailed monochrome SVG
 * built around the concept it represents (rebar grids, I-beams, soil strata,
 * BIM wireframes, cranes, etc.) instead of generic Lucide glyphs.
 *
 * All icons accept the same lucide-compatible props so they can be dropped
 * directly into <ComplexIcon icon={...} /> or used standalone.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const base = (p: IconProps) => ({
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 64 64",
  width: p.size ?? 24,
  height: p.size ?? 24,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...p,
});

/* ---------- DESIGN ---------- */

// Reinforced concrete: poured wall section with a visible rebar mat + aggregate flecks.
export const IconConcrete = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="6" y="10" width="52" height="44" rx="2" />
    {/* aggregate */}
    <circle cx="14" cy="18" r="1" fill="currentColor" />
    <circle cx="24" cy="22" r="1.2" fill="currentColor" />
    <circle cx="40" cy="16" r="1" fill="currentColor" />
    <circle cx="50" cy="24" r="1.2" fill="currentColor" />
    <circle cx="18" cy="42" r="1" fill="currentColor" />
    <circle cx="36" cy="46" r="1.2" fill="currentColor" />
    <circle cx="48" cy="40" r="1" fill="currentColor" />
    {/* rebar mat */}
    <path d="M10 26h44M10 36h44M10 46h44" strokeDasharray="0" />
    <path d="M18 14v46M30 14v46M42 14v46M54 14v46" opacity="0.7" />
    {/* tie hooks at intersections */}
    <circle cx="18" cy="26" r="1.2" fill="currentColor" />
    <circle cx="42" cy="36" r="1.2" fill="currentColor" />
    <circle cx="30" cy="46" r="1.2" fill="currentColor" />
  </svg>
);

// Steel: I-beam cross-section with bolted connection plate + gusset.
export const IconSteelBeam = (p: IconProps) => (
  <svg {...base(p)}>
    {/* I-beam */}
    <path d="M14 12h36M14 16h36M22 16v32M42 16v32M14 48h36M14 52h36" />
    {/* connection plate */}
    <rect x="20" y="26" width="24" height="12" rx="0.5" />
    {/* bolts */}
    <circle cx="26" cy="30" r="1.3" />
    <circle cx="38" cy="30" r="1.3" />
    <circle cx="26" cy="34" r="1.3" />
    <circle cx="38" cy="34" r="1.3" />
    {/* gusset diagonal */}
    <path d="M8 8l10 10M56 56L46 46" />
  </svg>
);

// Geo: soil strata + bored pile + retaining wall with tieback.
export const IconGeoPile = (p: IconProps) => (
  <svg {...base(p)}>
    {/* ground line */}
    <path d="M2 18h60" />
    {/* strata */}
    <path d="M2 28h60M2 38h60M2 48h60" opacity="0.6" />
    {/* fill texture */}
    <path d="M6 23l3-2M16 23l3-2M26 23l3-2M36 23l3-2M46 23l3-2M56 23l3-2" opacity="0.5" />
    <path d="M6 43l3-2M16 43l3-2M26 43l3-2M36 43l3-2M46 43l3-2M56 43l3-2" opacity="0.5" />
    {/* retaining wall left */}
    <rect x="10" y="18" width="3" height="36" />
    {/* tieback */}
    <path d="M13 26l14 8" />
    <circle cx="27" cy="34" r="1.4" />
    {/* bored pile right */}
    <path d="M44 18v40" />
    <path d="M50 18v40" />
    <path d="M44 58h6" />
    {/* pile cap */}
    <rect x="40" y="14" width="14" height="4" />
  </svg>
);

// Composite: half steel / half concrete section with shear studs + decking.
export const IconComposite = (p: IconProps) => (
  <svg {...base(p)}>
    {/* concrete slab */}
    <rect x="6" y="10" width="52" height="14" rx="1" />
    {/* aggregate */}
    <circle cx="14" cy="16" r="1" fill="currentColor" />
    <circle cx="26" cy="18" r="1" fill="currentColor" />
    <circle cx="40" cy="14" r="1" fill="currentColor" />
    <circle cx="50" cy="18" r="1" fill="currentColor" />
    {/* metal decking ribs */}
    <path d="M6 24l4 4h4l4-4h4l4 4h4l4-4h4l4 4h4l4-4h4" />
    {/* shear studs */}
    <path d="M16 24v-4M30 24v-4M44 24v-4" />
    <circle cx="16" cy="19" r="1.2" fill="currentColor" />
    <circle cx="30" cy="19" r="1.2" fill="currentColor" />
    <circle cx="44" cy="19" r="1.2" fill="currentColor" />
    {/* steel I-beam below */}
    <path d="M18 36h28M22 36v14M42 36v14M18 50h28" />
  </svg>
);

/* ---------- BIM MODELING ---------- */

// BIM wireframe cube with rebar lines inside + measurement.
export const IconBimConcrete = (p: IconProps) => (
  <svg {...base(p)}>
    {/* iso cube */}
    <path d="M10 22l22-12 22 12-22 12z" />
    <path d="M10 22v22l22 12 22-12V22" />
    <path d="M32 34v22" />
    {/* rebar grid on top face */}
    <path d="M16 25l16-8M22 28l16-8M28 31l16-8M38 17l-16 8" opacity="0.65" strokeDasharray="1.5 1.5" />
    {/* dimension tick */}
    <path d="M10 50l-4-2 4-2M54 50l4-2-4-2M10 48h44" opacity="0.7" />
  </svg>
);

// BIM steel: wireframe portal frame with truss + grid lines.
export const IconBimSteel = (p: IconProps) => (
  <svg {...base(p)}>
    {/* portal frame */}
    <path d="M8 50V20l24-12 24 12v30" />
    {/* truss diagonals */}
    <path d="M8 20l8 6 8-6 8 6 8-6 8 6 8-6" opacity="0.8" />
    <path d="M8 50h48" />
    {/* columns */}
    <path d="M16 50V28M32 50V20M48 50V28" opacity="0.6" />
    {/* connection nodes */}
    <circle cx="16" cy="28" r="1.4" fill="currentColor" />
    <circle cx="32" cy="20" r="1.4" fill="currentColor" />
    <circle cx="48" cy="28" r="1.4" fill="currentColor" />
    {/* grid baseline */}
    <path d="M4 56h56" opacity="0.4" strokeDasharray="2 2" />
  </svg>
);

// BIM composite: wireframe layered slab + frame.
export const IconBimComposite = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M10 18l22-10 22 10-22 10z" />
    <path d="M10 28l22-10 22 10-22 10z" opacity="0.7" />
    <path d="M10 38l22-10 22 10-22 10z" opacity="0.5" />
    <path d="M10 18v30l22 10 22-10V18" />
    <path d="M32 28v30" opacity="0.6" />
    {/* internal trace */}
    <path d="M16 24l32 12M48 24l-32 12" opacity="0.5" strokeDasharray="1.5 1.5" />
  </svg>
);

// BIM rebar: dense rebar cage with stirrups.
export const IconBimRebar = (p: IconProps) => (
  <svg {...base(p)}>
    {/* 8 longitudinal bars in a column */}
    <path d="M14 6v52M22 6v52M30 6v52M38 6v52M46 6v52M54 6v52" />
    {/* stirrups */}
    <rect x="11" y="12" width="46" height="6" rx="1" />
    <rect x="11" y="22" width="46" height="6" rx="1" />
    <rect x="11" y="32" width="46" height="6" rx="1" />
    <rect x="11" y="42" width="46" height="6" rx="1" />
    {/* hook ties */}
    <path d="M11 12l-3-3M57 18l3 3M11 42l-3 3M57 48l3-3" opacity="0.7" />
  </svg>
);

/* ---------- CONSTRUCTION STAGES ---------- */

// Pre-construction: rolled blueprint + compass / dividers.
export const IconPreConstruction = (p: IconProps) => (
  <svg {...base(p)}>
    {/* blueprint */}
    <rect x="6" y="14" width="38" height="36" rx="2" />
    <path d="M10 22h30M10 28h30M10 34h22M10 40h26M10 46h18" opacity="0.6" />
    {/* rolled edge */}
    <path d="M44 14c4 0 4 36 0 36" />
    <path d="M44 14v36" />
    {/* dividers / compass overlay */}
    <path d="M52 8l-8 18 8 18" />
    <circle cx="52" cy="8" r="2" />
    <path d="M52 8l4 14" />
  </svg>
);

// Ongoing: tower crane + steel framed building under construction.
export const IconOngoing = (p: IconProps) => (
  <svg {...base(p)}>
    {/* crane mast */}
    <path d="M14 56V10" />
    <path d="M10 56h8" />
    {/* mast lacing */}
    <path d="M10 14h8M10 22h8M10 30h8M10 38h8M10 46h8" opacity="0.6" />
    <path d="M10 14l8 8M18 14l-8 8M10 30l8 8M18 30l-8 8" opacity="0.5" />
    {/* jib */}
    <path d="M14 10h40" />
    <path d="M14 6l8 4M18 6l-4 4M22 10l-2-4 8 4M30 10l-2-4 8 4M38 10l-2-4 8 4M46 10l-2-4 8 4" opacity="0.6" />
    {/* hook cable + hook */}
    <path d="M44 10v14" />
    <rect x="42" y="24" width="4" height="4" />
    {/* building skeleton being built */}
    <path d="M28 56V36h22v20" />
    <path d="M28 44h22M28 52h22M39 36v20" opacity="0.6" />
  </svg>
);

// Post-construction: finished building + maintenance wrench + check seal.
export const IconPostConstruction = (p: IconProps) => (
  <svg {...base(p)}>
    {/* finished tower */}
    <rect x="14" y="10" width="28" height="46" rx="1" />
    <path d="M18 16h4v4h-4zM26 16h4v4h-4zM34 16h4v4h-4zM18 24h4v4h-4zM26 24h4v4h-4zM34 24h4v4h-4zM18 32h4v4h-4zM26 32h4v4h-4zM34 32h4v4h-4zM18 40h4v4h-4zM26 40h4v4h-4zM34 40h4v4h-4z" opacity="0.7" />
    {/* certified seal */}
    <circle cx="50" cy="14" r="6" />
    <path d="M47 14l2 2 4-4" />
    {/* wrench */}
    <path d="M44 48l8 8" />
    <path d="M52 56l4-4 -2-2 4-4-4-4-4 4-2-2-4 4" />
  </svg>
);
