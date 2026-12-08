export const NAV_LINKS = [
  //{ href: "/", label: "Accueil" },
  { href: "/comment-ca-marche", label: "Comment ça marche" },
  { href: "/projets", label: "Projets" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/contact", label: "Contact" },
  
  
] as const;

export const PLANS = [
  {
    name: "Starter",
    index: "01",
    price: "250.000 FCFA - 415 $",
    cadence: "projet",
    description: "Un site vitrine tranchant pour lancer une offre et capter les premiers clients.",
    features: [
      "Site vitrine responsive",
      "5 pages maximum",
      "Direction artistique moderne",
      "Optimisation SEO de base",
      "Formulaire de contact",
      "Support 30 jours post-lancement",
    ],
    popular: true,
  },
  {
    name: "Professional",
    index: "02",
    price: "Sur devis",
    cadence: "projet",
    description: "Une application web complète, pensée pour scaler avec votre traction.",
    features: [
      "Application web complète",
      "Pages illimitées",
      "Design sur-mesure",
      "SEO avancé",
      "Intégrations API",
      "Support 90 jours",
      "Formation équipe",
    ],
    popular: false,
  },
  // {
  //   name: "Enterprise",
  //   index: "03",
  //   price: "Sur devis",
  //   cadence: "",
  //   description: "Plateforme SaaS, architecture scalable et accompagnement dédié.",
  //   features: [
  //     "Plateforme SaaS complète",
  //     "Architecture scalable",
  //     "Intégrations avancées",
  //     "Analytics personnalisés",
  //     "Support prioritaire",
  //     "Maintenance incluse",
  //     "Formation complète",
  //     "Accompagnement dédié",
  //   ],
  //   popular: false,
  // },
] as const;

export const PROJECTS = [
  {
    title: "CashIn",
    year: "2025",
    description:
      "Application mobile de suivi des revenus, dépenses et transactions au quotidien.",
    image: "/screenshot1.png",
    url: undefined,
    tags: ["Mobile", "Finance", "Produit"],
  },
  {
    title: "DataView",
    year: "2025",
    description:
      "Plateforme SaaS d'analyse en temps réel pour comprendre et piloter ses données.",
    image: "/dataview.png",
    url: "https://dataview.live",
    tags: ["SaaS", "Analytics", "Data"],
  },
  {
    title: "coursQuiz",
    year: "2025",
    description:
      "Application de quiz pédagogiques pour réviser et valider ses connaissances.",
    image: "/coursquiz.png",
    url: "https://coursquiz.com",
    tags: ["Éducation", "Quiz", "Produit"],
  },
  {
    title: "360Miniamaker",
    year: "2024",
    description:
      "Service de création de miniatures YouTube professionnelles pour les créateurs.",
    image: "/360miniamaker.png",
    url: undefined,
    tags: ["Création", "YouTube", "Design"],
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Marie Dubois",
    role: "CEO",
    company: "TechFlow SaaS",
    content:
      "L'équipe Semicolon a dépassé toutes nos attentes. Notre plateforme est maintenant utilisée par plus de 10 000 utilisateurs actifs.",
  },
  {
    name: "Thomas Martin",
    role: "Fondateur",
    company: "EcoStart",
    content:
      "Grâce à leur expertise technique et leur compréhension de nos enjeux, nous avons lancé notre marketplace en temps record.",
  },
  {
    name: "Sophie Chen",
    role: "CTO",
    company: "FinanceAI",
    content:
      "Une équipe qui maîtrise les technologies modernes sans jamais sacrifier le produit. Le résultat est exceptionnel.",
  },
  {
    name: "Alexandre Rousseau",
    role: "Directeur Produit",
    company: "HealthTech",
    content:
      "Ils ont su traduire une vision complexe en une interface intuitive. Nos utilisateurs adorent la nouvelle plateforme.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    index: "01",
    title: "Découverte",
    duration: "Jour 1",
    image: "/dataview.png",
    description:
      "On aligne le brief, les contraintes, le rythme. Objectif : une direction claire avant d'écrire une ligne de code.",
  },
  {
    index: "02",
    title: "Développement",
    duration: "4 jours",
    image: "/360miniamaker.png",
    description:
      "Architecture, interface, animations. On construit un produit réel, pas une maquette figée.",
  },
  {
    index: "03",
    title: "Tests",
    duration: "7 jours",
    image: "/coursquiz.png",
    description:
      "Performance, accessibilité, parcours. On affine jusqu'à ce que chaque interaction tienne la route.",
  },
  {
    index: "04",
    title: "Lancement",
    duration: "7 jours",
    image: "/screenshot1.png",
    description:
      "Mise en ligne, formation, support. Vous repartez avec un site vivant et une équipe autonome.",
  },
] as const;
