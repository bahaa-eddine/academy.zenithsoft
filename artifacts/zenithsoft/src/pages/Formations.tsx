import { useState, useMemo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { SiSpring, SiDocker, SiKubernetes, SiPython, SiReact, SiTensorflow } from "react-icons/si";
import { Clock, Shield, Database, Cloud, Server, Search, X } from "lucide-react";
import { FORMATIONS_DATA } from "@/data/formations";

const categories = ["All", "Java/Spring Boot", "Azure", "DevSecOps", "AI/ML", "Cloud/K8s", "Cybersecurity", "Data Engineering", "React/Frontend"];

const ICONS: Record<number, JSX.Element> = {
  1: <Server size={48} />,
  2: <Cloud size={48} />,
  3: <SiDocker size={48} />,
  4: <SiTensorflow size={48} />,
  5: <SiKubernetes size={48} />,
  6: <Shield size={48} />,
  7: <Database size={48} />,
  8: <SiReact size={48} />,
};

const ICONS_SM: Record<number, JSX.Element> = {
  1: <Server size={20} />,
  2: <Cloud size={20} />,
  3: <SiDocker size={20} />,
  4: <SiTensorflow size={20} />,
  5: <SiKubernetes size={20} />,
  6: <Shield size={20} />,
  7: <Database size={20} />,
  8: <SiReact size={20} />,
};

export default function Formations() {
  const { language } = useLanguage();
  const [, navigate] = useLocation();
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = activeCategory === "All" ? FORMATIONS_DATA : FORMATIONS_DATA.filter(f => f.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(f =>
        (language === "fr" ? f.titleFr : f.titleEn).toLowerCase().includes(q) ||
        (language === "fr" ? f.descFr : f.descEn).toLowerCase().includes(q) ||
        f.tech.some(t => t.toLowerCase().includes(q)) ||
        f.code.toLowerCase().includes(q)
      );
    }
    return list;
  }, [activeCategory, search, language]);

  const handleEnroll = (code: string) => {
    navigate(`/contact?formation=${code}`);
  };

  return (
    <div className="min-h-screen bg-background pt-28 md:pt-32 pb-20">
      <div className="container mx-auto px-4 text-center mb-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black mb-4"
        >
          {language === "fr" ? "Catalogue des Formations" : "Training Catalog"}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          {language === "fr"
            ? "Des programmes intensifs conçus pour vous propulser au sommet de l'ingénierie IT."
            : "Intensive programs designed to propel you to the top of IT engineering."}
        </motion.p>
      </div>

      {/* Search bar */}
      <div className="container mx-auto px-4 mb-6 max-w-xl">
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={language === "fr" ? "Rechercher une formation…" : "Search a training…"}
            data-testid="input-formation-search"
            className="w-full bg-card border border-border rounded-full pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Category filters */}
      <div className="container mx-auto px-4 mb-10 overflow-x-auto pb-2">
        <div className="flex gap-2 min-w-max mx-auto w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              data-testid={`filter-${cat}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                  : "bg-card text-muted-foreground hover:bg-card/80 border border-border hover:border-primary/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="container mx-auto px-4 mb-6">
        <p className="text-sm text-muted-foreground text-center">
          {filtered.length === 0
            ? (language === "fr" ? "Aucune formation trouvée" : "No training found")
            : language === "fr"
              ? `${filtered.length} formation${filtered.length > 1 ? "s" : ""} trouvée${filtered.length > 1 ? "s" : ""}`
              : `${filtered.length} training${filtered.length > 1 ? "s" : ""} found`}
        </p>
      </div>

      {/* Cards */}
      <div className="container mx-auto px-4">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((form) => {
              const title = language === "fr" ? form.titleFr : form.titleEn;
              const desc = language === "fr" ? form.descFr : form.descEn;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  key={form.id}
                  className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(59,130,246,0.1)] flex flex-col h-full relative overflow-hidden"
                  data-testid={`card-formation-${form.id}`}
                >
                  {/* Background icon */}
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-15 transition-opacity transform group-hover:scale-110 group-hover:-rotate-12 duration-500 text-primary">
                    {ICONS[form.id]}
                  </div>

                  {/* Header: category badge + code */}
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="flex items-center gap-2">
                      <div className="text-primary/70">
                        {ICONS_SM[form.id]}
                      </div>
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-xs">
                        {form.category}
                      </Badge>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground/60 bg-card border border-border/50 px-2 py-0.5 rounded">
                      {form.code}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-2 relative z-10 group-hover:text-primary transition-colors leading-snug">
                    {title}
                  </h3>
                  <p className="text-muted-foreground flex-grow mb-5 relative z-10 text-sm leading-relaxed">
                    {desc}
                  </p>

                  <div className="space-y-3 mb-5 relative z-10">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock size={14} className="text-primary shrink-0" />
                      <span>{form.duration}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {form.tech.map(tech => (
                        <span key={tech} className="px-2 py-0.5 text-xs rounded-md bg-background border border-border/60 text-muted-foreground">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="w-full rounded-xl group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all relative z-10"
                    onClick={() => handleEnroll(form.code)}
                    data-testid={`button-enroll-${form.id}`}
                  >
                    {language === "fr" ? "S'inscrire" : "Enroll Now"}
                  </Button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
