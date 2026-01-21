import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Users, Target, Rocket } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <Layout>
      <div className="relative h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1600" 
            className="w-full h-full object-cover" 
            alt="About Banner" 
          />
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-[1px]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-heading font-bold text-white mb-6 uppercase tracking-tighter"
          >
            À Propos de Nous
          </motion.h1>
          <p className="text-white/80 max-w-2xl mx-auto italic font-light text-xl leading-relaxed">
            Un acteur majeur du développement économique au Gabon, porté par l'excellence et l'innovation.
          </p>
        </div>
      </div>

      {/* Vision / Mission */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-6 text-slate-900">Notre Vision</h2>
              <div className="space-y-6 text-lg text-slate-600">
                <p>
                  Fondé en 2020, le GIE Baobab a rapidement su s'imposer comme un acteur incontournable de l'économie locale. Notre structure en Groupement d'Intérêt Économique nous permet de mutualiser nos ressources, nos compétences et notre réseau pour servir nos clients avec plus d'efficacité.
                </p>
                <p>
                  Nous croyons en un développement durable et intégré. Que ce soit dans l'agroalimentaire avec FEA, l'immobilier avec SCI Triomphal ou l'événementiel avec AVA, nous appliquons les mêmes standards de qualité et d'exigence.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                  <Target className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-bold text-lg mb-2">Mission</h3>
                  <p className="text-sm text-slate-600">Accompagner le développement du Gabon par des services de qualité internationale.</p>
                </div>
                <div className="bg-secondary/10 p-6 rounded-xl border border-secondary/20">
                  <Rocket className="w-8 h-8 text-secondary-foreground mb-3" />
                  <h3 className="font-bold text-lg mb-2">Innovation</h3>
                  <p className="text-sm text-slate-600">Investir constamment dans de nouvelles technologies et méthodes.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1600" 
                alt="GIE Headquarters" 
                className="rounded-2xl shadow-2xl z-10 relative"
              />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary rounded-full blur-3xl -z-10 opacity-50"></div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary rounded-full blur-3xl -z-10 opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">Nos Valeurs</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Les principes qui guident nos actions au quotidien.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Intégrité", desc: "Nous agissons avec honnêteté et transparence dans toutes nos relations commerciales." },
              { icon: Users, title: "Engagement", desc: "Nous sommes totalement dévoués à la satisfaction de nos clients et au bien-être de nos équipes." },
              { icon: Target, title: "Excellence", desc: "Nous visons la plus haute qualité dans chaque prestation, chaque produit, chaque interaction." }
            ].map((v, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
                <div className="w-16 h-16 mx-auto bg-slate-100 rounded-full flex items-center justify-center text-primary mb-6">
                  <v.icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-xl mb-4">{v.title}</h3>
                <p className="text-slate-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
