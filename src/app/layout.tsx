import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { RequestProvider } from "@/context/RequestContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kreatica-atelier.vercel.app"),
  title: "Kreatica | Judaïca & créations personnalisées à Jérusalem",
  description:
    "Atelier de création spécialisé en Judaïca, cadeaux personnalisés, impression 3D, événements et B2B entre Israël et la France.",
  keywords: [
    "Judaïca",
    "cadeaux personnalisés",
    "impression 3D",
    "Jérusalem",
    "atelier de création",
    "Kreatica",
    "B2B",
    "événements",
  ],
  authors: [{ name: "Kreatica" }],
  openGraph: {
    title: "Kreatica – Atelier de Création",
    description:
      "Judaïca, cadeaux personnalisés, événements, impression 3D et créations sur mesure à Jérusalem.",
    type: "website",
    locale: "fr_FR",
    siteName: "Kreatica",
    images: [
      {
        url: "/images/hero-kreatica.jpg",
        width: 1200,
        height: 1200,
        alt: "Créations Kreatica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kreatica – Atelier de Création",
    description:
      "Judaïca, cadeaux personnalisés, événements, impression 3D et créations sur mesure à Jérusalem.",
    images: ["/images/hero-kreatica.jpg"],
  },
  icons: {
    icon: "/images/logo-kreatica.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <RequestProvider>{children}</RequestProvider>
      </body>
    </html>
  );
}
