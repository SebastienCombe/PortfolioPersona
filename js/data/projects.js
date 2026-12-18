export const projectCategories = [
  { id: "all", label: "TOUT" },
  { id: "game", label: "JEUX VIDÉO" },
  { id: "app", label: "APPLICATIONS" },
  { id: "tools", label: "R&D / OUTILS" },
];

export const projects = [
  {
    id: "hidden-shadow",
    code: "P-01",
    title: "Hidden Shadow",
    category: "game",
    categoryLabel: "JEU VIDÉO",
    year: "2024",
    role: "Gameplay, 3C & IA Ennemie",
    shortDesc: "Jeu d'infiltration 3D sous Unity axé sur la précision des contrôles et les rondes ennemies.",
    longDesc:
      "Projet de synthèse de 2e année de BUT Informatique Graphique. L'objectif était de bâtir une boucle d'infiltration lisible et réactive : comportement du personnage, placement de caméra, contrôles fluides et IA ennemie réagissant à la présence du joueur.",
    techStack: ["Unity", "C#", "3C Design", "IA / State Machine"],
    highlights: [
      "Conception et réglage complet du triptyque 3C (Character, Camera, Controls)",
      "Système d'IA ennemie gérant les patrouilles, la détection et les phases d'alerte",
      "Architecture de scripts modulaire pensée pour itérer rapidement sur le level design",
    ],
    media: {
      cover: "",
    },
    links: {
      github: "https://github.com/ton-pseudo/hidden-shadow",
      demo: "",
    },
  },
  {
    id: "rust-stealth-rpg",
    code: "P-02",
    title: "Moteur RPG & Infiltration CLI",
    category: "game",
    categoryLabel: "JEU VIDÉO",
    year: "2026",
    role: "Entités Animées, PNJ & Monde JSON",
    shortDesc: "Moteur de jeu textuel data-driven en Rust avec carte interconnectée de 15 salles.",
    longDesc:
      "Développé en équipe autour d'une séparation stricte entre le moteur et les données de jeu. Chaque salle, PNJ et interaction est défini en JSON afin de faire évoluer l'univers sans recompiler le binaire.",
    techStack: ["Rust", "JSON", "Data-Driven", "Tests Unitaires"],
    highlights: [
      "Implémentation des entités animées, des PNJ et des structures liées au joueur",
      "Modélisation d'une carte interconnectée de 15 salles chargée dynamiquement en JSON",
      "Travail collaboratif structuré : intégration inter-modules et validation par tests unitaires",
    ],
    media: {
      cover: "",
    },
    links: {
      github: "https://github.com/ton-pseudo/rust-rpg-cli",
      demo: "",
    },
  },
  {
    id: "applichless",
    code: "P-03",
    title: "AppliChess",
    category: "app",
    categoryLabel: "APPLICATION",
    year: "2026",
    role: "Développement C# / .NET & Logique",
    shortDesc: "Application d'échecs en C# / .NET 8 avec joueurs humains ou IA et historique complet.",
    longDesc:
      "Jeu d'échecs desktop développé avec une architecture orientée objet stricte permettant de combiner librement joueurs humains et IA tout en garantissant la validité complète des coups.",
    techStack: ["C#", ".NET 8.0", "POO", "IA de Jeu"],
    highlights: [
      "Configuration flexible des parties (Humain vs Humain, Humain vs IA, IA vs IA)",
      "Moteur de validation des trajectoires et des règles pour chaque type de pièce",
      "Panneau d'historique de coups scrollable synchronisé avec l'état du plateau",
    ],
    media: {
      cover: "",
    },
    links: {
      github: "https://github.com/ton-pseudo/AppliChess",
      demo: "",
    },
  },
  {
    id: "cerisonet",
    code: "P-04",
    title: "CERISoNet (AMS_Web)",
    category: "app",
    categoryLabel: "APPLICATION",
    year: "2026",
    role: "Développement Full-Stack",
    shortDesc: "Application web temps réel combinant Angular, Node.js, MongoDB et WebSockets.",
    longDesc:
      "Plateforme web complète conçue pour des échanges instantanés : front-end modulaire Angular, API Node.js, persistance MongoDB et synchronisation en temps réel des interactions utilisateurs.",
    techStack: ["Angular", "TypeScript", "Node.js", "WebSockets", "MongoDB"],
    highlights: [
      "Communication bidirectionnelle temps réel par WebSockets (notifications et flux)",
      "Séparation front-end / back-end propre et gestion complète des sessions",
      "Déploiement et configuration sur serveur Linux pédagogique",
    ],
    media: {
      cover: "",
    },
    links: {
      github: "https://github.com/ton-pseudo/cerisonet",
      demo: "",
    },
  },
  {
    id: "dofus-drop-dashboard",
    code: "P-05",
    title: "Dofus Drop Profitability",
    category: "tools",
    categoryLabel: "R&D / OUTIL",
    year: "2026",
    role: "Conception, API & Data Viz",
    shortDesc: "Dashboard Python interactif connecté à l'API DofusDB pour analyser la rentabilité des drops.",
    longDesc:
      "Outil compagnon créé pour croiser les taux d'obtention des ressources en jeu avec les prix du marché et identifier rapidement les zones les plus rentables.",
    techStack: ["Python", "Streamlit", "API DofusDB", "Pandas"],
    highlights: [
      "Interrogation structurée de l'API DofusDB et traitement des tables de loot via Pandas",
      "Interface Streamlit réactive avec filtres par tranche de niveau et tri par rentabilité",
      "Conception légère adaptée à une exécution fluide sur configuration modeste",
    ],
    media: {
      cover: "",
    },
    links: {
      github: "https://github.com/ton-pseudo/dofus-profitability",
      demo: "",
    },
  },
  {
    id: "cnn-cuda-lab",
    code: "P-06",
    title: "CNN PyTorch & Kernels CUDA",
    category: "tools",
    categoryLabel: "R&D / OUTIL",
    year: "2026",
    role: "Deep Learning & Calcul Parallèle",
    shortDesc: "Classification MNIST (99,10 % de précision) et kernels GPU parallèles en CUDA.",
    longDesc:
      "Ensemble d'expérimentations orientées performance et IA : entraînement d'un réseau convolutif PyTorch testé sur des chiffres dessinés à la main, accompagné d'implémentations CUDA benchmarkées.",
    techStack: ["Python", "PyTorch", "CUDA", "C++", "Multithreading"],
    highlights: [
      "CNN PyTorch atteignant 99,10 % de précision sur MNIST avec inférence sur dessins personnalisés",
      "Écriture et benchmark de kernels CUDA (addition vectorielle et multiplication matricielle)",
      "Implémentation parallèle multi-thread en C++ (std::thread, calcul par valeur et par bloc)",
    ],
    media: {
      cover: "",
    },
    links: {
      github: "https://github.com/ton-pseudo/ml-cuda-labs",
      demo: "",
    },
  },
];
