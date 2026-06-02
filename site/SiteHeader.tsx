import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import logo from "@/assets/logo-struct.png";
import { useLanguage } from "./LanguageContext";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/technical-edge", label: "Technical Edge" },
  { to: "/codes", label: "Codes" },
  { to: "/iso", label: "ISO" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { t, toggle, lang } = useLanguage();
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Struct International" className="h-9 w-auto" />
          <span className="sr-only">Struct International</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-primary" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
              className="rounded-md px-3 py-2 text-sm font-medium transition-colors"
            >
              {t(n.label)}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <button
            onClick={toggle}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card/50 px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Globe className="h-3.5 w-3.5" />
            {lang === "en" ? "AR" : lang === "ar" ? "TR" : "EN"}
          </button>
          <Link to="/contact" className="rounded-md gradient-amber px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors">
            {t("Request Proposal")}
          </Link>
        </div>
        <button onClick={() => setOpen(!open)} className="rounded-md p-2 text-foreground md:hidden" aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="flex flex-col p-4">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted">{t(n.label)}</Link>
            ))}
            <button
              onClick={() => { toggle(); setOpen(false); }}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-md border border-border px-4 py-2.5 text-sm font-semibold text-foreground"
            >
              <Globe className="h-4 w-4" />
              {lang === "en" ? "العربية" : lang === "ar" ? "Türkçe" : "English"}
            </button>
            <Link to="/contact" onClick={() => setOpen(false)} className="mt-2 rounded-md gradient-amber px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground">{t("Request Proposal")}</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
