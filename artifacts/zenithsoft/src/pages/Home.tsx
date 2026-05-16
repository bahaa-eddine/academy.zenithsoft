import { useLanguage } from "@/contexts/LanguageContext";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Link } from "wouter";
import { useRef, useEffect, useState, useCallback } from "react";
import { ChevronRight, ArrowRight, ChevronLeft, Cloud, Server } from "lucide-react";
import { 
  SiSpring, SiDocker, 
  SiKubernetes, SiPython, SiReact, SiTensorflow, SiGooglecloud,
  SiVercel, SiStripe, SiLinear, SiOpenai
} from "react-icons/si";

export default function Home() {
  const { language } = useLanguage();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-background">
        <AnimatedBackground />
        
        <motion.div 
          style={{ y, opacity }}
          className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center gap-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            {language === "fr" ? "Nouvelle session : Inscriptions ouvertes" : "New session: Registrations open"}
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60 max-w-5xl"
          >
            {language === "fr" ? "Formez les Leaders Technologiques de Demain" : "Train Tomorrow's Technology Leaders"}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl font-light"
          >
            {language === "fr" 
              ? "L'académie d'excellence pour l'ingénierie logicielle, le cloud, la data et l'intelligence artificielle. Formations immersives pour professionnels exigeants."
              : "The academy of excellence for software engineering, cloud, data, and artificial intelligence. Immersive training for demanding professionals."}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-4"
          >
            <Button size="lg" className="rounded-full h-14 px-8 text-lg shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.5)] transition-all" asChild>
              <Link href="/formations">
                {language === "fr" ? "Découvrir les formations" : "Explore Training"} <ChevronRight className="ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg bg-transparent border-border hover:bg-white/5" asChild>
              <Link href="/contact">
                {language === "fr" ? "Nous contacter" : "Contact Us"}
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
          <span className="text-xs uppercase tracking-widest">{language === "fr" ? "Défiler" : "Scroll"}</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </div>
      </section>

      {/* Tech Marquee */}
      <section className="py-16 border-y border-border bg-card/30 overflow-hidden relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        
        <div className="flex whitespace-nowrap gap-16 animate-[marquee_30s_linear_infinite] mb-8">
          {[...Array(2)].map((_, i) => (
            <div key={`row1-${i}`} className="flex gap-16 items-center text-muted-foreground/50">
              <Server size={48} className="hover:text-primary transition-colors" />
              <SiSpring size={48} className="hover:text-primary transition-colors" />
              <Cloud size={48} className="hover:text-primary transition-colors" />
              <SiDocker size={48} className="hover:text-primary transition-colors" />
              <SiKubernetes size={48} className="hover:text-primary transition-colors" />
              <SiPython size={48} className="hover:text-primary transition-colors" />
              <SiReact size={48} className="hover:text-primary transition-colors" />
              <SiTensorflow size={48} className="hover:text-primary transition-colors" />
              <Cloud size={48} className="hover:text-primary transition-colors" />
              <SiGooglecloud size={48} className="hover:text-primary transition-colors" />
            </div>
          ))}
        </div>
        <div className="flex whitespace-nowrap gap-16 animate-[marquee_40s_linear_infinite_reverse]">
          {[...Array(2)].map((_, i) => (
            <div key={`row2-${i}`} className="flex gap-16 items-center text-muted-foreground/30">
              <SiReact size={32} className="hover:text-primary transition-colors" />
              <SiKubernetes size={32} className="hover:text-primary transition-colors" />
              <SiDocker size={32} className="hover:text-primary transition-colors" />
              <Cloud size={32} className="hover:text-primary transition-colors" />
              <SiPython size={32} className="hover:text-primary transition-colors" />
              <Server size={32} className="hover:text-primary transition-colors" />
              <SiSpring size={32} className="hover:text-primary transition-colors" />
              <Cloud size={32} className="hover:text-primary transition-colors" />
              <SiGooglecloud size={32} className="hover:text-primary transition-colors" />
              <SiTensorflow size={32} className="hover:text-primary transition-colors" />
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Testimonials Carousel */}
      <TestimonialsSection />

      {/* Partners Section */}
      <PartnersSection />

      {/* Features / Why Us */}
      <section className="py-32 bg-background relative border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              {language === "fr" ? "L'Excellence par la Pratique" : "Excellence Through Practice"}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              {language === "fr" 
                ? "Notre pédagogie est basée sur des cas d'usage réels et des environnements de laboratoire hautement sécurisés."
                : "Our pedagogy is based on real-world use cases and highly secure laboratory environments."}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: language === "fr" ? "Laboratoires Cloud" : "Cloud Laboratories",
                desc: language === "fr" ? "Environnements de test réels sur AWS, Azure et GCP." : "Real test environments on AWS, Azure and GCP.",
                icon: "☁️"
              },
              {
                title: language === "fr" ? "Mentorat Expert" : "Expert Mentoring",
                desc: language === "fr" ? "Accompagnement par des architectes en activité." : "Coaching by active architects.",
                icon: "👨‍💻"
              },
              {
                title: language === "fr" ? "Certifications" : "Certifications",
                desc: language === "fr" ? "Préparation intensive aux certifications officielles." : "Intensive preparation for official certifications.",
                icon: "🏅"
              }
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors group"
              >
                <div className="text-4xl mb-6 opacity-80 grayscale group-hover:grayscale-0 transition-all">{f.icon}</div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-3xl opacity-50" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-8">
            {language === "fr" ? "Prêt à transformer votre carrière ?" : "Ready to transform your career?"}
          </h2>
          <Button size="lg" className="rounded-full h-14 px-10 text-lg" asChild>
            <Link href="/contact">{language === "fr" ? "Commencer maintenant" : "Start Now"} <ArrowRight className="ml-2" /></Link>
          </Button>
        </div>
      </section>

    </div>
  );
}

