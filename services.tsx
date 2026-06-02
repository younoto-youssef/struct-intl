import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Building2, ClipboardCheck, Cpu, FileText, ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { ComplexIcon } from "@/components/site/ComplexIcon";
import {
  IconConcrete, IconSteelBeam, IconGeoPile, IconComposite,
  IconBimConcrete, IconBimSteel, IconBimComposite, IconBimRebar,
  IconPreConstruction, IconOngoing, IconPostConstruction,
} from "@/components/site/EngineeringIcons";
import { useLanguage } from "@/components/site/LanguageContext";
import designConcrete from "@/assets/services/design-concrete.jpg";
import designSteel from "@/assets/services/design-steel.jpg";
import designGeo from "@/assets/services/design-geo.jpg";
import designComposite from "@/assets/services/design-composite.jpg";
import bimConcrete from "@/assets/services/bim-concrete.jpg";
import bimSteel from "@/assets/services/bim-steel.jpg";
import bimComposite from "@/assets/services/bim-composite.jpg";
import bimRebar from "@/assets/services/bim-rebar.jpg";
import stagePre from "@/assets/services/stage-pre.jpg";
import stageOngoing from "@/assets/services/stage-ongoing.jpg";
import stagePost from "@/assets/services/stage-post.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Structural, Steel, Composite, Geotechnical — Struct International" },
      { name: "description", content: "Full structural engineering services: design, BIM modeling, supervision and project management across all construction stages." },
      { property: "og:title", content: "Engineering Services — Struct International" },
      { property: "og:description", content: "Design, modeling and construction-stage services delivered by a Grade A engineering consultancy in Qatar." },
    ],
  }),
  component: ServicesPage,
});

const designServices = [
  {
    icon: IconConcrete,
    code: "DESIGN / CONCRETE",
    title: "Reinforced Concrete Design",
    bullets: [
      "Value Engineering",
      "Tall & High-Rise",
      "Assessment",
      "Repair Works",
      "Wind & Seismic (Dynamic / Static)",
      "Liquid Tanks & Sub-Structures",
      "Precast & Post Tension",
      "Analysis, Design, Calculation, Drawings",
    ],
    image: designConcrete,
  },
  {
    icon: IconSteelBeam,
    code: "DESIGN / STEEL",
    title: "Steel Structure Design",
    bullets: [
      "Warehouses",
      "Multi-Story Buildings",
      "Wind Structures",
      "Industrial Plants",
      "Scaffolding & Tube Systems",
      "Facade (Steel & Aluminum)",
      "Connection Design",
      "Analysis, Design, Calculation, Drawings",
    ],
    image: designSteel,
  },
  {
    icon: IconGeoPile,
    code: "DESIGN / GEO-STR.",
    title: "Geo-Structures",
    bullets: [
      "Piping Racks & Foundations",
      "Crane & Equipment Bases",
      "Stations (Water / Sewerage)",
      "Tunnels",
      "Culvert Boxes",
      "Pile Systems",
      "Embedded Diaphragm Walls",
      "Analysis, Design, Calculation, Drawings",
    ],
    image: designGeo,
  },
  {
    icon: IconComposite,
    code: "DESIGN / COMPOSITE",
    title: "Composite Structures",
    bullets: [
      "Precast & Pre-tensioned",
      "Steel, RC & Post-tensioned",
      "Integrated Analysis with BIM",
      "Stadiums & Showrooms",
      "Sub & Superstructures",
      "Industrial & Commercial",
      "Analysis, Design, Calculation, Drawings",
    ],
    image: designComposite,
  },
];

