import type { Locale } from "@/app/_context/LanguageContext";

export type SkillRealm = "lydia" | "mathsmanager" | "video-ai" | "mobile";

export type MediaItem =
  | {
      type: "image";
      src: string;
      alt: string;
    }
  | {
      type: "video";
      src: string;
      poster: string;
      alt: string;
      mutedLoop?: boolean;
      hasAudio?: boolean;
      caption?: string;
    };

export interface ProjectEntry {
  id: string;
  layout: "featured" | "row" | "compact";
  name: string;
  tagline: string;
  period: string;
  teamSize: number;
  teamPartner?: string;
  teamPartnerUrl?: string;
  teamTooltip: string;
  logo?: string;
  statusText?: string;
  keyMetrics?: string[];
  story: {
    context: string;
    takeaway: string;
    detail: string;
  };
  useCases?: { audience: string; description: string }[];
  highlights: string[];
  technicalDetails: string[];
  cvSummary: string[];
  technologies: string[];
  liveUrl?: string;
  liveLabel?: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  githubUrl?: string;
  additionalSource?: { url: string; label: string };
  visualKind: "media" | "agent-skills-flow";
  media?: MediaItem[];
  showOnCv: boolean;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  companyUrl?: string;
  logo: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  shortHighlights?: string[];
  highlights: string[];
  cvHighlights: string[];
  technologies: string[];
  practices: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  institutionUrl?: string;
  logo?: string;
  degree: string;
  field: string;
  location: string;
  period: string;
  description: string;
  cvLine: string;
}

export interface EngineeringPillar {
  title: string;
  tag: string;
  rules: string[];
  proof: string;
}

export interface SkillItem {
  name: string;
  usedIn: string;
  realms: SkillRealm[];
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    projects: string;
    experience: string;
    engineering: string;
    skills: string;
    cv: string;
    backToPortfolio: string;
    printCv: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    intro: string;
    currentContext: {
      prefix: string;
      degree: string;
      school: string;
      middle: string;
      company: string;
      suffix: string;
    };
    viewCvLabel: string;
    exploreProjectsLabel: string;
  };
  profile: {
    email: string;
    phone: string;
    location: string;
    websiteLabel: string;
    websiteUrl: string;
    githubLabel: string;
    githubUrl: string;
    linkedinLabel: string;
    linkedinUrl: string;
  };
  sections: {
    projectsTitle: string;
    projectsSubtitle: string;
    moreProjectsTitle: string;
    technicalToggleLabel: string;
    expandMediaLabel: string;
    experienceTitle: string;
    educationTitle: string;
    engineeringTitle: string;
    engineeringSubtitle: string;
    skillsTitle: string;
    skillsSubtitle: string;
    skillRealms: { id: "all" | SkillRealm; label: string }[];
    technologiesUsed: string;
    practicesLabel: string;
    viewGithub: string;
  };
  cvLabels: {
    roleTitle: string;
    availabilityNote: string;
    experiences: string;
    projects: string;
    skills: string;
    education: string;
    languages: string;
    interests: string;
    languagesList: { name: string; level: string }[];
    interestsList: string[];
    toolbarHint: string;
  };
  projects: ProjectEntry[];
  experiences: ExperienceEntry[];
  educations: EducationEntry[];
  engineeringPillars: EngineeringPillar[];
  skillGroups: SkillGroup[];
}

const sharedProfile = {
  email: "davidmeguira6@gmail.com",
  phone: "06 76 10 48 35",
  location: "Livry-Gargan · Paris",
  websiteLabel: "davidmgr.fr",
  websiteUrl: "https://davidmgr.fr",
  githubLabel: "github.com/Daruiii",
  githubUrl: "https://github.com/Daruiii",
  linkedinLabel: "linkedin.com/in/david-meguira",
  linkedinUrl: "https://www.linkedin.com/in/david-meguira/",
};

