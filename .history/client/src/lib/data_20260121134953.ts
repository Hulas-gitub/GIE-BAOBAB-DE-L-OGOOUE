import { Leaf, Building2, Car, PartyPopper, Wheat, Users, Trophy, Target, Globe } from "lucide-react";

export interface Subsidiary {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  color: string;
  icon: any;
  logo: string;
  description: string;
  tagline: string;
  heroImage: string;
  services: string[];
  features: string[];
  stats: { label: string; value: string }[];
}

export interface Subsidiary {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  color: string;
  icon: any;
  logo: string;
  description: string;
  tagline: string;
  heroImage: string;
  services: string[];
  features: string[];
  stats: { label: string; value: string }[];
}

export const subsidiaries: Subsidiary[] = [
{
  id: "ceveb",
  name: "CEVEB GABON",
  shortName: "CEVEB",
  slug: "ceveb-gabon",
  color: "var(--color-ceveb)",
  icon: Leaf,
  logo: "CEVEB_GABON_1768987167677.png",
  description: "Expert en entretien et aménagement d'espaces verts pour professionnels et particuliers.",
  tagline: "Un Monde Réel pour Vous",
  heroImage: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=1600",
  services: [
    "Entretien d'espaces verts",
    "Aménagement paysager",
    "Élagage et abattage",
    "Systèmes d'arrosage",
    "Traitements phytosanitaires"
  ],
  features: [
    "Équipe qualifiée",
    "Matériel professionnel",
    "Respect de l'environnement",
    "Intervention rapide"
  ],
  stats: [
    { label: "Jardins entretenus", value: "150+" },
    { label: "Clients satisfaits", value: "98%" }
  ]
},

  {
    id: "sci",
    name: "SCI TRIOMPHAL",
    shortName: "SCI TRIOMPHAL",
    slug: "sci-triomphal",
    color: "var(--color-sci)",
    icon: Building2,
    logo: "SCI_TRIONPHAL_1768987167687.png",
    description: "Votre partenaire de confiance pour tous vos projets immobiliers et fonciers.",
    tagline: "L'immobilier d'exception",
    heroImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1600",
    services: ["Achat et Vente", "Location et Gérance", "Promotion immobilière", "Conseil en investissement", "Gestion de syndic"],
    features: ["Portefeuille exclusif", "Accompagnement juridique", "Transparence totale", "Visites virtuelles"],
    stats: [{ label: "Biens gérés", value: "500+" }, { label: "Ventes réalisées", value: "200+" }]
  },
  {
    id: "ca",
    name: "CA-SERVICE",
    shortName: "CA-SERVICE",
    slug: "ca-service",
    color: "var(--color-ca)",
    icon: Car,
    logo: "SERVICE_GLOBAL_1768987167690.png",
    description: "Solutions complètes de mobility : vente, location et entretien automobile.",
    tagline: "La route en toute sérénité",
    heroImage: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1600",
    services: ["Location de véhicules", "Vente de véhicules neufs/occasion", "Lavage auto professionnel", "Entretien rapide", "Gestion de flotte"],
    features: ["Véhicules récents", "Assurance tous risques", "Service 24/7", "Prix compétitifs"],
    stats: [{ label: "Véhicules en parc", value: "120" }, { label: "Locations/mois", value: "450" }]
  },
  {
    id: "ava",
    name: "AVA PRODUCTION",
    shortName: "AVA PROD",
    slug: "ava-production",
    color: "var(--color-ava)",
    icon: PartyPopper,
    logo: "AVA_PRODUCTION_1768987167676.png",
    description: "Créateur d'événements inoubliables : audiovisuel, logistique et traiteur.",
    tagline: "Sublimer vos moments",
    heroImage: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1600",
    services: ["Sonorisation et Éclairage", "Location de tentes/chapiteaux", "Service Traiteur", "Décoration événementielle", "Organisation complète"],
    features: ["Matériel haut de gamme", "Chefs expérimentés", "Scénographie sur mesure", "Coordination J-J"],
    stats: [{ label: "Événements réussis", value: "300+" }, { label: "Invités servis", value: "10k+" }]
  },
  {
    id: "fea",
    name: "FEA ALIMENTATION",
    shortName: "FEA ALIM",
    slug: "fea-alimentation",
    color: "var(--color-fea)",
    icon: Wheat,
    logo: "FEA_ALIMENTATION_1768987167680.png",
    description: "Production agroalimentaire locale de qualité : élevage, agriculture et aviculture.",
    tagline: "Mon alimentation, c'est mon panier",
    heroImage: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=1600",
    services: ["Production avicole", "Agriculture maraîchère", "Élevage porcin", "Distribution en gros", "Vente directe"],
    features: ["Produits frais", "Circuit court", "Bio responsable", "Traçabilité garantie"],
    stats: [{ label: "Tonnes produites", value: "50T" }, { label: "Points de vente", value: "15" }]
  }
];

export const mainStats = [
  { label: "Années d'expérience", value: "15+", icon: Trophy },
  { label: "Projets réalisés", value: "1200+", icon: Target },
  { label: "Clients satisfaits", value: "5000+", icon: Users },
  { label: "Filiales expertes", value: "5", icon: Globe },
];

export const testimonials = [
  {
    name: "Jean-Pierre M.",
    role: "Directeur Général, Entreprise X",
    content: "Le GIE Baobab a su répondre à nos besoins complexes en matière de logistique événementielle avec AVA Production, tout en assurant l'entretien de nos locaux avec CEVEB. Un guichet unique très efficace.",
    filiale: "GIE"
  },
  {
    name: "Marie-Louise K.",
    role: "Particulier",
    content: "J'ai acheté mon terrain via SCI Triomphal et loué les camions pour mon déménagement chez CA-Service. Service impeccable du début à la fin.",
    filiale: "SCI TRIOMPHAL"
  },
  {
    name: "Dr. Ousmane",
    role: "Clinique Santé Plus",
    content: "FEA Alimentation fournit notre cantine en produits frais depuis 2 ans. La qualité est toujours au rendez-vous.",
    filiale: "FEA ALIMENTATION"
  }
];

export const news = [
  {
    id: 1,
    title: "Inauguration du nouveau siège du GIE",
    date: "15 Jan 2026",
    category: "Institutionnel",
    excerpt: "Le GIE Baobab de l'Ogooué ouvre ses portes à Libreville pour centraliser ses 5 pôles d'excellence.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 2,
    title: "SCI Triomphal : Livraison de la Résidence Or",
    date: "10 Jan 2026",
    category: "SCI TRIOMPHAL",
    excerpt: "Une nouvelle étape franchie pour l'immobilier de luxe au Gabon avec la livraison de 20 appartements.",
    image: "https://images.unsplash.com/photo-1600585154340-be6199f7d009?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "AVA Prod : Logistique du Sommet Régional",
    date: "05 Jan 2026",
    category: "AVA PROD",
    excerpt: "Retour en images sur la réussite audiovisuelle et logistique du sommet de l'Ogooué.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 4,
    title: "FEA Alim : Lancement de la récolte bio",
    date: "01 Jan 2026",
    category: "FEA ALIM",
    excerpt: "Nos fermes produisent désormais plus de 10 tonnes de produits maraîchers bio par mois.",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    title: "CA-Service : Extension de la flotte 4x4",
    date: "25 Dec 2025",
    category: "CA-SERVICE",
    excerpt: "Pour vos déplacements sur pistes, nous accueillons 15 nouveaux Land Cruiser dernière génération.",
    image: "https://images.unsplash.com/photo-1562141961-b5d1855d7591?auto=format&fit=crop&q=80&w=800"
  }
];
