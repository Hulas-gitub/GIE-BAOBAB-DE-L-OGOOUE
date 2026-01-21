import Layout from "@/components/layout";
import { useState } from "react";
import { news, subsidiaries } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Calendar, ArrowRight, ThumbsUp, MessageCircle, Send, User, Play } from "lucide-react";
import { Link } from "wouter";
import { toast } from "@/hooks/use-toast";
import LoginModal from "@/components/login-modal";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
function getYoutubeEmbedUrl(url?: string): string {
  if (!url) return "";

  // ✅ YouTube Shorts : https://www.youtube.com/shorts/VIDEO_ID
  if (url.includes("/shorts/")) {
    const id = url.split("/shorts/")[1].split("?")[0];
    return `https://www.youtube.com/embed/${id}`;
  }

  // https://www.youtube.com/watch?v=VIDEO_ID
  if (url.includes("watch?v=")) {
    const id = url.split("watch?v=")[1].split("&")[0];
    return `https://www.youtube.com/embed/${id}`;
  }

  // https://youtu.be/VIDEO_ID
  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/")[1].split("?")[0];
    return `https://www.youtube.com/embed/${id}`;
  }

  // Déjà au bon format embed
  if (url.includes("youtube.com/embed")) {
    return url;
  }

  return "";
}

export default function NewsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [likes, setLikes] = useState<Record<number, number>>({ 1: 24, 2: 15, 3: 42 });
  const [activeComments, setActiveComments] = useState<Record<number, boolean>>({});
  const [commentsList, setCommentsList] = useState<Record<number, {id: number, user: string, text: string, date: string}[]>>({
    1: [{ id: 101, user: "Moussa B.", text: "Superbe inauguration ! Fier du GIE.", date: "16 Jan 2026" }],
    2: [{ id: 102, user: "Alice G.", text: "Les nouveaux SUV sont magnifiques.", date: "11 Jan 2026" }]
  });

  const allPublicComments = Object.values(commentsList).flat().sort((a, b) => b.id - a.id);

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

  const handleComment = (e: React.FormEvent, itemId: number) => {
    e.preventDefault();
    if (handleInteraction("commenter")) {
      if (!commentText.trim()) return;
      const newComment = {
        id: Date.now(),
        user: "Vous (Membre)",
        text: commentText,
        date: "Aujourd'hui"
      };
      setCommentsList(prev => ({
        ...prev,
        [itemId]: [newComment, ...(prev[itemId] || [])]
      }));
      toast({ title: "Commentaire publié", description: "Votre message est maintenant visible." });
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
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1600" 
            className="w-full h-full object-cover" 
            alt="News Banner" 
          />
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-[1px]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 uppercase tracking-tighter drop-shadow-lg"
          >
            Actualités
          </motion.h1>
          <p className="text-white/95 max-w-2xl mx-auto italic font-medium text-lg drop-shadow">
            Restez au cœur de l'excellence du GIE Baobab de l'Ogooué à travers nos récits et réalisations.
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredNews.map((item) => (
              <div key={item.id} className="group border rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 bg-white flex flex-col h-full border-slate-100">
              <div className="relative h-64 overflow-hidden">
  {item.video ? (
    <div className="w-full h-full relative bg-black">
      <iframe
        src={getYoutubeEmbedUrl(item.video)}
        title={item.title}
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  ) : (
    <img
      src={item.image}
      alt={item.title}
      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
    />
  )}

  <Badge className="absolute top-4 right-4 bg-primary/90 text-white border-none px-4 py-1 font-bold z-10">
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
                  
                  {/* Interactions Section */}
                  <div className="pt-6 border-t border-slate-50 space-y-4 mt-auto">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-4">
                        <button 
                          onClick={() => handleLike(item.id)}
                          className="flex items-center gap-1.5 text-slate-500 hover:text-primary transition-colors text-sm font-medium"
                        >
                          <ThumbsUp className={cn("h-4 w-4", isLoggedIn && "fill-primary text-primary")} />
                          {likes[item.id] || 0}
                        </button>
                        <button 
                          onClick={() => {
                            setActiveComments(prev => ({ ...prev, [item.id]: !prev[item.id] }));
                          }}
                          className="flex items-center gap-1.5 text-slate-500 hover:text-primary transition-colors text-sm font-medium"
                        >
                          <MessageCircle className="h-4 w-4" />
                          {(commentsList[item.id]?.length || 0) + (item.id * 3)}
                        </button>
                      </div>
                    </div>

                    {/* Comments Input (visible only when icon clicked and logged in) */}
                    {activeComments[item.id] && (
                      <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="pt-4 border-t border-slate-50"
                      >
                        {isLoggedIn ? (
                          <div className="flex gap-3 items-start">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                              <User className="h-4 w-4 text-primary" />
                            </div>
                            <form onSubmit={(e) => handleComment(e, item.id)} className="flex-1 flex gap-2">
                              <Input 
                                placeholder="Écrire un commentaire..." 
                                className="h-8 text-[10px] bg-white border-slate-200"
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                              />
                              <button type="submit" className="h-8 w-8 bg-primary rounded-full shrink-0 flex items-center justify-center text-white">
                                <Send className="h-3 w-3" />
                              </button>
                            </form>
                          </div>
                        ) : (
                          <p className="text-[10px] text-center text-muted-foreground py-2 italic">
                            Veuillez vous connecter pour commenter.
                          </p>
                        )}
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* New Sidebar for All Comments */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h3 className="text-xl font-heading font-bold mb-6 text-slate-900 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                Espace Commentaires
              </h3>
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {allPublicComments.length > 0 ? (
                  allPublicComments.map((comment) => (
                    <div key={comment.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 animate-in fade-in slide-in-from-right-2">
                      <div className="flex justify-between mb-2">
                        <span className="font-bold text-xs text-primary">{comment.user}</span>
                        <span className="text-[10px] text-slate-400">{comment.date}</span>
                      </div>
                      <p className="text-slate-600 text-sm italic leading-relaxed">"{comment.text}"</p>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-slate-400 text-sm py-8 italic">Aucun commentaire pour le moment.</p>
                )}
              </div>
            </div>
          </div>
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
