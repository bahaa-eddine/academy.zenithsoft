import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { SiSpring, SiDocker, SiKubernetes, SiPython, SiReact, SiTensorflow } from "react-icons/si";
import { Clock, Shield, Database, Cloud, Server } from "lucide-react";

const categories = ["All", "Java/Spring Boot", "Azure", "DevSecOps", "AI/ML", "Cloud/K8s", "Cybersecurity", "Data Engineering", "React/Frontend"];

export default function Formations() {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");

  const formations = [
    {
      id: 1,
      category: "Java/Spring Boot",
      title: "Java & Spring Boot Masterclass",
      desc: language === "fr" ? "Maîtrisez le développement backend d'entreprise avec Java 17+ et Spring Boot 3." : "Master enterprise backend development with Java 17+ and Spring Boot 3.",
      duration: "10 jours",
      level: "Advanced",
      icon: <Server size={24} />,
      tech: ["Java", "Spring Boot", "Microservices"],
      cert: "Oracle Java SE, Spring Professional"
    },
    {
      id: 2,
      category: "Azure",
      title: "Microsoft Azure Fundamentals & Expert",
      desc: language === "fr" ? "Concevez et déployez des architectures cloud robustes sur Microsoft Azure." : "Design and deploy robust cloud architectures on Microsoft Azure.",
      duration: "7 jours",
      level: "Intermediate",
      icon: <Cloud size={24} />,
      tech: ["Azure", "Cloud", "Architecture"],
      cert: "AZ-900, AZ-104"
    },
    {
      id: 3,
      category: "DevSecOps",
      title: "DevSecOps & CI/CD Pipeline Engineering",
      desc: language === "fr" ? "Intégrez la sécurité dès la conception dans vos pipelines CI/CD." : "Integrate security by design into your CI/CD pipelines.",
      duration: "5 jours",
      level: "Advanced",
      icon: <SiDocker size={24} />,
      tech: ["Docker", "GitLab CI", "Security"],
      cert: "CKA, GitLab CI"
    },
    {
      id: 4,
      category: "AI/ML",
      title: "IA & Machine Learning pour Professionnels",
      desc: language === "fr" ? "Développez des modèles prédictifs et intégrez l'IA générative." : "Develop predictive models and integrate generative AI.",
      duration: "8 jours",
      level: "Intermediate",
      icon: <SiTensorflow size={24} />,
      tech: ["Python", "TensorFlow", "GenAI"],
      cert: "TensorFlow Dev"
    },
    {
      id: 5,
      category: "Cloud/K8s",
      title: "Cloud Native & Kubernetes",
      desc: language === "fr" ? "Orchestrez vos conteneurs en production avec Kubernetes." : "Orchestrate your containers in production with Kubernetes.",
      duration: "6 jours",
      level: "Advanced",
      icon: <SiKubernetes size={24} />,
      tech: ["Kubernetes", "Helm", "Service Mesh"],
      cert: "CKA, CKAD"
    },
    {
      id: 6,
      category: "Cybersecurity",
      title: "Cybersecurity & Ethical Hacking",
      desc: language === "fr" ? "Protégez vos infrastructures contre les attaques avancées." : "Protect your infrastructures against advanced attacks.",
      duration: "7 jours",
      level: "Advanced",
      icon: <Shield size={24} />,
      tech: ["Pentest", "Network", "Security"],
      cert: "CEH, CompTIA Security+"
    },
    {
      id: 7,
      category: "Data Engineering",
      title: "Data Engineering & Analytics",
      desc: language === "fr" ? "Construisez des data lakes et pipelines de données modernes." : "Build modern data lakes and data pipelines.",
      duration: "6 jours",
      level: "Intermediate",
      icon: <Database size={24} />,
      tech: ["Spark", "Databricks", "SQL"],
      cert: "Databricks, Google Cloud"
    },
    {
      id: 8,
      category: "React/Frontend",
      title: "React & Modern Frontend Engineering",
      desc: language === "fr" ? "Créez des interfaces utilisateurs premium et performantes." : "Create premium and performant user interfaces.",
      duration: "5 jours",
      level: "Intermediate",
      icon: <SiReact size={24} />,
      tech: ["React", "TypeScript", "Next.js"],
      cert: "Meta React Dev"
    }
  ];

  const filtered = activeCategory === "All" ? formations : formations.filter(f => f.category === activeCategory);

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto px-4 text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black mb-6">
          {language === "fr" ? "Catalogue des Formations" : "Training Catalog"}
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {language === "fr" 
            ? "Des programmes intensifs conçus pour vous propulser au sommet de l'ingénierie IT."
            : "Intensive programs designed to propel you to the top of IT engineering."}
        </p>
      </div>

      <div className="container mx-auto px-4 mb-12 overflow-x-auto pb-4 hide-scrollbar">
        <div className="flex gap-2 min-w-max justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                  : "bg-card text-muted-foreground hover:bg-card/80 border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((form) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={form.id}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(59,130,246,0.1)] flex flex-col h-full relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 group-hover:-rotate-12 duration-500">
                  {form.icon}
                </div>
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    {form.category}
                  </Badge>
                  <Badge variant="secondary" className="bg-white/5">
                    {form.level}
                  </Badge>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 relative z-10 group-hover:text-primary transition-colors">{form.title}</h3>
                <p className="text-muted-foreground flex-grow mb-6 relative z-10">{form.desc}</p>
                
                <div className="space-y-4 mb-6 relative z-10">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock size={16} className="text-primary" />
                    <span>{form.duration}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {form.tech.map(t => (
                      <span key={t} className="px-2 py-1 text-xs rounded bg-white/5 border border-white/10">{t}</span>
                    ))}
                  </div>
                  <div className="text-sm border-t border-border pt-4">
                    <span className="text-muted-foreground mr-2">{language === "fr" ? "Certif:" : "Cert:"}</span>
                    <span className="font-medium">{form.cert}</span>
                  </div>
                </div>
                
                <Button className="w-full rounded-xl group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all relative z-10" asChild>
                  <Link href="/contact">{language === "fr" ? "S'inscrire" : "Enroll Now"}</Link>
                </Button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
