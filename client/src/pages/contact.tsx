import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <Layout>
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&q=80&w=1600" 
            className="w-full h-full object-cover opacity-90" 
            alt="Contact Banner" 
          />
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-[1px]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-heading font-bold text-white mb-4 uppercase tracking-tighter drop-shadow-lg"
          >
            Contactez-nous
          </motion.h1>
          <p className="text-white/95 max-w-2xl mx-auto italic font-medium text-lg drop-shadow">
            Une question ? Un projet ? Notre équipe est à votre écoute pour vous répondre dans les plus brefs délais.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border">
            <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nom complet</label>
                  <Input placeholder="Jean Dupont" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input placeholder="jean@exemple.com" type="email" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Sujet</label>
                <Input placeholder="Renseignement général" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <Textarea placeholder="Comment pouvons-nous vous aider ?" className="min-h-[150px]" />
              </div>
              
              <Button size="lg" className="w-full font-bold">Envoyer le message</Button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold mb-6">Nos Coordonnées</h2>
              <p className="text-slate-600 mb-8">
                Le siège du GIE Baobab de l'Ogooué est situé au cœur de Libreville. Nous vous accueillons dans nos locaux pour discuter de vos projets.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Adresse</h3>
                    <p className="text-slate-600">Quartier Louis, Rue de la Culture<br/>BP 1234, Libreville, Gabon</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Téléphone</h3>
                    <p className="text-slate-600">+241 01 23 45 67</p>
                    <p className="text-slate-600">+241 07 89 10 11</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email</h3>
                    <p className="text-slate-600">contact@gie-baobab.com</p>
                    <p className="text-slate-600">commercial@gie-baobab.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Horaires</h3>
                    <p className="text-slate-600">Lundi - Vendredi : 8h00 - 17h30</p>
                    <p className="text-slate-600">Samedi : 9h00 - 13h00</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="rounded-xl overflow-hidden h-80 border shadow-2xl">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15958.973436034176!2d9.4452033!3d0.4074218!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x107f3ba9e54807d7%3A0xe545c850d533036e!2sLibreville!5e0!3m2!1sfr!2sga!4v1711234567890!5m2!1sfr!2sga" 
                className="w-full h-full border-none"
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