const modelingServices = [
  {
    icon: IconBimConcrete,
    code: "MODELING / CONCRETE",
    title: "BIM Integrated Modeling — Concrete",
    bullets: [
      "3D BIM Modeling",
      "RC & Precast Expertise",
      "Pre & Post Tensioning",
      "Shop Drawings & Clash Detection",
      "Material List",
      "Shop | Fabric Drawings",
      "Reporting & Scheduling",
    ],
    image: bimConcrete,
  },
  {
    icon: IconBimSteel,
    code: "MODELING / STEEL",
    title: "BIM Integrated Modeling — Steel",
    bullets: [
      "3D BIM Modeling",
      "Shop Drawings",
      "Fabrication Drawings",
      "Material Lists",
      "CNC Machine Files",
      "Shop | Fabric Drawings",
      "Reporting & Scheduling",
    ],
    image: bimSteel,
  },
  {
    icon: IconBimComposite,
    code: "MODELING / COMPOSITE",
    title: "BIM Integrated Modeling — Composite",
    bullets: [
      "3D BIM Modeling",
      "Shop Drawings",
      "Fabrication Drawings",
      "Part & Assembly Drawings",
      "Material Lists",
      "Bolt & Weld Material Lists",
      "CNC Machine Files",
      "Shop | Fabric Drawings",
      "Reporting & Scheduling",
    ],
    image: bimComposite,
  },
  {
    icon: IconBimRebar,
    code: "MODELING / REBARS",
    title: "BIM Integrated Modeling — Rebars",
    bullets: [
      "3D BIM Modeling",
      "Clash Study Reports",
      "2D & 3D Rebar Detailing Drawings",
      "Bar Bending Schedules (BBS)",
      "Fabrication & Placing Drawings",
    ],
    image: bimRebar,
  },
];

const stages = [
  {
    icon: IconPreConstruction,
    title: "Pre-Construction Stage Services",
    image: stagePre,
    bullets: [
      "Initial Studies & Planning",
      "Geotechnical & Foundational Work",
      "Core Engineering Design & Permitting",
      "Building Information Modeling (BIM)",
      "Project Control & Optimization",
      "Sustainability Assessment",
      "Documentation",
    ],
  },
  {
    icon: IconOngoing,
    title: "Ongoing Construction Stage Services",
    image: stageOngoing,
    bullets: [
      "Construction Administration & Site Oversight",
      "Quality Control & Design Adaptation",
      "Progress Monitoring & Safety",
      "Documentation & Project Closeout",
    ],
  },
  {
    icon: IconPostConstruction,
    title: "Post-Construction Stage Services",
    image: stagePost,
    bullets: [
      "Warranty & Maintenance",
      "Structural Evaluation & Forensics",
      "Facility Support & Existing Building Assessment",
      "Code Compliance & Seismic Preparedness",
      "Heritage & Decommissioning",
    ],
  },
];

const portfolio = [
  {
    icon: Cpu, title: "Materials",
    items: [
      "R.C", "Steel", "Precast", "Post-Tension", "Pre-Tension | Prestressed",
      "Steel Hot Rolled, PEB", "Steel Cold Formed", "Aluminum & Others",
    ],
  },
  {
    icon: Building2, title: "Structures",
    items: ["RC Buildings", "Steel Buildings", "Composite Buildings", "Infrastructures", "Super | Sub Structures"],
  },
  {
    icon: FileText, title: "Drawings",
    items: ["IFC Drawings", "Shop Drawings", "Fabrication Drawings", "Erection Drawings", "Rebar Detailing Drawings"],
  },
  {
    icon: ClipboardCheck, title: "Reports",
    items: [
      "Analysis & Design Reports", "Assessment Works Report", "Repairing Works Reports",
      "Clash Studies", "Schedules", "Material Lists", "BBS (Bar Bending Schedules)", "CNC Machine Files",
    ],
  },
];

