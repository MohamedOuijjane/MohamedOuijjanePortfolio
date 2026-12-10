export type LocalizedField = {
  en: string;
  fr: string;
};

export type Project = {
  slugs: LocalizedField;
  title: LocalizedField;
  summary: LocalizedField;
  subtitle?: LocalizedField;
  stack: string[];
  expandedStack?: string[];
  role: LocalizedField;
  impact: LocalizedField;
  cover: string;
  links: {
    demo?: string;
    repo?: string;
  };
  architecture: LocalizedField;
  lessons: LocalizedField[];
  featured?: boolean;
  // Case Study Fields
  fullDescription?: LocalizedField;
  problem?: LocalizedField;
  solution?: LocalizedField;
  metrics?: { label: LocalizedField; value: string }[];
  howItWorks?: LocalizedField[];
  techStackDetailed?: string[];
  features?: LocalizedField[];
  challenges?: LocalizedField[];
  results?: LocalizedField[];
  limitations?: LocalizedField[];
  futureImprovements?: LocalizedField[];
  gallery?: string[];
};

export const projects: Project[] = [
  {
    slugs: {
      en: "cpu-grid-traffic",
      fr: "cpu-grid-trafic",
    },
    title: {
      en: "CPU Grid - Distributed Monte Carlo Traffic Simulation",
      fr: "CPU Grid - Simulation de Trafic Monte Carlo Distribuée",
    },
    subtitle: {
      en: "A distributed simulation platform for accelerating Monte Carlo traffic analysis through a Java RMI master-worker architecture.",
      fr: "Une plateforme de simulation distribuée pour accélérer l'analyse du trafic Monte Carlo via une architecture maître-ouvrier Java RMI.",
    },
    summary: {
      en: "A distributed traffic simulation platform that parallelizes Monte Carlo workloads across worker nodes using Java RMI, with a Next.js interface for launching jobs and monitoring results.",
      fr: "Une plateforme de simulation de trafic distribuée qui parallélise les charges de travail Monte Carlo sur des nœuds ouvriers à l'aide de Java RMI, avec une interface Next.js pour lancer les tâches et surveiller les résultats.",
    },
    fullDescription: {
      en: "CPU Grid is a high-performance distributed computing system designed to tackle computationally expensive Monte Carlo traffic simulations. By leveraging a master-worker architecture orchestrated via Java RMI, the system partitions complex simulation workloads into smaller, manageable chunks that are processed in parallel across multiple nodes. This approach significantly reduces execution time while maintaining simulation accuracy.",
      fr: "CPU Grid est un système informatique distribué haute performance conçu pour traiter des simulations de trafic Monte Carlo coûteuses en calcul. En s'appuyant sur une architecture maître-ouvrier orchestrée via Java RMI, le système divise les charges de travail complexes en morceaux plus petits et gérables qui sont traités en parallèle sur plusieurs nœuds. Cette approche réduit considérablement le temps d'exécution tout en maintenant la précision de la simulation.",
    },
    stack: ["Distributed Systems", "Java RMI", "Next.js"],
    expandedStack: [
      "Distributed Systems",
      "Java RMI",
      "Grid Computing",
      "Next.js",
      "Monte Carlo Simulation",
    ],
    techStackDetailed: [
      "Java 17",
      "Java RMI",
      "Maven",
      "Next.js",
      "TypeScript",
      "Chart.js",
      "Bash",
      "Git",
    ],
    role: {
      en: "System design + backend orchestration + frontend integration",
      fr: "Conception du système + orchestration backend + intégration frontend",
    },
    impact: {
      en: "Parallel workers reduced simulation time significantly.",
      fr: "Les ouvriers parallèles ont réduit considérablement le temps de simulation.",
    },
    cover: "/images/projects/cpu-grid-traffic/cpu-grid-traffic-1.webp",
    links: {
      repo: "https://github.com/ZakariaHanani/distributed-cpu-montecarlo-traffic",
    },
    metrics: [
      {
        label: { en: "Performance", fr: "Performance" },
        value: "3.55× speedup",
      },
      {
        label: { en: "Scalability", fr: "Évolutivité" },
        value: "10+ nodes",
      },
      {
        label: { en: "Architecture", fr: "Architecture" },
        value: "Master-Worker",
      },
    ],
    architecture: {
      en: "A distributed master-worker grid computing architecture using Java RMI for service discovery and task orchestration, with a Next.js frontend for simulation control, monitoring, and result visualization.",
      fr: "Une architecture de calcul en grille maître-ouvrier distribuée utilisant Java RMI pour la découverte de services et l'orchestration des tâches, avec un frontend Next.js pour le contrôle de la simulation, la surveillance et la visualisation des résultats.",
    },
    problem: {
      en: "Monte Carlo traffic simulations are notoriously computationally expensive, often requiring hours or days to run on a single machine. The challenge was not only to improve performance through parallelization but also to handle the complexities of distributed coordination, service discovery, fault tolerance, and providing a user-friendly interface for researchers to interact with the system without needing deep technical knowledge of the underlying infrastructure.",
      fr: "Les simulations de trafic Monte Carlo sont notoirement coûteuses en calcul, nécessitant souvent des heures ou des jours pour s'exécuter sur une seule machine. Le défi n'était pas seulement d'améliorer les performances par la parallélisation, mais aussi de gérer les complexités de la coordination distribuée, de la découverte de services, de la tolérance aux pannes et de fournir une interface conviviale pour que les chercheurs puissent interagir avec le système sans avoir besoin d'une connaissance technique approfondie de l'infrastructure sous-jacente.",
    },
    solution: {
      en: "The solution implements a robust grid computing platform where a central Master node acts as the orchestrator. It accepts simulation jobs from the web interface, partitions them into independent sub-tasks, and dynamically dispatches them to available Worker nodes registered in the RMI registry. The Workers execute the simulations in parallel and return partial results to the Master, which aggregates them into a final dataset. The entire process is monitored in real-time via a modern Next.js dashboard.",
      fr: "La solution implémente une plateforme de calcul en grille robuste où un nœud Maître central agit comme orchestrateur. Il accepte les tâches de simulation de l'interface web, les divise en sous-tâches indépendantes et les distribue dynamiquement aux nœuds Ouvriers disponibles enregistrés dans le registre RMI. Les Ouvriers exécutent les simulations en parallèle et renvoient les résultats partiels au Maître, qui les agrège dans un ensemble de données final. L'ensemble du processus est surveillé en temps réel via un tableau de bord Next.js moderne.",
    },
    howItWorks: [
      {
        en: "Workers register themselves with the RMI Registry upon startup.",
        fr: "Les ouvriers s'enregistrent auprès du registre RMI au démarrage.",
      },
      {
        en: "User configures and launches a simulation via the Next.js Dashboard.",
        fr: "L'utilisateur configure et lance une simulation via le tableau de bord Next.js.",
      },
      {
        en: "Master node validates the request and splits the workload into chunks.",
        fr: "Le nœud maître valide la requête et divise la charge de travail en morceaux.",
      },
      {
        en: "Master dispatches chunks to available Workers via RMI.",
        fr: "Le maître distribue les morceaux aux ouvriers disponibles via RMI.",
      },
      {
        en: "Workers execute their assigned simulation chunks in parallel.",
        fr: "Les ouvriers exécutent leurs morceaux de simulation assignés en parallèle.",
      },
      {
        en: "Partial results are returned to the Master for aggregation.",
        fr: "Les résultats partiels sont renvoyés au maître pour agrégation.",
      },
      {
        en: "Master compiles the final result and notifies the frontend.",
        fr: "Le maître compile le résultat final et notifie le frontend.",
      },
      {
        en: "User views visualization and exports data from the dashboard.",
        fr: "L'utilisateur visualise la visualisation et exporte les données depuis le tableau de bord.",
      },
    ],
    features: [
      {
        en: "Distributed task scheduling and load balancing",
        fr: "Planification des tâches distribuée et équilibrage de charge",
      },
      {
        en: "Asynchronous job execution with non-blocking I/O",
        fr: "Exécution asynchrone des tâches avec E/S non bloquantes",
      },
      {
        en: "Real-time result aggregation and visualization",
        fr: "Agrégation et visualisation des résultats en temps réel",
      },
      {
        en: "Live cluster monitoring (worker status, CPU usage)",
        fr: "Surveillance en direct du cluster (état des ouvriers, utilisation du CPU)",
      },
      {
        en: "Simulation history and persistent configuration",
        fr: "Historique des simulations et configuration persistante",
      },
      {
        en: "Remote node administration and health checks",
        fr: "Administration des nœuds à distance et contrôles de santé",
      },
    ],
    challenges: [
      {
        en: "Maintaining data consistency and coordinating asynchronous jobs across distributed RMI-based nodes",
        fr: "Maintenir la cohérence des données et coordonner les tâches asynchrones sur des nœuds distribués basés sur RMI",
      },
      {
        en: "Handling network faults and worker dropouts gracefully",
        fr: "Gérer gracieusement les pannes de réseau et les déconnexions d'ouvriers",
      },
      {
        en: "Ensuring consistent service discovery across a dynamic network",
        fr: "Assurer une découverte de service cohérente sur un réseau dynamique",
      },
      {
        en: "Bridging the Java RMI backend with a REST-based Next.js frontend",
        fr: "Faire le pont entre le backend Java RMI et un frontend Next.js basé sur REST",
      },
      {
        en: "Optimizing data serialization for large simulation result sets",
        fr: "Optimiser la sérialisation des données pour de grands ensembles de résultats de simulation",
      },
    ],
    results: [
      {
        en: "Achieved 3.55× speedup with 4 worker nodes compared to single-node execution",
        fr: "Obtention d'une accélération de 3,55× avec 4 nœuds ouvriers par rapport à une exécution sur un seul nœud",
      },
      {
        en: "Successfully tested scalability up to 10 concurrent nodes",
        fr: "Test réussi de l'évolutivité jusqu'à 10 nœuds simultanés",
      },
      {
        en: "Improved system responsiveness by decoupling simulation logic from the UI",
        fr: "Amélioration de la réactivité du système en découplant la logique de simulation de l'interface utilisateur",
      },
      {
        en: "Maintained low master node overhead even under heavy load",
        fr: "Maintien d'une faible surcharge du nœud maître même sous forte charge",
      },
    ],
    limitations: [
      {
        en: "Performance is dependent on network latency and stability",
        fr: "Les performances dépendent de la latence et de la stabilité du réseau",
      },
      {
        en: "Currently relies on in-memory storage for active jobs (limited persistence)",
        fr: "Repose actuellement sur un stockage en mémoire pour les tâches actives (persistance limitée)",
      },
      {
        en: "Basic handling for severe network partitions (split-brain scenarios)",
        fr: "Gestion basique pour les partitions réseau sévères (scénarios de split-brain)",
      },
    ],
    futureImprovements: [
      {
        en: "Implement persistent database storage for historical job data",
        fr: "Implémenter un stockage en base de données persistante pour les données historiques des tâches",
      },
      {
        en: "Add stronger fault tolerance with checkpointing and resume capability",
        fr: "Ajouter une tolérance aux pannes plus forte avec point de contrôle et capacité de reprise",
      },
      {
        en: "Develop a more advanced adaptive scheduling algorithm",
        fr: "Développer un algorithme de planification adaptatif plus avancé",
      },
      {
        en: "Containerize nodes for easier cloud deployment (Docker/Kubernetes)",
        fr: "Conteneuriser les nœuds pour un déploiement cloud plus facile (Docker/Kubernetes)",
      },
      {
        en: "Enhance observability with distributed tracing",
        fr: "Améliorer l'observabilité avec le traçage distribué",
      },
    ],
    lessons: [
      {
        en: "Task partitioning strategy matters for performance",
        fr: "La stratégie de partitionnement des tâches est importante pour la performance",
      },
      {
        en: "Monitoring and retries are essential in distributed workloads",
        fr: "La surveillance et les tentatives sont essentielles dans les charges de travail distribuées",
      },
    ],
    featured: true,
  },
  {
    slugs: {
      en: "copag-mdm",
      fr: "copag-mdm",
    },
    title: {
      en: "COPAG MDM - Master Data Management",
      fr: "COPAG MDM - Gestion des Données de Référence",
    },
    subtitle: {
      en: "An enterprise Master Data Management system automating validation workflows and synchronizing data across business units.",
      fr: "Un système de gestion des données de référence d'entreprise automatisant les flux de validation et synchronisant les données entre les unités commerciales.",
    },
    summary: {
      en: "An enterprise web application for automating master data validation and synchronization workflows, reducing setup time from days to minutes.",
      fr: "Une application web d'entreprise pour l'automatisation des flux de validation et de synchronisation des données de référence, réduisant le temps de configuration de quelques jours à quelques minutes.",
    },
    fullDescription: {
      en: "Developed during my internship at COPAG, this Master Data Management (MDM) platform was built to centralize and automate the creation, validation, and synchronization of critical business data. By replacing manual, fragmented processes with a dynamic web application, the system ensures data consistency across the organization and significantly accelerates the master data lifecycle.",
      fr: "Développée lors de mon stage chez COPAG, cette plateforme de Master Data Management (MDM) a été conçue pour centraliser et automatiser la création, la validation et la synchronisation des données critiques de l'entreprise. En remplaçant les processus manuels et fragmentés par une application web dynamique, le système assure la cohérence des données dans toute l'organisation et accélère considérablement le cycle de vie des données de référence.",
    },
    stack: ["Enterprise Web App", "Angular", "Node.js"],
    expandedStack: [
      "Enterprise Web Application",
      "Master Data Management",
      "Angular 9",
      "Node.js 14",
      "Express",
      "SQL Server",
      "UML",
      "MVC",
    ],
    techStackDetailed: [
      "Angular 9",
      "TypeScript",
      "Bootstrap 4",
      "Node.js 14",
      "Express",
      "SQL Server",
      "UML",
      "MVC",
    ],
    role: {
      en: "Full-stack Developer (Internship)",
      fr: "Développeur Full-stack (Stage)",
    },
    impact: {
      en: "Reduced target data setup time to <5 minutes.",
      fr: "Réduction du temps de configuration des données cibles à moins de 5 minutes.",
    },
    cover: "/images/projects/mdm/mdm-1.webp",
    gallery: [
      "/images/projects/mdm/mdm-1.webp",
      "/images/projects/mdm/mdm-2.webp",
      "/images/projects/mdm/mdm-3.webp",
    ],
    links: {
      demo: "#", // Private enterprise system
      repo: "#", // Private enterprise system
    },
    metrics: [
      {
        label: { en: "Efficiency", fr: "Efficacité" },
        value: "< 5min setup",
      },
      {
        label: { en: "Automation", fr: "Automatisation" },
        value: "100% workflow",
      },
      {
        label: { en: "Integration", fr: "Intégration" },
        value: "Multi-system",
      },
    ],
    architecture: {
      en: "MVC design pattern with Angular frontend, Node.js REST API, and SQL Server database, designed via UML conceptual modeling.",
      fr: "Modèle de conception MVC avec frontend Angular, API REST Node.js et base de données SQL Server, conçu via une modélisation conceptuelle UML.",
    },
    problem: {
      en: "Prior to this system, master data requests at COPAG were handled manually, leading to slow turnaround times and a heavy dependency on direct IT intervention. The lack of a centralized validation workflow resulted in inconsistent data quality and delays in synchronizing new records across various business systems.",
      fr: "Avant ce système, les demandes de données de référence chez COPAG étaient traitées manuellement, ce qui entraînait des délais d'exécution lents et une forte dépendance à l'intervention directe de l'informatique. L'absence d'un flux de validation centralisé entraînait une qualité de données incohérente et des retards dans la synchronisation des nouveaux enregistrements entre les différents systèmes de l'entreprise.",
    },
    solution: {
      en: "The solution is a configurable, generic MDM web application that allows administrators to define dynamic data models and validation rules. It features a canvas-based entry system for flexible parameter input, robust approval workflows, and automated synchronization tasks that update target databases immediately upon validation.",
      fr: "La solution est une application web MDM générique et configurable qui permet aux administrateurs de définir des modèles de données dynamiques et des règles de validation. Elle dispose d'un système de saisie basé sur des canevas pour une saisie flexible des paramètres, des flux d'approbation robustes et des tâches de synchronisation automatisées qui mettent à jour les bases de données cibles immédiatement après validation.",
    },
    features: [
      {
        en: "Dynamic, configurable data models and input canvases",
        fr: "Modèles de données dynamiques et configurables et canevas de saisie",
      },
      {
        en: "Parameter validation and de-validation workflows",
        fr: "Flux de validation et de dé-validation des paramètres",
      },
      {
        en: "Approval flow for validated records",
        fr: "Flux d'approbation pour les enregistrements validés",
      },
      {
        en: "Status-based data tracking",
        fr: "Suivi des données basé sur le statut",
      },
      {
        en: "History consultation and audit logs",
        fr: "Consultation de l'historique et journaux d'audit",
      },
      {
        en: "Authentication and role-based access control",
        fr: "Authentification et contrôle d'accès basé sur les rôles",
      },
      {
        en: "Automated synchronization after approval",
        fr: "Synchronisation automatisée après approbation",
      },
    ],
    challenges: [
      {
        en: "Designing a generic master-data structure using models, canvases, and parameters",
        fr: "Conception d'une structure de données de référence générique utilisant des modèles, des canevas et des paramètres",
      },
      {
        en: "Building configurable data-entry screens for different business cases",
        fr: "Construction d'écrans de saisie de données configurables pour différents cas d'utilisation métier",
      },
      {
        en: "Managing validation, de-validation, approval, and cancellation states clearly",
        fr: "Gérer clairement les états de validation, de dé-validation, d'approbation et d'annulation",
      },
      {
        en: "Keeping traceability through status views and history consultation",
        fr: "Maintenir la traçabilité via des vues de statut et la consultation de l'historique",
      },
      {
        en: "Integrating synchronization of validated data into target systems",
        fr: "Intégration de la synchronisation des données validées dans les systèmes cibles",
      },
    ],
    results: [
      {
        en: "Automated master data creation workflows, removing manual bottlenecks",
        fr: "Automatisation des flux de création de données de référence, éliminant les goulots d'étranglement manuels",
      },
      {
        en: "Reduced target data setup time to 5 minutes maximum after validation",
        fr: "Réduction du temps de configuration des données cibles à 5 minutes maximum après validation",
      },
      {
        en: "Eliminated dependency on direct IT intervention for routine tasks",
        fr: "Élimination de la dépendance à l'intervention directe de l'informatique pour les tâches de routine",
      },
      {
        en: "Improved quality of service and data consistency",
        fr: "Amélioration de la qualité de service et de la cohérence des données",
      },
    ],
    lessons: [
      {
        en: "Generic data modeling requires careful planning",
        fr: "La modélisation de données générique nécessite une planification minutieuse",
      },
      {
        en: "User experience in data entry significantly impacts data quality",
        fr: "L'expérience utilisateur dans la saisie des données impacte considérablement la qualité des données",
      },
    ],
    featured: true,
  },
  {
    slugs: {
      en: "certifyease-language-exam-platform",
      fr: "certifyease-plateforme-examen-langues",
    },
    title: {
      en: "CertifyEase - Language Exam Registration Platform",
      fr: "CertifyEase - Plateforme d'Inscription aux Examens de Langues",
    },
    subtitle: {
      en: "A comprehensive web platform for managing language exam registrations, payments, and convocation generation.",
      fr: "Une plateforme web complète pour la gestion des inscriptions aux examens de langues, des paiements et de la génération de convocations.",
    },
    summary: {
      en: "A full-stack web application that simplifies language exam management by centralizing candidate registration, payment tracking, and automated PDF convocation generation.",
      fr: "Une application web full-stack qui simplifie la gestion des examens de langues en centralisant l'inscription des candidats, le suivi des paiements et la génération automatisée de convocations PDF.",
    },
    fullDescription: {
      en: "CertifyEase is a centralized web platform designed to streamline the management of language certification exams. It replaces fragmented manual processes with a unified system where candidates can easily browse sessions, register, and track their status, while administrators manage exam schedules, validate payments, and generate official convocations automatically.",
      fr: "CertifyEase est une plateforme web centralisée conçue pour simplifier la gestion des examens de certification de langues. Elle remplace les processus manuels fragmentés par un système unifié où les candidats peuvent facilement parcourir les sessions, s'inscrire et suivre leur statut, tandis que les administrateurs gèrent les calendriers d'examens, valident les paiements et génèrent automatiquement des convocations officielles.",
    },
    stack: ["PHP", "CodeIgniter 4", "MySQL"],
    expandedStack: [
      "PHP 8",
      "CodeIgniter 4",
      "MySQL",
      "Bootstrap 5",
      "JavaScript",
      "Chart.js",
      "Dompdf",
      "MVC",
    ],
    techStackDetailed: [
      "PHP 8",
      "CodeIgniter 4",
      "MySQL",
      "Bootstrap 5",
      "HTML5 / CSS3",
      "JavaScript / Ajax",
      "Chart.js",
      "Dompdf",
    ],
    role: {
      en: "Full-stack Developer",
      fr: "Développeur Full-stack",
    },
    impact: {
      en: "Automated registration and document generation.",
      fr: "Automatisation de l'inscription et de la génération de documents.",
    },
    cover: "/images/projects/certify-ease/certifyease-1.webp",
    gallery: [
      "/images/projects/certify-ease/certifyease-1.webp",
      "/images/projects/certify-ease/certifyease-2.webp",
      "/images/projects/certify-ease/certifyease-3.webp",
      "/images/projects/certify-ease/certifyease-4.webp",
      "/images/projects/certify-ease/certifyease-5.webp",
    ],
    links: {
      demo: "#",
      repo: "https://github.com/MohamedOuijjane/PlatformInscription/tree/main",
    },
    metrics: [
      {
        label: { en: "Automation", fr: "Automatisation" },
        value: "PDF Generation",
      },
      {
        label: { en: "Efficiency", fr: "Efficacité" },
        value: "Centralized DB",
      },
      {
        label: { en: "User Experience", fr: "Expérience Utilisateur" },
        value: "Self-service",
      },
    ],
    architecture: {
      en: "MVC architecture using CodeIgniter 4 framework with a MySQL relational database. The frontend is built with Bootstrap 5 and jQuery/Ajax for dynamic interactions, while Dompdf handles server-side document generation.",
      fr: "Architecture MVC utilisant le framework CodeIgniter 4 avec une base de données relationnelle MySQL. Le frontend est construit avec Bootstrap 5 et jQuery/Ajax pour des interactions dynamiques, tandis que Dompdf gère la génération de documents côté serveur.",
    },
    problem: {
      en: "Managing language exams manually involves scattered data across spreadsheets, emails, and paper forms. This leads to errors in candidate registration, difficulties in tracking payment status, and a time-consuming manual process for creating and sending individual exam convocations.",
      fr: "La gestion manuelle des examens de langues implique des données éparpillées entre des feuilles de calcul, des e-mails et des formulaires papier. Cela entraîne des erreurs dans l'inscription des candidats, des difficultés à suivre le statut des paiements et un processus manuel chronophage pour la création et l'envoi de convocations individuelles aux examens.",
    },
    solution: {
      en: "CertifyEase provides a dual-interface solution. For candidates, it offers a self-service portal to browse exam sessions, register, and download documents. For administrators, it provides a powerful dashboard to manage exam logistics, validate candidate data, track financial status, and generate bulk PDF documents instantly.",
      fr: "CertifyEase fournit une solution à double interface. Pour les candidats, il offre un portail en libre-service pour consulter les sessions d'examen, s'inscrire et télécharger des documents. Pour les administrateurs, il fournit un tableau de bord puissant pour gérer la logistique des examens, valider les données des candidats, suivre le statut financier et générer instantanément des documents PDF en masse.",
    },
    howItWorks: [
      {
        en: "Candidate browses available exam sessions filtered by language level.",
        fr: "Le candidat consulte les sessions d'examen disponibles filtrées par niveau de langue.",
      },
      {
        en: "Candidate starts pre-registration and creates a secure account.",
        fr: "Le candidat commence la pré-inscription et crée un compte sécurisé.",
      },
      {
        en: "Candidate completes profile and submits registration for a specific session.",
        fr: "Le candidat complète son profil et soumet son inscription pour une session spécifique.",
      },
      {
        en: "System records payment status (pending/validated).",
        fr: "Le système enregistre le statut du paiement (en attente/validé).",
      },
      {
        en: "Administrator reviews registrations and validates payments.",
        fr: "L'administrateur examine les inscriptions et valide les paiements.",
      },
      {
        en: "System automatically generates PDF convocation for validated candidates.",
        fr: "Le système génère automatiquement une convocation PDF pour les candidats validés.",
      },
      {
        en: "Administrator monitors overall exam statistics via the dashboard.",
        fr: "L'administrateur surveille les statistiques globales des examens via le tableau de bord.",
      },
    ],
    features: [
      {
        en: "User registration, authentication, and profile management",
        fr: "Inscription des utilisateurs, authentification et gestion de profil",
      },
      {
        en: "Exam session browsing with level-based filtering",
        fr: "Consultation des sessions d'examen avec filtrage par niveau",
      },
      {
        en: "Online pre-registration flow",
        fr: "Flux de pré-inscription en ligne",
      },
      {
        en: "Payment status tracking and validation",
        fr: "Suivi et validation du statut de paiement",
      },
      {
        en: "Automated PDF convocation generation using Dompdf",
        fr: "Génération automatisée de convocations PDF utilisant Dompdf",
      },
      {
        en: "Admin dashboard for managing exams, candidates, and payments",
        fr: "Tableau de bord administrateur pour la gestion des examens, des candidats et des paiements",
      },
      {
        en: "Interactive statistics charts using Chart.js",
        fr: "Graphiques statistiques interactifs utilisant Chart.js",
      },
    ],
    challenges: [
      {
        en: "Structuring a complete registration workflow across client and admin roles",
        fr: "Structuration d'un flux d'inscription complet entre les rôles client et administrateur",
      },
      {
        en: "Managing complex state transitions for registration and payment status",
        fr: "Gestion des transitions d'état complexes pour l'inscription et le statut de paiement",
      },
      {
        en: "Generating dynamic, printable PDF convocations with precise formatting",
        fr: "Génération de convocations PDF dynamiques et imprimables avec un formatage précis",
      },
      {
        en: "Presenting clear analytics and real-time data visualization",
        fr: "Présentation d'analyses claires et visualisation de données en temps réel",
      },
      {
        en: "Ensuring a responsive and intuitive interface for diverse user groups",
        fr: "Assurer une interface réactive et intuitive pour divers groupes d'utilisateurs",
      },
    ],
    results: [
      {
        en: "Centralized the entire exam management lifecycle into one platform",
        fr: "Centralisation de tout le cycle de vie de la gestion des examens sur une seule plateforme",
      },
      {
        en: "Eliminated manual errors in candidate data entry",
        fr: "Élimination des erreurs manuelles dans la saisie des données des candidats",
      },
      {
        en: "Automated the generation of official exam documents",
        fr: "Automatisation de la génération des documents d'examen officiels",
      },
      {
        en: "Provided real-time visibility into registration numbers and revenue",
        fr: "Visibilité en temps réel sur les chiffres d'inscription et les revenus",
      },
    ],
    lessons: [
      {
        en: "MVC frameworks like CodeIgniter significantly speed up secure development",
        fr: "Les frameworks MVC comme CodeIgniter accélèrent considérablement le développement sécurisé",
      },
      {
        en: "Automating document generation saves massive amounts of administrative time",
        fr: "L'automatisation de la génération de documents permet d'économiser d'énormes quantités de temps administratif",
      },
    ],
    featured: true,
  },
  {
    slugs: {
      en: "portfolio-website",
      fr: "site-portfolio",
    },
    title: {
      en: "WeJan - Portfolio Website",
      fr: "WeJan - Site Portfolio",
    },
    subtitle: {
      en: "A personal showcase of projects and skills.",
      fr: "Une vitrine personnelle de mes projets et compétences.",
    },
    summary: {
      en: "A modern personal portfolio built with Next.js and Tailwind CSS to showcase my projects, skills, and professional journey.",
      fr: "Un portfolio personnel moderne construit avec Next.js et Tailwind CSS pour présenter mes projets, mes compétences et mon parcours professionnel.",
    },
    fullDescription: {
      en: "This portfolio website was designed and built to serve as a central hub for my professional identity. It features a clean, responsive design that prioritizes content readability and fast performance. The site includes a dynamic project showcase, a detailed skills section, and a contact area, all wrapped in a polished, recruiter-friendly interface.",
      fr: "Ce site portfolio a été conçu et construit pour servir de centre central de mon identité professionnelle. Il présente un design épuré et réactif qui privilégie la lisibilité du contenu et des performances rapides. Le site comprend une vitrine de projets dynamique, une section de compétences détaillée et une zone de contact, le tout enveloppé dans une interface soignée et adaptée aux recruteurs.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    expandedStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide Icons",
    ],
    techStackDetailed: [
      "Next.js App Router",
      "React Server Components",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    role: {
      en: "Designer & Developer",
      fr: "Designer & Développeur",
    },
    impact: {
      en: "Showcasing projects with a premium modern UI.",
      fr: "Présentation de projets avec une interface utilisateur moderne et premium.",
    },
    cover: "/images/projects/portfolio/portfolio_image.webp",
    links: {
      repo: "https://github.com/MohamedOuijjane/MohamedOuijjanePortfolio",
    },
    metrics: [
      {
        label: { en: "Performance", fr: "Performance" },
        value: "100/100",
      },
      {
        label: { en: "Design", fr: "Design" },
        value: "Minimalist",
      },
      {
        label: { en: "Stack", fr: "Stack" },
        value: "Modern",
      },
    ],
    architecture: {
      en: "Built on Next.js App Router for optimal performance and SEO. The architecture leverages React Server Components for efficient data fetching and static generation, while client components handle interactive UI elements like the project carousel and navigation.",
      fr: "Construit sur Next.js App Router pour une performance et un SEO optimaux. L'architecture s'appuie sur les React Server Components pour une récupération de données et une génération statique efficaces, tandis que les composants clients gèrent les éléments d'interface utilisateur interactifs comme le carrousel de projets et la navigation.",
    },
    features: [
      {
        en: "Responsive design optimized for all devices",
        fr: "Design réactif optimisé pour tous les appareils",
      },
      {
        en: "Dynamic project case study pages",
        fr: "Pages d'études de cas de projets dynamiques",
      },
      {
        en: "Interactive hero animations with Framer Motion",
        fr: "Animations hero interactives avec Framer Motion",
      },
      {
        en: "Clean, component-based architecture",
        fr: "Architecture propre et basée sur les composants",
      },
      {
        en: "Optimized image loading and font handling",
        fr: "Chargement d'images et gestion des polices optimisés",
      },
    ],
    results: [
      {
        en: "Created a professional online presence to showcase my work",
        fr: "Création d'une présence en ligne professionnelle pour présenter mon travail",
      },
      {
        en: "Achieved high performance scores through static generation",
        fr: "Obtention de scores de performance élevés grâce à la génération statique",
      },
      {
        en: "Demonstrated proficiency in modern frontend technologies",
        fr: "Démonstration de compétences dans les technologies frontend modernes",
      },
    ],
    lessons: [
      {
        en: "Simplicity in design often leads to better user experience",
        fr: "La simplicité dans le design conduit souvent à une meilleure expérience utilisateur",
      },
      {
        en: "Component reusability is key for maintainable frontend code",
        fr: "La réutilisabilité des composants est essentielle pour un code frontend maintenable",
      },
    ],
    featured: true,
  },
  {
    slugs: {
      en: "btp-construction-sites",
      fr: "btp-chantiers",
    },
    title: {
      en: "BTP Chantiers - Construction Site Management",
      fr: "BTP Chantiers - Gestion de chantiers du BTP",
    },
    subtitle: {
      en: "Run construction sites from one application: task planning, worker assignment, material tracking and live progress.",
      fr: "Piloter des chantiers depuis une seule application : planification des tâches, affectation des ouvriers, suivi des matériaux et avancement en temps réel.",
    },
    summary: {
      en: "A distributed construction site management platform built from four heterogeneous microservices that talk over REST/JSON and SOAP/XML behind an nginx gateway, with a React front-end.",
      fr: "Une plateforme distribuée de gestion de chantiers composée de quatre microservices hétérogènes qui communiquent en REST/JSON et SOAP/XML derrière une gateway nginx, avec un front-end React.",
    },
    fullDescription: {
      en: "BTP Chantiers centralizes construction sites, tasks, workers and materials in a single web application and computes each site's progress automatically from its tasks. It is split into four services written in Java, TypeScript and Python: Sites (Spring Boot, REST), Tasks & Progress (NestJS, REST with a SOAP client), Workers (FastAPI, REST) and Materials (Spring-WS, contract-first SOAP). An nginx gateway is the single entry point and checks a JWT before forwarding any request. The whole stack starts with Docker Compose.",
      fr: "BTP Chantiers centralise chantiers, tâches, ouvriers et matériaux dans une seule application web et calcule automatiquement l'avancement de chaque chantier à partir de ses tâches. L'application est découpée en quatre services écrits en Java, TypeScript et Python : Chantiers (Spring Boot, REST), Tâches & Avancement (NestJS, REST avec un client SOAP), Ouvriers (FastAPI, REST) et Matériaux (Spring-WS, SOAP contract-first). Une gateway nginx sert de point d'entrée unique et vérifie un JWT avant de transmettre chaque requête. Toute la stack démarre avec Docker Compose.",
    },
    stack: ["Microservices", "Spring Boot", "React"],
    expandedStack: [
      "Microservices",
      "REST",
      "SOAP",
      "Spring Boot",
      "NestJS",
      "FastAPI",
      "React",
      "Docker",
    ],
    techStackDetailed: [
      "Java 21",
      "Spring Boot 3",
      "Spring-WS",
      "TypeScript",
      "NestJS 10",
      "Python 3.12",
      "FastAPI",
      "React 18",
      "Vite",
      "PostgreSQL",
      "nginx",
      "Docker Compose",
      "GitHub Actions",
      "SonarCloud",
    ],
    role: {
      en: "Sites service (Spring Boot), nginx gateway with JWT verification and React front-end",
      fr: "Service Chantiers (Spring Boot), gateway nginx avec vérification JWT et front-end React",
    },
    impact: {
      en: "Replaces paper and scattered spreadsheets with a single view of every site's real progress.",
      fr: "Remplace le papier et les fichiers Excel dispersés par une vue unique de l'avancement réel de chaque chantier.",
    },
    cover: "/images/projects/btp-chantiers/btp-chantiers-1.webp",
    gallery: [
      "/images/projects/btp-chantiers/btp-chantiers-1.webp",
      "/images/projects/btp-chantiers/btp-chantiers-2.webp",
      "/images/projects/btp-chantiers/btp-chantiers-3.webp",
      "/images/projects/btp-chantiers/btp-chantiers-4.webp",
      "/images/projects/btp-chantiers/btp-chantiers-5.webp",
      "/images/projects/btp-chantiers/btp-chantiers-6.webp",
    ],
    links: {
      repo: "https://github.com/MohamedOuijjane/btp-chantiers",
    },
    metrics: [
      {
        label: { en: "Services", fr: "Services" },
        value: "4 microservices",
      },
      {
        label: { en: "Protocols", fr: "Protocoles" },
        value: "REST + SOAP",
      },
      {
        label: { en: "Languages", fr: "Langages" },
        value: "Java · TS · Python",
      },
    ],
    architecture: {
      en: "An nginx gateway routes /api/chantiers, /api/taches, /api/ouvriers and /ws to four services. Services call each other over REST, and the Tasks service asks the SOAP Materials service whether stock is sufficient. All modules share one PostgreSQL database, each with its own schema and its own user that has no rights on the other schemas. Architecture decisions are recorded in ADRs.",
      fr: "Une gateway nginx route /api/chantiers, /api/taches, /api/ouvriers et /ws vers quatre services. Les services s'appellent en REST, et le service Tâches interroge le service SOAP Matériaux pour vérifier le stock disponible. Tous les modules partagent une seule base PostgreSQL, chacun avec son propre schéma et son propre utilisateur, sans droit sur les schémas des autres. Les choix d'architecture sont consignés dans des ADR.",
    },
    problem: {
      en: "In many small construction companies, site tracking still happens on paper or in scattered Excel files. The result is delays, material shortages and no view of a site's real progress.",
      fr: "Dans beaucoup de PME du BTP, le suivi des chantiers se fait encore sur papier ou dans des fichiers Excel dispersés. Résultat : des retards, des ruptures de stock et aucune vision de l'avancement réel.",
    },
    solution: {
      en: "A web application that centralizes sites, tasks, workers and materials, computes progress from task completion, raises stock alerts when a material reaches its threshold, and gives each role (management, site manager, foreman, storekeeper) the screens and actions it needs.",
      fr: "Une application web qui centralise chantiers, tâches, ouvriers et matériaux, calcule l'avancement à partir des tâches, lève une alerte quand un matériau atteint son seuil et donne à chaque profil (direction, conducteur de travaux, chef de chantier, magasinier) les écrans et actions dont il a besoin.",
    },
    howItWorks: [
      {
        en: "The user signs in; the Sites service issues a JWT.",
        fr: "L'utilisateur se connecte ; le service Chantiers émet un JWT.",
      },
      {
        en: "The nginx gateway verifies the token before any call to /api/* or /ws.",
        fr: "La gateway nginx vérifie le jeton avant tout appel vers /api/* ou /ws.",
      },
      {
        en: "Creating a task checks that the site is active, the worker is available and the stock is sufficient (via SOAP).",
        fr: "La création d'une tâche vérifie que le chantier est actif, l'ouvrier disponible et le stock suffisant (via SOAP).",
      },
      {
        en: "Task progress updates the overall progress of the site.",
        fr: "L'avancement des tâches met à jour l'avancement global du chantier.",
      },
    ],
    features: [
      {
        en: "Dashboard with active sites, late tasks, available workers and stock alerts",
        fr: "Tableau de bord : chantiers en cours, tâches en retard, ouvriers disponibles, alertes de stock",
      },
      {
        en: "Role-based access for four user profiles",
        fr: "Accès par rôle pour quatre profils d'utilisateurs",
      },
      {
        en: "Contract-first SOAP service with WSDL for materials and stock movements",
        fr: "Service SOAP contract-first avec WSDL pour les matériaux et mouvements de stock",
      },
      {
        en: "Login rate limiting (HTTP 429 after repeated failures)",
        fr: "Limitation des tentatives de connexion (HTTP 429 après échecs répétés)",
      },
      {
        en: "Demo data seeded through the APIs, with safeguards against running on a non-local database",
        fr: "Données de démo injectées via les API, avec garde-fous contre une base non locale",
      },
    ],
    challenges: [
      {
        en: "Keeping four services in three languages consistent across REST and SOAP contracts",
        fr: "Garder cohérents quatre services en trois langages à travers des contrats REST et SOAP",
      },
      {
        en: "Isolating each module's data inside a single PostgreSQL database",
        fr: "Isoler les données de chaque module dans une seule base PostgreSQL",
      },
      {
        en: "Handling a degraded mode when a dependent service is unavailable",
        fr: "Gérer un mode dégradé quand un service dépendant est indisponible",
      },
    ],
    results: [
      {
        en: "CI runs tests and static analysis for every module, a SonarCloud quality gate, CodeQL and Docker image builds",
        fr: "La CI exécute les tests et l'analyse statique de chaque module, une quality gate SonarCloud, CodeQL et la construction des images Docker",
      },
      {
        en: "Self-contained Postman collection covering the four modules and authentication",
        fr: "Collection Postman autonome couvrant les quatre modules et l'authentification",
      },
      {
        en: "JMeter load tests, Playwright end-to-end tests and an OWASP ZAP baseline scan",
        fr: "Tests de charge JMeter, tests de bout en bout Playwright et scan OWASP ZAP baseline",
      },
    ],
    lessons: [
      {
        en: "Documenting decisions in ADRs keeps a multi-language architecture understandable",
        fr: "Documenter les décisions dans des ADR rend une architecture multi-langages compréhensible",
      },
      {
        en: "Centralizing authentication at the gateway keeps the services simple",
        fr: "Centraliser l'authentification dans la gateway garde les services simples",
      },
    ],
  },
  {
    slugs: {
      en: "elastic-triage",
      fr: "elastic-triage",
    },
    title: {
      en: "Elastic Triage - Serverless Ticket Classification",
      fr: "Elastic Triage - Classification de tickets serverless",
    },
    subtitle: {
      en: "A support ticket classification API on Azure Container Apps that scales from zero under load and back to zero when idle.",
      fr: "Une API de classification de tickets de support sur Azure Container Apps qui passe de zéro réplica sous la charge et y revient au repos.",
    },
    summary: {
      en: "A Spring Boot 3 / Java 21 API compiled to a GraalVM native image, deployed on Azure Container Apps with Terraform, scaled by KEDA, and measured with k6 and Azure Monitor.",
      fr: "Une API Spring Boot 3 / Java 21 compilée en image native GraalVM, déployée sur Azure Container Apps avec Terraform, mise à l'échelle par KEDA et mesurée avec k6 et Azure Monitor.",
    },
    fullDescription: {
      en: "Support traffic arrives in waves: an outage or a billing error multiplies tickets within minutes, then everything drops. Elastic Triage classifies tickets (billing, technical, security, other) with a weighted rule engine and runs on Azure Container Apps in the Consumption plan: zero replicas at rest, up to four under load. The repository measures the cold-start trade-off and reduces the process start time with a GraalVM native image. A complete Google Cloud Run variant is also included.",
      fr: "Le trafic d'un support client arrive par vagues : une panne ou une erreur de facturation multiplie les tickets en quelques minutes, puis tout retombe. Elastic Triage classe les tickets (facturation, technique, sécurité, autre) avec un moteur de règles pondérées et tourne sur Azure Container Apps en plan Consumption : zéro réplica au repos, jusqu'à quatre sous la charge. Le dépôt mesure le compromis du démarrage à froid et réduit le temps de démarrage du processus grâce à une image native GraalVM. Une variante Google Cloud Run complète est aussi fournie.",
    },
    stack: ["Java 21", "Spring Boot", "Azure"],
    expandedStack: [
      "Java 21",
      "Spring Boot 3.5",
      "GraalVM Native",
      "Azure Container Apps",
      "Terraform",
      "OpenTelemetry",
      "k6",
    ],
    techStackDetailed: [
      "Java 21",
      "Spring Boot 3.5",
      "GraalVM native image",
      "Azure Container Apps",
      "KEDA",
      "Azure Container Registry",
      "Azure Monitor / Log Analytics",
      "Terraform",
      "GitHub Actions (OIDC)",
      "OpenTelemetry / Micrometer",
      "k6",
      "ArchUnit",
      "JaCoCo",
      "PIT",
      "Trivy",
    ],
    role: {
      en: "Design, development, infrastructure as code, deployment and benchmarking",
      fr: "Conception, développement, infrastructure as code, déploiement et benchmarks",
    },
    impact: {
      en: "Costs nothing at rest and absorbed a 200 req/s profile with 0% errors by scaling to 4 replicas.",
      fr: "Ne coûte rien au repos et a absorbé un profil à 200 req/s sans erreur en passant à 4 réplicas.",
    },
    cover: "/images/projects/elastic-triage/elastic-triage-1.webp",
    gallery: [
      "/images/projects/elastic-triage/elastic-triage-1.webp",
      "/images/projects/elastic-triage/elastic-triage-2.webp",
      "/images/projects/elastic-triage/elastic-triage-3.webp",
      "/images/projects/elastic-triage/elastic-triage-4.webp",
    ],
    links: {
      repo: "https://github.com/MohamedOuijjane/elastic-triage",
    },
    metrics: [
      {
        label: { en: "Replicas", fr: "Réplicas" },
        value: "0 → 4",
      },
      {
        label: { en: "Errors under load", fr: "Erreurs sous charge" },
        value: "0%",
      },
      {
        label: { en: "Native process start", fr: "Démarrage du processus natif" },
        value: "< 0.5 s",
      },
    ],
    architecture: {
      en: "Hexagonal architecture: the domain and application layers depend only on the JDK, enforced by ArchUnit tests. Web and health adapters on the inbound side, rule configuration and telemetry on the outbound side. On Azure, an external ingress fronts the Container App, a KEDA HTTP rule adds a replica above 20 concurrent requests, images are pulled from ACR with a managed identity, and logs and metrics flow to Log Analytics and Azure Monitor.",
      fr: "Architecture hexagonale : le domaine et la couche application ne dépendent que du JDK, ce que vérifient des tests ArchUnit. Adaptateurs web et santé en entrée, configuration des règles et télémétrie en sortie. Sur Azure, un ingress externe expose la Container App, une règle HTTP KEDA ajoute un réplica au-delà de 20 requêtes simultanées, l'image est tirée depuis ACR par identité managée, et logs et métriques partent vers Log Analytics et Azure Monitor.",
    },
    problem: {
      en: "Fixed capacity is either oversized, and paid for doing nothing at night, or undersized, and saturated exactly when it matters. Scale-to-zero removes idle cost but introduces cold starts.",
      fr: "Une capacité fixe est soit surdimensionnée, donc payée à ne rien faire la nuit, soit sous-dimensionnée, donc saturée au moment où elle compte. Le scale-to-zero supprime le coût au repos mais introduit le démarrage à froid.",
    },
    solution: {
      en: "Run the classifier on Azure Container Apps with 0 to 4 replicas, compile it to a GraalVM native image to minimize process start time, and measure the trade-off end to end: load profile, replica count, server latency, cold start and return to zero.",
      fr: "Exécuter le classifieur sur Azure Container Apps avec 0 à 4 réplicas, le compiler en image native GraalVM pour minimiser le démarrage du processus, et mesurer le compromis de bout en bout : profil de charge, nombre de réplicas, latence serveur, démarrage à froid et retour à zéro.",
    },
    howItWorks: [
      {
        en: "Subject and body are normalized (lowercase, accents removed, spaces collapsed).",
        fr: "Le sujet et le corps sont normalisés (minuscules, accents supprimés, espaces regroupés).",
      },
      {
        en: "Weighted keyword rules score each category; whole words only.",
        fr: "Des règles pondérées par mots-clés donnent un score à chaque catégorie, sur des mots entiers uniquement.",
      },
      {
        en: "The highest score wins, with SECURITY > BILLING > TECHNICAL on ties.",
        fr: "Le score le plus élevé l'emporte, avec SECURITY > BILLING > TECHNICAL en cas d'égalité.",
      },
      {
        en: "Confidence is the winner's share of all matched scores.",
        fr: "La confiance est la part du gagnant dans le total des scores trouvés.",
      },
    ],
    features: [
      {
        en: "Single and batch classification endpoints (up to 100 tickets)",
        fr: "Classification unitaire et par lot (jusqu'à 100 tickets)",
      },
      {
        en: "RFC 9457 Problem Details for every error, without stack traces",
        fr: "Erreurs au format RFC 9457 Problem Details, sans trace de pile",
      },
      {
        en: "Keyless deployment from GitHub Actions to Azure through OIDC",
        fr: "Déploiement sans clé de GitHub Actions vers Azure via OIDC",
      },
      {
        en: "Smoke test after each release with automatic rollback",
        fr: "Test de fumée après chaque release avec retour arrière automatique",
      },
      {
        en: "Structured JSON logs (ECS) and business metrics queryable in KQL",
        fr: "Logs JSON structurés (ECS) et métriques métier interrogeables en KQL",
      },
    ],
    challenges: [
      {
        en: "Cold starts are dominated by the platform (activation, scheduling, image pull), not by the process",
        fr: "Le démarrage à froid est dominé par la plateforme (activation, planification, téléchargement de l'image), pas par le processus",
      },
      {
        en: "Running the test suite inside the native image as well as on the JVM",
        fr: "Faire tourner la suite de tests dans l'image native comme sur la JVM",
      },
    ],
    results: [
      {
        en: "At 200 req/s the elastic app reached 4 replicas within the first minute, with 0% errors",
        fr: "À 200 req/s, l'application élastique a atteint 4 réplicas dès la première minute, sans erreur",
      },
      {
        en: "Classification costs about 2 ms server-side",
        fr: "Le classement coûte environ 2 ms côté serveur",
      },
      {
        en: "Return to zero replicas 454 s after the load stopped",
        fr: "Retour à zéro réplica 454 s après la fin de la charge",
      },
      {
        en: "Median cold start of 27 s from zero replicas, mostly platform time",
        fr: "Démarrage à froid médian de 27 s depuis zéro réplica, surtout du temps plateforme",
      },
    ],
    limitations: [
      {
        en: "The first request after a long idle period waits for a cold start; min_replicas = 1 removes it at the cost of an always-on replica",
        fr: "La première requête après une longue inactivité subit un démarrage à froid ; min_replicas = 1 le supprime au prix d'un réplica toujours facturé",
      },
    ],
    lessons: [
      {
        en: "Measure before optimizing: the native image fixed the process start, but the platform dominates cold starts",
        fr: "Mesurer avant d'optimiser : l'image native a réglé le démarrage du processus, mais la plateforme domine le démarrage à froid",
      },
      {
        en: "An HTTP concurrency rule scales on request volume long before CPU saturates",
        fr: "Une règle de concurrence HTTP met à l'échelle selon le volume de requêtes bien avant la saturation du CPU",
      },
    ],
  },
  {
    slugs: {
      en: "tracelake",
      fr: "tracelake",
    },
    title: {
      en: "tracelake - Real-time Observability Lakehouse",
      fr: "tracelake - Lakehouse d'observabilité temps réel",
    },
    subtitle: {
      en: "Find which microservice slowed down, since when, and what calls it, from one dashboard.",
      fr: "Trouver quel microservice a ralenti, depuis quand et qui l'appelle, depuis un seul tableau de bord.",
    },
    summary: {
      en: "An observability platform that collects traces and metrics with OpenTelemetry, streams them through Kafka, stores them in a Hudi lakehouse, detects anomalies with Spark and shows service health in Grafana.",
      fr: "Une plateforme d'observabilité qui collecte traces et métriques avec OpenTelemetry, les fait transiter par Kafka, les stocke dans un lakehouse Hudi, détecte les anomalies avec Spark et affiche la santé des services dans Grafana.",
    },
    fullDescription: {
      en: "tracelake is demonstrated on a small food delivery platform of five services (Spring Cloud Gateway, Spring Boot, Go and FastAPI). Placing one order produces one trace across all five. Every span is kept, joined into call paths, and turned into per-minute rate, error and latency metrics per service; the service whose behaviour changed is flagged.",
      fr: "tracelake est démontré sur une petite plateforme de livraison de repas composée de cinq services (Spring Cloud Gateway, Spring Boot, Go et FastAPI). Passer une commande produit une seule trace qui traverse les cinq. Chaque span est conservé, relié en chemins d'appel puis transformé en métriques de débit, d'erreurs et de latence par service et par minute ; le service dont le comportement change est signalé.",
    },
    stack: ["OpenTelemetry", "Kafka", "Spark"],
    expandedStack: [
      "OpenTelemetry",
      "Kafka",
      "Apache Hudi",
      "Spark",
      "Trino",
      "Grafana",
      "Airflow",
    ],
    techStackDetailed: [
      "OpenTelemetry Collector",
      "Apache Kafka (KRaft)",
      "Spark Structured Streaming",
      "Spark MLlib",
      "Apache Hudi (Merge on Read)",
      "MinIO",
      "Hive Metastore",
      "Trino",
      "Grafana",
      "Apache Airflow",
      "Spring Boot / Spring Cloud Gateway",
      "Go",
      "FastAPI",
      "k6",
      "Toxiproxy",
      "Docker Compose",
    ],
    role: {
      en: "Design and implementation of the platform, data pipeline and demo services",
      fr: "Conception et réalisation de la plateforme, du pipeline de données et des services de démo",
    },
    impact: {
      en: "Answers \"who slowed down, since when, and what calls it\" from a single Grafana dashboard.",
      fr: "Répond à « qui a ralenti, depuis quand et qui l'appelle » depuis un seul tableau de bord Grafana.",
    },
    cover: "/images/projects/tracelake/tracelake-cover.webp",
    links: {
      repo: "https://github.com/MohamedOuijjane/tracelake",
    },
    architecture: {
      en: "Services export OTLP to an OpenTelemetry Collector, which writes traces, metrics and logs to Kafka. Spark Structured Streaming lands raw data in a Bronze layer on MinIO; Spark jobs build a Silver Hudi span table and Gold tables (RED metrics, SLO burn, dependency graph). KMeans detection writes alerts back to Kafka, Trino serves the Hudi tables to Grafana, and Airflow schedules maintenance and reports.",
      fr: "Les services exportent en OTLP vers un OpenTelemetry Collector, qui écrit traces, métriques et logs dans Kafka. Spark Structured Streaming dépose les données brutes dans une couche Bronze sur MinIO ; des jobs Spark construisent une table Silver de spans en Hudi et des tables Gold (métriques RED, consommation de SLO, graphe de dépendances). La détection KMeans renvoie des alertes dans Kafka, Trino expose les tables Hudi à Grafana, et Airflow planifie maintenance et rapports.",
    },
    problem: {
      en: "When a request crosses five services and gets slow, logs on each machine only tell part of the story; finding the responsible service is the hard part.",
      fr: "Quand une requête traverse cinq services et ralentit, les logs de chaque machine ne racontent qu'une partie de l'histoire ; trouver le service responsable est le plus difficile.",
    },
    solution: {
      en: "Keep every span in a lakehouse, compute RED metrics per service per minute, and flag behavioural changes automatically with an unsupervised model.",
      fr: "Conserver chaque span dans un lakehouse, calculer les métriques RED par service et par minute, et signaler automatiquement les changements de comportement avec un modèle non supervisé.",
    },
    features: [
      {
        en: "OpenTelemetry auto-instrumentation in Java, Python and Go with W3C trace context",
        fr: "Auto-instrumentation OpenTelemetry en Java, Python et Go avec contexte de trace W3C",
      },
      {
        en: "Hudi Merge-on-Read span table keyed on trace and span id, so late and duplicate spans are upserted",
        fr: "Table de spans Hudi Merge-on-Read indexée sur trace et span, pour absorber spans tardifs et doublons",
      },
      {
        en: "RED metrics (p50, p95, p99), SLO burn and service dependency graph",
        fr: "Métriques RED (p50, p95, p99), consommation de SLO et graphe de dépendances des services",
      },
      {
        en: "Anomaly detection with Spark MLlib KMeans, alerts published to Kafka",
        fr: "Détection d'anomalies avec Spark MLlib KMeans, alertes publiées dans Kafka",
      },
      {
        en: "Fault injection with Toxiproxy and a k6 lunch-peak traffic profile",
        fr: "Injection de pannes avec Toxiproxy et profil de trafic k6 « pic du déjeuner »",
      },
      {
        en: "One Docker Compose file with core, full and demo profiles",
        fr: "Un seul fichier Docker Compose avec les profils core, full et demo",
      },
    ],
    challenges: [
      {
        en: "Fitting Kafka, Spark, Trino, Airflow and five services in the memory of a single laptop",
        fr: "Faire tenir Kafka, Spark, Trino, Airflow et cinq services dans la mémoire d'un seul ordinateur portable",
      },
      {
        en: "Matching Hudi, Spark and Scala versions across the stack",
        fr: "Aligner les versions de Hudi, Spark et Scala dans toute la stack",
      },
    ],
    lessons: [
      {
        en: "Keying Kafka messages by trace id keeps a whole request in one partition",
        fr: "Indexer les messages Kafka par trace garde une requête entière dans une seule partition",
      },
      {
        en: "A lakehouse makes raw telemetry queryable with plain SQL",
        fr: "Un lakehouse rend la télémétrie brute interrogeable en SQL standard",
      },
    ],
  },
  {
    slugs: {
      en: "evms-model-driven-engineering",
      fr: "evms-ingenierie-dirigee-par-les-modeles",
    },
    title: {
      en: "EVMS - Model-Driven Event Management System",
      fr: "EVMS - Gestion d'événements dirigée par les modèles",
    },
    subtitle: {
      en: "A complete model-driven engineering chain, from an Ecore metamodel to a Java Swing application.",
      fr: "Une chaîne complète d'ingénierie dirigée par les modèles, du métamodèle Ecore jusqu'à une application Java Swing.",
    },
    summary: {
      en: "An event management system built with MDE: Ecore metamodel, EMF code generation, tree and diagram editors, an Xtext DSL with validation, SQL schema generation with Acceleo and a Swing CRUD application.",
      fr: "Un système de gestion d'événements construit en MDE : métamodèle Ecore, génération de code EMF, éditeurs arborescent et graphique, DSL Xtext avec validation, génération du schéma SQL avec Acceleo et application CRUD en Swing.",
    },
    fullDescription: {
      en: "EVMS models events, places, teachers, participants and registrations in an Ecore metamodel, then derives everything else from it: EMF model, edit and editor code; a textual DSL with its own validator; a PostgreSQL schema generated by an Acceleo template; and a Java Swing desktop application with a dashboard and full CRUD on every entity.",
      fr: "EVMS modélise événements, lieux, enseignants, participants et inscriptions dans un métamodèle Ecore, puis en dérive tout le reste : code EMF (model, edit, editor) ; un DSL textuel avec son propre validateur ; un schéma PostgreSQL généré par un template Acceleo ; et une application Java Swing avec tableau de bord et CRUD complet sur chaque entité.",
    },
    stack: ["EMF", "Xtext", "Acceleo"],
    expandedStack: ["Java", "EMF / Ecore", "Xtext", "Acceleo", "Java Swing", "PostgreSQL"],
    techStackDetailed: [
      "Java 17",
      "Eclipse Modeling Tools",
      "EMF / Ecore",
      "Ecore Tools",
      "Xtext",
      "Xtend",
      "Acceleo",
      "Java Swing",
      "JDBC",
      "PostgreSQL",
    ],
    role: {
      en: "Metamodel design, DSL, code generation and Swing application",
      fr: "Conception du métamodèle, DSL, génération de code et application Swing",
    },
    impact: {
      en: "One metamodel drives the editors, the DSL, the database schema and the application.",
      fr: "Un seul métamodèle pilote les éditeurs, le DSL, le schéma de base de données et l'application.",
    },
    cover: "/images/projects/evms/evms-cover.webp",
    links: {
      repo: "https://github.com/MohamedOuijjane/evms-emf-xtext-acceleo",
    },
    architecture: {
      en: "Ecore metamodel → EMF-generated Java code → tree and diagram editors; the same metamodel feeds an Xtext grammar (with IDE support and tests) and an Acceleo model-to-text template that emits one table per concrete class with primary and foreign keys. The Swing application is layered into DAO (JDBC), service (business validation) and UI panels.",
      fr: "Métamodèle Ecore → code Java généré par EMF → éditeurs arborescent et graphique ; le même métamodèle alimente une grammaire Xtext (avec support IDE et tests) et un template Acceleo model-to-text qui produit une table par classe concrète avec clés primaires et étrangères. L'application Swing est organisée en couches DAO (JDBC), service (validation métier) et panneaux d'interface.",
    },
    features: [
      {
        en: "Metamodel with an abstract Person class factoring Teacher and Participant",
        fr: "Métamodèle avec une classe abstraite Person qui factorise Teacher et Participant",
      },
      {
        en: "Textual .evms DSL with validation: non-empty title, end date after start date, positive capacity, e-mail format",
        fr: "DSL textuel .evms avec validation : titre non vide, date de fin après la date de début, capacité positive, format d'e-mail",
      },
      {
        en: "Automatic SQL schema generation from the metamodel",
        fr: "Génération automatique du schéma SQL à partir du métamodèle",
      },
      {
        en: "Swing dashboard and CRUD with search for events, participants, registrations, teachers and places",
        fr: "Tableau de bord Swing et CRUD avec recherche pour événements, participants, inscriptions, enseignants et lieux",
      },
    ],
    lessons: [
      {
        en: "A well-designed metamodel removes a lot of hand-written, repetitive code",
        fr: "Un métamodèle bien conçu supprime beaucoup de code répétitif écrit à la main",
      },
      {
        en: "DSL validation catches modelling errors before any code runs",
        fr: "La validation du DSL détecte les erreurs de modélisation avant toute exécution",
      },
    ],
  },
  {
    slugs: {
      en: "ai-trading-platform",
      fr: "plateforme-trading-ia",
    },
    title: {
      en: "AI Trading Platform",
      fr: "Plateforme de trading IA",
    },
    subtitle: {
      en: "Market analysis, LSTM trading signals and risk-free trading simulation on a microservices architecture.",
      fr: "Analyse de marché, signaux de trading LSTM et simulation de trading sans risque sur une architecture microservices.",
    },
    summary: {
      en: "A microservices trading platform that analyzes stocks and crypto, generates BUY/SELL signals with an LSTM model, simulates trades and pushes results to the UI in real time over WebSockets.",
      fr: "Une plateforme de trading en microservices qui analyse actions et cryptomonnaies, génère des signaux BUY/SELL avec un modèle LSTM, simule des transactions et pousse les résultats vers l'interface en temps réel via WebSockets.",
    },
    fullDescription: {
      en: "The platform connects machine learning models to a trading workflow. A Django REST backend handles authentication and business logic, delegates predictions to an isolated FastAPI ML service through Celery and Redis, stores results in PostgreSQL and broadcasts them over Django Channels to a React/Redux front-end.",
      fr: "La plateforme relie des modèles de machine learning à un workflow de trading. Un backend Django REST gère l'authentification et la logique métier, délègue les prédictions à un service ML FastAPI isolé via Celery et Redis, stocke les résultats dans PostgreSQL et les diffuse via Django Channels vers un front-end React/Redux.",
    },
    stack: ["Django", "FastAPI", "React"],
    expandedStack: [
      "Microservices",
      "Django REST",
      "FastAPI",
      "React",
      "Celery",
      "Redis",
      "LSTM",
      "Docker",
    ],
    techStackDetailed: [
      "Django REST Framework",
      "Django Channels",
      "FastAPI",
      "TensorFlow / Keras (LSTM)",
      "Pandas / NumPy / scikit-learn",
      "React",
      "Redux Toolkit",
      "Celery",
      "Redis",
      "PostgreSQL",
      "Nginx",
      "Docker Compose",
    ],
    role: {
      en: "Full-stack and ML service development",
      fr: "Développement full-stack et du service ML",
    },
    impact: {
      en: "Predictions run asynchronously and reach the UI in real time without polling.",
      fr: "Les prédictions tournent en asynchrone et arrivent dans l'interface en temps réel, sans polling.",
    },
    cover: "/images/projects/ai-trading-platform/ai-trading-platform-cover.webp",
    links: {
      repo: "https://github.com/MohamedOuijjane/ai-trading-platform",
    },
    architecture: {
      en: "Nginx fronts a React front-end and a Django backend. The backend validates JWTs, queues prediction tasks in Celery over Redis; a worker calls the FastAPI ML service, which fetches market data and runs the LSTM model. Results are stored in PostgreSQL and pushed to clients over WebSockets.",
      fr: "Nginx expose un front-end React et un backend Django. Le backend valide les JWT et place les tâches de prédiction dans Celery via Redis ; un worker appelle le service ML FastAPI, qui récupère les données de marché et exécute le modèle LSTM. Les résultats sont stockés dans PostgreSQL et poussés aux clients par WebSockets.",
    },
    howItWorks: [
      {
        en: "The user requests a prediction for a ticker.",
        fr: "L'utilisateur demande une prédiction pour un ticker.",
      },
      {
        en: "The backend validates the JWT and queues a Celery task.",
        fr: "Le backend valide le JWT et place une tâche Celery en file.",
      },
      {
        en: "The ML service fetches market data and runs the LSTM model.",
        fr: "Le service ML récupère les données de marché et exécute le modèle LSTM.",
      },
      {
        en: "The BUY/SELL result is saved and broadcast over WebSockets.",
        fr: "Le résultat BUY/SELL est enregistré puis diffusé par WebSockets.",
      },
    ],
    features: [
      {
        en: "AI trading signals from an LSTM model",
        fr: "Signaux de trading IA issus d'un modèle LSTM",
      },
      {
        en: "Trading simulation and portfolio tracking",
        fr: "Simulation de trading et suivi de portefeuille",
      },
      {
        en: "Live updates over WebSockets",
        fr: "Mises à jour en direct via WebSockets",
      },
      {
        en: "JWT authentication",
        fr: "Authentification JWT",
      },
    ],
    limitations: [
      {
        en: "Simulation only, no live trading integration",
        fr: "Simulation uniquement, pas de connexion à un vrai courtier",
      },
      {
        en: "Single-model prediction, no ensemble yet",
        fr: "Prédiction par un seul modèle, pas encore d'ensemble",
      },
    ],
    futureImprovements: [
      {
        en: "Advanced charting with technical indicators",
        fr: "Graphiques avancés avec indicateurs techniques",
      },
      {
        en: "Multi-model ensemble learning",
        fr: "Apprentissage par ensemble de plusieurs modèles",
      },
      {
        en: "Cloud deployment",
        fr: "Déploiement cloud",
      },
    ],
    lessons: [
      {
        en: "Isolating ML inference in its own service keeps the API responsive",
        fr: "Isoler l'inférence ML dans son propre service garde l'API réactive",
      },
      {
        en: "A task queue decouples slow predictions from user requests",
        fr: "Une file de tâches découple les prédictions lentes des requêtes utilisateur",
      },
    ],
  },
  {
    slugs: {
      en: "skin-lesion-classification-api",
      fr: "api-classification-lesions-cutanees",
    },
    title: {
      en: "Skin Lesion Classification API",
      fr: "API de classification de lésions cutanées",
    },
    subtitle: {
      en: "An image inference service for skin cancer detection with FastAPI and PyTorch.",
      fr: "Un service d'inférence d'images pour la détection du cancer de la peau avec FastAPI et PyTorch.",
    },
    summary: {
      en: "A FastAPI service that receives a skin lesion image, runs it through a PyTorch model and returns a prediction with its probability, packaged with Docker.",
      fr: "Un service FastAPI qui reçoit une image de lésion cutanée, la fait passer dans un modèle PyTorch et renvoie une prédiction avec sa probabilité, packagé avec Docker.",
    },
    fullDescription: {
      en: "The project separates the HTTP layer (FastAPI routes and services) from the ML code (model loading, preprocessing, prediction). A POST /predict endpoint accepts an uploaded image and returns the predicted class and its probability. Grad-CAM explainability is planned to show which regions of the image drove the decision.",
      fr: "Le projet sépare la couche HTTP (routes et services FastAPI) du code ML (chargement du modèle, prétraitement, prédiction). Un endpoint POST /predict reçoit une image et renvoie la classe prédite et sa probabilité. L'explicabilité Grad-CAM est prévue pour montrer quelles zones de l'image ont guidé la décision.",
    },
    stack: ["FastAPI", "PyTorch", "Docker"],
    expandedStack: ["Python", "FastAPI", "PyTorch", "torchvision", "Docker"],
    techStackDetailed: ["Python", "FastAPI", "Uvicorn", "PyTorch", "torchvision", "Pillow", "NumPy", "Docker Compose"],
    role: {
      en: "API and inference pipeline development",
      fr: "Développement de l'API et du pipeline d'inférence",
    },
    impact: {
      en: "Exposes a medical imaging model through a simple REST endpoint.",
      fr: "Expose un modèle d'imagerie médicale via un simple endpoint REST.",
    },
    cover: "/images/projects/ai-skin-cancer/ai-skin-cancer-cover.webp",
    links: {
      repo: "https://github.com/MohamedOuijjane/ai-skin-cancer-platform",
    },
    architecture: {
      en: "A FastAPI backend (routes, services, utils) calls an ml package that loads the PyTorch model on CPU, preprocesses the image and runs inference. The service runs with Uvicorn locally or with Docker Compose.",
      fr: "Un backend FastAPI (routes, services, utilitaires) appelle un package ml qui charge le modèle PyTorch sur CPU, prétraite l'image et exécute l'inférence. Le service tourne avec Uvicorn en local ou avec Docker Compose.",
    },
    features: [
      {
        en: "Image upload and prediction endpoint (POST /predict)",
        fr: "Endpoint d'envoi d'image et de prédiction (POST /predict)",
      },
      {
        en: "Clear separation between API code and ML code",
        fr: "Séparation nette entre le code de l'API et le code ML",
      },
      {
        en: "Docker packaging",
        fr: "Packaging Docker",
      },
    ],
    limitations: [
      {
        en: "Grad-CAM heatmap generation is not implemented yet",
        fr: "La génération des cartes Grad-CAM n'est pas encore implémentée",
      },
    ],
    futureImprovements: [
      {
        en: "Implement Grad-CAM explainability",
        fr: "Implémenter l'explicabilité Grad-CAM",
      },
      {
        en: "Add a web interface to upload images and view results",
        fr: "Ajouter une interface web pour envoyer des images et voir les résultats",
      },
    ],
    lessons: [
      {
        en: "Keeping the model behind a service boundary makes it easy to swap or retrain",
        fr: "Garder le modèle derrière une frontière de service facilite son remplacement ou son réentraînement",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slugs.en === slug || p.slugs.fr === slug);
}
