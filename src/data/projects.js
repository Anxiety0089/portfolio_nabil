export const projects = [
  {
    id: 1,
    num: "01",
    title: "Assistant virtuel de bien-être émotionnel",
    type: "PFE · Binôme",
    category: ["AI/ML", "Web"],
    description:
      "Chatbot intelligent avec détection d'émotions par NLP, recommandations personnalisées et module Mood Tracker. Architecture Flask + SQLite avec modèles de Machine Learning pour l'analyse des messages textuels.",
    tech: [
      { label: "Python", color: "blue" },
      { label: "Flask", color: "blue" },
      { label: "Machine Learning", color: "teal" },
      { label: "NLP", color: "teal" },
      { label: "SQLite", color: "amber" },
      { label: "HTML / CSS / JS", color: "default" },
    ],
    report: "/reports/PFE_MehdiElMortaji_NabilLahmami.pdf",
    encadrant: "Pr. I. Khoulqi",
    date: "Soutenu 15 juin 2025",
    collaborator: "Mehdi El Mortaji",
  },
  {
    id: 2,
    num: "02",
    title: "Plateforme e-commerce — architecture microservices",
    type: "Stage Technique",
    category: ["Web", "DevOps"],
    description:
      "Marketplace marocaine full-stack connectant vendeurs et acheteurs. 5 microservices indépendants (User, Product, Order, Payment, Notification), chacun avec sa propre base PostgreSQL. Messagerie async via Apache Kafka, conteneurisé Docker, paiement Stripe + vérification PIN email.",
    tech: [
      { label: "React 18", color: "blue" },
      { label: "FastAPI", color: "blue" },
      { label: "Docker", color: "teal" },
      { label: "Apache Kafka", color: "teal" },
      { label: "PostgreSQL", color: "amber" },
      { label: "Stripe", color: "amber" },
      { label: "JWT / Google OAuth", color: "purple" },
      { label: "Tailwind CSS", color: "default" },
      { label: "Microservices", color: "coral" },
    ],
    report: "/reports/Rapport_STech_LahmamiNabil.pdf",
    encadrant: "Pr. Amine Abdellah",
    date: "2025–2026",
    collaborator: null,
  },
  {
    id: 3,
    num: "03",
    title: "Site web institutionnel ORMVAT",
    type: "Stage d'initiation",
    category: ["Web"],
    description:
      "Recréation et modernisation du site de l'Office Régional de Mise en Valeur Agricole du Tadla. Site multi-pages responsive avec formulaire de contact fonctionnel en PHP, navigation structurée et adaptation aux différents supports.",
    tech: [
      { label: "HTML5", color: "blue" },
      { label: "CSS3", color: "blue" },
      { label: "JavaScript", color: "blue" },
      { label: "PHP", color: "amber" },
      { label: "Responsive Design", color: "default" },
    ],
    report: "/reports/Rapport_SInit_LahmamiNabil.pdf",
    encadrant: "Mme H. Maatouch",
    date: "Juin – Juillet 2025",
    collaborator: null,
  },
  {
    id: 4,
    num: "04",
    title: "APK Météo — application Android",
    type: "Projet académique collectif",
    category: ["Mobile"],
    description:
      "Application mobile Android affichant les données météorologiques en temps réel (température, humidité, vent, conditions) par ville. Consommation d'une API externe via requêtes HTTP/JSON. Développée en équipe de 4.",
    tech: [
      { label: "Java / Kotlin", color: "blue" },
      { label: "Android Studio", color: "blue" },
      { label: "REST API", color: "teal" },
      { label: "JSON / HTTP", color: "amber" },
      { label: "XML UI", color: "default" },
    ],
    report: null,
    encadrant: "Pr. Lamyae Anwar",
    date: "2024–2025",
    collaborator: "El Mortaji, Borja, El Hafari",
  },
];

export const skills = {
  "Backend": ["Java (POO)", "Spring Boot", "Python", "Flask", "FastAPI", "PHP", "REST API"],
  "Frontend": ["React 18", "HTML5", "CSS3", "JavaScript (ES6)", "Tailwind CSS", "XML / Android UI"],
  "Mobile": ["Java / Kotlin", "Android Studio"],
  "Bases de données": ["PostgreSQL", "SQLite", "MySQL", "Power BI"],
  "DevOps & Outils": ["Docker", "Apache Kafka", "Git / GitHub", "JWT", "Google OAuth", "Stripe"],
};

export const experience = [
  {
    role: "Stagiaire Data / IT",
    company: "Freelancer",
    period: "Juillet – Août 2025",
    tasks: [
      "Stockage et organisation des données",
      "Traitement et mise à jour des informations",
      "Participation au développement de solutions",
      "Gestion des plannings (schedules)",
    ],
  },
  {
    role: "Stagiaire Data / Systèmes d'Information",
    company: "ORMVAT – Fkih Ben Saleh",
    period: "Juin – Juillet 2025",
    tasks: [
      "Travail au sein du département informatique",
      "Gestion de base de données stocks et achats",
      "Réalisation d'un Dashboard annuel",
      "Collaboration avec l'équipe administrative",
    ],
  },
];
