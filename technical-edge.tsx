import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Code2, Layers3, Boxes, CheckCircle2 } from "lucide-react";
import bimImg from "@/assets/bim-showcase.jpg";
import { Reveal } from "@/components/site/Reveal";
import { AnimatedNumber } from "@/components/site/AnimatedNumber";
import { useLanguage } from "@/components/site/LanguageContext";

export const Route = createFileRoute("/technical-edge")({
  head: () => ({
    meta: [
      { title: "The Technical Edge | Codes, BIM & Engineering Stack" },
      { name: "description", content: "52+ international design codes, 100+ loading codes, ACI · Eurocodes · ASCE · BS · QCS native fluency, and 100% BIM-driven delivery." },
      { property: "og:title", content: "Technical Edge — Codes & BIM Showcase" },
      { property: "og:description", content: "Inside our compliance engine and BIM workflow." },
    ],
  }),
  component: TechPage,
});

const codeGroups = [
  { family: "ACI (American Concrete Institute)", items: ["ACI 318", "ACI 350", "ACI 543", "ACI 224"] },
  { family: "Eurocodes", items: ["EN 1990", "EN 1991", "EN 1992", "EN 1993", "EN 1994", "EN 1997", "EN 1998"] },
  { family: "ASCE / AISC (USA)", items: ["ASCE 7", "AISC 360", "AISC 341", "ASCE 41"] },
  { family: "British Standards", items: ["BS 5950", "BS 8110", "BS EN 1990", "BS 6399"] },
  { family: "QCS — Qatar Construction Specifications", items: ["QCS 2014 — Sections 1–28", "Ashghal QHSE", "QCDD Fire Code"] },
  { family: "Loading & Seismic", items: ["UBC 97", "IBC 2018/2021", "SBC 301", "NBC 2020"] },
];

const bimItems = [
  { q: "What LOD do you deliver at?", a: "We model structural elements to LOD 350–400 by default, supporting fabrication and constructability validation. LOD 500 as-built models are delivered on supervised projects." },
  { q: "Which platforms do you use?", a: "Autodesk Revit + Robot Structural Analysis, ETABS, SAP2000, SAFE, Tekla Structures, Navisworks for federated coordination, and BIM 360 / ACC for common data environments." },
  { q: "How does BIM reduce risk?", a: "Federated models surface clashes before site, quantities trace back to a single source of truth, and parametric updates propagate across drawings — collapsing rework cycles." },
  { q: "Do you support digital twins?", a: "Yes. We hand over coordinated as-built models with embedded asset metadata, ready for facility-management integration." },
];

function TechPage() {
  const { t } = useLanguage();
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// The Technical Edge")}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold text-foreground sm:text-6xl">{t("Codes mastered. Models federated. Risk reduced.")}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("Compliance and technology are not add-ons — they are the chassis of our practice.")}</p>
        </div>
      </section>

      <section className="border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// 01 — Compliance Engine")}</p>
              <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-5xl">{t("Fluent in ")}<span className="text-primary"><AnimatedNumber value={52} suffix="+" /></span>{t(" design codes & ")}<span className="text-primary"><AnimatedNumber value={100} suffix="+" /></span>{t(" loading codes.")}</h2>
              <p className="mt-5 text-muted-foreground">{t("From the Qatar Construction Specifications to the latest Eurocode amendments — our engineers map every project to the right code family from day one.")}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["ACI","Eurocodes","ASCE","AISC","BS","QCS","SBC","IBC","NBC"].map((tag) => (
                  <span key={tag} className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-primary">{tag}</span>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {codeGroups.map((g, i) => (
                <Reveal key={g.family} delay={i * 60}>
                  <div className="glass-card hover-lift h-full rounded-lg p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">{t("Code Family")}</p>
                    <h3 className="mt-2 text-base font-semibold text-foreground">{t(g.family)}</h3>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {g.items.map((it) => (
                        <li key={it} className="rounded border border-border bg-background/50 px-2 py-1 font-mono text-[11px] text-muted-foreground">{t(it)}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-primary/15 blur-3xl" />
              <img src={bimImg} alt="BIM model overlaid on tower" className="relative rounded-xl border border-border" loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// 02 — BIM Showcase")}</p>
              <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-5xl">{t("100% BIM. Every project. Every discipline.")}</h2>
              <p className="mt-5 text-muted-foreground">{t("From LOD 200 schematic models through to LOD 400 fabrication-ready and LOD 500 as-built — coordinated against architecture, MEP and civil.")}</p>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[{ icon: Code2, label: "Parametric" }, { icon: Layers3, label: "Federated" }, { icon: Boxes, label: "Quantified" }].map((b) => (
                  <div key={b.label} className="rounded-md border border-border bg-card p-4 text-center">
                    <b.icon className="mx-auto h-5 w-5 text-primary" />
                    <p className="mt-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">{t(b.label)}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 mx-auto max-w-3xl">
          <h3 className="text-2xl font-bold text-foreground">{t("BIM, in detail")}</h3>
          <div className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
            {bimItems.map((item, i) => <AccordionItem key={i} {...item} />)}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// 03 — Workflow")}</p>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">{t("From brief to handover.")}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-5">
            {[
              { n: "01", t: "Brief & Feasibility" },
              { n: "02", t: "Code & Loading Setup" },
              { n: "03", t: "Analysis & Design" },
              { n: "04", t: "BIM Coordination" },
              { n: "05", t: "Supervision & Handover" },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 70}>
                <div className="rounded-lg border border-border bg-background p-5">
                  <p className="font-mono text-xs text-primary">{s.n}</p>
                  <p className="mt-3 text-sm font-semibold text-foreground">{t(s.t)}</p>
                  <CheckCircle2 className="mt-4 h-4 w-4 text-primary" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function AccordionItem({ q, a }: { q: string; a: string }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between px-5 py-4 text-left">
        <span className="text-sm font-semibold text-foreground">{t(q)}</span>
        <ChevronDown className={`h-4 w-4 text-primary transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`grid overflow-hidden transition-all ${open ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0 overflow-hidden">
          <p className="px-5 text-sm text-muted-foreground">{t(a)}</p>
        </div>
      </div>
    </div>
  );
}
