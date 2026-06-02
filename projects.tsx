import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MapPin, Ruler, FileCode2, Layers } from "lucide-react";
import towerImg from "@/assets/project-tower.jpg";
import residentialImg from "@/assets/project-residential.jpg";
import industrialImg from "@/assets/project-industrial.jpg";
import { Reveal } from "@/components/site/Reveal";
import { useLanguage } from "@/components/site/LanguageContext";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects | High-Rise, Mixed-Use & Industrial Portfolio" },
      { name: "description", content: "Filterable portfolio of high-rise commercial towers, mixed-use developments and industrial facilities engineered by Struct International." },
      { property: "og:title", content: "Projects — Struct International" },
      { property: "og:description", content: "Wind & seismic resilient towers, composite frames, long-span warehouses." },
      { property: "og:image", content: towerImg },
    ],
  }),
  component: ProjectsPage,
});

type Category = "All" | "High-Rise" | "Mixed-Use" | "Industrial";

type Project = {
  title: string; location: string; image: string; category: Exclude<Category, "All">;
  code: string; area: string; type: string; year: number; summary: string;
};

const projects: Project[] = [
  { title: "Lusail Pinnacle Tower", location: "Lusail, Qatar", image: towerImg, category: "High-Rise", code: "ACI 318 + ASCE 7", area: "186,000 sqm", type: "Post-Tensioned Concrete", year: 2024, summary: "52-storey Grade-A commercial tower with outrigger lateral system, wind-tunnel validated." },
  { title: "Al Emadi Mixed-Use Complex", location: "C Ring Road, Doha", image: residentialImg, category: "Mixed-Use", code: "QCS 2014 + EC2", area: "94,500 sqm", type: "Composite Steel-Concrete", year: 2023, summary: "Two residential towers on a 4-level retail podium with shared post-tensioned transfer slab." },
  { title: "Industrial Logistics Hub", location: "Ras Laffan, Qatar", image: industrialImg, category: "Industrial", code: "AISC 360 + EC3", area: "62,000 sqm", type: "Long-Span Structural Steel", year: 2024, summary: "60 m clear-span tapered portal frames with composite mezzanine and crane-rated runways." },
  { title: "West Bay Corporate Tower", location: "West Bay, Doha", image: towerImg, category: "High-Rise", code: "ACI 318 + UBC 97", area: "128,000 sqm", type: "RC Core + Outrigger", year: 2022, summary: "Seismic-resilient core-wall design with belt-truss outriggers at mid- and roof-level." },
  { title: "Pearl Residences Phase II", location: "The Pearl, Doha", image: residentialImg, category: "Mixed-Use", code: "EC2 + QCS", area: "210,000 sqm", type: "Post-Tensioned Concrete", year: 2023, summary: "Twin residential towers with PT flat-slab system optimizing slab depths to 220 mm." },
  { title: "Heavy Industries Workshop", location: "Mesaieed, Qatar", image: industrialImg, category: "Industrial", code: "AISC 360 + ASCE 7", area: "48,000 sqm", type: "Steel Truss / Composite", year: 2024, summary: "Pre-engineered long-span steel workshop with 50-ton overhead cranes and composite floors." },
];

const filters: Category[] = ["All", "High-Rise", "Mixed-Use", "Industrial"];

function ProjectsPage() {
  const { t } = useLanguage();
  const [active, setActive] = useState<Category>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const list = useMemo(() => active === "All" ? projects : projects.filter((p) => p.category === active), [active]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Projects")}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold text-foreground sm:text-6xl">{t("Engineered work, by typology.")}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("Each project below carries a technical spec sheet — codes used, total area, and the engineering system selected.")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                active === f ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {t(f)}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.title} delay={i * 60}>
              <button onClick={() => setSelected(p)} className="group block w-full text-left">
                <div className="hover-lift overflow-hidden rounded-xl border border-border bg-card">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-background/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary backdrop-blur">{t(p.category)}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-foreground">{t(p.title)}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" />{t(p.location)}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      <Spec icon={<FileCode2 className="h-3 w-3" />} text={p.code} />
                      <Spec icon={<Ruler className="h-3 w-3" />} text={p.area} />
                    </div>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {selected && <ProjectModal p={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

function Spec({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded border border-border bg-background px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
      {icon}{text}
    </span>
  );
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const { t } = useLanguage();
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-background/80 p-0 backdrop-blur sm:items-center sm:p-6" onClick={onClose}>
      <div className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-t-2xl border border-border bg-card sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute right-4 top-4 z-10 rounded-full bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur hover:bg-background">{t("Close ✕")}</button>
        <div className="grid lg:grid-cols-[1.4fr_1fr]">
          <img src={p.image} alt={p.title} className="h-72 w-full object-cover lg:h-full" />
          <div className="p-8">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t(p.category)} · {p.year}</p>
            <h3 className="mt-2 text-2xl font-bold text-foreground">{t(p.title)}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{t(p.location)}</p>
            <p className="mt-5 text-sm text-muted-foreground">{t(p.summary)}</p>
            <div className="mt-6 rounded-lg border border-border bg-background p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">{t("Technical Spec Sheet")}</p>
              <dl className="mt-4 space-y-3 text-sm">
                <Row icon={<FileCode2 className="h-4 w-4" />} k={t("Code Used")} v={p.code} />
                <Row icon={<Ruler className="h-4 w-4" />} k={t("Total Area")} v={p.area} />
                <Row icon={<Layers className="h-4 w-4" />} k={t("Engineering Type")} v={p.type} />
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ icon, k, v }: { icon: React.ReactNode; k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border pb-3 last:border-0 last:pb-0">
      <dt className="flex items-center gap-2 text-muted-foreground"><span className="text-primary">{icon}</span>{k}</dt>
      <dd className="text-right font-mono text-xs text-foreground">{v}</dd>
    </div>
  );
}
