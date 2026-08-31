"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Package, Palette, BadgeCheck, Boxes } from "lucide-react";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const FEATURES = [
  { icon: Package, label: "Cadeaux clients" },
  { icon: Palette, label: "Logos & plaques" },
  { icon: Boxes, label: "Créations en volume" },
  { icon: BadgeCheck, label: "Goodies premium" },
];

export default function B2BSection() {
  const b2bUrl = buildWhatsappUrl(
    "Bonjour Kreatica ✨\n\nJe souhaite une offre B2B / entreprise.\n\nPouvez-vous me proposer des créations personnalisées pour ma société ? 😊"
  );

  return (
    <section id="b2b" className="scroll-mt-24 py-16 sm:py-20">
      <div className="container-kreatica">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-4xl bg-ink text-white shadow-card"
        >
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                B2B
              </span>
              <h2 className="heading-display text-3xl sm:text-4xl">
                Créations B2B & entreprises
              </h2>
              <p className="mt-4 max-w-md text-white/70">
                Objets personnalisés, cadeaux clients, supports événementiels,
                logos, plaques, goodies premium et créations en volume.
              </p>

              <ul className="mt-6 grid grid-cols-2 gap-3">
                {FEATURES.map((f) => {
                  const Icon = f.icon;
                  return (
                    <li
                      key={f.label}
                      className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3 py-2.5 text-sm text-white/85"
                    >
                      <Icon className="h-4 w-4 text-gold" aria-hidden />
                      {f.label}
                    </li>
                  );
                })}
              </ul>

              <a
                href={b2bUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-8 text-base"
              >
                Demander une offre B2B
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>

            <div className="relative h-64 lg:h-full lg:min-h-[420px]">
              <Image
                src="/images/cadeau-b2b.jpg"
                alt="Créations B2B Kreatica"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/20 lg:to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
