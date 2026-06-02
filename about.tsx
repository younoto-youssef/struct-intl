import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Globe2, Award, Layers3 } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { useLanguage } from "@/components/site/LanguageContext";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Struct International | Grade A Engineering Consultancy in Qatar" },
      { name: "description", content: "Struct International is a Grade A engineering consultancy in Qatar with 25+ years of regional experience, 4M+ sqm designed and fluency in 52+ international codes." },
      { property: "og:title", content: "About Struct International — Who We Are" },
      { property: "og:description", content: "Grade A engineering consultancy in Qatar. Experts in high-rise, complex structures, steel & RC design, and geotechnical engineering." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: Globe2,
      title: "Extensive Regional Experience",
      body: "Our team boasts over 25 years of combined experience working on projects in Qatar, the wider GCC region and Türkiye, including extensive involvement in supervision and construction management for projects exceeding 100 billion Qatari Riyals.",
    },
    {
      icon: Award,
      title: "Proven Track Record",
      body: "Our staff has a proven track record of success, having designed over 4 million square meters of structures throughout their careers.",
    },
    {
      icon: Layers3,
      title: "Technical Expertise",
      body: "We house experts in high-rise buildings, complex structures, steel and reinforced concrete design, and geotechnical engineering, and are fluent in over 52 international codes with in-depth QCS philosophy.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border bg-card/30">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-primary">{t("// Who We Are")}</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-5 max-w-4xl text-balance text-4xl font-bold leading-[1.05] text-foreground sm:text-6xl">
              {t("A Grade A engineering consultancy")} <span className="text-primary">{t("built on experience.")}</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
              {t("Struct International is pleased to introduce itself as a Grade A engineering consultancy firm in Qatar. With a team that brings a wealth of experience to the table.")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* OUR STAFF */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Our Staff")}</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold text-foreground sm:text-5xl">{t("Decades of engineering, distilled into every drawing.")}</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="glass-card hover-lift h-full rounded-lg p-7">
                <p.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-5 text-lg font-semibold text-foreground">{t(p.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(p.body)}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-12 rounded-xl border border-border bg-card p-8 sm:p-10">
            <p className="text-base leading-relaxed text-foreground sm:text-lg">
              {t("We are confident that our team's experience and expertise will allow us to provide our clients in Qatar with exceptional engineering consultancy services. We look forward to partnering with you on your next project.")}
            </p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md gradient-amber px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors">
              {t("Partner with us")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
