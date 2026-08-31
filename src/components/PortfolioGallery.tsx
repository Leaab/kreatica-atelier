"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface GalleryItem {
  image: string;
  caption: string;
  /** Tailwind span classes to build a light masonry effect. */
  span?: string;
}

const ITEMS: GalleryItem[] = [
  {
    image: "/images/tsedaka-kotel.jpg",
    caption: "Judaïca personnalisée",
    span: "sm:row-span-2",
  },
  { image: "/images/porte-cles-personnalise.jpg", caption: "Cadeaux invités" },
  { image: "/images/impression-3d.jpg", caption: "Impression 3D" },
  {
    image: "/images/cadeaux-naissance.jpg",
    caption: "Événements",
    span: "sm:col-span-2",
  },
  { image: "/images/judaica-plaque.jpg", caption: "Objets sur mesure" },
  { image: "/images/rosh-hashana.jpg", caption: "Cadeaux premium" },
  { image: "/images/gallery-shema.jpg", caption: "Judaïca personnalisée" },
  { image: "/images/gallery-bougeoirs.jpg", caption: "Objets sur mesure" },
];

export default function PortfolioGallery() {
  return (
    <section id="realisations" className="bg-cream py-16 sm:py-20">
      <div className="container-kreatica">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Portfolio</span>
          <h2 className="heading-display text-3xl text-ink sm:text-4xl">
            Quelques réalisations
          </h2>
        </div>

        <div className="mt-10 grid auto-rows-[200px] grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {ITEMS.map((item, i) => (
            <motion.figure
              key={`${item.image}-${i}`}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
              className={`group relative overflow-hidden rounded-3xl shadow-soft ${
                item.span ?? ""
              }`}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-80" />
              <figcaption className="absolute bottom-3 left-3 right-3 text-sm font-semibold text-white">
                {item.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
