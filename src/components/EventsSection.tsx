"use client";

import { motion } from "framer-motion";
import { Baby, Sparkles, Cake, Heart, PartyPopper, Building2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useCatalog } from "@/context/CatalogContext";

interface EventCard {
  label: string;
  icon: LucideIcon;
  accent: string;
}

const EVENTS: EventCard[] = [
  { label: "Naissance", icon: Baby, accent: "bg-pink/40 text-[#d3799a]" },
  { label: "Brit Mila", icon: Sparkles, accent: "bg-lilac/40 text-[#7a63d1]" },
  { label: "Bar / Bat Mitsva", icon: Cake, accent: "bg-gold/15 text-gold" },
  { label: "Mariage", icon: Heart, accent: "bg-pink/40 text-[#d3799a]" },
  {
    label: "Événements privés",
    icon: PartyPopper,
    accent: "bg-sage/30 text-[#6f8459]",
  },
  { label: "Entreprises", icon: Building2, accent: "bg-accent/15 text-accent" },
];

export default function EventsSection() {
  const { selectAndScroll } = useCatalog();

  return (
    <section id="evenements" className="scroll-mt-24 py-16 sm:py-20">
      <div className="container-kreatica">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Événements</span>
          <h2 className="heading-display text-3xl text-ink sm:text-4xl">
            Pour vos plus beaux événements
          </h2>
          <p className="mt-4 text-charcoal/70">
            Naissance, Brit Mila, Bar Mitsva, Bat Mitsva, mariage, soirée, cadeau
            invité ou événement d’entreprise : Kreatica crée des objets qui
            marquent les esprits.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {EVENTS.map((event, i) => {
            const Icon = event.icon;
            return (
              <motion.button
                key={event.label}
                type="button"
                onClick={() => selectAndScroll("Événements")}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group flex items-center gap-3 rounded-2xl border border-ink/5 bg-white p-4 text-left shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${event.accent} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-sm font-semibold text-ink">
                  {event.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
