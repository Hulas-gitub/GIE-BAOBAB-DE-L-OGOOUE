import Layout from "@/components/layout";
import HeroSlider from "@/components/hero-slider";
import { subsidiaries, mainStats, testimonials, news } from "@/lib/data";
import { ArrowRight, Quote, ChevronRight, Play, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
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
  const [isVisible, setIsVisible] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <Link href={`/filiale/${sub.slug}`}>
      <div 
        ref={cardRef}
        className={`group block h-full cursor-pointer transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        style={{ transitionDelay: `${Math.random() * 200}ms` }}
      >
        <div className="p-6 flex flex-col items-center text-center h-full">
          <div className="logo-hover-container h-44 w-full flex items-center justify-center mb-6 p-6 transition-transform duration-700 overflow-hidden relative">
            <img 
              src={sub.logo} 
              alt={sub.name} 
              className="logo-hover-img w-full h-full object-contain"
              loading="eager"
            />
          </div>
          <h3 className="text-lg font-heading font-extrabold mb-3 transition-colors leading-tight uppercase tracking-tighter text-slate-800">
            {sub.name}
          </h3>
          <p className="text-slate-500 text-[10px] mb-6 line-clamp-3 uppercase font-semibold tracking-widest opacity-60">
            {sub.tagline}
          </p>
        </div>
        
        <style jsx>{`
          @keyframes shimmer-gold {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
          }

          @keyframes glow-gold {
            0%, 100% {
              box-shadow: 0 0 20px rgba(251, 191, 36, 0.4),
                          0 0 40px rgba(253, 224, 71, 0.3),
                          0 0 60px rgba(252, 211, 77, 0.2);
            }
            50% {
              box-shadow: 0 0 35px rgba(251, 191, 36, 0.6),
                          0 0 70px rgba(253, 224, 71, 0.5),
                          0 0 100px rgba(252, 211, 77, 0.3);
            }
          }

          @keyframes float-up {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-8px);
            }
          }

          .logo-hover-container::before {
            content: '';
            position: absolute;
            inset: -4px;
            border-radius: 1.5rem;
            background: linear-gradient(
              90deg,
              transparent,
              #fbbf24,
              #fde047,
              #fcd34d,
              #fbbf24,
              transparent
            );
            background-size: 200% 100%;
            opacity: 0;
            transition: opacity 0.4s ease;
            z-index: 0;
            filter: blur(10px);
          }

          .group:hover .logo-hover-container::before {
            opacity: 1;
            animation: shimmer-gold 2s linear infinite, glow-gold 2s ease-in-out infinite;
          }

          .group:hover .logo-hover-container {
            animation: float-up 1s ease-in-out infinite;
          }

          .logo-hover-img {
            transition: all 0.4s ease;
            position: relative;
            z-index: 1;
          }

          .group:hover .logo-hover-img {
            filter: brightness(1.15) drop-shadow(0 8px 20px rgba(251, 191, 36, 0.5));
            transform: scale(1.12);
          }
        `}</style>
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
      <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4 uppercase tracking-widest">
        Nos Partenaires
      </h2>
      <div className="w-20 h-1 bg-primary mx-auto"></div>
    </div>

    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
      {[
        { name: "TotalEnergies", logo: "/attached_assets/totalenergies.png" },
        { name: "Perenco", logo: "/attached_assets/perenco.png" },
        { name: "BGFIBank", logo: "/attached_assets/bgfibank.png" },
        { name: "COMILOG", logo: "/attached_assets/comilog.png" },
        { name: "ADL - Aéroport de Libreville", logo: "/attached_assets/adl-libreville.png" }
      ].map((partner, i) => (
        <div
          key={i}
          className="flex flex-col items-center gap-3 group"
        >
          <div
            className="
              h-20 w-40 flex items-center justify-center
              bg-white p-4 rounded-xl
              border border-slate-100
              shadow-sm
              transition-all duration-500 ease-out
              group-hover:shadow-[0_0_25px_rgba(212,175,55,0.45)]
              group-hover:border-[rgba(212,175,55,0.6)]
              group-hover:scale-105
            "
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="
                max-h-full max-w-full object-contain
                filter grayscale
                transition-all duration-500 ease-out
                group-hover:grayscale-0
                group-hover:drop-shadow-[0_0_12px_rgba(212,175,55,0.65)]
              "
            />
          </div>

          <span
            className="
              text-[10px] font-bold uppercase tracking-tighter
              text-slate-400
              transition-colors duration-300
              group-hover:text-[#d4af37]
            "
          >
            {partner.name}
          </span>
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

      <WhyChooseUs />
    </Layout>
  );
}

function WhyChooseUs() {
  const reasons = [
    {
      title: "FIABILITÉ & INTÉGRITÉ",
      description: "Des processus certifiés et une éthique de travail irréprochable.",
      icon: <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-500">
        <svg className="w-6 h-6 text-[#FFD700]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      </div>
    },
    {
      title: "EXPERTISE GABONAISE",
      description: "Une connaissance parfaite du terrain et des besoins locaux.",
      icon: <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-500">
        <svg className="w-6 h-6 text-[#FFD700]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="8" r="7" />
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
        </svg>
      </div>
    },
    {
      title: "INNOVATION CONTINUE",
      description: "Des solutions modernes et durables pour chaque secteur.",
      icon: <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-500">
        <svg className="w-6 h-6 text-[#FFD700]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      </div>
    }
  ];

  return (
    <>
      <section className="py-24 bg-[#0A0E1A] text-white mb-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[#FFD700] font-bold text-xs tracking-[0.3em] mb-4 uppercase">Notre Force</p>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-16 tracking-tight">Pourquoi choisir le<br />GIE BAOBAB ?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {reasons.map((reason, idx) => (
              <div key={idx} className="group p-10 rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-2">
                {reason.icon}
                <h3 className="text-lg font-bold mb-4 tracking-wider uppercase">{reason.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-w-[200px] mx-auto">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ backgroundColor: "#fefce8" }}
            className="bg-primary p-20 rounded-[4rem] shadow-2xl text-white relative overflow-hidden group transition-all duration-700"
          >
            <div className="absolute top-0 right-0 p-12 opacity-10">
              <ShieldCheck size={200} />
            </div>
            <h2 className="text-5xl font-black mb-8 relative z-10">Prêt à démarrer votre projet ?</h2>
            <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto relative z-10 font-medium leading-relaxed">
              Nos experts sont là pour vous accompagner. Demandez une étude personnalisée dès aujourd'hui.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-primary h-20 px-16 rounded-[2rem] text-xl font-black shadow-2xl hover:scale-110 transition-all flex gap-4 mx-auto group/btn">
                CONTACTEZ-NOUS <ArrowRight className="group-hover/btn:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}