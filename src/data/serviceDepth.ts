import type { Faq, Phase } from "@/data/projectDepth";
import type { Text } from "@/lib/i18n";

export type ServiceTool = { tool: string; why: Text }; // tool = title as on the tool pages

export type ServiceDepth = {
  fit: Text[];
  shift: { before: Text[]; after: Text[] };
  process: Phase[];
  tools: ServiceTool[];
  priceCovers: Text[];
  priceMoves: Text[];
  guides: string[]; // slugs from guides.ts
  faq: Faq[];
};

// Draft wording: it follows from the services and tools you listed. It contains no prices,
// turnaround times or contract terms. Edit anything that is not exactly how you work.
export const serviceDepth: Record<string, ServiceDepth> = {
  "ci-cd-automation": {
    fit: [
      [
        "You release by hand, and every release feels risky.",
        "Vous livrez à la main, et chaque livraison semble risquée.",
      ],
      [
        "Builds and tests only run when someone remembers to run them.",
        "Les builds et les tests ne tournent que quand quelqu’un y pense.",
      ],
      [
        "You want to measure how fast and how safely you ship.",
        "Vous voulez mesurer la vitesse et la sûreté de vos livraisons.",
      ],
    ],
    shift: {
      before: [
        [
          "Releases depend on one person and a checklist",
          "Les livraisons dépendent d’une personne et d’une liste",
        ],
        [
          "Problems are found after users see them",
          "Les problèmes sont découverts après les utilisateurs",
        ],
        [
          "Nobody knows how long a change takes to ship",
          "Personne ne sait combien de temps un changement met à arriver",
        ],
      ],
      after: [
        [
          "Every change is built and tested automatically",
          "Chaque changement est construit et testé automatiquement",
        ],
        [
          "A failed check stops a bad release",
          "Un contrôle en échec bloque une mauvaise livraison",
        ],
        ["Lead time and failure rate are tracked", "Le délai et le taux d’échec sont suivis"],
      ],
    },
    process: [
      {
        title: ["Review how you release", "Examiner votre façon de livrer"],
        text: [
          "Map how code reaches your users today, and where time and mistakes creep in.",
          "Cartographier comment le code arrive jusqu’à vos utilisateurs aujourd’hui, et où le temps et les erreurs s’infiltrent.",
        ],
      },
      {
        title: ["Design the pipeline", "Concevoir le pipeline"],
        text: [
          "Choose the stages, the checks and where secrets are kept.",
          "Choisir les étapes, les contrôles et l’endroit où les secrets sont gardés.",
        ],
      },
      {
        title: ["Build and containerise", "Construire et conteneuriser"],
        text: [
          "Set up the pipeline and package the app with Docker.",
          "Mettre en place le pipeline et empaqueter l’application avec Docker.",
        ],
      },
      {
        title: ["Deploy and verify", "Déployer et vérifier"],
        text: [
          "Create the environments on AWS and add checks that tell you a release is healthy.",
          "Créer les environnements sur AWS et ajouter des contrôles qui indiquent qu’une livraison est saine.",
        ],
      },
      {
        title: ["Hand over", "Transmettre"],
        text: [
          "Document how it works and walk your team through it.",
          "Documenter le fonctionnement et le présenter à votre équipe.",
        ],
      },
    ],
    tools: [
      {
        tool: "GitHub Actions",
        why: [
          "The pipeline lives next to your code, so every change goes through it.",
          "Le pipeline vit à côté du code : chaque changement y passe.",
        ],
      },
      {
        tool: "Docker",
        why: [
          "The same build runs on a laptop, in testing and in production.",
          "Le même build s’exécute sur un portable, en test et en production.",
        ],
      },
      {
        tool: "AWS EC2",
        why: [
          "Environments you control, created for the pipeline to deploy to.",
          "Des environnements que vous maîtrisez, créés pour que le pipeline y déploie.",
        ],
      },
      {
        tool: "Jenkins",
        why: [
          "A self-hosted automation server, when that suits you better.",
          "Un serveur d’automatisation auto-hébergé, quand il vous convient mieux.",
        ],
      },
      {
        tool: "SonarQube",
        why: [
          "Code quality is checked on every build.",
          "La qualité du code est vérifiée à chaque build.",
        ],
      },
    ],
    priceCovers: [
      ["A review of how you release today", "Un état des lieux de votre façon de livrer"],
      [
        "The pipeline, container setup and environments named in the scope",
        "Le pipeline, la conteneurisation et les environnements décrits dans le périmètre",
      ],
      [
        "Documentation and a walk-through for your team",
        "Une documentation et une présentation pour votre équipe",
      ],
    ],
    priceMoves: [
      [
        "How many applications and environments are involved",
        "Le nombre d’applications et d’environnements concernés",
      ],
      [
        "Existing tools the pipeline has to fit around",
        "Les outils existants autour desquels le pipeline doit s’intégrer",
      ],
      [
        "Extra checks, such as security scanning",
        "Des contrôles supplémentaires, comme l’analyse de sécurité",
      ],
    ],
    guides: ["ci-pipeline", "containerize-an-app", "secure-the-supply-chain"],
    faq: [
      {
        q: ["Do I need to use GitHub?", "Dois-je utiliser GitHub ?"],
        a: [
          "The pipelines I have built use GitHub Actions and Jenkins. Tell me what you use today and we will see what fits.",
          "Les pipelines que j’ai construits utilisent GitHub Actions et Jenkins. Dites-moi ce que vous utilisez aujourd’hui et nous verrons ce qui convient.",
        ],
      },
      {
        q: ["What results can I expect?", "Quels résultats puis-je attendre ?"],
        a: [
          "On DWTS, deployment lead time fell from 4.2 hours to under 6 minutes and the failure rate from 34% to 4%. That is an example from one project, not a promise for yours.",
          "Sur DWTS, le délai de déploiement est passé de 4,2 heures à moins de 6 minutes et le taux d’échec de 34 % à 4 %. C’est l’exemple d’un projet, pas une promesse pour le vôtre.",
        ],
      },
      {
        q: ["How long does it take?", "Combien de temps cela prend-il ?"],
        a: [
          "It depends on the scope, so the timing is agreed with the scope before work starts.",
          "Cela dépend du périmètre : le calendrier est convenu avec le périmètre avant le début du travail.",
        ],
      },
      {
        q: ["Will my team be able to run it?", "Mon équipe pourra-t-elle l’exploiter ?"],
        a: [
          "Documentation is part of the work, so your team can run and change the pipeline.",
          "La documentation fait partie du travail : votre équipe peut exploiter et modifier le pipeline.",
        ],
      },
    ],
  },

  "full-stack-development": {
    fit: [
      [
        "You need a working web application with a database.",
        "Vous avez besoin d’une application web avec une base de données.",
      ],
      [
        "Your systems need to exchange data through APIs.",
        "Vos systèmes doivent échanger des données via des API.",
      ],
      [
        "You want it deployed and live, not just written.",
        "Vous la voulez déployée et en ligne, pas seulement écrite.",
      ],
    ],
    shift: {
      before: [
        [
          "Information lives in spreadsheets, paper or separate tools",
          "L’information est dans des tableurs, du papier ou des outils séparés",
        ],
        ["Systems do not talk to each other", "Les systèmes ne communiquent pas entre eux"],
        ["Nothing is online for your users", "Rien n’est en ligne pour vos utilisateurs"],
      ],
      after: [
        [
          "One application with a database everyone can use",
          "Une application avec une base de données utilisable par tous",
        ],
        ["Systems exchange data through APIs", "Les systèmes échangent des données via des API"],
        ["The application is live on a server", "L’application est en ligne sur un serveur"],
      ],
    },
    process: [
      {
        title: ["Understand the need", "Comprendre le besoin"],
        text: [
          "Agree what the application must do and who will use it.",
          "Convenir de ce que l’application doit faire et de qui l’utilisera.",
        ],
      },
      {
        title: ["Design data and screens", "Concevoir données et écrans"],
        text: [
          "Sketch the database and the main screens before building.",
          "Esquisser la base de données et les écrans principaux avant de construire.",
        ],
      },
      {
        title: ["Build back end and interface", "Construire back end et interface"],
        text: [
          "Build the PHP or Node.js back end and a responsive interface.",
          "Construire le back end PHP ou Node.js et une interface responsive.",
        ],
      },
      {
        title: ["Connect and test", "Connecter et tester"],
        text: [
          "Add the API integrations and test the whole flow.",
          "Ajouter les intégrations d’API et tester l’ensemble du parcours.",
        ],
      },
      {
        title: ["Deploy and hand over", "Déployer et transmettre"],
        text: [
          "Put it live on a server and hand it over with documentation.",
          "Le mettre en ligne sur un serveur et le transmettre avec la documentation.",
        ],
      },
    ],
    tools: [
      {
        tool: "PHP",
        why: [
          "A proven back end for applications built around records.",
          "Un back end éprouvé pour les applications construites autour de fiches.",
        ],
      },
      {
        tool: "MySQL",
        why: [
          "A reliable relational database for the application’s data.",
          "Une base relationnelle fiable pour les données de l’application.",
        ],
      },
      {
        tool: "Node.js",
        why: [
          "An alternative back end, and a good fit for APIs.",
          "Un back end alternatif, bien adapté aux API.",
        ],
      },
      {
        tool: "React",
        why: [
          "For interfaces that react instantly to what people do.",
          "Pour des interfaces qui réagissent instantanément aux actions.",
        ],
      },
      {
        tool: "Tailwind CSS",
        why: [
          "A fast way to build a clean, responsive design.",
          "Une façon rapide de construire un design propre et responsive.",
        ],
      },
    ],
    priceCovers: [
      [
        "The back end, database and interface described in the scope",
        "Le back end, la base de données et l’interface décrits dans le périmètre",
      ],
      [
        "The API integrations named in the scope",
        "Les intégrations d’API nommées dans le périmètre",
      ],
      ["Deployment and handover documentation", "Le déploiement et la documentation de passation"],
    ],
    priceMoves: [
      ["How many screens and user roles it needs", "Le nombre d’écrans et de rôles d’utilisateurs"],
      [
        "How many systems it has to connect to",
        "Le nombre de systèmes auxquels il doit se connecter",
      ],
      ["Whether hosting also needs to be set up", "Si l’hébergement doit aussi être mis en place"],
    ],
    guides: ["containerize-an-app", "ci-pipeline", "automate-with-scripts"],
    faq: [
      {
        q: ["Which technologies do you use?", "Quelles technologies utilisez-vous ?"],
        a: [
          "PHP or Node.js for the back end, MySQL for data, and React with Tailwind CSS for the interface.",
          "PHP ou Node.js pour le back end, MySQL pour les données, et React avec Tailwind CSS pour l’interface.",
        ],
      },
      {
        q: ["What do I receive at the end?", "Que reçois-je à la fin ?"],
        a: [
          "A working application that is deployed to a server, with handover documentation.",
          "Une application fonctionnelle déployée sur un serveur, avec une documentation de passation.",
        ],
      },
      {
        q: ["Do you also handle hosting?", "Gérez-vous aussi l’hébergement ?"],
        a: [
          "Yes, through the server and hosting service. It can be part of the same project.",
          "Oui, via le service serveur et hébergement. Il peut faire partie du même projet.",
        ],
      },
      {
        q: ["Can you show examples?", "Pouvez-vous montrer des exemples ?"],
        a: [
          "DWTS, Senvato and MeloKeys are full-stack projects. Their pages show what was built and the results.",
          "DWTS, Senvato et MeloKeys sont des projets full-stack. Leurs pages montrent ce qui a été construit et les résultats.",
        ],
      },
    ],
  },

  "server-and-hosting": {
    fit: [
      [
        "You have a site or app but no reliable place to run it.",
        "Vous avez un site ou une application mais pas d’endroit fiable pour l’exécuter.",
      ],
      [
        "Your server setup lives in one person’s head.",
        "La configuration de votre serveur n’existe que dans la tête d’une personne.",
      ],
      [
        "You want to move from manual setup to automation.",
        "Vous voulez passer d’une installation manuelle à l’automatisation.",
      ],
    ],
    shift: {
      before: [
        [
          "The server was set up by hand, and the steps are unwritten",
          "Le serveur a été installé à la main, les étapes ne sont pas écrites",
        ],
        [
          "It would be hard to recreate if it broke",
          "Il serait difficile à recréer en cas de panne",
        ],
        [
          "Changes are made directly on the live server",
          "Les changements se font directement sur le serveur en production",
        ],
      ],
      after: [
        [
          "A documented setup you can repeat",
          "Une installation documentée que vous pouvez reproduire",
        ],
        ["NGINX in front of your application", "NGINX devant votre application"],
        [
          "Your site or app online, with a clear path to automation",
          "Votre site ou application en ligne, avec un chemin clair vers l’automatisation",
        ],
      ],
    },
    process: [
      {
        title: ["Assess what you run", "Évaluer ce que vous exploitez"],
        text: [
          "List the sites, apps and data that need a home.",
          "Lister les sites, applications et données qui ont besoin d’un hébergement.",
        ],
      },
      {
        title: ["Prepare the server", "Préparer le serveur"],
        text: [
          "Set up and configure the server, for example on AWS EC2.",
          "Installer et configurer le serveur, par exemple sur AWS EC2.",
        ],
      },
      {
        title: ["Configure NGINX and the app", "Configurer NGINX et l’application"],
        text: [
          "Put NGINX in front of your app as a web server and reverse proxy.",
          "Placer NGINX devant votre application comme serveur web et reverse proxy.",
        ],
      },
      {
        title: ["Go live and check", "Mettre en ligne et vérifier"],
        text: [
          "Bring the site online and check that it responds as it should.",
          "Mettre le site en ligne et vérifier qu’il répond comme prévu.",
        ],
      },
      {
        title: ["Document and plan automation", "Documenter et préparer l’automatisation"],
        text: [
          "Write the setup down so it can be repeated, and decide what to automate next.",
          "Écrire l’installation pour qu’elle soit reproductible, et décider quoi automatiser ensuite.",
        ],
      },
    ],
    tools: [
      {
        tool: "AWS EC2",
        why: [
          "Virtual servers you configure and control.",
          "Des serveurs virtuels que vous configurez et contrôlez.",
        ],
      },
      {
        tool: "NGINX",
        why: [
          "A web server and reverse proxy in front of your application.",
          "Un serveur web et reverse proxy devant votre application.",
        ],
      },
      {
        tool: "Docker",
        why: [
          "Runs your app the same way on every server.",
          "Exécute votre application de la même façon sur chaque serveur.",
        ],
      },
      {
        tool: "Tomcat",
        why: [
          "An application server for Java applications.",
          "Un serveur d’applications pour les applications Java.",
        ],
      },
    ],
    priceCovers: [
      ["Server setup and configuration", "L’installation et la configuration du serveur"],
      ["NGINX and hosting for your app", "NGINX et l’hébergement de votre application"],
      [
        "Written setup notes you can repeat",
        "Des notes d’installation écrites que vous pouvez reproduire",
      ],
    ],
    priceMoves: [
      ["How many servers and sites are involved", "Le nombre de serveurs et de sites concernés"],
      ["Whether the setup should be automated", "Si l’installation doit être automatisée"],
      ["Moving from an existing host", "Un déménagement depuis un hébergeur existant"],
    ],
    guides: ["automate-with-scripts", "terraform-modules", "monitor-with-prometheus"],
    faq: [
      {
        q: ["Do I need AWS?", "Ai-je besoin d’AWS ?"],
        a: [
          "My hosting experience is on AWS EC2. If you use another provider, tell me and we will see what fits.",
          "Mon expérience d’hébergement est sur AWS EC2. Si vous utilisez un autre fournisseur, dites-le-moi et nous verrons ce qui convient.",
        ],
      },
      {
        q: [
          "Can you automate an existing manual setup?",
          "Pouvez-vous automatiser une installation manuelle existante ?",
        ],
        a: [
          "Yes. Helping teams move from manual setup to automation is part of this service.",
          "Oui. Aider les équipes à passer d’une installation manuelle à l’automatisation fait partie de ce service.",
        ],
      },
      {
        q: [
          "Will I be able to repeat the setup myself?",
          "Pourrai-je reproduire l’installation moi-même ?",
        ],
        a: [
          "That is the aim: the setup is documented so you or your team can repeat it.",
          "C’est le but : l’installation est documentée pour que vous ou votre équipe puissiez la reproduire.",
        ],
      },
      {
        q: ["Can this be combined with a pipeline?", "Peut-on le combiner avec un pipeline ?"],
        a: [
          "Yes. Hosting and CI/CD automation often go together, and can be scoped as one project.",
          "Oui. L’hébergement et l’automatisation CI/CD vont souvent ensemble et peuvent être cadrés comme un seul projet.",
        ],
      },
    ],
  },

  "tutoring-and-training": {
    fit: [
      [
        "You are starting in tech and want someone to guide you.",
        "Vous débutez en informatique et voulez être guidé.",
      ],
      [
        "You or your team need to learn common ICT software packages.",
        "Vous ou votre équipe devez apprendre des logiciels TIC courants.",
      ],
      [
        "You want a plan matched to your level and your schedule.",
        "Vous voulez un plan adapté à votre niveau et à votre emploi du temps.",
      ],
    ],
    shift: {
      before: [
        [
          "Learning alone from scattered videos and articles",
          "Apprendre seul à partir de vidéos et d’articles dispersés",
        ],
        ["Unsure what to learn next", "Incertain de ce qu’il faut apprendre ensuite"],
        ["Questions that stay unanswered", "Des questions qui restent sans réponse"],
      ],
      after: [
        [
          "A learning plan matched to your level and schedule",
          "Un plan d’apprentissage adapté à votre niveau et à votre emploi du temps",
        ],
        ["Questions answered as you go", "Des questions résolues au fur et à mesure"],
        ["Practice material that builds confidence", "Des exercices qui donnent confiance"],
      ],
    },
    process: [
      {
        title: ["Talk about your goals", "Parler de vos objectifs"],
        text: [
          "Share what you want to learn and where you are today.",
          "Dites ce que vous voulez apprendre et où vous en êtes aujourd’hui.",
        ],
      },
      {
        title: ["Agree a learning plan", "Convenir d’un plan"],
        text: [
          "Choose topics and a pace that fit your level and your schedule.",
          "Choisir des sujets et un rythme adaptés à votre niveau et à votre emploi du temps.",
        ],
      },
      {
        title: ["Learn by doing", "Apprendre en faisant"],
        text: [
          "Work through sessions with practice material you can repeat alone.",
          "Avancer en séances avec des exercices que vous pouvez refaire seul.",
        ],
      },
      {
        title: ["Follow up", "Assurer le suivi"],
        text: [
          "Ask follow-up questions as you practise, and adjust the plan.",
          "Poser vos questions de suivi pendant la pratique, et ajuster le plan.",
        ],
      },
    ],
    tools: [],
    priceCovers: [
      ["Tutoring or training sessions as agreed", "Les séances de cours ou de formation convenues"],
      ["A learning plan matched to your level", "Un plan d’apprentissage adapté à votre niveau"],
      ["Practice material and follow-up questions", "Des exercices et un suivi pour vos questions"],
    ],
    priceMoves: [
      ["Your level and your goals", "Votre niveau et vos objectifs"],
      ["How many sessions you want", "Le nombre de séances souhaité"],
      ["Whether it is for one person or a group", "S’il s’agit d’une personne ou d’un groupe"],
    ],
    guides: ["ci-pipeline", "containerize-an-app", "automate-with-scripts"],
    faq: [
      {
        q: ["What can you teach?", "Que pouvez-vous enseigner ?"],
        a: [
          "Tech tutoring and common ICT software packages, plus the DevOps topics covered in the guides on this site.",
          "Des cours d’informatique et les logiciels TIC courants, ainsi que les sujets DevOps couverts par les guides de ce site.",
        ],
      },
      {
        q: ["Is it one-to-one?", "Est-ce en tête-à-tête ?"],
        a: [
          "One-to-one tutoring is offered. If you would like a group, tell me and we will see.",
          "Des cours particuliers sont proposés. Si vous souhaitez un groupe, dites-le-moi et nous verrons.",
        ],
      },
      {
        q: ["Do I need experience?", "Faut-il de l’expérience ?"],
        a: [
          "No. The plan is matched to your level, whether you are a beginner or already work in tech.",
          "Non. Le plan est adapté à votre niveau, que vous soyez débutant ou déjà dans la tech.",
        ],
      },
      {
        q: ["Can I try before committing?", "Puis-je essayer avant de m’engager ?"],
        a: [
          "Start with the free guides and the handbook on this site, then get in touch to talk about a plan.",
          "Commencez par les guides gratuits et le manuel de ce site, puis contactez-moi pour parler d’un plan.",
        ],
      },
    ],
  },
};
