import { createFileRoute } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { useLanguage } from "@/components/site/LanguageContext";
import cert9001 from "@/assets/cert-iso-9001.png";
import cert14001 from "@/assets/cert-iso-14001.png";
import cert45001 from "@/assets/cert-iso-45001.png";

export const Route = createFileRoute("/iso")({
  head: () => ({
    meta: [
      { title: "ISO Certifications — Struct International Qatar" },
      { name: "description", content: "Struct International Limited — ISO 9001 Quality, ISO 14001 Environmental, ISO 45001 Occupational Health & Safety." },
      { property: "og:title", content: "ISO Certified Engineering Consultants" },
      { property: "og:description", content: "Independently audited Integrated Management System: ISO 9001, ISO 14001, ISO 45001." },
    ],
  }),
  component: IsoPage,
});

const certs = [
  { code: "ISO 9001:2015", name: "Quality Management System", img: cert9001 },
  { code: "ISO 14001:2015", name: "Environmental Management System", img: cert14001 },
  { code: "ISO 45001:2018", name: "Occupational Health and Safety", img: cert45001 },
];

function IsoPage() {
  const { t } = useLanguage();
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// ISO")}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold text-foreground sm:text-6xl">
            {t("ISO certified")} <span className="text-primary">{t("engineering consultants")}</span>
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
            {t("Struct International Limited — ISO 9001, ISO 14001 and ISO 45001 certified.")}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {certs.map((c, i) => (
            <Reveal key={c.code} delay={i * 100}>
              <div className="glass-card hover-lift flex h-full flex-col rounded-xl p-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-primary/15 text-primary">
                  <Award className="h-6 w-6" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-primary">{c.code}</p>
                <h3 className="mt-1 text-base font-semibold text-foreground">{t(c.name)}</h3>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{t("Certified")}</p>
                <div className="mt-6 overflow-hidden rounded-lg border border-border bg-platinum p-3">
                  <img
                    src={c.img}
                    alt={`${c.code} certificate`}
                    loading="lazy"
                    className="mx-auto aspect-[3/4] w-full object-contain"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={250}>
          <div className="mt-12 rounded-xl border border-border bg-card p-8">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Integrated Management System")}</p>
            <h2 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
              {t("Struct International Limited — ISO 9001, ISO 14001, ISO 45001")}
            </h2>
            <p className="mt-3 max-w-3xl text-muted-foreground">
              {t("Our Quality, Environmental and Occupational Health & Safety management systems are independently audited and certified by IAS-accredited bodies.")}
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
