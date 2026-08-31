"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, MessageCircle } from "lucide-react";

const TRUST_CHIPS = [
  "Créations personnalisées",
  "Impression 3D",
  "Événements & B2B",
  "France 🇫🇷 & Israël 🇮🇱",
  "King George 35, Jerusalem",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      {/* Soft colorful background wash */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-pink/40 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-lilac/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-sage/30 blur-3xl" />
      </div>

      <div className="container-kreatica grid items-center gap-12 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-24">
        <div>
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="section-eyebrow"
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            Judaïca & Créations d’exception
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="heading-display text-4xl text-ink sm:text-5xl lg:text-6xl"
          >
            Judaïca & créations{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10">personnalisées</span>
              <span className="brand-underline absolute -bottom-1 left-0 z-0 h-3 w-full rounded-full opacity-70" />
            </span>{" "}
            d’exception
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-5 max-w-xl text-lg text-charcoal/80"
          >
            Objets personnalisés, cadeaux uniques, créations événementielles et
            impression 3D entre Israël et la France.
          </motion.p>

          <motion.p
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-3 max-w-xl text-[15px] text-charcoal/60"
          >
            Kreatica transforme vos idées en créations uniques : cadeaux,
            Judaïca, événements, objets sur mesure et projets B2B.
          </motion.p>

          <motion.div
            custom={4}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href="#contact" className="btn-gold text-base">
              Demander un devis
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="#creations" className="btn-outline text-base">
              Voir les créations
            </a>
          </motion.div>

          <motion.ul
            custom={5}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-2"
          >
            {TRUST_CHIPS.map((chip) => (
              <li key={chip} className="chip">
                {chip}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-4xl shadow-card ring-1 ring-ink/5">
            <Image
              src="/images/hero-kreatica.jpg"
              alt="Créations personnalisées Kreatica"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
          </div>

          {/* Floating secondary image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="absolute -left-4 top-8 hidden aspect-square w-32 overflow-hidden rounded-3xl shadow-card ring-4 ring-cream sm:block"
          >
            <Image
              src="/images/porte-cles-personnalise.jpg"
              alt="Porte-clés personnalisés"
              fill
              sizes="128px"
              className="object-cover"
            />
          </motion.div>

          {/* Floating WhatsApp info card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="absolute -bottom-6 left-1/2 w-[86%] -translate-x-1/2 rounded-2xl border border-ink/5 bg-white/95 p-4 shadow-card backdrop-blur"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]/12 text-[#25D366]">
                <MessageCircle className="h-5 w-5" aria-hidden />
              </span>
              <p className="text-sm leading-snug text-charcoal">
                Ajoutez vos idées à une demande et envoyez le récap sur
                WhatsApp.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
