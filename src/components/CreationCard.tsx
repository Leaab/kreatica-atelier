"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Plus, Check, MessageCircle } from "lucide-react";
import type { Creation } from "@/data/creations";
import { useRequest } from "@/context/RequestContext";
import { buildWhatsappUrl } from "@/lib/whatsapp";

interface CreationCardProps {
  creation: Creation;
  index?: number;
}

export default function CreationCard({ creation, index = 0 }: CreationCardProps) {
  const { addItem, isInRequest, hydrated } = useRequest();
  const inRequest = hydrated && isInRequest(creation.id);

  const quickRequestUrl = buildWhatsappUrl(
    `Bonjour Kreatica ✨\n\nJe suis intéressé(e) par : ${creation.name}\n(${creation.category})\n\nPouvez-vous m'en dire plus et me proposer un devis ? 😊`
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.05 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={creation.image}
          alt={creation.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent opacity-70" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-charcoal backdrop-blur">
          {creation.category}
        </span>
        {creation.isPopular && (
          <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-[11px] font-semibold text-white shadow-soft">
            Populaire
          </span>
        )}
        <span className="absolute bottom-3 right-3 rounded-full bg-ink/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
          {creation.startingPrice ?? "Sur devis"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-ink">{creation.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-charcoal/70">
          {creation.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {creation.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-cream/70 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-charcoal/50">
            Personnalisation
          </p>
          <p className="mt-1 text-xs text-charcoal/70">
            {creation.personalizationFields.join(" · ")}
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => addItem(creation)}
            aria-label={`Ajouter ${creation.name} à ma demande`}
            className={
              inRequest
                ? "btn bg-sage/25 text-[#5f7449] hover:bg-sage/35"
                : "btn-primary"
            }
          >
            {inRequest ? (
              <>
                <Check className="h-4 w-4" aria-hidden />
                Ajouté à ma demande
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden />
                Ajouter à ma demande
              </>
            )}
          </button>
          <a
            href={quickRequestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Demander ce modèle
          </a>
        </div>
      </div>
    </motion.article>
  );
}
