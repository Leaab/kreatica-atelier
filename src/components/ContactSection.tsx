"use client";

import { motion } from "framer-motion";
import { Instagram, MapPin, Globe, MessageCircle } from "lucide-react";
import { business, isWhatsappPlaceholder } from "@/config/business";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import { useRequest } from "@/context/RequestContext";

export default function ContactSection() {
  const { openDrawer } = useRequest();
  const whatsappUrl = buildWhatsappUrl(
    "Bonjour Kreatica ✨\n\nJe souhaite un devis pour une création personnalisée. 😊"
  );

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-20">
      <div className="container-kreatica">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="overflow-hidden rounded-4xl border border-ink/5 bg-white shadow-card"
        >
          <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:gap-12">
            <div>
              <span className="section-eyebrow">Contact</span>
              <h2 className="heading-display text-3xl text-ink sm:text-4xl">
                Contact & demandes
              </h2>
              <p className="mt-4 max-w-md text-charcoal/70">
                Une idée, un événement, un projet B2B ou une création Judaïca ?
                Envoyez votre demande et l’atelier vous répond avec plaisir.
              </p>

              <ul className="mt-8 space-y-4">
                <li className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pink/30 text-[#d3799a]">
                    <Instagram className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-charcoal/50">
                      Instagram
                    </p>
                    <a
                      href={business.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink hover:text-gold"
                    >
                      {business.instagramHandle}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <MapPin className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-charcoal/50">
                      Atelier
                    </p>
                    <p className="font-semibold text-ink">{business.address}</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage/25 text-[#6f8459]">
                    <Globe className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-charcoal/50">
                      Zones
                    </p>
                    <p className="font-semibold text-ink">
                      {business.countryText}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-center gap-4 rounded-3xl bg-cream p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink">
                Démarrer une demande
              </h3>
              <p className="text-sm text-charcoal/70">
                Ajoutez vos créations préférées à votre demande, puis envoyez le
                récapitulatif sur WhatsApp — ou contactez directement l’atelier
                sur Instagram.
              </p>

              <button
                type="button"
                onClick={openDrawer}
                className="btn-gold w-full text-base"
              >
                Demander un devis
              </button>

              {!isWhatsappPlaceholder && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full text-base"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  Écrire sur WhatsApp
                </a>
              )}

              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full text-base"
              >
                <Instagram className="h-4 w-4" aria-hidden />
                {isWhatsappPlaceholder
                  ? "Contacter sur Instagram"
                  : "Voir Instagram"}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
