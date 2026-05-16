import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Search, Calendar, Clock, ChevronRight } from "lucide-react";
import { Link } from "wouter";

const categories = ["All", "AI", "Cloud", "DevOps", "Cybersecurity", "Emerging Tech"];

export default function Blog() {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const articles = [
    {
      id: 1,
      category: "AI",
      title: "L'IA Générative Révolutionne la Formation Professionnelle",
      excerpt: "Comment les grands modèles de langage transforment l'apprentissage technique et accélèrent la montée en compétences des développeurs.",
      author: "Dr. Yassine Benali",
      date: "12 Oct 2023",
      readTime: "8 min",
      image: "bg-blue-900/40"
    },
    {
      id: 2,
      category: "Cloud",
      title: "Azure vs AWS vs GCP: Choisir le Bon Cloud en 2025",
      excerpt: "Une analyse comparative approfondie des trois géants du cloud public pour vous aider à définir votre stratégie multi-cloud.",
      author: "Karim Ouazzani",
      date: "05 Oct 2023",
      readTime: "6 min",
      image: "bg-cyan-900/40"
    },
    {
      id: 3,
      category: "DevOps",
      title: "DevSecOps: Intégrer la Sécurité dans votre Pipeline CI/CD",
      excerpt: "Les meilleures pratiques pour passer du DevOps au DevSecOps sans ralentir vos cycles de déploiement.",
      author: "Fatima Idrissi",
      date: "28 Sep 2023",
      readTime: "7 min",
      image: "bg-purple-900/40"
    },
    {
      id: 4,
      category: "Cybersecurity",
      title: "Zero Trust Architecture: Le Futur de la Cybersécurité",
      excerpt: "Pourquoi le modèle périmétrique est mort et comment implémenter une véritable architecture Zero Trust.",
      author: "Nadia Chraibi",
      date: "15 Sep 2023",
      readTime: "5 min",
      image: "bg-red-900/40"
    },
    {
      id: 5,
      category: "Cloud",
      title: "Kubernetes en Production: Leçons Apprises",
      excerpt: "Retours d'expérience après la migration de 50 clusters en production pour des clients institutionnels.",
      author: "Karim Ouazzani",
      date: "02 Sep 2023",
      readTime: "9 min",
      image: "bg-blue-900/40"
    },
    {
      id: 6,
      category: "Emerging Tech",
      title: "Data Lakehouse: La Prochaine Révolution du Data Engineering",
      excerpt: "Comment la convergence des data warehouses et des data lakes redéfinit l'analyse de données à grande échelle.",
      author: "Amine Tazi",
      date: "20 Aug 2023",
      readTime: "6 min",
      image: "bg-green-900/40"
    }
  ];

  const filtered = articles.filter(a => {
    const matchesCat = activeCategory === "All" || a.category === activeCategory;
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featured = filtered.length > 0 ? filtered[0] : null;
  const rest = filtered.length > 1 ? filtered.slice(1) : [];

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto px-4 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12 border-b border-border pb-8">
          <div>
            <h1 className="text-4xl md:text-6xl font-black mb-4">
              {language === "fr" ? "Insights & Expertise" : "Insights & Expertise"}
            </h1>
            <p className="text-xl text-muted-foreground">
              {language === "fr" ? "Derniers articles, tutoriels et réflexions de nos experts." : "Latest articles, tutorials and thoughts from our experts."}
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <input 
              type="text" 
              placeholder={language === "fr" ? "Rechercher..." : "Search..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-card border border-border rounded-full pl-10 pr-4 py-2 focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 hide-scrollbar mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:bg-card/80 border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {featured && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative rounded-3xl overflow-hidden border border-border bg-card mb-12 hover:border-primary/50 transition-colors cursor-pointer"
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className={`h-64 md:h-full min-h-[300px] ${featured.image} relative`}>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent md:bg-gradient-to-r" />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex gap-2 mb-4">
                  <span className="text-xs font-bold text-primary tracking-wider uppercase">{featured.category}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-primary transition-colors">{featured.title}</h2>
                <p className="text-muted-foreground text-lg mb-6 line-clamp-3">{featured.excerpt}</p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/50">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{featured.author}</span>
                    <span className="flex items-center gap-1"><Calendar size={14} /> {featured.date}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {featured.readTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/30 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all cursor-pointer"
            >
              <div className={`h-48 ${article.image} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <span className="absolute top-4 left-4 bg-background/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary">
                  {article.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">{article.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 line-clamp-3 flex-grow">{article.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border/50">
                  <span className="font-medium text-foreground">{article.author}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {article.readTime}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
