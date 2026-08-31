export type CategoryId =
  | "Judaïca"
  | "Cadeaux personnalisés"
  | "Événements"
  | "Impression 3D"
  | "B2B"
  | "Sur mesure"
  | "Cadeaux";

export interface Creation {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  image: string;
  tags: string[];
  personalizationFields: string[];
  startingPrice?: string;
  isPopular?: boolean;
}

export const creations: Creation[] = [
  {
    id: "tsedaka-kotel",
    name: "Tsedaka Kotel",
    category: "Judaïca",
    description:
      "Une création Judaïca personnalisée inspirée du Kotel, idéale pour une maison, un cadeau de mariage, une Bar Mitsva ou une synagogue.",
    image: "/images/tsedaka-kotel.jpg",
    tags: ["Personnalisable", "Judaïca", "Cadeau"],
    personalizationFields: ["Nom", "Prénom", "Texte", "Couleur"],
    isPopular: true,
  },
  {
    id: "porte-cles-personnalises",
    name: "Porte-clés personnalisés",
    category: "Cadeaux personnalisés",
    description:
      "Des porte-clés sur mesure pour événements, cadeaux invités, naissances, Bat Mitsva, Bar Mitsva ou souvenirs personnalisés.",
    image: "/images/porte-cles-personnalise.jpg",
    tags: ["Événement", "Personnalisé", "Petites quantités"],
    personalizationFields: ["Texte", "Couleur", "Quantité", "Date"],
    isPopular: true,
  },
  {
    id: "maison-du-rabbi",
    name: "Maison du Rabbi",
    category: "Judaïca",
    description:
      "Une création décorative forte et symbolique, pensée pour offrir ou décorer un intérieur avec une touche spirituelle et moderne.",
    image: "/images/maison-du-rabbi.jpg",
    tags: ["Décoration", "Judaïca", "Impression 3D"],
    personalizationFields: ["Couleur", "Format", "Texte"],
  },
  {
    id: "cadeaux-naissance-brit-mila",
    name: "Cadeaux naissance / Brit Mila",
    category: "Événements",
    description:
      "Des créations personnalisées pour célébrer une naissance, une Brit Mila ou une Simha avec un objet unique et mémorable.",
    image: "/images/cadeaux-naissance.jpg",
    tags: ["Naissance", "Brit Mila", "Personnalisé"],
    personalizationFields: ["Prénom", "Date", "Couleurs", "Quantité"],
    isPopular: true,
  },
  {
    id: "decoration-evenementielle",
    name: "Décoration événementielle",
    category: "Événements",
    description:
      "Décorations, présentoirs, supports, cadeaux invités et créations sur mesure pour sublimer vos événements.",
    image: "/images/brit-mila-decoration.jpg",
    tags: ["Événement", "Sur mesure", "Décoration"],
    personalizationFields: ["Type d’événement", "Date", "Thème", "Quantité"],
  },
  {
    id: "impression-3d-sur-mesure",
    name: "Impression 3D sur mesure",
    category: "Impression 3D",
    description:
      "Création et fabrication d’objets personnalisés grâce à l’impression 3D, pour particuliers, événements et professionnels.",
    image: "/images/impression-3d.jpg",
    tags: ["Impression 3D", "Sur mesure", "Création"],
    personalizationFields: ["Idée", "Dimensions", "Couleur", "Quantité"],
    isPopular: true,
  },
  {
    id: "plaques-objets-judaica",
    name: "Plaques & objets Judaïca",
    category: "Judaïca",
    description:
      "Plaques, objets décoratifs, prières, bénédictions et créations Judaïca personnalisées pour la maison ou pour offrir.",
    image: "/images/judaica-plaque.jpg",
    tags: ["Judaïca", "Maison", "Cadeau"],
    personalizationFields: ["Texte", "Couleur", "Format"],
  },
  {
    id: "cadeaux-b2b-entreprises",
    name: "Cadeaux B2B / entreprises",
    category: "B2B",
    description:
      "Objets personnalisés pour entreprises, associations, événements professionnels et cadeaux clients.",
    image: "/images/cadeau-b2b.jpg",
    tags: ["B2B", "Logo", "Quantités"],
    personalizationFields: ["Logo", "Quantité", "Date", "Budget"],
  },
  {
    id: "cadeaux-rosh-hashana",
    name: "Cadeaux Rosh Hashana",
    category: "Cadeaux",
    description:
      "Des cadeaux personnalisés et élégants pour les fêtes, pensés pour marquer les esprits.",
    image: "/images/rosh-hashana.jpg",
    tags: ["Fêtes", "Cadeau", "Personnalisé"],
    personalizationFields: ["Nom", "Message", "Quantité"],
  },
  {
    id: "creation-sur-mesure",
    name: "Création sur mesure",
    category: "Sur mesure",
    description:
      "Vous avez une idée précise ? Kreatica imagine et réalise une création adaptée à votre besoin, votre événement ou votre marque.",
    image: "/images/mezouzot.jpg",
    tags: ["Sur mesure", "Projet spécial", "Devis"],
    personalizationFields: ["Description du projet", "Budget", "Date souhaitée"],
  },
];

/** Filter tabs used in the catalog section. */
export const filterCategories = [
  "Tous",
  "Judaïca",
  "Cadeaux personnalisés",
  "Événements",
  "Impression 3D",
  "B2B",
  "Sur mesure",
] as const;

export type FilterCategory = (typeof filterCategories)[number];

export function getCreationById(id: string): Creation | undefined {
  return creations.find((c) => c.id === id);
}
