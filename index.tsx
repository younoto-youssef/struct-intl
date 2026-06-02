import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Building2, Layers, Cpu, CheckCircle2, Eye, Target, Compass, Users, Zap, BadgeCheck, Wallet, Cog, LifeBuoy, ListChecks } from "lucide-react";
import helmiImg from "@/assets/team/helmi.png";
import salahImg from "@/assets/team/salah.png";
import amroImg from "@/assets/team/amro.png";
import sheminaImg from "@/assets/team/shemina.png";
import walaaImg from "@/assets/team/walaa.png";
import israaImg from "@/assets/team/israa.png";
import ayishaImg from "@/assets/team/ayisha.png";
import lobnaImg from "@/assets/team/lobna.png";
import heroImg from "@/assets/hero-skyscraper.jpg";
import trustedBy from "@/assets/trusted-by.png";
import bimImg from "@/assets/bim-showcase.jpg";
import { AnimatedNumber } from "@/components/site/AnimatedNumber";
import { Reveal } from "@/components/site/Reveal";
import { ComplexIcon } from "@/components/site/ComplexIcon";
import { useLanguage } from "@/components/site/LanguageContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Struct International | Grade A Structural Engineering — Qatar & GCC" },
      { name: "description", content: "Premier Grade A structural engineering consultancy. 25+ years, 100B+ QAR supervised, 4M+ sqm designed, 52+ international codes." },
      { property: "og:title", content: "Struct International — Building Confidence, Anywhere." },
      { property: "og:description", content: "World-class, code-compliant structural design across Qatar, the GCC and Türkiye." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

const stats = [
  { value: 25, suffix: "+ Years", label: "Combined regional experience" },
  { value: 100, suffix: "B+ QAR", label: "Value of projects supervised" },
  { value: 4, suffix: "M+ Sqm", label: "Designed globally" },
  { value: 52, suffix: "+", label: "International codes mastered" },
];

const expertise = [
  { icon: Building2, title: "Structural Design", desc: "From concept validation through to construction drafting." },
  { icon: Layers, title: "Composite & Steel", desc: "Long-span systems and optimized load pathways." },
  { icon: Cpu, title: "100% BIM-Native", desc: "Coordinated, clash-free, material-optimized delivery." },
  { icon: ShieldCheck, title: "Code Compliance", desc: "ACI, Eurocodes, ASCE, BS, QCS — natively fluent." },
];

const philosophy = [
  { icon: Eye, title: "VISION", subtitle: "Building a Sustainable Future.", body: "To revolutionize construction in Qatar through innovative structural engineering and collaboration. We strive to be a global leader, renowned for excellence, reliability, and sustainable practices. Our ultimate goal is to create safe, efficient, and beautiful structures that elevate lives." },
  { icon: Target, title: "MISSION", subtitle: "Exceptional Service.", body: "To deliver innovative and high-quality engineering solutions for our clients. We leverage cutting-edge technology and our deep expertise to exceed expectations. Our commitment to safety, efficiency, and sustainability is paramount in every project." },
  { icon: Compass, title: "GOALS", subtitle: "Building a Better Future, Together.", body: "To be the trusted engineering partner in Qatar, empowering our clients to achieve their project goals and build a more sustainable future for their communities." },
];

const whyChoose = [
  { icon: Users, text: "Highly Qualified Expert team of experienced professionals." },
  { icon: Zap, text: "Prompt and Efficient Service delivery." },
  { icon: BadgeCheck, text: "Comprehensive Coverage of over 52 design codes." },
  { icon: Layers, text: "Extensive Service Range to meet diverse project needs." },
  { icon: ShieldCheck, text: "Commitment to delivering high-quality and accurate solutions." },
  { icon: Wallet, text: "Competitive Pricing for our expert services." },
  { icon: Cpu, text: "Cutting-Edge Technology utilization." },
  { icon: Cog, text: "Global Reach and Extensive Experience in diverse projects." },
  { icon: ListChecks, text: "Multiple Solution Options tailored to project requirements." },
  { icon: LifeBuoy, text: "Ongoing Support even after project completion." },
];

const leadership = [
  { img: helmiImg, name: "MOH. HELMI", role: "G.M | Civil Engineer", meta: "Chief Civil Engineer (+30 Years), Qatar", note: "Providing Strategic Direction for Civil Engineering Projects" },
  { img: salahImg, name: "MOH. SALAH", role: "C.E.O | Structural Engineer", meta: "Prin. Structural Consultant (+25 Years), GCC", note: "Trusted Seismic & Structural Design Consultant Engineer" },
  { img: amroImg, name: "AMRO FAWZI", role: "O.M | Civil Engineer", meta: "Lead Civil Engineer (+20 Years), GCC", note: "Pioneering Advanced Solutions in Civil Engineering Construction" },
];

const teamMembers = [
  { img: sheminaImg, name: "Shemina M. Raffi", role: "Structural Design Engineer", creds: "BSc, MSc" },
  { img: walaaImg, name: "Walaa Ibrahim", role: "Engineering Business Developer", creds: "BSc, MSc" },
  { img: israaImg, name: "Israa Ireqat", role: "Business Development Lead Engineer", creds: "BSc" },
  { img: ayishaImg, name: "Ayisha Sana Abdul Salam", role: "Structural Design Engineer", creds: "BSc, MSc | M.ASCE" },
  { img: lobnaImg, name: "Lobna Seyam", role: "Structural Design Engineer", creds: "BSc" },
];

function HomePage() {
  const { t } = useLanguage();
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroImg} alt="" className="h-full w-full object-cover opacity-50" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
          <div className="absolute inset-0 bg-grid opacity-30" />
        </div>
        <div className="mx-auto max-w-7xl px-4 pt-24 pb-28 sm:px-6 lg:px-8 lg:pt-32 lg:pb-36">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-primary">
              <span className="inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-primary mr-2" />
              {t("Grade A Structural Engineering Consultancy")}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-5 max-w-4xl text-balance text-4xl font-bold leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
              {t("Global Structural Engineering Expertise — ")}<span className="text-primary">{t("Building Confidence")}</span>{t(", Anywhere.")}
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              {t("A premier Grade A engineering consultancy delivering world-class, code-compliant structures across Qatar, the wider GCC region, and Türkiye.")}
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/services" className="inline-flex items-center gap-2 rounded-md gradient-amber px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors">
                {t("Explore Our Expertise")} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/technical-edge" className="inline-flex items-center gap-2 rounded-md border border-border bg-card/50 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary hover:text-primary">
                {t("Review Technical Credentials")}
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Stats Strip */}
        <div className="relative border-y border-border bg-card/30 backdrop-blur">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-border px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
            {stats.map((s, i) => (
              <div key={i} className="border-b border-border p-6 lg:border-b-0 lg:p-8">
                <p className="font-display text-4xl font-bold text-primary lg:text-5xl">
                  <AnimatedNumber value={s.value} suffix={t(s.suffix)} />
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{t(s.label)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERTISE OVERVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// 01 — Capabilities")}</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold text-foreground sm:text-5xl">{t("Engineered for resilience. Delivered with precision.")}</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((e, i) => (
            <Reveal key={e.title} delay={i * 80}>
              <div className="glass-card hover-lift h-full rounded-lg p-6 text-center">
                <ComplexIcon icon={e.icon} size={88} className="mx-auto" />
                <h3 className="mt-5 text-lg font-semibold text-foreground">{t(e.title)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(e.desc)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PHILOSOPHY / VALUES */}
      <section className="border-y border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Our Philosophy | Values")}</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold text-foreground sm:text-5xl">{t("Our Philosophy")} <span className="text-primary">|</span> {t("Values")}</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {philosophy.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <div className="glass-card hover-lift h-full rounded-lg p-8 text-center">
                  <ComplexIcon icon={p.icon} size={120} className="mx-auto" />
                  <h3 className="mt-6 font-mono text-sm font-semibold uppercase tracking-[0.25em] text-primary">{t(p.title)}</h3>
                  <p className="mt-2 text-xl font-semibold text-foreground">{t(p.subtitle)}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t(p.body)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE STRUCT INTL */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Why Struct Intl.")}</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold text-foreground sm:text-5xl">{t("Why choose Struct International?")}</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{t("Civil | Structural Engineering Consultancy")}</p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {whyChoose.map((w, i) => (
            <Reveal key={w.text} delay={i * 40}>
              <div className="glass-card hover-lift flex h-full flex-col items-center gap-4 rounded-lg p-5 text-center">
                <ComplexIcon icon={w.icon} size={72} />
                <p className="text-sm font-medium text-foreground">{t(w.text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LEADERSHIP & TEAM */}
      <section className="border-y border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Leadership")}</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold text-foreground sm:text-5xl">{t("The team behind every structure.")}</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {leadership.map((m, i) => (
              <Reveal key={m.name} delay={i * 100}>
                <div className="glass-card hover-lift h-full rounded-xl p-7 text-center">
                  <div className="relative mx-auto h-36 w-36">
                    <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl" />
                    <img src={m.img} alt={m.name} className="relative h-36 w-36 rounded-full border-2 border-primary/40 object-cover" loading="lazy" />
                  </div>
                  <p className="mt-6 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">{m.name}</p>
                  <h3 className="mt-2 text-lg font-bold text-primary">{t(m.role)}</h3>
                  <p className="mt-2 text-xs text-muted-foreground">{t(m.meta)}</p>
                  <p className="mt-4 text-sm leading-relaxed text-foreground">{t(m.note)}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-10 rounded-xl border border-border bg-background/40 p-8">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Engineering Team")}</p>
              <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
                {teamMembers.map((m) => (
                  <div key={m.name} className="text-center">
                    <img src={m.img} alt={m.name} className="mx-auto h-24 w-24 rounded-full border border-border object-cover" loading="lazy" />
                    <p className="mt-3 text-sm font-semibold text-foreground">{m.name}</p>
                    <p className="mt-1 text-xs text-primary">{t(m.role)}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{m.creds}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BIM Feature */}
      <section className="border-y border-border bg-card/30">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <Reveal>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// 02 — Technology")}</p>
              <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-5xl">{t("100% BIM-native delivery.")}</h2>
              <p className="mt-5 text-muted-foreground">
                {t("Every project is modelled in advanced BIM workflows — driving unmatched spatial coordination, clash detection, error reduction and material optimization from concept through handover.")}
              </p>
              <ul className="mt-6 space-y-3">
                {["Federated multi-discipline coordination","Quantity take-offs from authoritative source","Constructability validation at LOD 400","Digital twin handover"].map((s) => (
                  <li key={s} className="flex items-start gap-2 text-sm text-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /> {t(s)}</li>
                ))}
              </ul>
              <Link to="/technical-edge" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                {t("See the technical stack")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-primary/10 blur-2xl" />
              <img src={bimImg} alt="BIM model alongside finished tower" className="relative rounded-xl border border-border" width={1600} height={1024} loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trusted by */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// 03 — Trusted by")}</p>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">{t("Partners across government and enterprise.")}</h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-10 rounded-xl border border-border bg-platinum p-8">
            <img src={trustedBy} alt="Trusted by Qatar Foundation, QDB, QIIB, Milaha, Ministry of Defence, Ministry of Transport, Ashghal and more" className="mx-auto w-full" loading="lazy" />
          </div>
        </Reveal>
      </section>

      {/* Certifications — moved to dedicated /iso page */}

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-10 sm:p-16">
          <div className="absolute inset-0 bg-grid-fine opacity-50" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <h2 className="max-w-2xl text-3xl font-bold text-foreground sm:text-5xl">{t("Have a structure to engineer?")}</h2>
            <p className="mt-4 max-w-xl text-muted-foreground">{t("Bring us your scheme — from feasibility through detailed design and on-site supervision. We respond within one business day.")}</p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md gradient-amber px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors">
              {t("Start a Project")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
