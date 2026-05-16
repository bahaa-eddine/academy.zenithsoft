import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { Linkedin, Github, Twitter, Youtube } from "lucide-react";

export function Footer() {
  const { language } = useLanguage();

  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2 text-left">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:bg-primary/40 transition-colors" />
                <span className="text-primary font-bold text-xl relative z-10">Z</span>
              </div>
              <span className="font-bold text-xl tracking-tight">Academy ZenithSoft</span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              {language === "fr" 
                ? "L'intersection de l'ingénierie de précision et du potentiel humain."
                : "The intersection of precision engineering and human potential."}
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-foreground">
              {language === "fr" ? "Navigation" : "Navigation"}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/formations" className="text-muted-foreground hover:text-primary transition-colors">
                  {language === "fr" ? "Formations" : "Training"}
                </Link>
              </li>
              <li>
                <Link href="/experts" className="text-muted-foreground hover:text-primary transition-colors">
                  Experts
                </Link>
              </li>
              <li>
                <Link href="/entreprises" className="text-muted-foreground hover:text-primary transition-colors">
                  {language === "fr" ? "Entreprises" : "Enterprise"}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contact</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Casablanca, Morocco</li>
              <li>contact@zenithsoft.ma</li>
              <li>+212 5XX-XXXXXX</li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Academy ZenithSoft. {language === "fr" ? "Tous droits réservés." : "All rights reserved."}
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">
              {language === "fr" ? "Mentions Légales" : "Legal"}
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              {language === "fr" ? "Politique de Confidentialité" : "Privacy Policy"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
