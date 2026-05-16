import { useLanguage } from "@/contexts/LanguageContext";
import { MapPin, Phone, Mail, MessageSquare, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useState, useEffect } from "react";
import { FORMATIONS_DATA } from "@/data/formations";
import { motion } from "framer-motion";

export default function Contact() {
  const { language } = useLanguage();
  const [subject, setSubject] = useState("formation");
  const [selectedFormation, setSelectedFormation] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("formation");
    if (code) {
      setSubject("formation");
      setSelectedFormation(code);
    }
  }, []);

  const faqs = [
    {
      q: language === "fr" ? "Où se déroulent les formations ?" : "Where do the trainings take place?",
      a: language === "fr" ? "Nos formations se déroulent dans nos locaux à Casablanca, ou directement chez le client pour les formations intra-entreprise. Des formats hybrides sont également possibles." : "Our trainings take place at our premises in Casablanca, or directly at the client's site for intra-company trainings. Hybrid formats are also possible."
    },
    {
      q: language === "fr" ? "Les certifications sont-elles incluses ?" : "Are certifications included?",
      a: language === "fr" ? "Oui, le passage de la certification officielle (voucher) est inclus dans le prix de la plupart de nos formations qualifiantes." : "Yes, the official certification exam (voucher) is included in the price of most of our qualifying trainings."
    },
    {
      q: language === "fr" ? "Proposez-vous des facilités de paiement ?" : "Do you offer payment facilities?",
      a: language === "fr" ? "Absolument. Les particuliers peuvent régler en plusieurs fois sans frais. Contactez notre équipe pour plus de détails." : "Absolutely. Individuals can pay in several installments without fees. Contact our team for more details."
    },
    {
      q: language === "fr" ? "Quel est le pré-requis pour les formations ?" : "What are the prerequisites for the trainings?",
      a: language === "fr" ? "Chaque formation a ses propres pré-requis détaillés sur la fiche programme. Un entretien d'évaluation est prévu avant chaque inscription." : "Each training has its own prerequisites detailed on the program sheet. An evaluation interview is scheduled before each registration."
    },
    {
      q: language === "fr" ? "Faites-vous de l'accompagnement post-formation ?" : "Do you provide post-training support?",
      a: language === "fr" ? "Oui, tous nos alumnis bénéficient d'un accès à notre plateforme communautaire et à des sessions de mentorat pendant 3 mois après la formation." : "Yes, all our alumni benefit from access to our community platform and mentoring sessions for 3 months after the training."
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background pt-28 md:pt-32 pb-20">
      <div className="container mx-auto px-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            {language === "fr" ? "Contact & Inscription" : "Contact & Registration"}
          </h1>
          <p className="text-lg text-muted-foreground">
            {language === "fr"
              ? "Notre équipe est à votre disposition pour construire votre parcours d'excellence."
              : "Our team is at your disposal to build your path to excellence."}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">

          {/* Left: Info + FAQ */}
          <div className="space-y-10">
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: <MapPin size={22} />,
                  label: "Campus",
                  value: "Technopark, Casablanca\nMorocco",
                  color: "text-primary bg-primary/10",
                },
                {
                  icon: <Phone size={22} />,
                  label: language === "fr" ? "Téléphone" : "Phone",
                  value: "+212 5XX-XXXXXX\nLun-Ven, 9h-18h",
                  color: "text-primary bg-primary/10",
                },
                {
                  icon: <Mail size={22} />,
                  label: "Email",
                  value: "contact@zenithsoft.ma",
                  color: "text-primary bg-primary/10",
                },
                {
                  icon: <MessageSquare size={22} />,
                  label: "WhatsApp",
                  value: "+212 6XX-XXXXXX",
                  color: "text-[#25D366] bg-[#25D366]/10",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="p-5 rounded-2xl bg-card border border-border flex flex-col items-center text-center gap-3 hover:border-primary/40 transition-colors"
                >
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center ${item.color}`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-0.5">{item.label}</h3>
                    <p className="text-xs text-muted-foreground whitespace-pre-line">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">FAQ</h3>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-border">
                    <AccordionTrigger className="text-left text-sm font-medium hover:text-primary transition-colors">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-card border border-border rounded-3xl p-6 md:p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-56 h-56 bg-primary/10 blur-3xl pointer-events-none rounded-full" />

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 flex flex-col items-center justify-center h-full min-h-64 text-center gap-4 py-12"
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary text-3xl font-bold">
                  ✓
                </div>
                <h3 className="text-2xl font-bold">
                  {language === "fr" ? "Message envoyé !" : "Message sent!"}
                </h3>
                <p className="text-muted-foreground text-sm max-w-xs">
                  {language === "fr"
                    ? "Notre équipe vous contactera dans les 24 heures."
                    : "Our team will contact you within 24 hours."}
                </p>
                <Button variant="outline" className="mt-4 rounded-full" onClick={() => setSubmitted(false)}>
                  {language === "fr" ? "Nouveau message" : "New message"}
                </Button>
              </motion.div>
            ) : (
              <>
                <h3 className="text-xl font-bold mb-5 relative z-10">
                  {language === "fr" ? "Envoyez-nous un message" : "Send us a message"}
                </h3>

                <form className="space-y-4 relative z-10" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        {language === "fr" ? "Nom" : "First Name"}
                      </label>
                      <input
                        type="text"
                        required
                        data-testid="input-firstname"
                        className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        {language === "fr" ? "Prénom" : "Last Name"}
                      </label>
                      <input
                        type="text"
                        required
                        data-testid="input-lastname"
                        className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Email</label>
                    <input
                      type="email"
                      required
                      data-testid="input-email"
                      className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      {language === "fr" ? "Sujet" : "Subject"}
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (e.target.value !== "formation") setSelectedFormation("");
                      }}
                      data-testid="select-subject"
                      className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                    >
                      <option value="formation">
                        {language === "fr" ? "Inscription à une formation" : "Course Registration"}
                      </option>
                      <option value="enterprise">
                        {language === "fr" ? "Devis entreprise" : "Enterprise Quote"}
                      </option>
                      <option value="info">
                        {language === "fr" ? "Demande d'information" : "General Inquiry"}
                      </option>
                    </select>
                  </div>

                  {/* Formation picker — visible only when subject = formation */}
                  {subject === "formation" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-1.5"
                    >
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                        <GraduationCap size={13} />
                        {language === "fr" ? "Formation choisie" : "Selected Training"}
                      </label>
                      <select
                        value={selectedFormation}
                        onChange={(e) => setSelectedFormation(e.target.value)}
                        required={subject === "formation"}
                        data-testid="select-formation"
                        className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">
                          {language === "fr" ? "— Choisir une formation —" : "— Choose a training —"}
                        </option>
                        {FORMATIONS_DATA.map((f) => (
                          <option key={f.code} value={f.code}>
                            [{f.code}] {language === "fr" ? f.titleFr : f.titleEn}
                          </option>
                        ))}
                      </select>
                      {selectedFormation && (
                        <p className="text-xs text-primary/80 flex items-center gap-1 pt-0.5">
                          <span className="font-mono bg-primary/10 px-1.5 py-0.5 rounded text-primary font-medium">
                            {selectedFormation}
                          </span>
                          <span className="text-muted-foreground">
                            {language === "fr" ? "sélectionnée" : "selected"}
                          </span>
                        </p>
                      )}
                    </motion.div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Message</label>
                    <textarea
                      rows={4}
                      data-testid="input-message"
                      className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-11 rounded-xl text-sm font-semibold mt-2 shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-shadow"
                    data-testid="button-submit-contact"
                  >
                    {language === "fr" ? "Envoyer le message" : "Send Message"}
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        </div>

        {/* Map */}
        <div className="max-w-6xl mx-auto mt-16 rounded-3xl overflow-hidden border border-border h-72 relative bg-card flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-transparent" />
          <div className="relative z-10 flex flex-col items-center p-6 bg-background/80 backdrop-blur rounded-2xl border border-border shadow-xl">
            <MapPin className="text-primary mb-2" size={28} />
            <h3 className="font-bold">Academy ZenithSoft HQ</h3>
            <p className="text-muted-foreground text-sm mt-0.5">Technopark, Casablanca, Morocco</p>
          </div>
        </div>
      </div>
    </div>
  );
}
