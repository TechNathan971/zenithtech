import type { Text } from "@/lib/i18n";

export type Phase = { title: Text; text: Text };
export type ArchNode = { title: Text; text: Text; tool?: string };
export type Metric = {
  label: Text;
  before?: number; // leave out for a single bar
  after: number; // with no "before", a percentage from 0 to 100
  beforeLabel?: Text;
  afterLabel: Text;
};
export type Decision = { choice: Text; why: Text };
export type Faq = { q: Text; a: Text };

export type ProjectDepth = {
  timeline: Phase[];
  architecture: ArchNode[];
  metrics: Metric[];
  metricsNote: Text;
  decisions: Decision[];
  lessons: Text[];
  faq: Faq[];
};

// Draft wording: the phases, decisions, lessons and answers follow from the tools and
// results listed for each project. Edit anything that is not exactly how it went.
export const projectDepth: Record<string, ProjectDepth> = {
  dwts: {
    timeline: [
      {
        title: ["Understand", "Comprendre"],
        text: [
          "Look at how records and releases were handled by hand, and where the time went.",
          "Observer comment les dossiers et les livraisons étaient traités à la main, et où le temps partait.",
        ],
      },
      {
        title: ["Build the system", "Construire le système"],
        text: [
          "Create the PHP and MySQL application that replaces the paper records.",
          "Créer l’application PHP et MySQL qui remplace les dossiers papier.",
        ],
      },
      {
        title: ["Containerise and automate", "Conteneuriser et automatiser"],
        text: [
          "Package the app with Docker and let GitHub Actions build and release it.",
          "Empaqueter l’application avec Docker et laisser GitHub Actions la construire et la livrer.",
        ],
      },
      {
        title: ["Host and measure", "Héberger et mesurer"],
        text: [
          "Run it on AWS EC2 and track delivery with DORA metrics.",
          "L’exécuter sur AWS EC2 et suivre la livraison avec les métriques DORA.",
        ],
      },
    ],
    architecture: [
      {
        tool: "github",
        title: ["Commit", "Commit"],
        text: ["A change is pushed to GitHub.", "Un changement est poussé sur GitHub."],
      },
      {
        tool: "github-actions",
        title: ["Pipeline", "Pipeline"],
        text: ["Builds and prepares the release.", "Construit et prépare la livraison."],
      },
      {
        tool: "docker",
        title: ["Container image", "Image de conteneur"],
        text: [
          "The app and what it needs, packaged once.",
          "L’application et ce dont elle a besoin, empaquetées une fois.",
        ],
      },
      {
        tool: "aws-ec2",
        title: ["Server", "Serveur"],
        text: ["The image runs on an EC2 instance.", "L’image s’exécute sur une instance EC2."],
      },
      {
        tool: "mysql",
        title: ["Database", "Base de données"],
        text: ["The records are stored in MySQL.", "Les dossiers sont stockés dans MySQL."],
      },
    ],
    metrics: [
      {
        label: ["Deployment lead time", "Délai de déploiement"],
        before: 252,
        after: 6,
        beforeLabel: ["4.2 hours", "4,2 heures"],
        afterLabel: ["Under 6 minutes", "Moins de 6 minutes"],
      },
      {
        label: ["Change failure rate", "Taux d’échec des changements"],
        before: 34,
        after: 4,
        beforeLabel: ["34%", "34 %"],
        afterLabel: ["4%", "4 %"],
      },
      {
        label: ["Deployment frequency", "Fréquence de déploiement"],
        before: 100,
        after: 850,
        beforeLabel: ["Starting point", "Point de départ"],
        afterLabel: ["+750%", "+750 %"],
      },
    ],
    metricsNote: [
      "Bars are drawn to scale from the numbers above. Frequency is shown as an index, with the starting point at 100.",
      "Les barres sont à l’échelle des chiffres ci-dessus. La fréquence est un indice, avec le point de départ à 100.",
    ],
    decisions: [
      {
        choice: ["Docker", "Docker"],
        why: [
          "The app runs the same way on a laptop and on the server.",
          "L’application s’exécute de la même façon sur un portable et sur le serveur.",
        ],
      },
      {
        choice: ["GitHub Actions", "GitHub Actions"],
        why: [
          "The pipeline lives next to the code, so every change goes through it.",
          "Le pipeline vit à côté du code : chaque changement y passe.",
        ],
      },
      {
        choice: ["AWS EC2", "AWS EC2"],
        why: [
          "A server with full control over how it is set up.",
          "Un serveur dont on maîtrise entièrement la configuration.",
        ],
      },
      {
        choice: ["DORA metrics", "Métriques DORA"],
        why: [
          "Four numbers show whether delivery is improving, instead of relying on impressions.",
          "Quatre chiffres montrent si la livraison s’améliore, au lieu de se fier aux impressions.",
        ],
      },
    ],
    lessons: [
      [
        "Small, frequent releases are safer: the failure rate fell while the frequency went up.",
        "De petites livraisons fréquentes sont plus sûres : le taux d’échec a baissé pendant que la fréquence augmentait.",
      ],
      [
        "Measure before you change anything, so the improvement can be shown with numbers.",
        "Mesurez avant de changer quoi que ce soit, pour pouvoir prouver l’amélioration par des chiffres.",
      ],
      [
        "Automation turns a risky manual task into a routine one.",
        "L’automatisation transforme une tâche manuelle risquée en routine.",
      ],
    ],
    faq: [
      {
        q: ["What was the biggest improvement?", "Quelle a été la plus grande amélioration ?"],
        a: [
          "Deployment lead time fell from 4.2 hours to under 6 minutes.",
          "Le délai de déploiement est passé de 4,2 heures à moins de 6 minutes.",
        ],
      },
      {
        q: ["How is it deployed?", "Comment est-il déployé ?"],
        a: [
          "A commit starts a GitHub Actions pipeline that builds a Docker image and releases it to an AWS EC2 server. This is a simplified view.",
          "Un commit lance un pipeline GitHub Actions qui construit une image Docker et la livre sur un serveur AWS EC2. C’est une vue simplifiée.",
        ],
      },
      {
        q: ["How was progress measured?", "Comment le progrès a-t-il été mesuré ?"],
        a: [
          "With DORA metrics: lead time, deployment frequency, change failure rate (34% down to 4%) and time to restore (11 minutes).",
          "Avec les métriques DORA : délai, fréquence de déploiement, taux d’échec (de 34 % à 4 %) et temps de rétablissement (11 minutes).",
        ],
      },
      {
        q: ["Could this work for my project?", "Cela pourrait-il marcher pour mon projet ?"],
        a: [
          "Often, yes. The approach suits teams that release by hand today. Get in touch and we can look at your case.",
          "Souvent, oui. L’approche convient aux équipes qui livrent à la main aujourd’hui. Contactez-moi et nous regarderons votre cas.",
        ],
      },
    ],
  },

  melokeys: {
    timeline: [
      {
        title: ["Define the layouts", "Définir les dispositions"],
        text: [
          "Decide which keyboard and workstation layouts the platform must offer.",
          "Décider quelles dispositions de clavier et de station la plateforme doit proposer.",
        ],
      },
      {
        title: ["Build the interface", "Construire l’interface"],
        text: [
          "Create the interactive keyboard with React, HTML5 and CSS3.",
          "Créer le clavier interactif avec React, HTML5 et CSS3.",
        ],
      },
      {
        title: ["Add real-time sound", "Ajouter le son en temps réel"],
        text: [
          "Produce sound through the Web Audio API so playing feels immediate.",
          "Produire le son avec la Web Audio API pour que le jeu soit immédiat.",
        ],
      },
      {
        title: ["Automate the voicings", "Automatiser les voicings"],
        text: [
          "Add routines that prepare digital voicings, so setup stops getting in the way.",
          "Ajouter des routines qui préparent les voicings numériques, pour que la mise en place ne gêne plus.",
        ],
      },
    ],
    architecture: [
      {
        tool: "react",
        title: ["Layout", "Disposition"],
        text: [
          "The player chooses a keyboard layout in the React interface.",
          "Le musicien choisit une disposition de clavier dans l’interface React.",
        ],
      },
      {
        title: ["Voicing routine", "Routine de voicing"],
        text: [
          "An automated routine prepares the digital voicing.",
          "Une routine automatisée prépare le voicing numérique.",
        ],
      },
      {
        title: ["Web Audio API", "Web Audio API"],
        text: [
          "The browser turns notes into sound in real time.",
          "Le navigateur transforme les notes en son en temps réel.",
        ],
      },
      {
        title: ["Analysis", "Analyse"],
        text: [
          "The harmony behind what was played can be examined.",
          "L’harmonie derrière ce qui a été joué peut être examinée.",
        ],
      },
    ],
    metrics: [
      {
        label: ["Setup time", "Temps de mise en place"],
        before: 100,
        after: 60,
        beforeLabel: ["Starting point", "Point de départ"],
        afterLabel: ["40% faster", "40 % plus rapide"],
      },
    ],
    metricsNote: [
      "Shown as an index, with the starting point at 100. The 40% improvement is the only figure measured.",
      "Présenté comme un indice, avec le point de départ à 100. L’amélioration de 40 % est la seule valeur mesurée.",
    ],
    decisions: [
      {
        choice: ["React", "React"],
        why: [
          "A component for each key and layout keeps the interactive interface manageable.",
          "Un composant par touche et par disposition garde l’interface interactive maîtrisable.",
        ],
      },
      {
        choice: ["Web Audio API", "Web Audio API"],
        why: [
          "Sound is produced inside the browser, with no extra software to install.",
          "Le son est produit dans le navigateur, sans logiciel supplémentaire à installer.",
        ],
      },
      {
        choice: ["Automated voicing routines", "Routines de voicing automatisées"],
        why: [
          "Preparing voicings by hand was the slow part, so it became a routine.",
          "Préparer les voicings à la main était la partie lente : c’est devenu une routine.",
        ],
      },
    ],
    lessons: [
      [
        "Remove the repeated manual step first: that is where setup time was won.",
        "Supprimez d’abord l’étape manuelle répétée : c’est là que le temps de mise en place a été gagné.",
      ],
      [
        "For music, keep the path from key press to sound as short as possible.",
        "Pour la musique, gardez le chemin entre la touche et le son le plus court possible.",
      ],
      [
        "A good interface hides the setup so people can focus on playing.",
        "Une bonne interface cache la mise en place pour que l’on puisse se concentrer sur le jeu.",
      ],
    ],
    faq: [
      {
        q: ["What does MeloKeys do?", "Que fait MeloKeys ?"],
        a: [
          "It is an interactive keyboard and audio workstation layout platform for music production and harmonic analysis.",
          "C’est une plateforme interactive de disposition de clavier et de station audio pour la production musicale et l’analyse harmonique.",
        ],
      },
      {
        q: ["What is it built with?", "Avec quoi est-il construit ?"],
        a: [
          "HTML5, CSS3, JavaScript and React, with sound from the Web Audio API.",
          "HTML5, CSS3, JavaScript et React, avec le son de la Web Audio API.",
        ],
      },
      {
        q: ["How much faster is setup?", "De combien la mise en place est-elle plus rapide ?"],
        a: ["Setup speed improved by 40%.", "La vitesse de mise en place a progressé de 40 %."],
      },
    ],
  },

  "ci-cd-lab-pipeline": {
    timeline: [
      {
        title: ["Plan the stages", "Planifier les étapes"],
        text: [
          "Decide the path from commit to a running application.",
          "Décider du chemin entre le commit et une application en service.",
        ],
      },
      {
        title: ["Automate the build", "Automatiser le build"],
        text: [
          "Set up Jenkins so every build runs without anyone starting it.",
          "Mettre en place Jenkins pour que chaque build s’exécute sans que personne ne le lance.",
        ],
      },
      {
        title: ["Add quality and storage", "Ajouter qualité et stockage"],
        text: [
          "Analyse code with SonarQube and keep artifacts in Nexus.",
          "Analyser le code avec SonarQube et conserver les artefacts dans Nexus.",
        ],
      },
      {
        title: ["Package and serve", "Empaqueter et servir"],
        text: [
          "Deliver in Docker containers, with Tomcat and NGINX serving the app.",
          "Livrer dans des conteneurs Docker, avec Tomcat et NGINX pour servir l’application.",
        ],
      },
    ],
    architecture: [
      { title: ["Repository", "Dépôt"], text: ["Code is pushed.", "Le code est poussé."] },
      {
        tool: "jenkins",
        title: ["Jenkins", "Jenkins"],
        text: ["Runs the build automatically.", "Exécute le build automatiquement."],
      },
      {
        tool: "sonarqube",
        title: ["SonarQube", "SonarQube"],
        text: ["Analyses code quality.", "Analyse la qualité du code."],
      },
      {
        tool: "nexus",
        title: ["Nexus", "Nexus"],
        text: ["Keeps the build artifact.", "Conserve l’artefact de build."],
      },
      {
        tool: "docker",
        title: ["Docker", "Docker"],
        text: ["Packages the application.", "Empaquette l’application."],
      },
      {
        tool: "tomcat",
        title: ["Tomcat and NGINX", "Tomcat et NGINX"],
        text: ["Tomcat runs it, NGINX sits in front.", "Tomcat l’exécute, NGINX est en frontal."],
      },
    ],
    metrics: [
      {
        label: ["Automated build execution", "Exécution des builds automatisée"],
        after: 100,
        afterLabel: ["100%", "100 %"],
      },
    ],
    metricsNote: [
      "Every build runs automatically. Test environments are ready in under 5 minutes; there is no earlier figure to compare with, so no before bar is drawn.",
      "Chaque build s’exécute automatiquement. Les environnements de test sont prêts en moins de 5 minutes ; il n’y a pas de valeur antérieure à comparer, donc pas de barre « avant ».",
    ],
    decisions: [
      {
        choice: ["Jenkins", "Jenkins"],
        why: [
          "One automation server that runs every build the same way.",
          "Un serveur d’automatisation qui exécute chaque build de la même façon.",
        ],
      },
      {
        choice: ["SonarQube", "SonarQube"],
        why: [
          "Code quality is checked on the way, not at the end.",
          "La qualité du code est vérifiée au passage, pas à la fin.",
        ],
      },
      {
        choice: ["Nexus", "Nexus"],
        why: [
          "Artifacts live in one place and can be reused.",
          "Les artefacts sont au même endroit et peuvent être réutilisés.",
        ],
      },
      {
        choice: ["NGINX in front of Tomcat", "NGINX devant Tomcat"],
        why: [
          "The application server stays behind a web server that handles incoming requests.",
          "Le serveur d’application reste derrière un serveur web qui reçoit les requêtes.",
        ],
      },
    ],
    lessons: [
      [
        "Automate every step, and a build no longer depends on who is available.",
        "Automatisez chaque étape, et un build ne dépend plus de la personne disponible.",
      ],
      [
        "Fast test environments make it easier to try things safely.",
        "Des environnements de test rapides facilitent les essais en toute sécurité.",
      ],
      [
        "Containers keep delivery identical from one run to the next.",
        "Les conteneurs gardent la livraison identique d’une exécution à l’autre.",
      ],
    ],
    faq: [
      {
        q: ["What is this project?", "De quoi s’agit-il ?"],
        a: [
          "A lab pipeline built to production standards: automated builds, code analysis, artifact storage and containerised delivery.",
          "Un pipeline de laboratoire construit aux standards de production : builds automatisés, analyse du code, stockage des artefacts et livraison conteneurisée.",
        ],
      },
      {
        q: ["Which tools does it use?", "Quels outils utilise-t-il ?"],
        a: [
          "Docker, Jenkins, SonarQube, Nexus, NGINX and Tomcat.",
          "Docker, Jenkins, SonarQube, Nexus, NGINX et Tomcat.",
        ],
      },
      {
        q: [
          "How fast is a test environment ready?",
          "En combien de temps un environnement de test est-il prêt ?",
        ],
        a: ["In under 5 minutes.", "En moins de 5 minutes."],
      },
    ],
  },

  senvato: {
    timeline: [
      {
        title: ["Map the trades", "Cartographier les métiers"],
        text: [
          "Decide which plumbing, electrical and technical trades the directory covers.",
          "Décider quels métiers de plomberie, d’électricité et de technique l’annuaire couvre.",
        ],
      },
      {
        title: ["Build the directory", "Construire l’annuaire"],
        text: [
          "Create the PHP and MySQL back end that stores providers.",
          "Créer le back end PHP et MySQL qui stocke les prestataires.",
        ],
      },
      {
        title: ["Design the interface", "Concevoir l’interface"],
        text: [
          "Build the interface with Tailwind CSS and JavaScript.",
          "Construire l’interface avec Tailwind CSS et JavaScript.",
        ],
      },
      {
        title: ["Make contact easy", "Faciliter le contact"],
        text: [
          "Give each provider a profile so customers can reach them quickly.",
          "Donner à chaque prestataire un profil pour que les clients puissent le joindre vite.",
        ],
      },
    ],
    architecture: [
      {
        title: ["Customer", "Client"],
        text: ["Looks for a trade professional.", "Cherche un professionnel d’un métier."],
      },
      {
        tool: "tailwind-css",
        title: ["Interface", "Interface"],
        text: [
          "Search and profiles, styled with Tailwind CSS.",
          "Recherche et profils, mis en forme avec Tailwind CSS.",
        ],
      },
      {
        tool: "php",
        title: ["PHP back end", "Back end PHP"],
        text: [
          "Handles searches and provider data.",
          "Gère les recherches et les données des prestataires.",
        ],
      },
      {
        tool: "mysql",
        title: ["MySQL", "MySQL"],
        text: ["Stores providers and their profiles.", "Stocke les prestataires et leurs profils."],
      },
    ],
    metrics: [
      {
        label: ["Contact response time", "Délai de réponse aux contacts"],
        before: 100,
        after: 50,
        beforeLabel: ["Starting point", "Point de départ"],
        afterLabel: ["50% shorter", "50 % plus court"],
      },
    ],
    metricsNote: [
      "Shown as an index, with the starting point at 100. The 50% reduction is the only figure measured.",
      "Présenté comme un indice, avec le point de départ à 100. La réduction de 50 % est la seule valeur mesurée.",
    ],
    decisions: [
      {
        choice: ["PHP and MySQL", "PHP et MySQL"],
        why: [
          "A proven pair for a directory of records that customers search.",
          "Un duo éprouvé pour un annuaire de fiches que les clients consultent.",
        ],
      },
      {
        choice: ["Tailwind CSS", "Tailwind CSS"],
        why: [
          "Quick to build a clean, consistent interface.",
          "Rapide pour construire une interface propre et cohérente.",
        ],
      },
      {
        choice: ["Provider profiles", "Profils de prestataires"],
        why: [
          "A customer can contact a provider directly, with no middle step.",
          "Un client peut contacter directement un prestataire, sans étape intermédiaire.",
        ],
      },
    ],
    lessons: [
      [
        "A central place to search removes most of the waiting from finding someone.",
        "Un lieu central de recherche supprime l’essentiel de l’attente pour trouver quelqu’un.",
      ],
      [
        "Fewer steps between search and contact means faster replies.",
        "Moins d’étapes entre la recherche et le contact donne des réponses plus rapides.",
      ],
      [
        "Keep the interface simple for people who are in a hurry.",
        "Gardez l’interface simple pour les personnes pressées.",
      ],
    ],
    faq: [
      {
        q: ["What is Senvato?", "Qu’est-ce que Senvato ?"],
        a: [
          "A centralized directory that connects local plumbers, electricians and technicians with customers.",
          "Un annuaire centralisé qui relie plombiers, électriciens et techniciens locaux à leurs clients.",
        ],
      },
      {
        q: ["What is it built with?", "Avec quoi est-il construit ?"],
        a: [
          "PHP and MySQL on the back end, with Tailwind CSS and JavaScript on the front.",
          "PHP et MySQL côté serveur, avec Tailwind CSS et JavaScript côté interface.",
        ],
      },
      {
        q: ["What changed for customers?", "Qu’est-ce qui a changé pour les clients ?"],
        a: [
          "Contact response latency fell by 50% across registered providers.",
          "Le délai de réponse aux contacts a diminué de 50 % chez les prestataires inscrits.",
        ],
      },
    ],
  },
};
