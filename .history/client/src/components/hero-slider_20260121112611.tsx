import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight, ArrowRight } from "lucide-react";
import { subsidiaries } from "@/lib/data";
import { cn } from "@/lib/utils";
import QuoteModal from "./quote-modal";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % (subsidiaries.length + 1)); // +1 for Main GIE slide
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slides = [
    {
      id: "gie-main",
      image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=1600",
      title: "GIE BAOBAB DE L'OGOOUE",
      subtitle: "L'excellence multisectorielle au service du Gabon",
      description: "Un groupement unique réunissant expertise et innovation dans 5 secteurs clés.",
      color: "var(--color-primary)",
      link: "/a-propos"
    },
    ...subsidiaries.map(sub => ({
      id: sub.id,
      image: sub.heroImage,
      title: sub.name,
      subtitle: sub.tagline,
      description: sub.description,
      color: sub.color,
      link: `/filiale/${sub.slug}`
    }))
  ];

  return (
    <div className="relative h-[600px] md:h-[700px] w-full overflow-hidden bg-slate-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[6000ms] ease-linear transform scale-105 hover:scale-110"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

          {/* Content */}
          <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
            <div className="max-w-2xl space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <span 
                  className="inline-block px-3 py-1 rounded text-sm font-bold tracking-wider mb-4 text-white"
                  style={{ backgroundColor: slides[current].color }}
                >
                  {slides[current].id === "gie-main" ? "GROUPE" : "FILIALE"}
                </span>
                <h2 className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight">
                  {slides[current].title}
                </h2>
                <p className="text-xl md:text-2xl text-secondary font-medium mt-2">
                  {slides[current].subtitle}
                </p>
                <p className="text-lg text-slate-200 mt-4 max-w-lg">
                  {slides[current].description}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex gap-4 pt-4"
              >
                <Link href={slides[current].link}>
                  <Button size="lg" className="text-lg px-8 bg-white text-slate-900 hover:bg-secondary hover:text-slate-900 border-none cursor-pointer">
                    Découvrir
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                {slides[current].id !== "gie-main" && (
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="text-lg px-8 text-white border-white hover:bg-white/10"
                    onClick={() => setIsQuoteOpen(true)}
                  >
                    Devis gratuit
                  </Button>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300",
              current === index ? "bg-white w-8" : "bg-white/40 hover:bg-white/60"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <QuoteModal 
        open={isQuoteOpen} 
        onOpenChange={setIsQuoteOpen} 
        defaultFiliale={slides[current].id !== "gie-main" ? slides[current].title : ""} 
      />
    </div>
  );
}
