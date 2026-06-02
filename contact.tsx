import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, MessageCircle, Building } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { useLanguage } from "@/components/site/LanguageContext";
import officeBuilding from "@/assets/office-building.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Struct International — Doha, Qatar" },
      { name: "description", content: "Office 45B, Building 219, Al Emadi Business Square, C Ring Road, Doha. +974 4145 5079 · structintl@gmail.com" },
      { property: "og:title", content: "Contact Struct International" },
      { property: "og:description", content: "Reach our Doha office, WhatsApp our partners team, or request a proposal." },
    ],
  }),
  component: ContactPage,
});

const WA = "https://wa.me/97455832822";

function ContactPage() {
  const { t } = useLanguage();
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:py-28">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Contact")}</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold text-foreground sm:text-6xl">{t("Bring us your scheme.")}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("We respond to qualified enquiries within one business day. Reach out via phone, WhatsApp or email — or drop into the Doha office.")}</p>
          </div>
          <Reveal delay={150}>
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl bg-primary/15 blur-2xl" aria-hidden />
              <img
                src={officeBuilding}
                alt={t("Struct International headquarters — Al Emadi Business Square, Doha")}
                loading="lazy"
                className="relative w-full rounded-2xl border border-border object-cover shadow-2xl"
              />
              <p className="mt-3 text-center font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Our Headquarters · Doha")}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <Card icon={<MapPin />} title={t("Office")}>
              <p className="text-sm text-muted-foreground">
                {t("Al-Emadi Business Square")}<br />
                {t("Building 219, Office 45")}<br />
                {t("C Ring Road, Doha, Qatar")}
              </p>
            </Card>
          </Reveal>
          <Reveal delay={80}>
            <Card icon={<Phone />} title={t("Phone")}>
              <a href="tel:+97441455079" className="block text-sm text-foreground hover:text-primary">+974 4145 5079</a>
              <a href="tel:+97470725265" className="mt-1 block text-sm text-foreground hover:text-primary">+974 7072 5265</a>
              <a href="tel:+97455832822" className="mt-1 block text-sm text-foreground hover:text-primary">+974 5583 2822</a>
              <a href="tel:+97470635293" className="mt-1 block text-sm text-foreground hover:text-primary">+974 7063 5293</a>
            </Card>
          </Reveal>
          <Reveal delay={160}>
            <Card icon={<MessageCircle />} title={t("WhatsApp")}>
              <a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">{t("Message us →")}</a>
              <p className="mt-1 text-xs text-muted-foreground">{t("Sat–Thu · Business hours")}</p>
            </Card>
          </Reveal>
          <Reveal delay={240}>
            <Card icon={<Mail />} title={t("Email")}>
              <a href="mailto:structintl@gmail.com" className="block break-all text-sm text-foreground hover:text-primary">structintl@gmail.com</a>
            </Card>
          </Reveal>
        </div>

        {/* Business Hours */}
        <Reveal delay={300}>
          <div className="mt-10 grid gap-4 rounded-xl border border-border bg-card/40 p-6 sm:grid-cols-3 sm:p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Business Hours")}</p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">{t("When we are open")}</h3>
            </div>
            <div className="text-sm">
              <p className="font-semibold text-foreground">{t("Saturday – Sunday & Monday – Thursday")}</p>
              <p className="mt-1 text-muted-foreground">{t("8:00 AM – 2:00 PM · 3:00 PM – 5:00 PM")}</p>
            </div>
            <div className="text-sm">
              <p className="font-semibold text-foreground">{t("Thursday")}</p>
              <p className="mt-1 text-muted-foreground">{t("8:00 AM – 2:00 PM")}</p>
              <p className="mt-3 font-semibold text-foreground">{t("Friday")}</p>
              <p className="mt-1 text-muted-foreground">{t("Closed")}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={360}>
          <p dir="rtl" className="mt-8 text-center font-mono text-sm text-primary">
            استشـــــــــــاريون و مهندسون إنشـــــــــائيون
          </p>
        </Reveal>
      </section>

      <section className="border-y border-border bg-card/30">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <Reveal>
            <div className="glass-card overflow-hidden rounded-xl">
              <iframe
                title="Struct International — Office Location"
                src="https://www.google.com/maps?q=Al+Emadi+Business+Square+C+Ring+Road+Doha&output=embed"
                className="h-[460px] w-full grayscale-[40%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const name = (fd.get("name") as string) || "";
                const company = (fd.get("company") as string) || "";
                const email = (fd.get("email") as string) || "";
                const phone = (fd.get("phone") as string) || "";
                const brief = (fd.get("brief") as string) || "";
                const subject = encodeURIComponent(`Project Enquiry — ${name || "New Lead"}`);
                const body = encodeURIComponent(
                  `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nPhone: ${phone}\n\nProject Brief:\n${brief}`,
                );
                window.location.href = `mailto:structintl@gmail.com?subject=${subject}&body=${body}`;
              }}
              className="glass-card flex h-full flex-col rounded-xl p-8"
            >
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-primary" />
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("Request a proposal")}</p>
              </div>
              <h2 className="mt-3 text-2xl font-bold text-foreground">{t("Tell us about your project")}</h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label={t("Full Name")}><input name="name" required className="field" placeholder={t("Your name")} /></Field>
                <Field label={t("Company")}><input name="company" className="field" placeholder={t("Company / Developer")} /></Field>
                <Field label={t("Email")}><input name="email" type="email" required className="field" placeholder={t("you@company.com")} /></Field>
                <Field label={t("Phone")}><input name="phone" className="field" placeholder={t("+974 ...")} /></Field>
              </div>
              <Field className="mt-4" label={t("Project Brief")}>
                <textarea name="brief" required rows={5} className="field resize-none" placeholder={t("Project type, location, area, programme...")} />
              </Field>
              <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md gradient-amber px-6 py-3 text-sm font-semibold text-primary-foreground sm:w-auto">
                {t("Send Enquiry")}
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      <style>{`
        .field {
          width: 100%;
          background: var(--background);
          color: var(--foreground);
          border: 1px solid var(--border);
          border-radius: 0.5rem;
          padding: 0.625rem 0.875rem;
          font-size: 0.875rem;
          outline: none;
          transition: border-color 200ms;
        }
        .field:focus { border-color: var(--primary); box-shadow: 0 0 0 3px oklch(0.78 0.16 70 / 0.15); }
      `}</style>
    </>
  );
}

function Card({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="glass-card hover-lift h-full rounded-lg p-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/15 text-primary">{icon}</div>
      <h3 className="mt-4 text-base font-semibold text-foreground">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
