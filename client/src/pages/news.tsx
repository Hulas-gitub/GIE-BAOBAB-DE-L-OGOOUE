import Layout from "@/components/layout";
import { useState } from "react";
import { news, subsidiaries } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Calendar, ArrowRight, ThumbsUp, MessageCircle, Send, User } from "lucide-react";
import { Link } from "wouter";
import { toast } from "@/hooks/use-toast";
import LoginModal from "@/components/login-modal";
import { cn } from "@/lib/utils";

export default function NewsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [likes, setLikes] = useState<Record<number, number>>({ 1: 24, 2: 15, 3: 42 });

  const categories = ["Tous", "Institutionnel", ...subsidiaries.map(s => s.shortName)];

  const handleInteraction = (action: string) => {
    if (!isLoggedIn) {
      setIsLoginOpen(true);
      toast({
        title: "Connexion requise",
        description: `Vous devez être connecté pour ${action}.`,
        variant: "destructive"
      });
      return false;
    }
    return true;
  };

  const handleLike = (id: number) => {
    if (handleInteraction("liker")) {
      setLikes(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
      toast({ title: "Merci !", description: "Votre mention j'aime a été prise en compte." });
    }
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (handleInteraction("commenter")) {
      if (!commentText.trim()) return;
      toast({ title: "Commentaire envoyé", description: "Votre commentaire sera visible après modération." });
      setCommentText("");
    }
  };

  const filteredNews = news.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Tous" || item.category === selectedCategory || 
                            (selectedCategory === "Institutionnel" && item.category === "Institutionnel"); // logic fix for mapping
    
    // Fix for mapping since "CEVEB" in data might match "CEVEB" in category list
    // Simple filter logic for prototype
    return matchesSearch && (selectedCategory === "Tous" || item.category.includes(selectedCategory) || selectedCategory.includes(item.category));
  });

  return (
    <Layout>
      <div className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Actualités</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Restez informé des dernières réalisations, événements et annonces du GIE Baobab de l'Ogooué.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 justify-between items-center">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(cat => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat)}
                className="rounded-full"
              >
                {cat}
              </Button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Rechercher..." 
              className="pl-9" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((item) => (
            <div key={item.id} className="group border rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 bg-white flex flex-col h-full border-slate-100">
              <div className="relative h-64 overflow-hidden">
                {/* Simulated video/HD image of African people as requested */}
                <img 
                  src={item.id === 1 ? "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800" : 
                       item.id === 2 ? "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" :
                       "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800"} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <Badge className="absolute top-4 right-4 bg-primary/90 text-white border-none px-3 py-1">
                  {item.category}
                </Badge>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4 uppercase font-bold tracking-widest">
                  <Calendar className="h-3 w-3" />
                  {item.date}
                </div>
                <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-primary transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm line-clamp-3 mb-6 flex-1 leading-relaxed">
                  {item.excerpt}
                </p>
                
                {/* Interactions Section */}
                <div className="pt-6 border-t border-slate-50 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <button 
                        onClick={() => handleLike(item.id)}
                        className="flex items-center gap-1.5 text-slate-500 hover:text-primary transition-colors text-sm font-medium"
                      >
                        <ThumbsUp className={cn("h-4 w-4", isLoggedIn && "fill-primary text-primary")} />
                        {likes[item.id] || 0}
                      </button>
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                        <MessageCircle className="h-4 w-4" />
                        {item.id * 3}
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary font-bold">
                      Voir plus
                    </Button>
                  </div>

                  {/* Comment Space */}
                  <div className="space-y-3">
                    <div className="flex gap-3 items-start">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                        <User className="h-4 w-4 text-slate-400" />
                      </div>
                      <form onSubmit={handleComment} className="flex-1 flex gap-2">
                        <Input 
                          placeholder="Ajouter un commentaire..." 
                          className="h-8 text-xs bg-slate-50 border-none focus-visible:ring-1"
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                        />
                        <Button type="submit" size="icon" className="h-8 w-8 bg-primary rounded-full cursor-pointer">
                          <Send className="h-3 w-3" />
                        </Button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <LoginModal open={isLoginOpen} onOpenChange={setIsLoginOpen} onSuccess={() => setIsLoggedIn(true)} />

        {filteredNews.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            Aucun article ne correspond à votre recherche.
          </div>
        )}
      </div>
    </Layout>
  );
}
