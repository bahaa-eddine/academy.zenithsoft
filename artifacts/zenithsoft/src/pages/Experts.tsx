import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Linkedin, Github, Twitter } from "lucide-react";

export default function Experts() {
  const { language } = useLanguage();

  const experts = [
    {
      id: 1,
      name: "Dr. Yassine Benali",
      title: "Lead AI & Machine Learning Engineer",
      exp: "12 ans exp",
      initials: "YB",
      color: "bg-blue-500",
      tags: ["AI", "ML", "Python", "TensorFlow"],
      bio: language === "fr" ? "Docteur en IA, Yassine a conçu des architectures de deep learning pour le secteur bancaire avant de rejoindre l'académie." : "PhD in AI, Yassine designed deep learning architectures for the banking sector before joining the academy."
    },
    {
      id: 2,
      name: "Karim Ouazzani",
      title: "Senior Azure & Cloud Architect",
      exp: "10 ans exp",
      initials: "KO",
      color: "bg-cyan-500",
      tags: ["Azure", "Kubernetes", "DevOps"],
      bio: language === "fr" ? "Expert certifié Microsoft, Karim accompagne les entreprises du CAC 40 dans leur migration vers le cloud." : "Microsoft certified expert, Karim supports Fortune 500 companies in their cloud migration."
    },
    {
      id: 3,
      name: "Fatima Ezzahrae Idrissi",
      title: "DevSecOps & CI/CD Specialist",
      exp: "8 ans exp",
      initials: "FI",
      color: "bg-purple-500",
      tags: ["DevSecOps", "Docker", "GitLab"],
      bio: language === "fr" ? "Passionnée d'automatisation, Fatima sécurise les pipelines de livraison continue pour les startups fintech." : "Automation enthusiast, Fatima secures continuous delivery pipelines for fintech startups."
    },
    {
      id: 4,
      name: "Mohamed Rachid Alaoui",
      title: "Java & Spring Boot Expert",
      exp: "14 ans exp",
      initials: "MA",
      color: "bg-orange-500",
      tags: ["Java", "Spring Boot", "Microservices"],
      bio: language === "fr" ? "Architecte logiciel avec une vaste expérience dans la conception de systèmes distribués à grande échelle." : "Software architect with vast experience designing large-scale distributed systems."
    },
    {
      id: 5,
      name: "Nadia Chraibi",
      title: "Cybersecurity Engineer",
      exp: "9 ans exp",
      initials: "NC",
      color: "bg-red-500",
      tags: ["Cybersecurity", "CEH", "Pentest"],
      bio: language === "fr" ? "Ancienne consultante en sécurité offensive, Nadia forme les équipes aux meilleures pratiques de défense." : "Former offensive security consultant, Nadia trains teams in best defense practices."
    },
    {
      id: 6,
      name: "Amine Tazi",
      title: "Data Engineering Lead",
      exp: "7 ans exp",
      initials: "AT",
      color: "bg-green-500",
      tags: ["Data Engineering", "Spark", "Databricks"],
      bio: language === "fr" ? "Expert en traitement de données massives, Amine a mis en place des data lakes pour des géants du e-commerce." : "Big data processing expert, Amine implemented data lakes for e-commerce giants."
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto px-4 text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-black mb-6">
          {language === "fr" ? "Nos Experts & Formateurs" : "Our Experts & Trainers"}
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {language === "fr" 
            ? "Apprenez avec des professionnels en activité qui façonnent l'industrie technologique au quotidien."
            : "Learn from active professionals who shape the tech industry every day."}
        </p>
      </div>

      <div className="container mx-auto px-4 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experts.map((expert, i) => (
            <motion.div
              key={expert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(59,130,246,0.15)] flex flex-col items-center text-center relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className={`w-24 h-24 rounded-full ${expert.color} flex items-center justify-center text-white text-3xl font-bold mb-6 shadow-lg relative`}>
                {expert.initials}
                <div className="absolute inset-0 rounded-full border-2 border-white/20 scale-110" />
              </div>
              
              <h3 className="text-2xl font-bold mb-1">{expert.name}</h3>
              <p className="text-primary font-medium mb-2">{expert.title}</p>
              <p className="text-sm text-muted-foreground mb-6">{expert.exp}</p>
              
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {expert.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
              
              <p className="text-muted-foreground/80 text-sm mb-8 flex-grow">{expert.bio}</p>
              
              <div className="flex gap-4">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-[#0A66C2] hover:text-white transition-colors">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-[#1DA1F2] hover:text-white transition-colors">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-white hover:text-black transition-colors">
                  <Github size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <section className="border-t border-border pt-24 pb-12 bg-card/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">
            {language === "fr" ? "Les Valeurs de l'Académie" : "Academy Values"}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: language === "fr" ? "Innovation" : "Innovation", desc: "Toujours à la pointe." },
              { label: language === "fr" ? "Excellence" : "Excellence", desc: "Le plus haut standard." },
              { label: language === "fr" ? "Impact" : "Impact", desc: "Des résultats concrets." },
              { label: language === "fr" ? "Collaboration" : "Collaboration", desc: "La force du réseau." }
            ].map((v, i) => (
              <div key={i}>
                <h4 className="text-xl font-bold text-foreground mb-2">{v.label}</h4>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
