import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Building2, Users, Rocket, BrainCircuit, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Entreprises() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="pt-40 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              {language === "fr" ? "Transformez votre capital humain en " : "Transform your human capital into "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                {language === "fr" ? "avantage compétitif." : "competitive advantage."}
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10">
              {language === "fr" 
                ? "Programmes de formation sur mesure et conseil en transformation digitale pour les entreprises ambitieuses."
                : "Custom training programs and digital transformation consulting for ambitious companies."}
            </p>
            <Button size="lg" className="rounded-full h-14 px-8 text-lg" onClick={() => document.getElementById('contact-form')?.scrollIntoView({behavior: 'smooth'})}>
              {language === "fr" ? "Demander un devis" : "Request a quote"} <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-card/50 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: <Users size={32} />,
                title: language === "fr" ? "Formation Corporate" : "Corporate Training",
                desc: language === "fr" ? "Upskilling intensif de vos équipes techniques sur les dernières technologies." : "Intensive upskilling of your technical teams on the latest technologies."
              },
              {
                icon: <Building2 size={32} />,
                title: language === "fr" ? "Conseil Digital" : "Digital Consulting",
                desc: language === "fr" ? "Accompagnement architectural pour vos migrations cloud et microservices." : "Architectural support for your cloud and microservices migrations."
              },
              {
                icon: <Rocket size={32} />,
                title: language === "fr" ? "Programmes Sur-Mesure" : "Custom Programs",
                desc: language === "fr" ? "Création de cursus spécifiques adaptés à votre stack technique." : "Creation of specific courses adapted to your technical stack."
              },
              {
                icon: <BrainCircuit size={32} />,
                title: language === "fr" ? "Transformation IA" : "AI Transformation",
                desc: language === "fr" ? "Intégration de l'IA générative dans vos processus métiers." : "Integration of generative AI into your business processes."
              }
            ].map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-background border border-border flex gap-6 group hover:border-primary/50 transition-colors"
              >
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  {s.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                  <p className="text-muted-foreground">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-16">
            {language === "fr" ? "Notre Processus" : "Our Process"}
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 z-0" />
            
            {[
              { step: "01", title: "Discovery" },
              { step: "02", title: "Design" },
              { step: "03", title: "Delivery" },
              { step: "04", title: "Results" }
            ].map((p, i) => (
              <div key={i} className="relative z-10 bg-background px-6 py-4 rounded-xl border border-border shadow-sm flex flex-col items-center min-w-[160px]">
                <div className="text-sm text-primary font-bold mb-1">{p.step}</div>
                <div className="font-semibold">{p.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-24 bg-card">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-background rounded-3xl p-8 md:p-12 border border-border shadow-xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-4">{language === "fr" ? "Parlez-nous de vos besoins" : "Tell us about your needs"}</h2>
              <p className="text-muted-foreground">
                {language === "fr" ? "Nos experts vous recontacteront sous 24h." : "Our experts will contact you within 24h."}
              </p>
            </div>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{language === "fr" ? "Nom complet" : "Full Name"}</label>
                  <input type="text" className="w-full bg-card border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{language === "fr" ? "Entreprise" : "Company"}</label>
                  <input type="text" className="w-full bg-card border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="Acme Corp" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email pro</label>
                  <input type="email" className="w-full bg-card border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="john@company.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{language === "fr" ? "Téléphone" : "Phone"}</label>
                  <input type="tel" className="w-full bg-card border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="+212 6XX-XXXXXX" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <textarea rows={4} className="w-full bg-card border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder={language === "fr" ? "Détaillez vos besoins de formation..." : "Detail your training needs..."}></textarea>
              </div>
              <Button type="submit" className="w-full h-14 text-lg rounded-xl">
                {language === "fr" ? "Envoyer la demande" : "Send Request"}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