export const PORTFOLIO_DATA: Record<Locale, PortfolioContent> = {
  fr: {
    meta: {
      title: "David Meguira · Ingénieur Full-Stack, Front-End & Produit",
      description:
        "Portfolio et réalisations de David Meguira, développeur Front-End chez Lydia Solutions (Lydia / Sumeria) et créateur de MathsManager.",
    },
    nav: {
      projects: "Projets",
      experience: "Parcours",
      engineering: "Clean Code",
      skills: "Compétences",
      cv: "CV",
      backToPortfolio: "Retour au portfolio",
      printCv: "Télécharger / Imprimer en PDF",
    },
    hero: {
      eyebrow: "Lydia Solutions (jusqu’en nov. 2027) · Master 2 ESGI · Paris",
      name: "David Meguira",
      role: "Ingénieur Full-Stack · Front-End & Produit",
      intro:
        "Je conçois et fais évoluer des logiciels web en production, des interfaces bancaires et outils internes chez Lydia / Sumeria jusqu’à mes propres produits comme MathsManager.",
      currentContext: {
        prefix: "En",
        degree: "Master 2 Ingénierie du Web",
        school: "l’ESGI Paris",
        middle: "et développeur Front-End chez",
        company: "Lydia Solutions",
        suffix: "depuis novembre 2025.",
      },
      viewCvLabel: "Consulter le CV",
      exploreProjectsLabel: "Voir les réalisations",
    },
    profile: sharedProfile,
    sections: {
      projectsTitle: "Réalisations",
      projectsSubtitle:
        "Produits en production, outils personnels d’ingénierie et prototypes fonctionnels.",
      moreProjectsTitle: "Autres projets personnels",
      technicalToggleLabel: "Architecture et choix techniques",
      expandMediaLabel: "Agrandir",
      experienceTitle: "Expériences professionnelles",
      educationTitle: "Formation",
      engineeringTitle: "Règles d’ingénierie & Clean Code",
      engineeringSubtitle:
        "Contrôles automatisés et conventions appliqués au quotidien dans mes dépôts.",
      skillsTitle: "Compétences techniques",
      skillsSubtitle:
        "Filtre par univers pour voir quelles briques tournent sur quel produit, ou clique une techno pour lire son usage concret.",
      skillRealms: [
        { id: "all", label: "Tout" },
        { id: "lydia", label: "Lydia" },
        { id: "mathsmanager", label: "MathsManager" },
        { id: "video-ai", label: "Vidéo & IA" },
        { id: "mobile", label: "Mobile" },
      ],
      technologiesUsed: "Stack technique",
      practicesLabel: "Pratiques clés",
      viewGithub: "Code sur GitHub",
    },
    cvLabels: {
      roleTitle: "Développeur Full-Stack · Front-End & Produit",
      availabilityNote:
        "En poste chez Lydia Solutions (nov. 2025 – nov. 2027) · Master 2 Ingénierie du Web (ESGI Paris)",
      experiences: "Expériences professionnelles",
      projects: "Produits & projets sélectionnés",
      skills: "Compétences",
      education: "Formation",
      languages: "Langues",
      interests: "Centres d’intérêt",
      languagesList: [
        { name: "Français", level: "Langue maternelle" },
        { name: "Anglais", level: "Technique & pro (B1+)" },
        { name: "Espagnol", level: "Notions (A2)" },
      ],
      interestsList: ["Échecs", "Piano", "Tennis", "Jeux vidéo", "Conception produit"],
      toolbarHint:
        "Format A4 vectoriel lisible par les ATS : choisis « Enregistrer au format PDF » à l’impression.",
    },
    projects: [
      {
        id: "maths-manager",
        layout: "featured",
        name: "MathsManager",
        tagline: "Des exercices et des devoirs de maths, du lycée à la prépa",
        period: "Mars 2024 – présent",
        teamSize: 2,
        teamPartner: "Maxime",
        teamTooltip: "En duo avec Maxime",
        logo: "/images/logo/mathsManagerIconV2.svg",
        statusText: "14 000+ exercices LaTeX · V1 vendue en 2024",
        story: {
          context:
            "Plateforme de maths en production réunissant 14 000+ exercices corrigés, du lycée à la prépa.",
          takeaway: "Première version vendue dès 2024 puis refondue de bout en bout avec Maxime",
          detail:
            " : architecture Laravel 12 / React 19, compilation PDF LaTeX serveur, khôlles IA et facturation Stripe.",
        },
        useCases: [
          {
            audience: "Pour les profs",
            description:
              "D’un PDF ou d’une photo à un devoir LaTeX prêt à imprimer en quelques minutes.",
          },
          {
            audience: "Pour les élèves",
            description: "Des khôlles à l’écrit ou à l’oral avec un tuteur IA qui donne des indices et un bilan noté.",
          },
          {
            audience: "Pour les organismes",
            description:
              "Un portail dédié en marque blanche déjà en service pour préparer cours et stages sous leur propre identité.",
          },
        ],
        highlights: [
          "Côté prof : import PDF ou photo, création de DS/DM en quelques clics et PDF prêt à distribuer.",
          "Côté élève : khôlles avec indices, copie en photo et bilan de fin de séance.",
          "Marque blanche : portail partenaire isolé permettant à un organisme d’opérer sous son identité.",
        ],
        technicalDetails: [
          "Refonte d’une V1 Blade/Alpine (vendue en 2024) vers Laravel 12, Inertia 2, React 19 et TypeScript strict.",
          "Édition mathématique en direct (KaTeX, MathLive, CodeMirror), conversion Mathpix et service serveur dédié de compilation PDF LaTeX à modèles.",
          "Portail partenaire isolé, avec des routes autorisées vérifiées par des tests et une synchronisation du catalogue sans données élèves.",
        ],
        cvSummary: [
          "SaaS EdTech en production (Laravel 12, React 19, TypeScript, Inertia 2) autour de 14 000+ exercices LaTeX : import PDF/photo, constructeur et compilation PDF LaTeX, khôlles IA et facturation Stripe.",
          "Architecture portail partenaire en marque blanche : instance isolée, liste blanche de routes vérifiée par tests et synchronisation du catalogue sans données élèves.",
        ],
        technologies: [
          "Laravel 12",
          "React 19",
          "TypeScript",
          "Inertia.js",
          "Tailwind CSS",
          "MariaDB",
          "Stripe",
          "LaTeX / KaTeX",
          "Playwright",
        ],
        liveUrl: "https://mathsmanager.fr/home",
        liveLabel: "mathsmanager.fr",
        visualKind: "media",
        media: [
          {
            type: "video",
            src: "/videos/mathsmanager-teaser-16x9.mp4",
            poster: "/images/projects/MathsManager/teaser-16x9-poster.jpg",
            alt: "MathsManager : aperçu vidéo de la plateforme",
            mutedLoop: true,
            caption: "Teaser produit (version antérieure de l’interface, refonte vidéo en cours)",
          },
          {
            type: "video",
            src: "/videos/mathsmanager-pub-9x16.mp4",
            poster: "/images/projects/MathsManager/pub-9x16-poster.jpg",
            alt: "MathsManager : import PDF et création de devoir",
            mutedLoop: true,
            hasAudio: true,
            caption: "Spot 9:16 « De la feuille au devoir »",
          },
        ],
        showOnCv: true,
      },
      {
        id: "david-video-motor",
        layout: "row",
        name: "david-video-motor",
        tagline: "Des vidéos de démonstration à partir de mes applications",
        period: "Octobre 2026 – présent",
        teamSize: 1,
        teamTooltip: "Projet solo",
        logo: "/images/logo/videoMotorLogo.svg",
        statusText: "Outil interne · Multi-formats",
        story: {
          context:
            "Je voulais montrer mes applications en action et régénérer une vidéo dès que l’interface évolue.",
          takeaway: "J’ai créé un moteur qui capture les vrais écrans et monte les vidéos en code",
          detail:
            " (zooms DOM, curseur, son -16 LUFS), alimenté par david-veille qui analyse automatiquement les formats viraux, le wording cible et les retours terrain.",
        },
        highlights: [
          "Multi-formats : pubs sociales, teasers produit, motion esport et démos spatiales en 60 fps.",
          " Précision frame : caméra calée sur le DOM (boxes.json) et mixage audio normalisé à -16 LUFS.",
        ],
        technicalDetails: [
          "Scripts Playwright capturant les vrais écrans sur comptes démo et exportant les coordonnées exactes du DOM (boxes.json) vers les caméras et curseurs Remotion (React / TypeScript).",
          "Assemblage audio programmé en Python et FFmpeg, planches d’images clés avant rendu et contrôle automatique des raccords après export.",
        ],
        cvSummary: [],
        technologies: [
          "Remotion",
          "Three.js / WebGL",
          "TypeScript",
          "React",
          "Playwright",
          "FFmpeg",
          "Python",
        ],
        visualKind: "media",
        media: [
          {
            type: "video",
            src: "/videos/video-motor-showreel.mp4",
            poster: "/images/projects/VideoMotor/showreel-poster.jpg",
            alt: "Showreel 60 fps produit par david-video-motor",
            mutedLoop: true,
            hasAudio: true,
            caption: "Showreel 60 fps : extrusion Three.js, shaders GLSL et 4 directions artistiques en code",
          },
          {
            type: "video",
            src: "/videos/video-motor-reviser-ia-dark.webm",
            poster: "/images/projects/VideoMotor/reviser-ia-dark-poster.jpg",
            alt: "Boucle d’aide intégrée produite par david-video-motor",
            mutedLoop: true,
            caption: "Boucle légère d’aide embarquée dans une page produit (< 1 Mo)",
          },
        ],
        showOnCv: false,
      },
      {
        id: "matchday",
        layout: "row",
        name: "MatchDay",
        tagline: "Les matchs de tes équipes esport au même endroit",
        period: "2023 – fév. 2026",
        teamSize: 1,
        teamTooltip: "Projet solo",
        logo: "/images/logo/MatchDayLogo.png",
        statusText: "+100 testeurs Play Store",
        story: {
          context: "Je voulais suivre mes équipes esport sans jongler entre les calendriers et les résultats.",
          takeaway: "J’ai commencé par une extension Chrome, puis créé une app",
          detail: " qui réunit scores, replays et alertes avant les matchs. La refonte prépare les pronostics entre amis.",
        },
        highlights: [
          "Expérience fan : +100 testeurs Play Store, thème aux couleurs du club et alertes 5 min avant match.",
          "Refonte 2026 : socle TypeScript / React 19 préparé pour une V2 de ligues de pronostics entre amis.",
        ],
        technicalDetails: [
          "Migration complète vers TypeScript, Expo Router et React 19, stockage chiffré SecureStore et nouvel essai automatique sur expiration de jeton.",
        ],
        cvSummary: [
          "App mobile esport (React Native, Expo SDK 54, TypeScript, API PandaScore, +100 testeurs Google Play Store) et extension Chrome React.",
          "Refonte TypeScript 2026 : stockage sécurisé SecureStore, auto-retry sur refresh token et socle préparé pour une V2 de pronostics.",
        ],
        technologies: [
          "React Native",
          "Expo SDK 54",
          "TypeScript",
          "Firebase",
          "PandaScore API",
          "Chrome Extension",
        ],
        secondaryUrl:
          "https://chromewebstore.google.com/detail/matchday/hmoljemfdhjcihlpahocmmgcgmjjgall?hl=fr",
        secondaryLabel: "Extension Chrome",
        githubUrl: "https://github.com/Daruiii/MatchDay-App",
        additionalSource: {
          url: "https://github.com/Daruiii/MatchDay-Ext",
          label: "Code de l’extension",
        },
        visualKind: "media",
        media: [
          {
            type: "video",
            src: "/videos/matchday-motion.mp4",
            poster: "/images/projects/MatchDayApp/motion-poster.jpg",
            alt: "MatchDay : pub 60 fps hybride IA et Remotion",
            mutedLoop: true,
            hasAudio: true,
            caption: "Pub 60 fps : sélection club, bouton live Twitch, plongée stade et thèmes dynamiques",
          },
        ],
        showOnCv: true,
      },
      {
        id: "hestia",
        layout: "row",
        name: "HESTIA (NASA Space Apps)",
        tagline: "Un outil de bord pour suivre la santé et les réserves sur Mars",
        period: "Novembre 2026",
        teamSize: 2,
        teamPartner: "Massinissa",
        teamPartnerUrl: "https://github.com/massinissabencherif",
        teamTooltip: "En duo avec Massinissa",
        logo: "/images/logo/hestiaLogo.svg",
        statusText: "Hackathon 48 h · 100 % offline",
        story: {
          context: "Sur Mars, un équipage doit pouvoir faire le point sur sa santé et ses réserves sans attendre la Terre.",
          takeaway: "Avec Massinissa, j’ai prototypé un poste de bord hors ligne en 48 heures",
          detail: ". L’équipage fait son bilan sur mobile et vérifie le comptage des vivres proposé à partir d’une photo.",
        },
        highlights: [
          "Santé équipage : bilan sur mobile relié à une silhouette en 8 zones et protocoles d’urgence à bord.",
          "Autonomie & stocks : comptage photo par IA locale et simulateur de survie à 5 paramètres.",
        ],
        technicalDetails: [
          "Serveur local FastAPI + SQLite, station desktop Tauri 2 + React, web-app mobile sur Wi-Fi local et constantes issues des rapports NASA-STD-3001 et Curiosity RAD.",
          "Vision embarquée : comptage zero-shot via Ollama (Qwen2.5-VL) retenu en 48 h faute de dataset annoté. Après mesure de ses limites (19,4 s à froid, boîtes empilées 2×2), ajout d’un score de plausibilité en code et d’une confirmation humaine systématique (qu’un détecteur type YOLO remplacerait en production).",
        ],
        cvSummary: [
          "Station santé et stock 100 % offline pour mission martienne (FastAPI, SQLite, Tauri 2, React, données NASA-STD-3001).",
          "Comptage photo local via Ollama (Qwen2.5-VL) encadré par contrôle de plausibilité, validation humaine et règles médicales déterministes.",
        ],
        technologies: [
          "FastAPI",
          "Python",
          "Tauri 2",
          "React",
          "TypeScript",
          "SQLite",
          "Ollama (Qwen2.5-VL)",
        ],
        secondaryUrl: "https://www.spaceappschallenge.org/2026/challenges/health-monitoring-software/",
        secondaryLabel: "Défi NASA Space Apps 2026",
        githubUrl: "https://github.com/massinissabencherif/nasa",
        visualKind: "media",
        media: [
          {
            type: "video",
            src: "/videos/hestia-30s.mp4",
            poster: "/images/projects/Hestia/st-crew.png",
            alt: "Film de démonstration HESTIA en 30 secondes",
            mutedLoop: false,
            caption: "Film de présentation 30 s réalisé pour le NASA Space Apps Challenge",
          },
        ],
        showOnCv: true,
      },
      {
        id: "david-agent-skills",
        layout: "row",
        name: "david-agent-skills",
        tagline: "Routage par dépôt, 30 skills spécialisés, mémoire de bugs et veille automatisée pour mes agents IA",
        period: "Juillet 2026 – présent",
        teamSize: 1,
        teamTooltip: "Projet solo",
        logo: "/images/logo/agentSkillsLogo.svg",
        statusText: "30 skills · Multi-agents",
        story: {
          context:
            "Passer d’un dépôt bancaire critique à un SaaS en production, un studio vidéo ou une étude de marché exige des règles strictes et isolées.",
          takeaway:
            "J’ai centralisé 30 skills, un routeur automatique (agent-router) et un pipeline de veille (david-veille) partagés par Claude, Codex et Gemini",
          detail:
            " : chaque agent charge immédiatement les conventions du dépôt, l’historique de bugs vérifiés et les synthèses de veille (contenus viraux, wording produit, veille techno).",
        },
        highlights: [
          "Isolation par dépôt : routage strict entre fintech, SaaS perso, moteur vidéo et projets école.",
          "30 skills & mémoire : revues front, anti-vibecode, audit sécu et bugs indexés par niveau de preuve.",
        ],
        technicalDetails: [
          "Installation par liens symboliques (install.sh) et diagnostic d’intégrité (doctor.sh) vers ~/.claude, ~/.codex et ~/.gemini.",
          "Chargement progressif (règles courtes permanentes, skill ciblé, références à la demande) et journal experience-log gradué par niveau de preuve (observed → tested → confirmed).",
        ],
        cvSummary: [],
        technologies: [
          "MCP",
          "Claude Code",
          "OpenAI Codex",
          "Gemini",
          "Shell",
          "Markdown Specs",
        ],
        visualKind: "agent-skills-flow",
        showOnCv: false,
      },
      {
        id: "akai-ito",
        layout: "row",
        name: "Akai Ito",
        tagline: "Jeu narratif créé pour un anniversaire",
        period: "Sept. – nov. 2025",
        teamSize: 1,
        teamTooltip: "Projet solo",
        logo: "/images/logo/AkaiItoLogo.png",
        statusText: "PWA · Phaser.js",
        story: {
          context: "Je voulais offrir une histoire à découvrir au fil des jours, comme cadeau d’anniversaire.",
          takeaway: "J’ai créé un jeu qui s’installe sur mobile depuis le navigateur",
          detail: ". Les chapitres alternent scènes illustrées, énigmes et mini-jeux. Une notification annonce le prochain déblocage.",
        },
        highlights: [
          "Gameplay tactile : mini-jeux 2D originaux sous Phaser.js jouables dans le navigateur mobile.",
          "Chapitres programmés : compte à rebours temps réel et notifications Web Push à chaque ouverture.",
        ],
        technicalDetails: [
          "PWA installable (Service Worker, Web Push) couplée à une API Node.js de progression à accès protégé.",
        ],
        cvSummary: [],
        technologies: [
          "Phaser.js",
          "JavaScript",
          "Node.js",
          "Service Worker / PWA",
          "Web Push",
        ],
        visualKind: "media",
        media: [
          {
            type: "image",
            src: "/images/projects/AkaiIto/4.png",
            alt: "Akai Ito : scène narrative",
          },
          {
            type: "image",
            src: "/images/projects/AkaiIto/5.png",
            alt: "Akai Ito : mini-jeu tactile",
          },
          {
            type: "image",
            src: "/images/projects/AkaiIto/6.png",
            alt: "Akai Ito : progression des chapitres",
          },
        ],
        showOnCv: false,
      },
    ],
    experiences: [
      {
        id: "lydia",
        company: "Lydia Solutions (Lydia & Sumeria)",
        companyUrl: "https://www.sumeria.eu/",
        logo: "/images/logo/lydiaXsumeria.png",
        role: "Développeur Front-End",
        location: "Paris",
        period: "Novembre 2025 – Novembre 2027",
        summary:
          "Interfaces clients (Sumeria Web, Lydia Page, Cagnottes) et refonte React 19 / TypeScript du backoffice bancaire interne.",
        shortHighlights: [
          "Saisies bancaires : rédaction du TDD frontend, parcours guidé multi-étapes et liste globale de suivi.",
          "Backoffice V1 → V2 : migration de 15+ domaines métier entre React 19, API existante et API Gateway.",
          "Sumeria Web & Lydia Page : recherche avancée de transactions, cache isolé et frais au centime.",
          "Design System & MEP : composants Chakra UI v3 / Storybook, types Orval et releases Helm / ArgoCD.",
        ],
        highlights: [
          "Opérations réglementées et saisies bancaires (backoffice interne) : rédaction du volet frontend du document de conception technique (TDD), développement du parcours guidé multi-étapes, de la liste globale de suivi et des tests de résilience.",
          "Modernisation V1 vers V2 du backoffice bancaire : migration progressive de plus de 15 domaines métier (facturation CSV avec garde-fou anti-doublon réseau, paiements P2P et Verification of Payee, IBAN/RIB, épargne, fiscalité, rôles, OTP) coordonnée entre SPA React 19, API existante et API Gateway.",
          "Sumeria Web (Next.js 16, Tailwind v4, TanStack Query) : livraison par lots de la recherche avancée de transactions (comptes, panneau à validation explicite, sens des flux, pointage, cartes), cloisonnement du cache par portefeuille d’investissement et contrôle de cohérence bénéficiaire/IBAN.",
          "Lydia Page, Cagnottes et support temps réel : alignement au centime du calcul des frais payeur avec le moteur existant, aperçu en direct sur les Cagnottes Lydia et fiabilisation des appels support intégrés.",
          "Design System et releases : migration de composants partagés vers Chakra UI v3 (Badge, Alert, Stepper, RadioGroup, navigation clavier, Storybook), typage OpenAPI généré (Orval) et préparation/coordination des versions via Helm et ArgoCD.",
        ],
        cvHighlights: [
          "Parcours guidé de saisies bancaires (backoffice interne) : rédaction du volet frontend du TDD, développement du parcours multi-étapes, de la liste globale de gestion et des tests de résilience.",
          "Modernisation V1 vers V2 du backoffice bancaire : migration de 15+ domaines (facturation CSV, P2P/VOP, IBAN, fiscalité, rôles, OTP) coordonnée entre React 19, API PHP et API Gateway.",
          "Sumeria Web & Lydia Page : recherche avancée de transactions, cloisonnement du cache TanStack Query, calcul de frais aligné au centime et évolution des Cagnottes Lydia.",
          "Design System & releases : composants partagés Chakra UI v3 / Storybook, typage OpenAPI (Orval) et préparation/coordination des mises en version Helm / ArgoCD.",
        ],
        technologies: [
          "React 19",
          "TypeScript",
          "Next.js 16",
          "Chakra UI v3",
          "Tailwind CSS v4",
          "TanStack Query",
          "Storybook",
          "Vitest",
          "API Gateway & REST",
          "Helm / ArgoCD",
        ],
        practices: [
          "Rédaction de TDD frontend",
          "Migration d’architecture incrémentale",
          "Design System & accessibilité clavier",
          "Tests de régression & contrats OpenAPI",
          "Coordination de releases multi-services",
        ],
      },
      {
        id: "officeo",
        company: "Officéo",
        companyUrl: "https://www.officeopro.com/",
        logo: "/images/logo/officeoLogo.png",
        role: "Growth Engineer",
        location: "Paris",
        period: "Septembre 2024 – Septembre 2025",
        summary:
          "Chantiers techniques entre acquisition, data et équipe IT : tracking server-side, tunnel TPE automatisé et SEO.",
        shortHighlights: [
          "Tracking server-side : déploiement GTM Ghost réduisant la perte analytique de 12,5 % à < 5 %.",
          "Attribution SEA : identifiant de clic propriétaire contournant l’obfuscation gclid sur iOS.",
          "Tunnel produit & SEO : formulaire dynamique connecté par API et optimisation Core Web Vitals.",
        ],
        highlights: [
          "Déploiement du tracking server-side (GTM Ghost), réduisant la perte de données analytiques de 12,5 % à moins de 5 %.",
          "Conception d’un identifiant de clic propriétaire pour le SEA contournant l’obfuscation du gclid sur iOS et les bloqueurs de publicité.",
          "Spécification technique, suivi de développement et recette d’un formulaire produit automatisé pour TPE (logique conditionnelle dynamique, préremplissage et envoi API).",
          "Optimisation du SEO technique (Core Web Vitals, maillage, indexation) et scripts d’automatisation du suivi des positions et des leads (GSC, GA4).",
        ],
        cvHighlights: [
          "Mise en place du tracking server-side (GTM Ghost) réduisant les pertes de données de 12,5 % à < 5 %.",
          "Création d’un identifiant de clic SEA contournant l’obfuscation du gclid (iOS, adblockers).",
          "Conception, recette et connexion API d’un parcours formulaire dynamique automatisé pour TPE + SEO technique.",
        ],
        technologies: [
          "JavaScript",
          "GTM Server-Side",
          "API Gateway & REST",
          "GA4 / GSC",
          "WordPress",
          "SEO Technique",
        ],
        practices: [
          "Spécifications techniques",
          "Tracking server-side & attribution",
          "Recette & automatisation API",
          "Core Web Vitals",
        ],
      },
      {
        id: "tessi",
        company: "Tessi GED",
        companyUrl: "https://www.tessi.eu/",
        logo: "/images/logo/tessiLogo.png",
        role: "Développeur Full-Stack",
        location: "Boulogne-Billancourt",
        period: "Mars 2022 – Octobre 2023",
        summary:
          "Composants UI réutilisables et microservices d’automatisation documentaire pour les logiciels métier internes.",
        shortHighlights: [
          "Web Components : briques d’interface modulaires en LitElement (JavaScript) pour la GED.",
          "Microservice Java : service « Skill Email » sous Apache Camel pour l’envoi filtré par modèles.",
        ],
        highlights: [
          "Développement et intégration de Web Components modulaires avec LitElement (JavaScript) pour les applications métier de gestion électronique de documents.",
          "Conception et réalisation du microservice « Skill Email » en Java et Apache Camel pour automatiser la récupération filtrée et l’envoi d’e-mails personnalisés par modèles.",
          "Participation aux revues de code, à la maintenance corrective et à l’intégration dans l’écosystème Java / Node.js de l’équipe.",
        ],
        cvHighlights: [
          "Développement de Web Components réutilisables avec LitElement (JavaScript) pour les logiciels métier.",
          "Création du microservice « Skill Email » d’automatisation d’envois personnalisés (Java, Apache Camel).",
        ],
        technologies: ["JavaScript", "LitElement", "Java", "Apache Camel", "Node.js", "Git"],
        practices: ["Web Components", "Architecture microservices", "Automatisation d’e-mails", "Revue de code"],
      },
    ],
    educations: [
      {
        id: "esgi-master",
        institution: "ESGI Paris",
        institutionUrl: "https://www.esgi.fr/",
        logo: "/images/logo/esgiLogo.png",
        degree: "Master Ingénierie du Web (RNCP Niv. 7)",
        field: "Actuellement en Master 2",
        location: "Paris 12",
        period: "Septembre 2025 – Août 2027",
        description:
          "Architecture logicielle distribuée, Go, sécurité des applications web, observabilité et mémoire de recherche appliquée sur le Quantum Machine Learning (comparaison expérimentale entre SVM classique et SVM à noyau quantique).",
        cvLine: "Architecture web, Go, sécurité applicative, observabilité, mémoire Quantum Machine Learning.",
      },
      {
        id: "esgi-bachelor",
        institution: "ESGI Paris",
        institutionUrl: "https://www.esgi.fr/",
        logo: "/images/logo/esgiLogo.png",
        degree: "Bachelor Ingénierie du Web (RNCP Niv. 6)",
        field: "Développement Full-Stack",
        location: "Paris 12",
        period: "Septembre 2024 – Août 2025",
        description:
          "Conception d’applications web modernes, PHP avancé / Symfony, Node.js, TypeScript, bases de données relationnelles et administration Linux.",
        cvLine: "PHP / Symfony, TypeScript, Node.js, SQL, administration Linux.",
      },
      {
        id: "etna",
        institution: "ETNA",
        institutionUrl: "https://etna.io/",
        logo: "/images/logo/etnaLogo.png",
        degree: "Intégrateur Développeur Web (RNCP Niv. 5)",
        field: "Cursus accéléré",
        location: "Ivry-sur-Seine",
        period: "Septembre 2021 – Janvier 2023",
        description:
          "Pédagogie par projets intensifs : algorithmique, C, Python, PHP / Laravel / Symfony, React, Next.js, Node.js et bases de données SQL / NoSQL.",
        cvLine: "Cursus accéléré par projets : C, Python, PHP / Laravel / Symfony, React, Next.js, SQL.",
      },
    ],
    engineeringPillars: [
      {
        title: "Découpage front & composants courts",
        tag: "Architecture",
        rules: [
          "Composants limités à < 200 lignes ; au-delà, extraction systématique en sous-composants ou hooks métier.",
          "Zéro ternaire imbriqué dans le JSX : états de requête explicites via matchQueryStatus ou early returns.",
          "Séparation stricte Common / Features / Partials, fonctions pures isolées dans Utils/ et types découpés (models, api, ui).",
        ],
        proof: "Appliqué via ESLint (0 warning toléré) et revues de code sur mes dépôts React 19 / TypeScript.",
      },
      {
        title: "Tests cliquets & audits UI automatisés",
        tag: "Anti-régression",
        rules: [
          "Test cliquet (styleRatchet) en CI : interdit d’ajouter une exception de style et abaisse le plafond dès qu’un fichier est nettoyé.",
          "Contrôle Playwright + axe-core sur les écrans clés en mobile/desktop et clair/sombre avant mise en ligne.",
          "Vérification mesurée des contrastes WCAG AA (≥ 4,5:1), des cibles tactiles (≥ 44 px) et de l’absence d’overflow.",
        ],
        proof: "Exécuté dans le precommit de MathsManager avec galerie de composants obligatoire.",
      },
      {
        title: "Contrats typés & isolation des appels",
        tag: "Fiabilité API",
        rules: [
          "Un fichier de service par domaine backend, avec schémas et types générés depuis OpenAPI (Orval) quand disponible.",
          "Séparation stricte entre client HTTP d’administration globale et client scopé au contexte d’un utilisateur.",
          "Clés de cache TanStack Query incluant systématiquement le périmètre actif (compte, portefeuille, langue) et limitation des retries sur mutations.",
        ],
        proof: "Pratiques issues de cas réels de pollution de contexte et de cache résolus en préproduction.",
      },
      {
        title: "Mémoire épisodique & règles vivantes",
        tag: "Méthode",
        rules: [
          "Chaque retour significatif de revue met à jour le guide de patterns du dépôt pour ne jamais corriger deux fois le même écart.",
          "Journal local experience-log pour les bugs non évidents : sépare symptôme, cause prouvée et correctif.",
          "Échelle de certitude explicite (observed → inferred → fixed → tested → confirmed) avant toute réutilisation par un agent IA.",
        ],
        proof: "Déployé sur l’ensemble de mes espaces de travail via david-agent-skills.",
      },
    ],
    skillGroups: [
      {
        category: "Front-End & Mobile",
        items: [
          {
            name: "React 19",
            usedIn: "Lydia / Sumeria (backoffice V2, Sumeria Web), MathsManager V2, HESTIA et david-video-motor.",
            realms: ["lydia", "mathsmanager", "video-ai"],
          },
          {
            name: "TypeScript",
            usedIn: "Configuration stricte 0 warning chez Lydia, MathsManager V2, MatchDay 2026, HESTIA et ce portfolio.",
            realms: ["lydia", "mathsmanager", "video-ai", "mobile"],
          },
          {
            name: "Next.js",
            usedIn: "Sumeria Web (recherche avancée, investissement, i18n) et ce portfolio + CV vectoriel.",
            realms: ["lydia"],
          },
          {
            name: "Tailwind CSS",
            usedIn: "Migration Tailwind v4 sur Sumeria Web, design system MathsManager V2 et ce portfolio.",
            realms: ["lydia", "mathsmanager"],
          },
          {
            name: "Chakra UI v3",
            usedIn: "Composants partagés du Design System Lydia (Badge, Alert, Stepper, RadioGroup) et backoffice V2.",
            realms: ["lydia"],
          },
          {
            name: "TanStack Query",
            usedIn: "Gestion d’état serveur, cache multi-portefeuilles et mutations sur Sumeria Web et le backoffice Lydia.",
            realms: ["lydia"],
          },
          {
            name: "Inertia.js",
            usedIn: "Architecture SPA typée entre Laravel 12 et React 19 sur MathsManager et son portail partenaire.",
            realms: ["mathsmanager"],
          },
          {
            name: "React Native / Expo",
            usedIn: "Application mobile MatchDay (+100 testeurs Play Store, migrée sur Expo SDK 54).",
            realms: ["mobile"],
          },
        ],
      },
      {
        category: "Back-End & Données",
        items: [
          {
            name: "Laravel / PHP 8",
            usedIn: "Cœur backend de MathsManager (70+ services métier, jobs, portail marque blanche) et API existante chez Lydia.",
            realms: ["mathsmanager", "lydia"],
          },
          {
            name: "Node.js / Express",
            usedIn: "Backend de progression et Web Push d’Akai Ito, scripts d’outillage et microservices Tessi.",
            realms: ["mobile", "video-ai"],
          },
          {
            name: "Python / FastAPI",
            usedIn: "Serveur local hors-ligne et moteurs de simulation d’HESTIA (NASA Space Apps) + mixage audio vidéo.",
            realms: ["video-ai"],
          },
          {
            name: "API Gateway & REST",
            usedIn: "Exposition et routage d’endpoints chez Lydia Solutions, intégrations API chez Officéo et PandaScore.",
            realms: ["lydia", "mobile"],
          },
          {
            name: "MariaDB / MySQL",
            usedIn: "Base de production de MathsManager (14 000+ exercices) et synchronisation du catalogue sans données élèves.",
            realms: ["mathsmanager"],
          },
          {
            name: "PostgreSQL",
            usedIn: "Modélisation relationnelle sur projets applicatifs full-stack.",
            realms: ["mathsmanager"],
          },
          {
            name: "Stripe",
            usedIn: "Facturation récurrente, webhooks et remboursement au prorata légal sur MathsManager.",
            realms: ["mathsmanager"],
          },
        ],
      },
      {
        category: "Qualité & Design System",
        items: [
          {
            name: "Vitest",
            usedIn: "Tests unitaires, non-régression et test cliquet styleRatchet chez Lydia et sur MathsManager.",
            realms: ["lydia", "mathsmanager"],
          },
          {
            name: "Playwright",
            usedIn: "Audits UI automatisés (MathsManager) et captures millimétrées (boxes.json) dans david-video-motor.",
            realms: ["mathsmanager", "video-ai"],
          },
          {
            name: "PHPUnit",
            usedIn: "Suite de tests backend parallélisée (Paratest) et verrouillage des routes du portail partenaire.",
            realms: ["mathsmanager"],
          },
          {
            name: "Storybook",
            usedIn: "Documentation interactive et tests clavier des composants du Design System chez Lydia Solutions.",
            realms: ["lydia"],
          },
          {
            name: "axe-core (WCAG AA)",
            usedIn: "Contrôle automatique des contrastes (≥ 4,5:1) et de l’accessibilité sur MathsManager.",
            realms: ["mathsmanager"],
          },
          {
            name: "Orval (OpenAPI)",
            usedIn: "Génération automatique de clients et types TypeScript à partir des contrats OpenAPI chez Lydia.",
            realms: ["lydia"],
          },
          {
            name: "MSW",
            usedIn: "Simulation réseau déterministe pour le développement et les tests des parcours front chez Lydia.",
            realms: ["lydia"],
          },
        ],
      },
      {
        category: "Infra, Médias & Outillage IA",
        items: [
          {
            name: "Docker",
            usedIn: "Environnements locaux reproductibles (MathsManager, Lydia) et déploiements conteneurisés.",
            realms: ["lydia", "mathsmanager"],
          },
          {
            name: "Helm / ArgoCD",
            usedIn: "Préparation des PR de versions, déploiements en préproduction et coordination de releases chez Lydia.",
            realms: ["lydia"],
          },
          {
            name: "GitHub Actions",
            usedIn: "Pipelines CI de vérification (typage, lint, suites de tests, audit de dépendances).",
            realms: ["lydia", "mathsmanager"],
          },
          {
            name: "Remotion & FFmpeg",
            usedIn: "Moteur david-video-motor : teasers 16:9, pubs 9:16, boucles UI et film 30 s d’HESTIA.",
            realms: ["video-ai", "mathsmanager"],
          },
          {
            name: "LaTeX / KaTeX",
            usedIn: "Rendu mathématique instantané dans le navigateur et compilation PDF serveur sur MathsManager.",
            realms: ["mathsmanager"],
          },
          {
            name: "MCP & Agents IA",
            usedIn: "Système david-agent-skills (30 skills routés entre Claude Code, Codex et Gemini) et vision locale sur HESTIA.",
            realms: ["video-ai", "lydia", "mathsmanager"],
          },
        ],
      },
    ],
  },
  en: {
    meta: {
      title: "David Meguira · Full-Stack Engineer, Front-End & Product",
      description:
        "Portfolio and selected work of David Meguira, Front-End Developer at Lydia Solutions (Lydia / Sumeria) and creator of MathsManager.",
    },
    nav: {
      projects: "Projects",
      experience: "Experience",
      engineering: "Clean Code",
      skills: "Skills",
      cv: "Resume",
      backToPortfolio: "Back to portfolio",
      printCv: "Download / Print PDF",
    },
    hero: {
      eyebrow: "Lydia Solutions (through Nov. 2027) · M.Sc. Year 2 at ESGI · Paris",
      name: "David Meguira",
      role: "Full-Stack Engineer · Front-End & Product",
      intro:
        "I design, build, and evolve production web software, from consumer banking interfaces and internal operations tools at Lydia / Sumeria to my own products such as MathsManager.",
      currentContext: {
        prefix: "Pursuing an",
        degree: "M.Sc. in Web Engineering (Year 2)",
        school: "ESGI Paris",
        middle: "and working as a Front-End Developer at",
        company: "Lydia Solutions",
        suffix: "since November 2025.",
      },
      viewCvLabel: "View Resume",
      exploreProjectsLabel: "Explore work",
    },
    profile: sharedProfile,
    sections: {
      projectsTitle: "Selected Work",
      projectsSubtitle:
        "Production SaaS platforms, personal engineering tools, and end-to-end systems.",
      moreProjectsTitle: "Additional Personal Projects",
      technicalToggleLabel: "Architecture and technical choices",
      expandMediaLabel: "Expand",
      experienceTitle: "Professional Experience",
      educationTitle: "Education",
      engineeringTitle: "Engineering Rules & Clean Code",
      engineeringSubtitle:
        "Automated checks and repository conventions enforced daily in my codebases.",
      skillsTitle: "Technical Skills",
      skillsSubtitle:
        "Filter by domain to highlight which stack powers each product, or click any item for concrete context.",
      skillRealms: [
        { id: "all", label: "All" },
        { id: "lydia", label: "Lydia" },
        { id: "mathsmanager", label: "MathsManager" },
        { id: "video-ai", label: "Video & AI" },
        { id: "mobile", label: "Mobile" },
      ],
      technologiesUsed: "Tech stack",
      practicesLabel: "Key practices",
      viewGithub: "View on GitHub",
    },
    cvLabels: {
      roleTitle: "Full-Stack Engineer · Front-End & Product",
      availabilityNote:
        "Front-End Developer at Lydia Solutions (Nov. 2025 – Nov. 2027) · M.Sc. in Web Engineering (ESGI Paris)",
      experiences: "Professional Experience",
      projects: "Selected Products & Projects",
      skills: "Technical Skills",
      education: "Education",
      languages: "Languages",
      interests: "Interests",
      languagesList: [
        { name: "French", level: "Native" },
        { name: "English", level: "Technical & working (B1+)" },
        { name: "Spanish", level: "Elementary (A2)" },
      ],
      interestsList: ["Chess", "Piano", "Tennis", "Video games", "Product design"],
      toolbarHint:
        "ATS-friendly vector A4 layout: select 'Save as PDF' in your browser print dialog.",
    },
    projects: [
      {
        id: "maths-manager",
        layout: "featured",
        name: "MathsManager",
        tagline: "Maths practice and assignments for high school and beyond",
        period: "Mar. 2024 – present",
        teamSize: 2,
        teamPartner: "Maxime",
        teamTooltip: "Built in duo with Maxime",
        logo: "/images/logo/mathsManagerIconV2.svg",
        statusText: "14,000+ LaTeX exercises · V1 sold in 2024",
        story: {
          context:
            "Production maths platform bringing together 14,000+ worked exercises from high school to competitive exam prep.",
          takeaway: "First version sold in 2024, then rebuilt end to end in duo with Maxime",
          detail:
            ": Laravel 12 / React 19 architecture, server-side LaTeX PDF engine, AI tutoring, and Stripe billing.",
        },
        useCases: [
          {
            audience: "For teachers",
            description:
              "Turn a PDF or photo into a print-ready LaTeX exam sheet in just a few minutes.",
          },
          {
            audience: "For students",
            description: "Work through an exercise in writing or out loud with an AI tutor that gives hints and a graded review.",
          },
          {
            audience: "For education providers",
            description:
              "A live white-label partner portal to prepare lessons and intensive courses under their own brand.",
          },
        ],
        highlights: [
          "For teachers : PDF/photo import, fast DS/DM builder, and print-ready LaTeX exam sheets.",
          "For students: exercise sessions with AI hints, photo uploads and feedback.",
          "White-label : isolated partner portal letting tutoring organizations operate under their brand.",
        ],
        technicalDetails: [
          "Full V2 rebuild from a 2024 Blade/Alpine V1 to Laravel 12, Inertia 2, React 19, and strict TypeScript.",
          "Live math authoring (KaTeX, MathLive, CodeMirror), Mathpix document conversion, and a dedicated server-side LaTeX PDF worker.",
          "Isolated partner portal with a test-enforced route allowlist and catalogue sync without student data.",
        ],
        cvSummary: [
          "Live EdTech SaaS (Laravel 12, React 19, TypeScript, Inertia 2) built around 14,000+ LaTeX exercises: PDF/photo import, printable LaTeX exam builder, AI tutoring sessions, and Stripe billing.",
          "White-label partner portal architecture: isolated deployment, test-enforced route allowlist, and zero-PII catalog sync.",
        ],
        technologies: [
          "Laravel 12",
          "React 19",
          "TypeScript",
          "Inertia.js",
          "Tailwind CSS",
          "MariaDB",
          "Stripe",
          "LaTeX / KaTeX",
          "Playwright",
        ],
        liveUrl: "https://mathsmanager.fr/home",
        liveLabel: "mathsmanager.fr",
        visualKind: "media",
        media: [
          {
            type: "video",
            src: "/videos/mathsmanager-teaser-16x9.mp4",
            poster: "/images/projects/MathsManager/teaser-16x9-poster.jpg",
            alt: "MathsManager: platform overview teaser",
            mutedLoop: true,
            caption: "Product overview teaser (earlier UI version, new film in progress)",
          },
          {
            type: "video",
            src: "/videos/mathsmanager-pub-9x16.mp4",
            poster: "/images/projects/MathsManager/pub-9x16-poster.jpg",
            alt: "MathsManager: PDF import and exam builder",
            mutedLoop: true,
            hasAudio: true,
            caption: "9:16 spot 'From sheet to assignment'",
          },
        ],
        showOnCv: true,
      },
      {
        id: "david-video-motor",
        layout: "row",
        name: "david-video-motor",
        tagline: "Product videos made from the apps themselves",
        period: "Oct. 2026 – present",
        teamSize: 1,
        teamTooltip: "Solo project",
        logo: "/images/logo/videoMotorLogo.svg",
        statusText: "Custom Engine · Multi-format",
        story: {
          context:
            "I wanted to showcase my apps in motion and regenerate any video whenever the live UI changes.",
          takeaway: "I built an engine that captures real screens and edits 60fps videos in code",
          detail:
            " (DOM-driven zooms, cursor paths, -16 LUFS audio), fed by david-veille which automatically analyzes viral pacing, product copy, and field feedback.",
        },
        highlights: [
          "Multi-format : social spots, product teasers, 60fps esports motion, and space mission demos.",
          "Frame-exact : DOM-driven camera (boxes.json) and -16 LUFS programmatic audio mixing.",
        ],
        technicalDetails: [
          "Playwright capture scripts snapshot live demo screens and export exact DOM bounding boxes (boxes.json) driving Remotion (React / TypeScript) cameras and cursors.",
          "Python + FFmpeg audio mixing pipeline, pre-render keyframe contact sheets, and automated post-encode splice checks.",
        ],
        cvSummary: [],
        technologies: [
          "Remotion",
          "Three.js / WebGL",
          "TypeScript",
          "React",
          "Playwright",
          "FFmpeg",
          "Python",
        ],
        visualKind: "media",
        media: [
          {
            type: "video",
            src: "/videos/video-motor-showreel.mp4",
            poster: "/images/projects/VideoMotor/showreel-poster.jpg",
            alt: "60fps showreel rendered by david-video-motor",
            mutedLoop: true,
            hasAudio: true,
            caption: "60fps showreel: Three.js extrusion, GLSL shaders, and 4 code-driven art directions",
          },
          {
            type: "video",
            src: "/videos/video-motor-reviser-ia-dark.webm",
            poster: "/images/projects/VideoMotor/reviser-ia-dark-poster.jpg",
            alt: "Embedded UI guide loop rendered by david-video-motor",
            mutedLoop: true,
            caption: "Lightweight embedded UI feature loop (< 1 MB WebM)",
          },
        ],
        showOnCv: false,
      },
      {
        id: "matchday",
        layout: "row",
        name: "MatchDay",
        tagline: "Follow your favourite esports teams in one place",
        period: "2023 – Feb. 2026",
        teamSize: 1,
        teamTooltip: "Solo project",
        logo: "/images/logo/MatchDayLogo.png",
        statusText: "100+ Play Store testers",
        story: {
          context: "I wanted to follow my esports teams without jumping between schedules and results.",
          takeaway: "I started with a Chrome extension, then built an app",
          detail: " that brings scores, replays and match alerts together. The rebuild lays the groundwork for predictions among friends.",
        },
        highlights: [
          "Fan experience : 100+ Play Store testers, per-team accent colors, and 5-minute pre-match alerts.",
          "2026 overhaul : strict TypeScript / React 19 foundation built for friend prediction leagues.",
        ],
        technicalDetails: [
          "End-to-end TypeScript migration on Expo Router and React 19, SecureStore token encryption, and transparent refresh-token auto-retry.",
        ],
        cvSummary: [
          "Esports mobile app (React Native, Expo SDK 54, TypeScript, PandaScore API, 100+ Google Play Store testers) and React Chrome extension.",
          "2026 TypeScript overhaul: SecureStore token encryption, refresh-token auto-retry, and V2 foundation for friend prediction leagues.",
        ],
        technologies: [
          "React Native",
          "Expo SDK 54",
          "TypeScript",
          "Firebase",
          "PandaScore API",
          "Chrome Extension",
        ],
        secondaryUrl:
          "https://chromewebstore.google.com/detail/matchday/hmoljemfdhjcihlpahocmmgcgmjjgall?hl=en",
        secondaryLabel: "Chrome Web Store",
        githubUrl: "https://github.com/Daruiii/MatchDay-App",
        additionalSource: {
          url: "https://github.com/Daruiii/MatchDay-Ext",
          label: "Extension source code",
        },
        visualKind: "media",
        media: [
          {
            type: "video",
            src: "/videos/matchday-motion.mp4",
            poster: "/images/projects/MatchDayApp/motion-poster.jpg",
            alt: "MatchDay: 60fps hybrid AI and Remotion commercial",
            mutedLoop: true,
            hasAudio: true,
            caption: "60fps spot: club selection, live Twitch portal, stadium drop, and dynamic themes",
          },
        ],
        showOnCv: true,
      },
      {
        id: "hestia",
        layout: "row",
        name: "HESTIA (NASA Space Apps)",
        tagline: "An offline tool for a Mars crew’s health and food supplies",
        period: "Nov. 2026",
        teamSize: 2,
        teamPartner: "Massinissa",
        teamPartnerUrl: "https://github.com/massinissabencherif",
        teamTooltip: "Built with Massinissa",
        logo: "/images/logo/hestiaLogo.svg",
        statusText: "48h Hackathon · 100% offline",
        story: {
          context: "On Mars, a crew needs to check its health and supplies without waiting for Earth.",
          takeaway: "Massinissa and I built an offline workstation prototype in 48 hours",
          detail: ". The crew can check their health on a phone and verify a suggested supply count from a photo.",
        },
        highlights: [
          "Crew vitals : mobile check-ins mapped onto an 8-zone body silhouette with onboard emergency rules.",
          "Pantry autonomy : local vision shelf counting and a 5-parameter survival simulator.",
        ],
        technicalDetails: [
          "Local FastAPI + SQLite server, Tauri 2 + React desktop station, mobile crew web app over local Wi-Fi, and NASA-STD-3001 / Curiosity RAD reference constants.",
          "Vision trade-off: zero-shot Ollama (Qwen2.5-VL) counting allowed shipping in 48h without labeled training data; measuring real limits (19.4s cold latency, 2×2 stacked cans) led us to add code plausibility checks and mandatory human confirmation (which a dedicated YOLO detector would replace in production).",
        ],
        cvSummary: [
          "Offline-first Mars crew health & pantry station (FastAPI, SQLite, Tauri 2, React, NASA-STD-3001 reference data).",
          "Local shelf vision via Ollama (Qwen2.5-VL) paired with deterministic plausibility checks, mandatory human review, and non-LLM alert rules.",
        ],
        technologies: [
          "FastAPI",
          "Python",
          "Tauri 2",
          "React",
          "TypeScript",
          "SQLite",
          "Ollama (Qwen2.5-VL)",
        ],
        secondaryUrl: "https://www.spaceappschallenge.org/2026/challenges/health-monitoring-software/",
        secondaryLabel: "NASA Space Apps 2026 challenge",
        githubUrl: "https://github.com/massinissabencherif/nasa",
        visualKind: "media",
        media: [
          {
            type: "video",
            src: "/videos/hestia-30s.mp4",
            poster: "/images/projects/Hestia/st-crew.png",
            alt: "HESTIA 30-second NASA Space Apps showcase film",
            mutedLoop: false,
            caption: "30s showcase film built for the NASA Space Apps Challenge",
          },
        ],
        showOnCv: true,
      },
      {
        id: "david-agent-skills",
        layout: "row",
        name: "david-agent-skills",
        tagline: "Per-repo routing, 30 specialized skills, bug memory, and automated watch across my AI agents",
        period: "Jul. 2026 – present",
        teamSize: 1,
        teamTooltip: "Solo project",
        logo: "/images/logo/agentSkillsLogo.svg",
        statusText: "30 skills · Multi-agent",
        story: {
          context:
            "Switching between regulated banking apps, a live SaaS, a 60fps video engine, and market research demands strict, isolated rules.",
          takeaway:
            "I unified 30 skills, an automatic router (agent-router), and an automated watch pipeline (david-veille) across Claude, Codex, and Gemini",
          detail:
            ": each agent loads the exact repository rules, verified bug memory, and watch briefs (viral video hooks, target copy, and tech watch).",
        },
        highlights: [
          "Repo isolation : strict routing across fintech work, personal SaaS, video studio, and school.",
          "30 skills & memory : frontend review, anti-vibecode, security audits, and evidence-graded bug logs.",
        ],
        technicalDetails: [
          "Symlink installer (install.sh) and integrity checker (doctor.sh) targeting ~/.claude, ~/.codex, and ~/.gemini.",
          "Progressive context loading (concise rules, targeted skill, on-demand references) paired with evidence-graded experience-log entries (observed → tested → confirmed).",
        ],
        cvSummary: [],
        technologies: [
          "MCP",
          "Claude Code",
          "OpenAI Codex",
          "Gemini",
          "Shell",
          "Markdown Specs",
        ],
        visualKind: "agent-skills-flow",
        showOnCv: false,
      },
      {
        id: "akai-ito",
        layout: "row",
        name: "Akai Ito",
        tagline: "A story game made as a birthday gift",
        period: "Sep. – Nov. 2025",
        teamSize: 1,
        teamTooltip: "Solo project",
        logo: "/images/logo/AkaiItoLogo.png",
        statusText: "PWA · Phaser.js",
        story: {
          context: "I wanted to give someone a story they could discover over several days as a birthday gift.",
          takeaway: "I built a game that can be installed on a phone from the browser",
          detail: ". Chapters alternate between illustrated scenes, puzzles and mini-games, with a notification when the next part unlocks.",
        },
        highlights: [
          "Touch gameplay : original 2D Phaser.js mini-games playable straight in a mobile browser.",
          "Timed chapters : live countdowns and Service Worker Web Push notifications on each unlock.",
        ],
        technicalDetails: [
          "Installable Progressive Web App (Service Worker, Web Push) backed by a token-protected Node.js progression API.",
        ],
        cvSummary: [],
        technologies: [
          "Phaser.js",
          "JavaScript",
          "Node.js",
          "Service Worker / PWA",
          "Web Push",
        ],
        visualKind: "media",
        media: [
          {
            type: "image",
            src: "/images/projects/AkaiIto/4.png",
            alt: "Akai Ito: narrative chapter",
          },
          {
            type: "image",
            src: "/images/projects/AkaiIto/5.png",
            alt: "Akai Ito: touch mini-game",
          },
          {
            type: "image",
            src: "/images/projects/AkaiIto/6.png",
            alt: "Akai Ito: chapter progression",
          },
        ],
        showOnCv: false,
      },
    ],
    experiences: [
      {
        id: "lydia",
        company: "Lydia Solutions (Lydia & Sumeria)",
        companyUrl: "https://www.sumeria.eu/",
        logo: "/images/logo/lydiaXsumeria.png",
        role: "Front-End Developer",
        location: "Paris",
        period: "Nov. 2025 – Nov. 2027",
        summary:
          "Customer web apps (Sumeria Web, Lydia Page, Money Pots) and React 19 / TypeScript modernization of the internal banking backoffice.",
        shortHighlights: [
          "Bank seizures : authored frontend TDD, built multi-step guided flow and global management list.",
          "Backoffice V1 → V2 : migrated 15+ business domains across React 19 SPA, PHP API, and API Gateway.",
          "Sumeria Web & Lydia Page : advanced transaction search, scoped portfolio cache, and cent-exact fees.",
          "Design System & releases : Chakra UI v3 / Storybook components, Orval types, and Helm / ArgoCD releases.",
        ],
        highlights: [
          "Regulated operations and bank seizure workflow (internal backoffice): authored the frontend section of the Technical Design Document (TDD), built the multi-step guided flow, global management list, and partial-failure resilience tests.",
          "Internal banking backoffice V1 to V2 migration: incrementally migrated 15+ business domains (CSV billing with duplicate-submission guards, P2P & Verification of Payee, IBAN/RIB, savings, tax documents, admin roles, OTP) across React 19 SPA, existing API, and API Gateway.",
          "Sumeria Web (Next.js 16, Tailwind v4, TanStack Query): shipped the multi-block advanced transaction search (accounts, explicit-apply filter panel, flow direction, card/reconciliation filters), isolated investment-portfolio cache keys, and added saved-IBAN beneficiary checks.",
          "Lydia Page, Money Pots, and real-time support: aligned payer-borne fee calculations to the cent with the backend engine, shipped live previews on Lydia Money Pots, and hardened integrated support calls.",
          "Design System and releases: migrated shared UI components to Chakra UI v3 (Badge, Alert, Stepper, RadioGroup, keyboard navigation, Storybook), adopted Orval-generated OpenAPI types, and coordinated application releases via Helm and ArgoCD.",
        ],
        cvHighlights: [
          "Guided bank seizure workflow (internal backoffice): authored frontend TDD section, built multi-step flow, global management list, and error-resilience tests.",
          "Internal banking backoffice V1 to V2 migration: delivered 15+ domains (CSV billing, P2P/VOP, IBAN, tax, admin roles, OTP) across React 19, PHP API, and API Gateway.",
          "Sumeria Web & Lydia Page: advanced transaction search, TanStack Query cache isolation fix, cent-exact fee calculation, and Lydia Money Pots evolutions.",
          "Design System & releases: Chakra UI v3 / Storybook shared components, Orval OpenAPI types, and release preparation/coordination via Helm / ArgoCD.",
        ],
        technologies: [
          "React 19",
          "TypeScript",
          "Next.js 16",
          "Chakra UI v3",
          "Tailwind CSS v4",
          "TanStack Query",
          "Storybook",
          "Vitest",
          "API Gateway & REST",
          "Helm / ArgoCD",
        ],
        practices: [
          "Frontend TDD authoring",
          "Incremental architecture migration",
          "Design System & keyboard a11y",
          "Regression testing & OpenAPI contracts",
          "Multi-service release coordination",
        ],
      },
      {
        id: "officeo",
        company: "Officéo",
        companyUrl: "https://www.officeopro.com/",
        logo: "/images/logo/officeoLogo.png",
        role: "Growth Engineer",
        location: "Paris",
        period: "Sep. 2024 – Sep. 2025",
        summary:
          "Technical initiatives bridging acquisition, analytics, and IT: server-side tracking, automated SMB funnels, and SEO.",
        shortHighlights: [
          "Server-side tracking : deployed GTM Ghost, cutting analytics data loss from 12.5% to < 5%.",
          "SEA attribution : custom click-ID preserving attribution against iOS gclid obfuscation.",
          "Product funnel & SEO : API-connected dynamic SMB quote funnel and Core Web Vitals.",
        ],
        highlights: [
          "Deployed server-side tracking (GTM Ghost), cutting analytics data loss from 12.5% to under 5%.",
          "Engineered a custom SEA click identifier preserving attribution against iOS gclid obfuscation and adblockers.",
          "Specified, coordinated, and QA-tested an automated dynamic quote funnel for SMBs (conditional logic, prefilling, API dispatch).",
          "Improved technical SEO (Core Web Vitals, crawlability, metadata) and automated ranking/lead monitoring scripts (GSC, GA4).",
        ],
        cvHighlights: [
          "Implemented server-side tracking (GTM Ghost), reducing analytics data loss from 12.5% to < 5%.",
          "Built a custom SEA click-ID system bypassing iOS gclid obfuscation and adblockers.",
          "Designed, QA-tested, and connected an API-driven dynamic quote funnel for SMBs + technical SEO.",
        ],
        technologies: [
          "JavaScript",
          "GTM Server-Side",
          "API Gateway & REST",
          "GA4 / GSC",
          "WordPress",
          "SEO Technique",
        ],
        practices: [
          "Technical specifications",
          "Server-side tracking & attribution",
          "API funnel QA & automation",
          "Core Web Vitals",
        ],
      },
      {
        id: "tessi",
        company: "Tessi GED",
        companyUrl: "https://www.tessi.eu/",
        logo: "/images/logo/tessiLogo.png",
        role: "Full-Stack Developer",
        location: "Boulogne-Billancourt",
        period: "Mar. 2022 – Oct. 2023",
        summary:
          "Reusable UI Web Components and document-automation microservices for internal enterprise software.",
        shortHighlights: [
          "Web Components : modular LitElement (JavaScript) UI library across document management apps.",
          "Java microservice : built 'Skill Email' with Apache Camel for filtered template dispatches.",
        ],
        highlights: [
          "Built and integrated modular Web Components using LitElement (JavaScript) across internal document-management applications.",
          "Designed and developed the 'Skill Email' microservice in Java and Apache Camel for filtered email ingestion and template-based automated dispatch.",
          "Contributed to code reviews, maintenance, and service integration within a Java / Node.js environment.",
        ],
        cvHighlights: [
          "Built reusable JavaScript Web Components with LitElement for enterprise document software.",
          "Created the 'Skill Email' microservice automating customizable template dispatches (Java, Apache Camel).",
        ],
        technologies: ["JavaScript", "LitElement", "Java", "Apache Camel", "Node.js", "Git"],
        practices: ["Web Components", "Microservice integration", "Email workflow automation", "Code review"],
      },
    ],
    educations: [
      {
        id: "esgi-master",
        institution: "ESGI Paris",
        institutionUrl: "https://www.esgi.fr/",
        logo: "/images/logo/esgiLogo.png",
        degree: "M.Sc. in Web Engineering (RNCP Level 7)",
        field: "Currently in Year 2 (Master 2)",
        location: "Paris",
        period: "Sep. 2025 – Aug. 2027",
        description:
          "Distributed web architecture, Go, web application security, observability, and applied research thesis on Quantum Machine Learning (benchmarking classical SVMs vs. quantum kernel SVMs).",
        cvLine: "Web architecture, Go, application security, observability, Quantum Machine Learning research.",
      },
      {
        id: "esgi-bachelor",
        institution: "ESGI Paris",
        institutionUrl: "https://www.esgi.fr/",
        logo: "/images/logo/esgiLogo.png",
        degree: "B.Sc. in Web Engineering (RNCP Level 6)",
        field: "Full-Stack Development",
        location: "Paris",
        period: "Sep. 2024 – Aug. 2025",
        description:
          "Modern web application engineering, advanced PHP / Symfony, Node.js, TypeScript, relational databases, and Linux systems.",
        cvLine: "PHP / Symfony, TypeScript, Node.js, SQL, Linux administration.",
      },
      {
        id: "etna",
        institution: "ETNA",
        institutionUrl: "https://etna.io/",
        logo: "/images/logo/etnaLogo.png",
        degree: "Web Integration & Development (RNCP Level 5)",
        field: "Accelerated track",
        location: "Ivry-sur-Seine",
        period: "Sep. 2021 – Jan. 2023",
        description:
          "Intensive project-based software curriculum: algorithms, C, Python, PHP / Laravel / Symfony, React, Next.js, Node.js, and SQL / NoSQL databases.",
        cvLine: "Accelerated project-based program: C, Python, PHP / Laravel / Symfony, React, Next.js, SQL.",
      },
    ],
    engineeringPillars: [
      {
        title: "Modular Front-End & Concise Components",
        tag: "Architecture",
        rules: [
          "Components capped at < 200 lines; larger views are split into focused sub-components or domain hooks.",
          "Zero nested JSX ternaries: async query states handled explicitly via matchQueryStatus or early returns.",
          "Strict Common / Features / Partials split, pure functions isolated in Utils/, and separated types (models, api, ui).",
        ],
        proof: "Enforced via ESLint (0 warnings tolerated) and code reviews across my React 19 / TypeScript repos.",
      },
      {
        title: "Ratchet Tests & Automated UI Audits",
        tag: "Zero Regression",
        rules: [
          "CI ratchet test (styleRatchet): blocks new style exceptions and automatically lowers the ceiling whenever legacy files are cleaned.",
          "Automated Playwright + axe-core checks across desktop/mobile and light/dark themes prior to release.",
          "Measured enforcement of WCAG AA contrast (≥ 4.5:1), ≥ 44px tap targets, and zero horizontal overflow.",
        ],
        proof: "Runs in MathsManager pre-commit hooks alongside mandatory component gallery demos.",
      },
      {
        title: "Typed Contracts & Scoped HTTP Clients",
        tag: "API Safety",
        rules: [
          "One service module per backend domain, paired with OpenAPI-generated TypeScript schemas (Orval) where available.",
          "Strict separation between global admin HTTP clients and user-scoped HTTP clients to prevent context bleed.",
          "TanStack Query keys scoped by active account/portfolio/locale, with bounded retries on state-mutating calls.",
        ],
        proof: "Shaped directly by real context-bleed and cache-collision bugs caught and fixed in preproduction.",
      },
      {
        title: "Episodic Bug Memory & Living Rules",
        tag: "Workflow",
        rules: [
          "Every structural code-review takeaway updates repository pattern guides so the same mistake is never reviewed twice.",
          "Local experience-log index for non-obvious bugs: strictly separates symptoms, proven root causes, and fixes.",
          "Explicit evidence scale (observed → inferred → fixed → tested → confirmed) before any AI agent reuses a past lesson.",
        ],
        proof: "Deployed across all my workspaces through david-agent-skills.",
      },
    ],
    skillGroups: [
      {
        category: "Front-End & Mobile",
        items: [
          {
            name: "React 19",
            usedIn: "Lydia / Sumeria (V2 backoffice, Sumeria Web), MathsManager V2, HESTIA, and david-video-motor.",
            realms: ["lydia", "mathsmanager", "video-ai"],
          },
          {
            name: "TypeScript",
            usedIn: "Strict 0-warning setup at Lydia, MathsManager V2, 2026 MatchDay overhaul, HESTIA, and this portfolio.",
            realms: ["lydia", "mathsmanager", "video-ai", "mobile"],
          },
          {
            name: "Next.js",
            usedIn: "Sumeria Web (advanced search, investments, i18n) and this portfolio + vector resume.",
            realms: ["lydia"],
          },
          {
            name: "Tailwind CSS",
            usedIn: "Tailwind v4 migration on Sumeria Web, MathsManager V2 design system, and this portfolio.",
            realms: ["lydia", "mathsmanager"],
          },
          {
            name: "Chakra UI v3",
            usedIn: "Shared Lydia Design System components (Badge, Alert, Stepper, RadioGroup) and V2 backoffice.",
            realms: ["lydia"],
          },
          {
            name: "TanStack Query",
            usedIn: "Server state, scoped portfolio caching, and mutations on Sumeria Web and Lydia's backoffice.",
            realms: ["lydia"],
          },
          {
            name: "Inertia.js",
            usedIn: "Typed SPA bridge between Laravel 12 and React 19 on MathsManager and its white-label portal.",
            realms: ["mathsmanager"],
          },
          {
            name: "React Native / Expo",
            usedIn: "MatchDay mobile app (100+ Play Store testers, migrated to Expo SDK 54).",
            realms: ["mobile"],
          },
        ],
      },
      {
        category: "Back-End & Data",
        items: [
          {
            name: "Laravel / PHP 8",
            usedIn: "MathsManager core backend (70+ domain services, jobs, partner portal) and legacy API endpoints at Lydia.",
            realms: ["mathsmanager", "lydia"],
          },
          {
            name: "Node.js / Express",
            usedIn: "Akai Ito progression & Web Push backend, build/capture tooling, and Tessi microservices.",
            realms: ["mobile", "video-ai"],
          },
          {
            name: "Python / FastAPI",
            usedIn: "HESTIA offline server & mission simulation engines (NASA Space Apps) + programmatic audio mixing.",
            realms: ["video-ai"],
          },
          {
            name: "API Gateway & REST",
            usedIn: "Admin endpoint routing at Lydia Solutions, automated SMB funnels at Officéo, and PandaScore integrations.",
            realms: ["lydia", "mobile"],
          },
          {
            name: "MariaDB / MySQL",
            usedIn: "MathsManager production database (14,000+ exercises) and partner catalogue sync without student data.",
            realms: ["mathsmanager"],
          },
          {
            name: "PostgreSQL",
            usedIn: "Relational modeling across full-stack web applications.",
            realms: ["mathsmanager"],
          },
          {
            name: "Stripe",
            usedIn: "Recurring subscriptions, webhooks, and EU pro-rata withdrawal refunds on MathsManager.",
            realms: ["mathsmanager"],
          },
        ],
      },
      {
        category: "Quality & Design Systems",
        items: [
          {
            name: "Vitest",
            usedIn: "Unit, regression, and styleRatchet suites at Lydia Solutions and on MathsManager.",
            realms: ["lydia", "mathsmanager"],
          },
          {
            name: "Playwright",
            usedIn: "Automated UI/accessibility checks (MathsManager) and DOM bounding-box capture in david-video-motor.",
            realms: ["mathsmanager", "video-ai"],
          },
          {
            name: "PHPUnit",
            usedIn: "Parallel backend test suite (Paratest) and strict route-allowlist tests on the partner portal.",
            realms: ["mathsmanager"],
          },
          {
            name: "Storybook",
            usedIn: "Interactive documentation and keyboard interaction testing for Lydia's shared UI library.",
            realms: ["lydia"],
          },
          {
            name: "axe-core (WCAG AA)",
            usedIn: "Automated ≥ 4.5:1 contrast and accessibility verification across MathsManager.",
            realms: ["mathsmanager"],
          },
          {
            name: "Orval (OpenAPI)",
            usedIn: "Automated TypeScript client and schema generation from OpenAPI contracts at Lydia.",
            realms: ["lydia"],
          },
          {
            name: "MSW",
            usedIn: "Deterministic network mocking for frontend development and integration tests at Lydia.",
            realms: ["lydia"],
          },
        ],
      },
      {
        category: "Infra, Media & AI Tooling",
        items: [
          {
            name: "Docker",
            usedIn: "Reproducible local environments (MathsManager, Lydia) and containerized deployments.",
            realms: ["lydia", "mathsmanager"],
          },
          {
            name: "Helm / ArgoCD",
            usedIn: "Preparing version bump PRs, preprod deployments, and coordinating multi-service releases at Lydia.",
            realms: ["lydia"],
          },
          {
            name: "GitHub Actions",
            usedIn: "CI pipelines enforcing typechecking, linting, test suites, and dependency audits.",
            realms: ["lydia", "mathsmanager"],
          },
          {
            name: "Remotion & FFmpeg",
            usedIn: "david-video-motor engine: 16:9 teasers, 9:16 ads, UI loops, and the 30s HESTIA film.",
            realms: ["video-ai", "mathsmanager"],
          },
          {
            name: "LaTeX / KaTeX",
            usedIn: "Instant browser math rendering and dedicated server-side PDF compilation on MathsManager.",
            realms: ["mathsmanager"],
          },
          {
            name: "MCP & Agents IA",
            usedIn: "david-agent-skills (30 routed workflows across Claude Code, Codex, and Gemini) + local vision on HESTIA.",
            realms: ["video-ai", "lydia", "mathsmanager"],
          },
        ],
      },
    ],
  },
};
