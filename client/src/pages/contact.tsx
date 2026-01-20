import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <Layout>
      <div className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Contactez-nous</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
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
            
            <div className="rounded-xl overflow-hidden h-64 border shadow-sm">
              <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-500">
                [Carte Google Maps Intégrée]
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
