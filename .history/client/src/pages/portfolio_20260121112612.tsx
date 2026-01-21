import Layout from "@/components/layout";
import { useState } from "react";
import { subsidiaries } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Aménagement Paysager - Résidence Sablière",
    category: "CEVEB",
    year: "2025",
    image: "https://images.unsplash.com/photo-1558905734-b83d442a1b41?auto=format&fit=crop&q=80&w=800",
    description: "Création complète d'un jardin tropical avec système d'arrosage automatique."
  },
  {
    id: 2,
    title: "Construction Immeuble R+5",
    category: "SCI TRIOMPHAL",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600585154340-be6199f7d009?auto=format&fit=crop&q=80&w=800",
    description: "Promotion immobilière au centre-ville, standing de luxe."
  },
  {
    id: 3,
    title: "Gala de Charité - Présidence",
    category: "AVA PROD",
    year: "2025",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800",
    description: "Organisation complète, sonorisation, lumière et traiteur pour 500 personnes."
  },
  {
    id: 4,
    title: "Fourniture Cantines Scolaires",
    category: "FEA ALIM",
    year: "2025",
    image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=800",
    description: "Approvisionnement hebdomadaire en produits frais locaux pour 10 écoles."
  },
  {
    id: 5,
    title: "Location Flotte ONG Environnement",
    category: "CA-SERVICE",
    year: "2024",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800",
    description: "Mise à disposition de 15 pickups 4x4 pour mission en forêt."
  },
  {
    id: 6,
    title: "Entretien Siège Banque Centrale",
    category: "CEVEB",
    year: "2025",
    image: "https://images.unsplash.com/photo-1558905734-b83d442a1b41?auto=format&fit=crop&q=80&w=800",
    description: "Contrat annuel d'entretien des espaces verts et plantes intérieures."
  }
];

export default function PortfolioPage() {
  const [filter, setFilter] = useState("Tous");

  const categories = ["Tous", ...subsidiaries.map(s => s.shortName)];
  
  const filteredProjects = filter === "Tous" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <Layout>
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600" 
            className="w-full h-full object-cover" 
            alt="Portfolio Banner" 
          />
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-[1px]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-heading font-bold text-white mb-4 uppercase tracking-tighter drop-shadow-lg"
          >
            Nos Réalisations
          </motion.h1>
          <p className="text-white/95 max-w-2xl mx-auto italic font-medium text-lg drop-shadow">
            Découvrez comment nous transformons les projets de nos clients en succès concrets.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map(cat => (
            <Button
              key={cat}
              variant={filter === cat ? "default" : "outline"}
              onClick={() => setFilter(cat)}
              className="rounded-full px-6"
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="group relative rounded-xl overflow-hidden shadow-lg cursor-pointer"
              >
                <div className="aspect-[4/3] w-full">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="transform md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-secondary text-xs font-bold tracking-wider uppercase mb-2 block">
                      {project.category} • {project.year}
                    </span>
                    <h3 className="text-white font-bold text-xl mb-2">{project.title}</h3>
                    <p className="text-white/80 text-sm line-clamp-2">{project.description}</p>
                  </div>
                </div>
                
                {/* Mobile visible text (outside overlay logic fallback) */}
                <div className="md:hidden p-4 bg-white">
                    <span className="text-primary text-xs font-bold tracking-wider uppercase mb-1 block">
                      {project.category} • {project.year}
                    </span>
                    <h3 className="font-bold text-lg text-slate-900">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </Layout>
  );
}