function ServicesPage() {
  const { t } = useLanguage();
  const [activeDesign, setActiveDesign] = useState(0);
  const [activeModel, setActiveModel] = useState(0);
  const curDesign = designServices[activeDesign];
  const curModel = modelingServices[activeModel];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Services")}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold text-foreground sm:text-6xl">
            {t("Design. Model. Supervise.")} <span className="text-primary">{t("End-to-end.")}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            {t("Civil | Structural Engineering Consultancy — from sub-grade foundations to long-span steel roofs, delivered through BIM-integrated workflows.")}
          </p>
        </div>
      </section>

      {/* DESIGN TABS */}
      <section className="border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// 01 — Design")}</p>
            <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-5xl">{t("Structural Design Services")}</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">{t("Analysis, Design, Calculation, Drawings — across concrete, steel, geo-structures and composite systems.")}</p>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[280px_1fr]">
            <div className="flex flex-row gap-2 overflow-x-auto lg:flex-col">
              {designServices.map((s, i) => (
                <button
                  key={s.title}
                  onClick={() => setActiveDesign(i)}
                  className={`group flex min-w-[220px] items-center gap-3 rounded-lg border p-4 text-left transition-all lg:min-w-0 ${
                    activeDesign === i ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/50"
                  }`}
                >
                  <s.icon className={`h-5 w-5 flex-shrink-0 ${activeDesign === i ? "text-primary" : "text-muted-foreground"}`} />
                  <span className={`text-sm font-medium ${activeDesign === i ? "text-foreground" : "text-muted-foreground"}`}>{t(s.title)}</span>
                </button>
              ))}
            </div>

            <div key={activeDesign} className="glass-card rounded-xl p-8 lg:p-10" style={{ animation: "fadeIn 400ms ease" }}>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t(curDesign.code)}</p>
              <h3 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">{t(curDesign.title)}</h3>
              <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
                <img src={curDesign.image} alt={t(curDesign.title)} loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full rounded-lg border border-border object-cover" />
                <ul className="grid gap-2.5">
                  {curDesign.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 rounded-md border border-border bg-background/40 p-3 text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                      <span className="text-foreground">{t(b)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODELING TABS */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// 02 — Modeling")}</p>
            <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-5xl">{t("BIM Integrated Modeling")}</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">{t("Shop | Fabric Drawings. Reporting & Scheduling. 100% BIM-native delivery.")}</p>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[280px_1fr]">
            <div className="flex flex-row gap-2 overflow-x-auto lg:flex-col">
              {modelingServices.map((s, i) => (
                <button
                  key={s.title}
                  onClick={() => setActiveModel(i)}
                  className={`group flex min-w-[220px] items-center gap-3 rounded-lg border p-4 text-left transition-all lg:min-w-0 ${
                    activeModel === i ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/50"
                  }`}
                >
                  <s.icon className={`h-5 w-5 flex-shrink-0 ${activeModel === i ? "text-primary" : "text-muted-foreground"}`} />
                  <span className={`text-sm font-medium ${activeModel === i ? "text-foreground" : "text-muted-foreground"}`}>{t(s.title)}</span>
                </button>
              ))}
            </div>

            <div key={activeModel} className="glass-card rounded-xl p-8 lg:p-10" style={{ animation: "fadeIn 400ms ease" }}>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t(curModel.code)}</p>
              <h3 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">{t(curModel.title)}</h3>
              <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
                <img src={curModel.image} alt={t(curModel.title)} loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full rounded-lg border border-border object-cover" />
                <ul className="grid gap-2.5">
                  {curModel.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 rounded-md border border-border bg-background/40 p-3 text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                      <span className="text-foreground">{t(b)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONSTRUCTION STAGES */}
      <section className="border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// 03 — P.M Supervision Construction")}</p>
            <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-5xl">{t("Across every construction stage.")}</h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {stages.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="glass-card hover-lift flex h-full flex-col rounded-xl p-7">
                  <ComplexIcon icon={s.icon} size={88} />
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{t(s.title)}</h3>
                  <ul className="mt-4 space-y-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        <span>{t(b)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <img src={s.image} alt={t(s.title)} loading="lazy" width={1024} height={576} className="aspect-video w-full rounded-lg border border-border object-cover" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO MATRIX */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// 04 — Portfolio Matrix")}</p>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-5xl">{t("Materials, structures, drawings & reports.")}</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="glass-card hover-lift h-full rounded-lg p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/15 text-primary">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{t(p.title)}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {p.items.map((it) => (
                    <li key={it}>• {t(it)}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }`}</style>
    </>
  );
}
