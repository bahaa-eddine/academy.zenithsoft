export interface FormationData {
  id: number;
  code: string;
  category: string;
  titleFr: string;
  titleEn: string;
  descFr: string;
  descEn: string;
  duration: string;
  tech: string[];
}

export const FORMATIONS_DATA: FormationData[] = [
  {
    id: 1,
    code: "JSB-001",
    category: "Java/Spring Boot",
    titleFr: "Java & Spring Boot Masterclass",
    titleEn: "Java & Spring Boot Masterclass",
    descFr: "Maîtrisez le développement backend d'entreprise avec Java 17+ et Spring Boot 3.",
    descEn: "Master enterprise backend development with Java 17+ and Spring Boot 3.",
    duration: "10 jours",
    tech: ["Java", "Spring Boot", "Microservices"],
  },
  {
    id: 2,
    code: "AZR-002",
    category: "Azure",
    titleFr: "Microsoft Azure Fundamentals & Expert",
    titleEn: "Microsoft Azure Fundamentals & Expert",
    descFr: "Concevez et déployez des architectures cloud robustes sur Microsoft Azure.",
    descEn: "Design and deploy robust cloud architectures on Microsoft Azure.",
    duration: "7 jours",
    tech: ["Azure", "Cloud", "Architecture"],
  },
  {
    id: 3,
    code: "DSO-003",
    category: "DevSecOps",
    titleFr: "DevSecOps & CI/CD Pipeline Engineering",
    titleEn: "DevSecOps & CI/CD Pipeline Engineering",
    descFr: "Intégrez la sécurité dès la conception dans vos pipelines CI/CD.",
    descEn: "Integrate security by design into your CI/CD pipelines.",
    duration: "5 jours",
    tech: ["Docker", "GitLab CI", "Security"],
  },
  {
    id: 4,
    code: "AIM-004",
    category: "AI/ML",
    titleFr: "IA & Machine Learning pour Professionnels",
    titleEn: "AI & Machine Learning for Professionals",
    descFr: "Développez des modèles prédictifs et intégrez l'IA générative.",
    descEn: "Develop predictive models and integrate generative AI.",
    duration: "8 jours",
    tech: ["Python", "TensorFlow", "GenAI"],
  },
  {
    id: 5,
    code: "CNK-005",
    category: "Cloud/K8s",
    titleFr: "Cloud Native & Kubernetes",
    titleEn: "Cloud Native & Kubernetes",
    descFr: "Orchestrez vos conteneurs en production avec Kubernetes.",
    descEn: "Orchestrate your containers in production with Kubernetes.",
    duration: "6 jours",
    tech: ["Kubernetes", "Helm", "Service Mesh"],
  },
  {
    id: 6,
    code: "CYB-006",
    category: "Cybersecurity",
    titleFr: "Cybersecurity & Ethical Hacking",
    titleEn: "Cybersecurity & Ethical Hacking",
    descFr: "Protégez vos infrastructures contre les attaques avancées.",
    descEn: "Protect your infrastructures against advanced attacks.",
    duration: "7 jours",
    tech: ["Pentest", "Network", "Security"],
  },
  {
    id: 7,
    code: "DTE-007",
    category: "Data Engineering",
    titleFr: "Data Engineering & Analytics",
    titleEn: "Data Engineering & Analytics",
    descFr: "Construisez des data lakes et pipelines de données modernes.",
    descEn: "Build modern data lakes and data pipelines.",
    duration: "6 jours",
    tech: ["Spark", "Databricks", "SQL"],
  },
  {
    id: 8,
    code: "RFE-008",
    category: "React/Frontend",
    titleFr: "React & Modern Frontend Engineering",
    titleEn: "React & Modern Frontend Engineering",
    descFr: "Créez des interfaces utilisateurs premium et performantes.",
    descEn: "Create premium and performant user interfaces.",
    duration: "5 jours",
    tech: ["React", "TypeScript", "Next.js"],
  },
];
