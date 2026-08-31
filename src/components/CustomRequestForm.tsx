"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { MessageCircle, Upload, Sparkles } from "lucide-react";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import { isWhatsappPlaceholder } from "@/config/business";

const schema = z.object({
  name: z.string().min(2, "Merci d’indiquer votre nom."),
  phone: z.string().min(5, "Merci d’indiquer un téléphone valide."),
  projectType: z.string().optional(),
  date: z.string().optional(),
  quantity: z.string().optional(),
  budget: z.string().optional(),
  idea: z.string().min(5, "Décrivez votre idée en quelques mots."),
});

type FormValues = z.infer<typeof schema>;

const PROJECT_TYPES = [
  "Cadeau",
  "Événement",
  "Judaïca",
  "B2B",
  "Impression 3D",
  "Sur mesure",
];

export default function CustomRequestForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormValues) => {
    const lines = [
      "Bonjour Kreatica ✨",
      "",
      "J’ai une idée de création sur mesure :",
      "",
      `Idée : ${data.idea}`,
    ];
    if (data.projectType) lines.push(`Type de projet : ${data.projectType}`);
    if (data.date) lines.push(`Date souhaitée : ${data.date}`);
    if (data.quantity) lines.push(`Quantité : ${data.quantity}`);
    if (data.budget) lines.push(`Budget approximatif : ${data.budget}`);
    lines.push("", `Nom : ${data.name}`, `Téléphone : ${data.phone}`);
    lines.push("", "Merci de me proposer une création adaptée 😊");

    const url = buildWhatsappUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="sur-mesure" className="scroll-mt-24 py-16 sm:py-20">
      <div className="container-kreatica">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-eyebrow">
              <Sparkles className="h-4 w-4" aria-hidden />
              Sur mesure
            </span>
            <h2 className="heading-display text-3xl text-ink sm:text-4xl">
              Vous avez une idée ? On la crée pour vous.
            </h2>
            <p className="mt-4 max-w-md text-charcoal/70">
              Décrivez votre projet, votre événement, vos couleurs, votre budget
              ou votre quantité souhaitée. Kreatica vous proposera une création
              adaptée.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-ink/5 bg-white p-4 shadow-soft">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-charcoal/40">
                <Upload className="h-5 w-5" aria-hidden />
              </span>
              <p className="text-sm text-charcoal/70">
                Vous pourrez envoyer vos références et photos directement sur
                WhatsApp après l’envoi du formulaire.
              </p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-3xl border border-ink/5 bg-white p-6 shadow-card sm:p-8"
            noValidate
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Nom *" error={errors.name?.message}>
                <input
                  {...register("name")}
                  placeholder="Votre nom"
                  className="input-field"
                />
              </FormField>
              <FormField label="Téléphone *" error={errors.phone?.message}>
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder="+972 / +33…"
                  className="input-field"
                />
              </FormField>
              <FormField label="Type de projet">
                <select {...register("projectType")} className="input-field">
                  <option value="">Sélectionnez…</option>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label="Date souhaitée">
                <input
                  {...register("date")}
                  placeholder="jj/mm/aaaa"
                  className="input-field"
                />
              </FormField>
              <FormField label="Quantité">
                <input
                  {...register("quantity")}
                  placeholder="ex. 30"
                  className="input-field"
                />
              </FormField>
              <FormField label="Budget">
                <input
                  {...register("budget")}
                  placeholder="ex. 200 €"
                  className="input-field"
                />
              </FormField>
            </div>

            <div className="mt-4">
              <FormField label="Description de l’idée *" error={errors.idea?.message}>
                <textarea
                  {...register("idea")}
                  rows={4}
                  placeholder="Décrivez votre projet, l’occasion, le style, les couleurs…"
                  className="input-field resize-none"
                />
              </FormField>
            </div>

            {isWhatsappPlaceholder && (
              <p className="mt-4 rounded-lg bg-gold/10 px-3 py-2 text-[11px] leading-snug text-charcoal/70">
                ⚠️ Numéro WhatsApp de démonstration — à remplacer avant le
                lancement.
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-whatsapp mt-5 w-full text-base"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              Envoyer mon idée sur WhatsApp
            </button>
          </motion.form>
        </div>
      </div>

      <style jsx global>{`
        .input-field {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid rgba(17, 17, 17, 0.1);
          background: rgba(250, 247, 242, 0.6);
          padding: 0.5rem 0.75rem;
          font-size: 0.875rem;
          color: #111111;
        }
        .input-field::placeholder {
          color: rgba(42, 42, 42, 0.4);
        }
        .input-field:focus {
          outline: none;
          border-color: #c9a24a;
          box-shadow: 0 0 0 2px rgba(201, 162, 74, 0.3);
        }
      `}</style>
    </section>
  );
}

function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-charcoal/70">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
