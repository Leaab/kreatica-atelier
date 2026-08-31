"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag, MessageCircle } from "lucide-react";
import { useRequest } from "@/context/RequestContext";
import { buildRequestWhatsappUrl, type RequestDetails } from "@/lib/whatsapp";
import { isWhatsappPlaceholder } from "@/config/business";

const REQUEST_TYPES = [
  "Cadeau",
  "Événement",
  "Judaïca",
  "B2B",
  "Impression 3D",
  "Sur mesure",
];

const emptyDetails: RequestDetails = {
  name: "",
  phone: "",
  email: "",
  location: "",
  requestType: "",
  date: "",
  budget: "",
  message: "",
};

export default function RequestDrawer() {
  const {
    items,
    isOpen,
    closeDrawer,
    removeItem,
    updateQuantity,
    updateNote,
    clear,
  } = useRequest();

  const [details, setDetails] = useState<RequestDetails>(emptyDetails);
  const [error, setError] = useState<string | null>(null);

  const setField = (key: keyof RequestDetails, value: string) => {
    setDetails((prev) => ({ ...prev, [key]: value }));
  };

  const handleSend = () => {
    if (items.length === 0) {
      setError("Ajoutez au moins une création à votre demande.");
      return;
    }
    if (!details.name.trim() || !details.phone.trim()) {
      setError("Merci d’indiquer votre nom et votre téléphone.");
      return;
    }
    setError(null);
    const url = buildRequestWhatsappUrl(items, details);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm"
            aria-hidden
          />

          <motion.aside
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Ma demande"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 260 }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-ink/8 bg-white px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-gold" aria-hidden />
                <h2 className="text-lg font-semibold text-ink">Ma demande</h2>
                {items.length > 0 && (
                  <span className="rounded-full bg-gold/15 px-2 py-0.5 text-xs font-semibold text-gold">
                    {items.length}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Fermer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-cream"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-soft">
                    <ShoppingBag className="h-7 w-7 text-charcoal/40" aria-hidden />
                  </span>
                  <p className="mt-4 font-medium text-ink">
                    Votre demande est vide
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-charcoal/60">
                    Parcourez les créations et ajoutez celles qui vous
                    intéressent pour préparer votre devis.
                  </p>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="btn-outline mt-6"
                  >
                    Découvrir les créations
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Selected items */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-ink/5 bg-white p-3 shadow-soft"
                      >
                        <div className="flex gap-3">
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-ink">
                                  {item.name}
                                </p>
                                <p className="text-xs text-charcoal/50">
                                  {item.category}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                aria-label={`Retirer ${item.name}`}
                                className="shrink-0 rounded-full p-1.5 text-charcoal/40 transition-colors hover:bg-cream hover:text-red-500"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden />
                              </button>
                            </div>

                            <div className="mt-2 flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity - 1)
                                }
                                aria-label="Diminuer la quantité"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink/10 text-charcoal transition-colors hover:bg-cream"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden />
                              </button>
                              <span className="min-w-8 text-center text-sm font-semibold text-ink">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                aria-label="Augmenter la quantité"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink/10 text-charcoal transition-colors hover:bg-cream"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden />
                              </button>
                            </div>
                          </div>
                        </div>

                        <input
                          type="text"
                          value={item.note}
                          onChange={(e) => updateNote(item.id, e.target.value)}
                          placeholder="Personnalisation (texte, couleur, prénom…)"
                          className="mt-3 w-full rounded-xl border border-ink/10 bg-cream/60 px-3 py-2 text-sm text-ink placeholder:text-charcoal/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                        />
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={clear}
                    className="text-xs font-medium text-charcoal/50 underline-offset-2 hover:text-red-500 hover:underline"
                  >
                    Vider ma demande
                  </button>

                  {/* Project details */}
                  <div className="mt-2 space-y-3 rounded-2xl border border-ink/5 bg-white p-4 shadow-soft">
                    <p className="text-sm font-semibold text-ink">
                      Informations générales
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <Field
                        label="Nom *"
                        value={details.name}
                        onChange={(v) => setField("name", v)}
                        placeholder="Votre nom"
                      />
                      <Field
                        label="Téléphone *"
                        value={details.phone}
                        onChange={(v) => setField("phone", v)}
                        placeholder="+972 / +33…"
                        type="tel"
                      />
                      <Field
                        label="Email"
                        value={details.email ?? ""}
                        onChange={(v) => setField("email", v)}
                        placeholder="email@exemple.com"
                        type="email"
                      />
                      <Field
                        label="Ville / pays"
                        value={details.location ?? ""}
                        onChange={(v) => setField("location", v)}
                        placeholder="Jerusalem, Paris…"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-medium text-charcoal/70">
                        Type de demande
                      </label>
                      <select
                        value={details.requestType}
                        onChange={(e) => setField("requestType", e.target.value)}
                        className="w-full rounded-xl border border-ink/10 bg-cream/60 px-3 py-2 text-sm text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                      >
                        <option value="">Sélectionnez…</option>
                        {REQUEST_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <Field
                        label="Date souhaitée"
                        value={details.date ?? ""}
                        onChange={(v) => setField("date", v)}
                        placeholder="jj/mm/aaaa"
                      />
                      <Field
                        label="Budget approximatif"
                        value={details.budget ?? ""}
                        onChange={(v) => setField("budget", v)}
                        placeholder="ex. 150 €"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-medium text-charcoal/70">
                        Message / remarques
                      </label>
                      <textarea
                        value={details.message}
                        onChange={(e) => setField("message", e.target.value)}
                        rows={3}
                        placeholder="Décrivez votre projet, vos couleurs, votre thème…"
                        className="w-full resize-none rounded-xl border border-ink/10 bg-cream/60 px-3 py-2 text-sm text-ink placeholder:text-charcoal/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer CTA */}
            {items.length > 0 && (
              <div className="border-t border-ink/8 bg-white px-5 py-4">
                {error && (
                  <p className="mb-2 text-sm font-medium text-red-500">{error}</p>
                )}
                {isWhatsappPlaceholder && (
                  <p className="mb-2 rounded-lg bg-gold/10 px-3 py-2 text-[11px] leading-snug text-charcoal/70">
                    ⚠️ Numéro WhatsApp de démonstration. Remplacez
                    <code className="mx-1 rounded bg-white px-1">
                      WHATSAPP_NUMBER
                    </code>
                    avant le lancement.
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleSend}
                  className="btn-whatsapp w-full text-base"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  Envoyer ma demande sur WhatsApp
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-charcoal/70">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-ink/10 bg-cream/60 px-3 py-2 text-sm text-ink placeholder:text-charcoal/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
      />
    </div>
  );
}
