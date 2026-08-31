"use client";

import { motion } from "framer-motion";
import { Lightbulb, Palette, BadgeCheck, Package } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Step {
  icon: LucideIcon;
  title: string;
  text: string;
}

const STEPS: Step[] = [
  {
    icon: Lightbulb,
    title: "Vous choisissez une idée",
    text: "Parcourez les créations ou décrivez votre projet sur mesure.",
  },
  {
    icon: Palette,
    title: "Kreatica personnalise",
    text: "Couleurs, prénoms, textes, quantités, thème, logo ou événement.",
  },
  {
    icon: BadgeCheck,
    title: "Vous validez le devis",
    text: "La demande est envoyée sur WhatsApp pour finaliser les détails.",
  },
  {
    icon: Package,
    title: "Votre création prend vie",
    text: "L’atelier prépare une pièce unique, pensée pour votre occasion.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="bg-cream py-16 sm:py-20">
      <div className="container-kreatica">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Le process</span>
          <h2 className="heading-display text-3xl text-ink sm:text-4xl">
            Comment ça marche ?
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="relative rounded-3xl border border-ink/5 bg-white p-6 shadow-soft"
              >
                <span className="absolute right-5 top-5 font-display text-4xl font-semibold text-beige">
                  {i + 1}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/12 text-gold">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/70">{step.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
