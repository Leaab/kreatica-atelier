import { Instagram, MapPin } from "lucide-react";
import Logo from "./Logo";
import { business } from "@/config/business";

const NAV = [
  { label: "Créations", href: "#creations" },
  { label: "Événements", href: "#evenements" },
  { label: "B2B", href: "#b2b" },
  { label: "Sur mesure", href: "#sur-mesure" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="container-kreatica py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo withSubtext variant="light" />
            <p className="mt-5 max-w-sm font-display text-lg text-white/90">
              Judaïca & créations personnalisées d’exception
            </p>
            <p className="mt-3 max-w-sm text-sm text-white/60">
              Créations personnalisées sur devis selon projet, quantité et
              disponibilité.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/50">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/50">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-gold"
                >
                  <Instagram className="h-4 w-4" aria-hidden />
                  {business.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>
                  {business.address}
                  <br />
                  {business.countryText}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/50">
            © {year} {business.businessName} — {business.positioning}
          </p>
          <p className="text-xs text-white/50">
            Créations personnalisées · France 🇫🇷 & Israël 🇮🇱
          </p>
        </div>
      </div>
    </footer>
  );
}
