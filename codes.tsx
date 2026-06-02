import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Globe2, ScrollText } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { useLanguage } from "@/components/site/LanguageContext";
import codesChart from "@/assets/imgdownloader-44ebcb35.png";

export const Route = createFileRoute("/codes")({
  head: () => ({
    meta: [
      { title: "Structural Design and Loading Codes & Standards | Struct International" },
      { name: "description", content: "52+ international design and loading codes mastered — ACI, ASCE, Eurocodes, BS, AISC, QCS and more." },
      { property: "og:title", content: "Codes & Standards — Struct International" },
      { property: "og:description", content: "International structural design and loading codes mastered by Struct International." },
    ],
  }),
  component: CodesPage,
});

function CodesPage() {
  const { t } = useLanguage();
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Codes & Standards")}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold text-foreground sm:text-6xl">
            {t("Structural Design and Loading Codes")} <span className="text-primary">{t("& Standards")}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            {t("Fluent in over 52 international design and loading codes, with in-depth QCS philosophy for Qatar projects.")}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl bg-primary/15 blur-2xl" aria-hidden />
              <img
                src={codesChart}
                alt={t("52 international design and loading codes mastered by Struct International")}
                loading="lazy"
                className="relative w-full rounded-2xl border border-border bg-platinum p-6 shadow-2xl"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid gap-5">
              {[
                { icon: BookOpen, t: "Concrete & RC", d: "ACI 318, BS 8110, EC2, QCS 2014 — across slabs, walls, deep elements and prestressed systems." },
                { icon: Globe2, t: "Loading Codes", d: "ASCE 7, EN 1991, BS 6399, IBC and regional supplements for wind, seismic, snow and live loads." },
                { icon: ScrollText, t: "Steel & Composite", d: "AISC 360, EN 1993, EN 1994, BS 5950 — hot-rolled, cold-formed, PEB and composite frames." },
              ].map((b) => (
                <div key={b.t} className="glass-card hover-lift rounded-lg p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/15 text-primary">
                    <b.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{t(b.t)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t(b.d)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