function StatsSection() {
  const { language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { num: 2500, label: language === "fr" ? "Étudiants" : "Students" },
    { num: 150, label: language === "fr" ? "Certifications" : "Certifications" },
    { num: 45, label: language === "fr" ? "Formateurs" : "Trainers" },
    { num: 200, label: language === "fr" ? "Entreprises" : "Companies" },
  ];

  return (
    <section ref={ref} className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-border">
          {stats.map((stat, i) => (
            <div key={i} className="text-center px-4">
              <div className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-primary">
                {isInView ? <Counter from={0} to={stat.num} /> : "0"}+
              </div>
              <div className="mt-2 text-sm md:text-base text-muted-foreground uppercase tracking-widest font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ from, to }: { from: number, to: number }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    let start = from;
    const duration = 2000;
    const increment = (to - from) / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= to) {
        clearInterval(timer);
        setCount(to);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [from, to]);

  return <span>{count}</span>;
}

function TestimonialsSection() {
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Ahmed B.",
      role: "Lead Cloud Architect",
      company: "TechNova Solutions",
      text: language === "fr" 
        ? "La formation Cloud Native de ZenithSoft a complètement changé notre façon de déployer nos applications. Une expertise inégalée au Maroc."
        : "ZenithSoft's Cloud Native training completely changed the way we deploy our applications. Unrivaled expertise in Morocco."
    },
    {
      name: "Sofia M.",
      role: "Senior Data Engineer",
      company: "DataCorp",
      text: language === "fr"
        ? "Les formateurs ne se contentent pas de lire des slides, ils partagent leur expérience du terrain. Le programme Data Engineering est d'un niveau international."
        : "The trainers don't just read slides, they share their field experience. The Data Engineering program is of an international standard."
    },
    {
      name: "Youssef T.",
      role: "DevSecOps Manager",
      company: "SecureFin",
      text: language === "fr"
        ? "J'ai obtenu ma certification CKA du premier coup grâce aux laboratoires pratiques intensifs. L'environnement d'apprentissage est exceptionnel."
        : "I passed my CKA certification on the first try thanks to the intensive hands-on labs. The learning environment is exceptional."
    },
    {
      name: "Leila K.",
      role: "CTO",
      company: "InnovateStart",
      text: language === "fr"
        ? "Nous avons confié l'upskilling de toute notre équipe backend à ZenithSoft. Le ROI a été immédiat sur la qualité de notre code."
        : "We entrusted the upskilling of our entire backend team to ZenithSoft. The ROI was immediate on our code quality."
    }
  ];

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="py-24 bg-background border-t border-border overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              {language === "fr" ? "Ce qu'ils disent de nous" : "What they say about us"}
            </h2>
            <p className="text-muted-foreground text-lg">
              {language === "fr" ? "Des professionnels transformés par nos programmes." : "Professionals transformed by our programs."}
            </p>
          </div>
          <div className="hidden md:flex gap-2">
            <Button variant="outline" size="icon" onClick={prevSlide} className="rounded-full border-border bg-card">
              <ChevronLeft size={20} />
            </Button>
            <Button variant="outline" size="icon" onClick={nextSlide} className="rounded-full border-border bg-card">
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute -left-12 -top-12 text-9xl text-primary/10 font-serif">"</div>
          <div className="overflow-hidden">
            <motion.div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((t, i) => (
                <div key={i} className="w-full flex-shrink-0 px-4">
                  <div className="p-8 md:p-12 rounded-3xl bg-card border border-border">
                    <p className="text-xl md:text-2xl font-light mb-8 italic">"{t.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold">{t.name}</div>
                        <div className="text-sm text-muted-foreground">{t.role}, <span className="text-primary">{t.company}</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
          
          <div className="flex justify-center gap-2 mt-8 md:hidden">
             {testimonials.map((_, i) => (
               <button 
                key={i} 
                onClick={() => setCurrentIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-primary w-6' : 'bg-border'}`} 
              />
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PartnersSection() {
  const { language } = useLanguage();
  
  return (
    <section className="py-24 bg-card/50 border-t border-border">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-muted-foreground">
          {language === "fr" ? "Ils nous font confiance" : "They trust us"}
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { icon: <SiVercel size={40} />, name: "Vercel" },
            { icon: <SiStripe size={40} />, name: "Stripe" },
            { icon: <SiLinear size={40} />, name: "Linear" },
            { icon: <SiOpenai size={40} />, name: "OpenAI" }
          ].map((partner, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-background/50 backdrop-blur border border-border/50 flex flex-col items-center justify-center gap-4 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all hover:bg-background shadow-sm"
            >
              {partner.icon}
              <span className="font-semibold">{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
