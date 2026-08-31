"use client";

import { useMemo } from "react";
import clsx from "clsx";
import { creations, filterCategories } from "@/data/creations";
import { useCatalog } from "@/context/CatalogContext";
import CreationCard from "./CreationCard";

export default function CreationsSection() {
  const { activeFilter, setFilter } = useCatalog();

  const visible = useMemo(() => {
    if (activeFilter === "Tous") return creations;
    return creations.filter((c) => c.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="creations" className="scroll-mt-24 bg-cream py-16 sm:py-20">
      <div className="container-kreatica">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Catalogue</span>
          <h2 className="heading-display text-3xl text-ink sm:text-4xl">
            Les créations Kreatica
          </h2>
          <p className="mt-4 text-charcoal/70">
            Sélectionnez les créations qui vous intéressent, ajoutez-les à votre
            demande, puis envoyez le récap sur WhatsApp.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={clsx(
                "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                activeFilter === cat
                  ? "bg-ink text-white shadow-soft"
                  : "border border-ink/10 bg-white text-charcoal/80 hover:border-ink/30 hover:text-ink"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((creation, i) => (
            <CreationCard key={creation.id} creation={creation} index={i} />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-12 text-center text-charcoal/60">
            Aucune création dans cette catégorie pour le moment.
          </p>
        )}
      </div>
    </section>
  );
}
