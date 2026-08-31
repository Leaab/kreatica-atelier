"use client";

import { motion } from "framer-motion";
import {
  Star,
  Gift,
  Baby,
  Cake,
  PartyPopper,
  Building2,
  Box,
  Wand2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { FilterCategory } from "@/data/creations";
import { useCatalog } from "@/context/CatalogContext";

interface CategoryCard {
  label: string;
  icon: LucideIcon;
  filter: FilterCategory;
  accent: string;
}

const CATEGORIES: CategoryCard[] = [
  { label: "Judaïca", icon: Star, filter: "Judaïca", accent: "bg-gold/15 text-gold" },
  {
    label: "Cadeaux personnalisés",
    icon: Gift,
    filter: "Cadeaux personnalisés",
    accent: "bg-pink/40 text-[#d3799a]",
  },
  {
    label: "Naissance & Brit Mila",
    icon: Baby,
    filter: "Événements",
    accent: "bg-lilac/40 text-[#7a63d1]",
  },
  {
    label: "Bar / Bat Mitsva",
    icon: Cake,
    filter: "Événements",
    accent: "bg-sage/30 text-[#6f8459]",
  },
  {
    label: "Événements",
    icon: PartyPopper,
    filter: "Événements",
    accent: "bg-accent/15 text-accent",
  },
  { label: "B2B", icon: Building2, filter: "B2B", accent: "bg-ink/10 text-ink" },
  {
    label: "Impression 3D",
    icon: Box,
    filter: "Impression 3D",
    accent: "bg-gold/15 text-gold",
  },
  {
    label: "Sur mesure",
    icon: Wand2,
    filter: "Sur mesure",
    accent: "bg-pink/40 text-[#d3799a]",
  },
];

export default function CategorySection() {
  const { selectAndScroll } = useCatalog();

  return (
    <section id="categories" className="py-16 sm:py-20">
      <div className="container-kreatica">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Catégories</span>
          <h2 className="heading-display text-3xl text-ink sm:text-4xl">
            Des créations pour chaque occasion
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.button
                key={cat.label}
                type="button"
                onClick={() => selectAndScroll(cat.filter)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="group flex flex-col items-start gap-4 rounded-3xl border border-ink/5 bg-white p-5 text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-6"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${cat.accent} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-sm font-semibold text-ink sm:text-base">
                  {cat.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
