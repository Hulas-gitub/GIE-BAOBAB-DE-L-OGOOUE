import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { subsidiaries } from "@/lib/data";
import { Menu, X, ChevronDown, Phone, Mail, MapPin, User, Facebook, Instagram, Music2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import QuoteModal from "./quote-modal";
import LoginModal from "@/components/login-modal";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 text-xs md:text-sm hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> +241 01 23 45 67
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4" /> giedelogooué2026@gmail.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Libreville, Gabon
            </span>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
          scrolled ? "bg-background/80 backdrop-blur-md shadow-sm border-border" : "bg-transparent"
        )}
      >
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2">
              <img src={`${import.meta.env.BASE_URL}GIE_1768913784409.png`}     alt="GIE BAOBAB" className="h-25 w-auto object-contain" />
              <div className="hidden lg:block leading-tight">
                <h1 className="font-heading font-bold text-lg text-primary">GIE BAOBAB</h1>
                <p className="text-xs text-muted-foreground tracking-widest">DE L'OGOOUE</p>
              </div>
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link href="/">
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Accueil
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-slate-900 data-[state=open]:bg-transparent">Nos Filiales</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[400px] gap-2 p-4 md:grid-cols-1 lg:w-[500px] bg-white rounded-xl shadow-2xl">
                      {subsidiaries.map((sub) => (
                        <Link key={sub.id} href={`/filiale/${sub.slug}`}>
                          <a className="group flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100">
                            <div className="h-12 w-16 flex items-center justify-center shrink-0 bg-white rounded shadow-sm p-1 group-hover:scale-105 transition-transform">
                              <img src={sub.logo} alt={sub.name} className="max-h-full max-w-full object-contain" />
                            </div>
                            <div className="flex flex-col">
                              <span className="font-heading font-bold text-slate-900 group-hover:text-primary transition-colors text-sm uppercase tracking-tight">
                                {sub.name}
                              </span>
                              <p className="text-[10px] text-muted-foreground line-clamp-1 uppercase font-semibold tracking-tighter opacity-60">
                                {sub.tagline}
                              </p>
                            </div>
                          </a>
                        </Link>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/a-propos">
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      À Propos
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/actualites">
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Actualités
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/portfolio">
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Portfolio
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link href="/contact">
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Contact
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* CTA & Mobile Menu */}
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                <User className="h-4 w-4" /> Membre
              </div>
            ) : (
              <Button 
                variant="outline"
                size="sm"
                onClick={() => setIsLoginOpen(true)}
                className="hidden md:flex border-primary text-primary hover:bg-primary/5 font-semibold"
              >
                Accès
              </Button>
            )}

            <Button 
              onClick={() => setIsQuoteOpen(true)}
              size="sm"
              className="hidden md:flex bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold"
            >
              Demander un devis
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/">
                    <a className="text-lg font-medium hover:text-primary transition-colors">Accueil</a>
                  </Link>
                  <div className="flex flex-col gap-2">
                    <span className="text-lg font-medium text-muted-foreground">Nos Filiales</span>
                    {subsidiaries.map((sub) => (
                      <Link key={sub.id} href={`/filiale/${sub.slug}`}>
                        <a className="pl-4 py-2 border-l-2 text-sm hover:bg-accent rounded-r-md transition-all flex items-center gap-2" style={{ borderColor: sub.color }}>
                          <sub.icon className="h-4 w-4" />
                          {sub.shortName}
                        </a>
                      </Link>
                    ))}
                  </div>
                  <Link href="/a-propos">
                    <a className="text-lg font-medium hover:text-primary transition-colors">À Propos</a>
                  </Link>
                  <Link href="/actualites">
                    <a className="text-lg font-medium hover:text-primary transition-colors">Actualités</a>
                  </Link>
                  <Link href="/contact">
                    <a className="text-lg font-medium hover:text-primary transition-colors">Contact</a>
                  </Link>
                  <Button onClick={() => setIsQuoteOpen(true)} className="mt-4 w-full bg-secondary text-secondary-foreground">
                    Demander un devis
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-200 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <img src={`${import.meta.env.BASE_URL}GIE_1768913784409.png`} alt="GIE Logo"className="h-30 w-auto bg-white rounded p-1"/>

                <span className="font-heading font-bold text-xl text-white">GIE BAOBAB</span>
              </div>
              <p className="text-sm text-slate-400">
                Un groupement dynamique au service du développement économique du Gabon à travers 5 pôles d'excellence.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Music2 className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><MessageSquare className="w-5 h-5" /></a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-heading font-semibold text-white mb-6">Liens Rapides</h3>
              <ul className="space-y-3 text-sm">
                <li><Link href="/"><a className="hover:text-secondary transition-colors">Accueil</a></Link></li>
                <li><Link href="/a-propos"><a className="hover:text-secondary transition-colors">À Propos</a></Link></li>
                <li><Link href="/actualites"><a className="hover:text-secondary transition-colors">Actualités</a></Link></li>
                <li><Link href="/portfolio"><a className="hover:text-secondary transition-colors">Réalisations</a></Link></li>
                <li><Link href="/contact"><a className="hover:text-secondary transition-colors">Contact</a></Link></li>
              </ul>
            </div>

            {/* Filiales */}
            <div>
              <h3 className="font-heading font-semibold text-white mb-6">Nos Filiales</h3>
              <ul className="space-y-3 text-sm">
                {subsidiaries.map(sub => (
                  <li key={sub.id}>
                    <Link href={`/filiale/${sub.slug}`}>
                      <a className="hover:text-white transition-colors flex items-center gap-2 group">
                        <span className="w-1.5 h-1.5 rounded-full group-hover:scale-150 transition-transform" style={{ backgroundColor: sub.color }}></span>
                        {sub.shortName}
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="font-heading font-semibold text-white mb-6">Newsletter</h3>
              <p className="text-sm text-slate-400 mb-4">Restez informé de nos activités et promotions.</p>
              <form className="flex flex-col gap-2">
                <input 
                  type="email" 
                  placeholder="Votre email" 
                  className="bg-slate-800 border-none rounded px-4 py-2 text-sm focus:ring-1 focus:ring-secondary"
                />
                <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  S'abonner
                </Button>
              </form>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <div className="text-center md:text-left">
              <p>&copy; {new Date().getFullYear()} GIE BAOBAB DE L'OGOOUE. Tous droits réservés.</p>
              <p className="mt-1 text-[10px] opacity-50 uppercase tracking-widest font-bold text-primary italic">DESIGN réalisé par DJYEMBI HULAS BRILYS</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-slate-300">Mentions Légales</a>
              <a href="#" className="hover:text-slate-300">Confidentialité</a>
              <a href="#" className="hover:text-slate-300">CGU</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <QuoteModal open={isQuoteOpen} onOpenChange={setIsQuoteOpen} />
      <LoginModal open={isLoginOpen} onOpenChange={setIsLoginOpen} onSuccess={() => setIsLoggedIn(true)} />
    </div>
  );
}
