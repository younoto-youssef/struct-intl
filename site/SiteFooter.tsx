import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo-struct.png";
import globalReach from "@/assets/imgdownloader-5e02ce80.png";
import codes52 from "@/assets/imgdownloader-44ebcb35.png";
import { useLanguage } from "./LanguageContext";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-border bg-card/40">
      {/* Brand strip with the two emblem logos */}
      <div className="border-b border-border bg-background/40">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <img src={globalReach} alt="Global Reach — projects across the USA, UK, Canada, Egypt, Türkiye, Qatar and Saudi Arabia" loading="lazy" className="h-40 w-auto" />
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// Global Reach & Local Network")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("Serving clients and projects worldwide.")}</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <img src={codes52} alt="52 international design codes mastered by Struct International" loading="lazy" className="h-40 w-auto" />
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-primary">{t("// 52 Design Codes & Countries")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("Fluent in over 52 international design and loading codes.")}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <img src={logo} alt="Struct International" className="h-10 w-auto" />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              {t("Struct International Limited — a Grade A structural engineering consultancy delivering world-class, code-compliant design across Qatar, the wider GCC and Türkiye.")}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-primary">{t("ISO 9001 · 14001 · 45001 Certified")}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">{t("Navigate")}</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/services" className="hover:text-primary">{t("Services")}</Link></li>
              <li><Link to="/technical-edge" className="hover:text-primary">{t("Technical Edge")}</Link></li>
              <li><Link to="/projects" className="hover:text-primary">{t("Projects")}</Link></li>
              <li><Link to="/contact" className="hover:text-primary">{t("Contact")}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground">{t("Contact")}</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /><span>{t("Office 45B, Bldg 219, Al Emadi Business Sq., C Ring Road, Doha, Qatar")}</span></li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /><a href="tel:+97441455079" className="hover:text-primary">+974 4145 5079</a></li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /><a href="mailto:structintl@gmail.com" className="hover:text-primary">structintl@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Struct International Limited. {t("All rights reserved.")}</p>
          <p className="font-mono uppercase tracking-[0.25em]">{t("Doha · Istanbul · GCC")}</p>
        </div>
      </div>
    </footer>
  );
}
