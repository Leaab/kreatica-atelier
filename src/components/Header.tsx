"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import clsx from "clsx";
import Logo from "./Logo";
import { useRequest } from "@/context/RequestContext";

const NAV_LINKS = [
  { label: "Créations", href: "#creations" },
  { label: "Judaïca", href: "#creations" },
  { label: "Événements", href: "#evenements" },
  { label: "B2B", href: "#b2b" },
  { label: "Sur mesure", href: "#sur-mesure" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, hydrated, openDrawer } = useRequest();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-ink/5 bg-cream/85 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="container-kreatica flex h-16 items-center justify-between sm:h-20">
        <Link href="#top" aria-label="Kreatica — accueil" className="shrink-0">
          <Logo withSubtext />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative text-sm font-medium text-charcoal/80 transition-colors hover:text-ink after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openDrawer}
            aria-label="Ouvrir ma demande"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white/70 text-ink backdrop-blur transition-colors hover:border-ink/30 hover:bg-white"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden />
            {hydrated && count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-bold text-white">
                {count}
              </span>
            )}
          </button>

          <a href="#contact" className="btn-primary hidden sm:inline-flex">
            Demander un devis
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white/70 text-ink backdrop-blur lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={clsx(
          "overflow-hidden border-t border-ink/5 bg-cream/95 backdrop-blur-md transition-[max-height,opacity] duration-300 lg:hidden",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="container-kreatica flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-3 text-base font-medium text-charcoal transition-colors hover:bg-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn-primary mt-2"
          >
            Demander un devis
          </a>
        </nav>
      </div>
    </header>
  );
}
