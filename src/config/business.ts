/**
 * Central business configuration for Kreatica.
 *
 * ⚠️ IMPORTANT — BEFORE LAUNCH:
 * Replace `whatsappNumber` ("972XXXXXXXXX") with the real Kreatica WhatsApp
 * number (international format, digits only, no "+" and no spaces).
 * Example for an Israeli number: "972501234567".
 * The whole quote/request flow sends messages to this number, so the site
 * cannot receive real requests until it is set.
 */

// The single source of truth for the WhatsApp destination number.
// Placeholder value — MUST be replaced before sending the link to the client.
export const WHATSAPP_NUMBER = "972XXXXXXXXX";

export const business = {
  businessName: "Kreatica",
  positioning: "Atelier de Création",
  tagline: "Judaïca & créations personnalisées d’exception",
  instagramHandle: "@kreatica_",
  instagramUrl: "https://www.instagram.com/kreatica_/",
  address: "King George 35, Jerusalem",
  countryText: "France 🇫🇷 & Israël 🇮🇱",
  // See warning above — replace before launch.
  whatsappNumber: WHATSAPP_NUMBER,
} as const;

/** True while the WhatsApp number is still the placeholder value. */
export const isWhatsappPlaceholder = business.whatsappNumber.includes("X");

export type Business = typeof business;
