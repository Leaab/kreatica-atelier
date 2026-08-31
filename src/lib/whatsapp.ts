import { business } from "@/config/business";
import type { RequestItem } from "@/context/RequestContext";

export interface RequestDetails {
  name: string;
  phone: string;
  email?: string;
  location?: string;
  requestType?: string;
  date?: string;
  budget?: string;
  message?: string;
}

/**
 * Builds the clean, human-readable WhatsApp message that recaps the selected
 * creations and the client's contact details.
 */
export function buildRequestMessage(
  items: RequestItem[],
  details: RequestDetails
): string {
  const lines: string[] = [];

  lines.push("Bonjour Kreatica ✨");
  lines.push("");
  lines.push("Je souhaite recevoir un devis pour :");
  lines.push("");

  if (items.length > 0) {
    lines.push("Créations sélectionnées :");
    for (const item of items) {
      lines.push(`- ${item.name} x${item.quantity}`);
      if (item.note && item.note.trim()) {
        lines.push(`  Personnalisation : ${item.note.trim()}`);
      }
    }
    lines.push("");
  }

  if (details.requestType) lines.push(`Type de demande : ${details.requestType}`);
  if (details.date) lines.push(`Date souhaitée : ${details.date}`);
  if (details.budget) lines.push(`Budget approximatif : ${details.budget}`);
  if (details.location) lines.push(`Ville / pays : ${details.location}`);
  lines.push("");

  if (details.name) lines.push(`Nom : ${details.name}`);
  if (details.phone) lines.push(`Téléphone : ${details.phone}`);
  if (details.email) lines.push(`Email : ${details.email}`);

  if (details.message && details.message.trim()) {
    lines.push("");
    lines.push("Remarques :");
    lines.push(details.message.trim());
  }

  lines.push("");
  lines.push("Merci de me confirmer les possibilités 😊");

  return lines.join("\n");
}

/** Builds the wa.me deep link with the URL-encoded message. */
export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

/** Convenience helper: build message + url in one call. */
export function buildRequestWhatsappUrl(
  items: RequestItem[],
  details: RequestDetails
): string {
  return buildWhatsappUrl(buildRequestMessage(items, details));
}
