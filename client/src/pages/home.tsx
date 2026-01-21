import Layout from "@/components/layout";
import HeroSlider from "@/components/hero-slider";
import { subsidiaries, mainStats, testimonials, news } from "@/lib/data";
import { ArrowRight, Quote, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

function Counter({ value, label, icon: Icon }: any) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const target = parseInt(value.replace(/\D/g, ''));

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center space-y-2 p-6 rounded-2xl bg-blue-50/50 border border-blue-100 shadow-sm transition-transform hover:scale-105 duration-300">
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-4 rotate-3"
      >
        <Icon className="w-8 h-8" />
      </motion.div>
      <h3 className="text-4xl md:text-5xl font-heading font-bold text-primary">
        {count}{value.includes('+') ? '+' : value.includes('%') ? '%' : ''}
      </h3>
      <p className="text-blue-900/60 font-bold uppercase tracking-widest text-xs">{label}</p>
    </div>
  );
}

function SubsidiaryCard({ sub }: { sub: any }) {
  return (
    <Link href={`/filiale/${sub.slug}`}>
      <div className="group block h-full cursor-pointer">
        <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-2xl border-none bg-white rounded-[2rem]">
          <div className="p-8 flex flex-col items-center text-center h-full">
            <div className="h-44 w-full flex items-center justify-center mb-6 bg-slate-50 rounded-[1.5rem] p-6 group-hover:scale-110 transition-transform duration-700 shadow-inner overflow-hidden">
              <img 
                src={sub.logo} 
                alt={sub.name} 
                className="w-full h-full object-contain"
                loading="eager"
              />
            </div>
            <h3 className="text-lg font-heading font-extrabold mb-3 group-hover:text-primary transition-colors leading-tight uppercase tracking-tighter">
              {sub.name}
            </h3>
            <p className="text-slate-500 text-[10px] mb-6 line-clamp-3 uppercase font-semibold tracking-widest opacity-60">
              {sub.tagline}
            </p>
            <div className="mt-auto flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 group-hover:bg-primary group-hover:text-white transition-all shadow-md group-hover:shadow-primary/30">
              <ArrowRight className="w-6 h-6" />
            </div>
          </div>
        </Card>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <HeroSlider />

      {/* Intro Stats Section */}
      <section className="py-24 bg-white relative z-10 -mt-16 rounded-t-[3rem] shadow-2xl mx-4 lg:mx-12 border-x border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {mainStats.map((stat, idx) => (
              <Counter key={idx} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4 uppercase tracking-widest">Nos Partenaires</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
            {[
              { name: "TotalEnergies", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/TotalEnergies_logo.svg/1200px-TotalEnergies_logo.svg.png" },
              { name: "Perenco", logo: "https://upload.wikimedia.org/wikipedia/fr/b/bd/Perenco_Logo.svg" },
              { name: "BGFIBank", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/BGFIBank_logo.svg/1024px-BGFIBank_logo.svg.png" },
              { name: "COMILOG", logo: "https://upload.wikimedia.org/wikipedia/fr/4/4e/Logo_Comilog.png" },
              { name: "Aéroport de Libreville", logo: "https://www.adlgabon.com/wp-content/uploads/2018/10/logo-adl.png" }
            ].map((partner, i) => (
              <div key={i} className="flex flex-col items-center gap-3 group">
                <div className="h-16 md:h-20 w-32 md:w-40 flex items-center justify-center bg-white p-4 rounded-xl shadow-sm border border-slate-100 group-hover:shadow-md transition-all duration-300">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://via.placeholder.com/150x50?text=${partner.name}`;
                    }}
                  />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter group-hover:text-primary transition-colors">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subsidiaries Grid */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4 uppercase tracking-tighter">Nos 5 Pôles d'Excellence</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto italic">
              Le GIE Baobab de l'Ogooué fédère cinq entreprises stratégiques au Gabon.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {subsidiaries.map((sub) => (
              <SubsidiaryCard key={sub.id} sub={sub} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-16">Ce que disent nos clients</h2>
          
          <Carousel className="w-full max-w-4xl mx-auto">
            <CarouselContent>
              {testimonials.map((t, i) => (
                <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/2 pl-4">
                  <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 h-full">
                    <Quote className="w-10 h-10 text-secondary mb-4 opacity-50" />
                    <p className="text-lg mb-6 italic opacity-90 leading-relaxed">"{t.content}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary font-bold">
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="font-bold">{t.name}</p>
                        <p className="text-sm opacity-70">{t.role}</p>
                        <p className="text-xs text-secondary mt-1 uppercase tracking-wide">{t.filiale}</p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center mt-8 gap-4">
              <CarouselPrevious className="static translate-y-0 bg-transparent border-white text-white hover:bg-white hover:text-primary" />
              <CarouselNext className="static translate-y-0 bg-transparent border-white text-white hover:bg-white hover:text-primary" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-4">Actualités & Media</h2>
              <p className="text-slate-500 max-w-md">Plongez au cœur de l'action avec nos dernières vidéos et reportages.</p>
            </div>
            <Link href="/actualites">
              <Button size="lg" className="rounded-full bg-primary font-bold shadow-lg shadow-primary/20">Explorer le Blog <ChevronRight className="ml-2 w-5 h-5" /></Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {news.map((item, idx) => (
              <motion.div 
                key={item.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-[450px] rounded-[2rem] overflow-hidden mb-6 shadow-2xl image-hover-blue">
                  <img 
                    src={idx === 0 ? "https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&q=80&w=800" : 
                         idx === 1 ? "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800" :
                         "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800"} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40">
                      <Play className="w-8 h-8 text-white fill-white" />
                    </div>
                  </div>

                  <div className="absolute bottom-8 left-8 right-8 text-white z-40">
                    <Badge className="bg-secondary text-primary border-none mb-4 font-bold">{item.category}</Badge>
                    <p className="text-xs font-bold text-white/70 mb-2 uppercase tracking-widest">{item.date}</p>
                    <h3 className="text-2xl font-bold leading-tight mb-4 group-hover:text-secondary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/80 line-clamp-2 font-light">
                      {item.excerpt}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
