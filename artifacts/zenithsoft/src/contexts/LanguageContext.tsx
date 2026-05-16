import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "fr" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  fr: {
    "nav.home": "Accueil",
    "nav.formations": "Formations",
    "nav.experts": "Experts",
    "nav.entreprises": "Entreprises",
    "nav.blog": "Blog",
    "nav.contact": "Contact",
    "nav.register": "S'inscrire",
    
    "hero.title": "Formez les Leaders Technologiques de Demain",
    "hero.subtitle": "L'académie d'excellence pour l'ingénierie logicielle, le cloud, la data et l'intelligence artificielle.",
    "hero.cta.primary": "Découvrir les formations",
    "hero.cta.secondary": "Nous contacter",
    
    "stats.students": "Étudiants",
    "stats.certifications": "Certifications",
    "stats.trainers": "Formateurs",
    "stats.partners": "Entreprises partenaires",
    
    "footer.tagline": "L'intersection de l'ingénierie de précision et du potentiel humain.",
    "footer.rights": "Tous droits réservés.",
  },
  en: {
    "nav.home": "Home",
    "nav.formations": "Training",
    "nav.experts": "Experts",
    "nav.entreprises": "Enterprise",
    "nav.blog": "Blog",
    "nav.contact": "Contact",
    "nav.register": "Register",
    
    "hero.title": "Train Tomorrow's Technology Leaders",
    "hero.subtitle": "The academy of excellence for software engineering, cloud, data, and artificial intelligence.",
    "hero.cta.primary": "Explore Training",
    "hero.cta.secondary": "Contact Us",
    
    "stats.students": "Students",
    "stats.certifications": "Certifications",
    "stats.trainers": "Trainers",
    "stats.partners": "Partner Companies",
    
    "footer.tagline": "The intersection of precision engineering and human potential.",
    "footer.rights": "All rights reserved.",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("app_language") as Language;
    return saved || "fr";
  });

  useEffect(() => {
    localStorage.setItem("app_language", language);
  }, [language]);

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
