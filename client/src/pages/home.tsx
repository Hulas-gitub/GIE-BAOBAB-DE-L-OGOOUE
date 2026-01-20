import Layout from "@/components/layout";
import HeroSlider from "@/components/hero-slider";
import { subsidiaries, mainStats, testimonials, news } from "@/lib/data";
import { ArrowRight, Quote, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <HeroSlider />

      {/* Intro Stats Section */}
      <section className="py-16 bg-white relative z-10 -mt-10 rounded-t-3xl shadow-xl mx-4 lg:mx-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {mainStats.map((stat, idx) => (
              <div key={idx} className="text-center space-y-2">
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                  <stat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900">{stat.value}</h3>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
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
              <Link key={sub.id} href={`/filiale/${sub.slug}`}>
                <a className="group block h-full">
                  <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-2xl border-none bg-white">
                    <div className="p-6 flex flex-col items-center text-center h-full">
                      <div className="h-32 w-full flex items-center justify-center mb-6 bg-slate-50 rounded-2xl p-4 group-hover:scale-110 transition-transform duration-500">
                        <img 
                          src={sub.logo} 
                          alt={sub.name} 
                          className="max-h-full max-w-full object-contain filter drop-shadow-md"
                        />
                      </div>
                      <h3 className="text-lg font-heading font-extrabold mb-3 group-hover:text-primary transition-colors leading-tight">
                        {sub.name}
                      </h3>
                      <p className="text-slate-500 text-xs mb-6 line-clamp-3">
                        {sub.description}
                      </p>
                      <div className="mt-auto flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 group-hover:bg-primary group-hover:text-white transition-all">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </Card>
                </a>
              </Link>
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
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-2">Actualités</h2>
              <p className="text-slate-600">Les dernières nouvelles du GIE et de ses filiales.</p>
            </div>
            <Link href="/actualites">
              <Button variant="outline" className="hidden md:flex">Voir tout <ChevronRight className="ml-2 w-4 h-4" /></Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="relative h-60 rounded-xl overflow-hidden mb-4">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold text-slate-900">
                    {item.category}
                  </div>
                </div>
                <p className="text-sm text-slate-500 mb-2">{item.date}</p>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm line-clamp-2">
                  {item.excerpt}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/actualites">
              <Button variant="outline">Voir toutes les actualités</Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
