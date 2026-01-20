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

export const subsidiaries: Subsidiary[] = [
  {
    id: "ceveb",
    name: "CEVEB GABON",
    shortName: "CEVEB",
    slug: "ceveb-gabon",
    color: "var(--color-ceveb)",
    icon: Leaf,
    logo: "/attached_assets/CEVEB_GABON_1768912795234.png",
    description: "Expert en entretien et aménagement d'espaces verts pour professionnels et particuliers.",
    tagline: "Un Monde Réel pour Vous",
    heroImage: "https://images.unsplash.com/photo-1592150621344-c7923075a0b7?auto=format&fit=crop&q=80&w=1600",
    services: ["Entretien d'espaces verts", "Aménagement paysager", "Élagage et abattage", "Systèmes d'arrosage", "Traitements phytosanitaires"],
    features: ["Équipe qualifiée", "Matériel professionnel", "Respect de l'environnement", "Intervention rapide"],
    stats: [{ label: "Jardins entretenus", value: "150+" }, { label: "Clients satisfaits", value: "98%" }]
  },
  {
    id: "sci",
    name: "SCI TRIOMPHAL",
    shortName: "SCI TRIOMPHAL",
    slug: "sci-triomphal",
    color: "var(--color-sci)",
    icon: Building2,
    logo: "/attached_assets/SCI_TRIONPHAL_1768912795236.png",
    description: "Votre partenaire de confiance pour tous vos projets immobiliers et fonciers.",
    tagline: "L'immobilier d'exception",
    heroImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1600",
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
    logo: "/attached_assets/SERVICE_GLOBAL_1768912795237.png",
    description: "Solutions complètes de mobilité : vente, location et entretien automobile.",
    tagline: "La route en toute sérénité",
    heroImage: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1600",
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
    logo: "/attached_assets/AVA_PRODUCTION_1768912795233.png",
    description: "Créateur d'événements inoubliables : audiovisuel, logistique et traiteur.",
    tagline: "Sublimer vos moments",
    heroImage: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=1600",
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
    logo: "/attached_assets/FEA_ALIMENTATION_1768912795234.png",
    description: "Production agroalimentaire locale de qualité : élevage, agriculture et aviculture.",
    tagline: "Mon alimentation, c'est mon panier",
    heroImage: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1600",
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
    title: "Inauguration du nouveau siège",
    date: "15 Jan 2026",
    category: "Institutionnel",
    excerpt: "Le GIE Baobab de l'Ogooué est fier d'annoncer l'ouverture de ses nouveaux bureaux à Libreville.",
    image: "/attached_assets/stock_images/professional_busines_887c9534.jpg"
  },
  {
    id: 2,
    title: "Nouvelle flotte de véhicules SUV",
    date: "10 Jan 2026",
    category: "CA-SERVICE",
    excerpt: "CA-Service renforce sa flotte avec 20 nouveaux SUV Toyota pour mieux vous servir sur les routes de l'intérieur.",
    image: "/attached_assets/stock_images/fleet_of_modern_rent_93de61c7.jpg"
  },
  {
    id: 3,
    title: "Promotion Espaces Verts",
    date: "05 Jan 2026",
    category: "CEVEB",
    excerpt: "-20% sur tous les contrats d'entretien annuels signés avant la fin du mois.",
    image: "/attached_assets/stock_images/beautiful_landscaped_5e797217.jpg"
  }
];
