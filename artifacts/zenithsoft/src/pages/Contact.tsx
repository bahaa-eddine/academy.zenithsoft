import { useLanguage } from "@/contexts/LanguageContext";
import { MapPin, Phone, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Contact() {
  const { language } = useLanguage();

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

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="container mx-auto px-4 mb-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            {language === "fr" ? "Contact & Inscription" : "Contact & Registration"}
          </h1>
          <p className="text-xl text-muted-foreground">
            {language === "fr" ? "Notre équipe est à votre disposition pour construire votre parcours d'excellence." : "Our team is at your disposal to build your path to excellence."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info & FAQ */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-card border border-border flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                  <MapPin size={24} />
                </div>
                <h3 className="font-bold mb-2">Campus</h3>
                <p className="text-sm text-muted-foreground">Technopark, Casablanca<br/>Morocco</p>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                  <Phone size={24} />
                </div>
                <h3 className="font-bold mb-2">{language === "fr" ? "Téléphone" : "Phone"}</h3>
                <p className="text-sm text-muted-foreground">+212 5XX-XXXXXX<br/>Lun-Ven, 9h-18h</p>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                  <Mail size={24} />
                </div>
                <h3 className="font-bold mb-2">Email</h3>
                <p className="text-sm text-muted-foreground">contact@zenithsoft.ma</p>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center text-[#25D366] mb-4">
                  <MessageSquare size={24} />
                </div>
                <h3 className="font-bold mb-2">WhatsApp</h3>
                <p className="text-sm text-muted-foreground">+212 6XX-XXXXXX</p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">FAQ</h3>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-border">
                    <AccordionTrigger className="text-left font-medium hover:text-primary transition-colors">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card border border-border rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-3xl pointer-events-none rounded-full" />
            
            <h3 className="text-2xl font-bold mb-6 relative z-10">
              {language === "fr" ? "Envoyez-nous un message" : "Send us a message"}
            </h3>
            
            <form className="space-y-4 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{language === "fr" ? "Nom" : "First Name"}</label>
                  <input type="text" className="w-full bg-background border border-border rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{language === "fr" ? "Prénom" : "Last Name"}</label>
                  <input type="text" className="w-full bg-background border border-border rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <input type="email" className="w-full bg-background border border-border rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">{language === "fr" ? "Sujet" : "Subject"}</label>
                <select className="w-full bg-background border border-border rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary appearance-none">
                  <option>{language === "fr" ? "Inscription à une formation" : "Course Registration"}</option>
                  <option>{language === "fr" ? "Devis entreprise" : "Enterprise Quote"}</option>
                  <option>{language === "fr" ? "Demande d'information" : "General Inquiry"}</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <textarea rows={5} className="w-full bg-background border border-border rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary resize-none"></textarea>
              </div>
              
              <Button type="submit" className="w-full h-12 text-md mt-4">
                {language === "fr" ? "Envoyer le message" : "Send Message"}
              </Button>
            </form>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="max-w-6xl mx-auto mt-20 rounded-3xl overflow-hidden border border-border h-96 relative bg-card flex items-center justify-center">
          <div className="absolute inset-0 opacity-20 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Casablanca,Morocco&zoom=13&size=1200x400&style=feature:all|element:labels|visibility:off&style=feature:water|element:geometry|color:0x000000')] bg-cover bg-center grayscale" />
          <div className="relative z-10 flex flex-col items-center p-6 bg-background/80 backdrop-blur rounded-2xl border border-border">
            <MapPin className="text-primary mb-2" size={32} />
            <h3 className="font-bold text-lg">Academy ZenithSoft HQ</h3>
            <p className="text-muted-foreground text-sm">Casablanca, Morocco</p>
          </div>
        </div>
      </div>
    </div>
  );
}
