import { useEffect } from "react";
import { useRoute } from "wouter";
import Layout from "@/components/layout";
import { subsidiaries, testimonials } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Star } from "lucide-react";
import NotFound from "@/pages/not-found";
import { useState } from "react";
import QuoteModal from "@/components/quote-modal";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function SubsidiaryPage() {
  const [match, params] = useRoute("/filiale/:slug");
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.slug]);

  if (!match || !params) return <NotFound />;

  const sub = subsidiaries.find((s) => s.slug === params.slug);
  if (!sub) return <NotFound />;

  return (
    <Layout>
      {/* Banner Hero */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden bg-slate-900">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${sub.heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="bg-white p-2 rounded-lg">
                <img src={sub.logo} alt={sub.name} className="h-12 w-auto object-contain" />
              </div>
              <span className="text-white/80 text-lg tracking-widest font-light border-l border-white/30 pl-4">
                FILIALE DU GIE BAOBAB
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-6xl font-heading font-bold text-white mb-4"
            >
              {sub.name}
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl md:text-2xl font-light text-white/90 mb-8 max-w-2xl"
              style={{ color: sub.color }}
            >
              {sub.tagline}
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button 
                size="lg" 
                onClick={() => setIsQuoteOpen(true)}
                className="text-lg px-8 border-none text-white hover:opacity-90 transition-opacity"
                style={{ backgroundColor: sub.color }}
              >
                Demander un devis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content Split */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Content (2/3) */}
            <div className="lg:col-span-2 space-y-12">
              
              {/* Introduction */}
              <div>
                <h2 className="text-3xl font-heading font-bold mb-6 text-slate-900">
                  Nos Services & Expertise
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  {sub.description} Nous mettons à votre disposition une équipe d'experts et du matériel de pointe pour garantir la réussite de vos projets. Que vous soyez un particulier ou une entreprise, nous adaptons nos solutions à vos besoins spécifiques.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {sub.services.map((service, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-xl border bg-slate-50 hover:bg-white hover:shadow-md transition-all">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1" style={{ backgroundColor: `${sub.color}20`, color: sub.color }}>
                        <Check className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 mb-1">{service}</h3>
                        <p className="text-sm text-slate-500">Service professionnel complet avec garantie de satisfaction.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats Strip */}
              <div className="bg-slate-900 text-white rounded-2xl p-8 flex flex-wrap justify-around gap-8 text-center">
                {sub.stats.map((stat, i) => (
                  <div key={i}>
                    <p className="text-3xl font-bold mb-1" style={{ color: sub.color }}>{stat.value}</p>
                    <p className="text-sm opacity-80 uppercase tracking-wide">{stat.label}</p>
                  </div>
                ))}
                <div>
                  <p className="text-3xl font-bold mb-1" style={{ color: sub.color }}>24/7</p>
                  <p className="text-sm opacity-80 uppercase tracking-wide">Support</p>
                </div>
              </div>

              {/* FAQ / Details */}
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6 text-slate-900">Questions Fréquentes</h2>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>Comment obtenir un devis rapide ?</AccordionTrigger>
                    <AccordionContent>
                      Il vous suffit de cliquer sur le bouton "Demander un devis" et de remplir le formulaire. Notre équipe commerciale vous répondra sous 24h ouvrées.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Intervenez-vous hors de Libreville ?</AccordionTrigger>
                    <AccordionContent>
                      Oui, nous couvrons tout le territoire national. Des frais de déplacement peuvent s'appliquer selon la zone géographique.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>Proposez-vous des contrats à l'année ?</AccordionTrigger>
                    <AccordionContent>
                      Absolument. Nous proposons des contrats de maintenance et de suivi annuel qui vous permettent de bénéficier de tarifs préférentiels.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

            </div>

            {/* Right Sidebar (1/3) */}
            <div className="space-y-8">
              
              {/* Sticky Card */}
              <div className="sticky top-24">
                <div className="bg-white rounded-2xl shadow-xl border p-6 mb-8">
                  <h3 className="text-xl font-bold mb-4">Pourquoi nous choisir ?</h3>
                  <ul className="space-y-4 mb-8">
                    {sub.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-700">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: sub.color }}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full h-12 text-lg font-bold text-white shadow-lg transition-transform hover:-translate-y-1"
                    style={{ backgroundColor: sub.color }}
                    onClick={() => setIsQuoteOpen(true)}
                  >
                    Obtenir une estimation
                  </Button>
                  <p className="text-center text-xs text-muted-foreground mt-4">
                    Réponse garantie sous 24h
                  </p>
                </div>

                {/* Testimonial Widget */}
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                  <div className="flex gap-1 mb-4">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="italic text-slate-600 mb-4 text-sm">
                    "Service impeccable et équipe très professionnelle. Je recommande vivement {sub.shortName} pour leur sérieux."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs">
                      MK
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Marc K.</p>
                      <p className="text-xs text-slate-500">Client Vérifié</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <QuoteModal open={isQuoteOpen} onOpenChange={setIsQuoteOpen} defaultFiliale={sub.name} />
    </Layout>
  );
}
