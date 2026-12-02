import type { Faq } from "@/data/projectDepth";
import type { Text } from "@/lib/i18n";

export type Milestone = { when: Text; title: Text; text: Text };
export type SkillGroup = { title: Text; text: Text; tools: string[] }; // tools = titles as in customers.ts
export type Principle = { title: Text; text: Text };

// Draft wording: it uses only facts you gave me (six years in tech, the degree, the thesis,
// your tools and projects). Edit anything that does not sound like you.

export const story: Text[] = [
  [
    "I’m a DevOps engineer and full-stack developer with six years in tech. I like the whole path a piece of software takes: the back end and the interface people use, and the pipeline and server that carry it into production.",
    "Je suis ingénieur DevOps et développeur full-stack avec six ans dans la tech. J’aime tout le chemin que parcourt un logiciel : le back end et l’interface que les gens utilisent, et le pipeline et le serveur qui le portent jusqu’à la production.",
  ],
  [
    "My work so far includes a welfare records system for displaced children, a music keyboard platform, a CI/CD lab pipeline and a services directory for local trades. Each one was shipped, and each has numbers behind it.",
    "Mon travail comprend à ce jour un système de dossiers pour enfants déplacés, une plateforme de clavier musical, un pipeline CI/CD de laboratoire et un annuaire de services pour les métiers locaux. Chacun a été livré, et chacun s’appuie sur des chiffres.",
  ],
  [
    "My degree is a Bachelor of Science in Software Engineering (2026). My thesis measures how CI/CD pipelines perform in humanitarian software, using the four DORA metrics. I work in English and French.",
    "Mon diplôme est un Bachelor of Science en génie logiciel (2026). Mon mémoire mesure la performance des pipelines CI/CD dans les logiciels humanitaires, avec les quatre métriques DORA. Je travaille en anglais et en français.",
  ],
];

export const milestones: Milestone[] = [
  {
    when: ["6+ years", "6+ ans"],
    title: ["Working in tech", "Dans la tech"],
    text: [
      "Six years of building and shipping software, from back ends and interfaces to pipelines and servers.",
      "Six ans à construire et livrer des logiciels, des back ends et interfaces aux pipelines et serveurs.",
    ],
  },
  {
    when: ["Projects", "Projets"],
    title: ["Four featured projects", "Quatre projets phares"],
    text: [
      "DWTS, MeloKeys, the CI/CD lab pipeline and the Senvato portal, each shipped with measured results.",
      "DWTS, MeloKeys, le pipeline CI/CD de laboratoire et le portail Senvato, chacun livré avec des résultats mesurés.",
    ],
  },
  {
    when: "2026",
    title: ["Bachelor of Science in Software Engineering", "Bachelor of Science en génie logiciel"],
    text: [
      "The degree behind the engineering work.",
      "Le diplôme qui sous-tend le travail d’ingénierie.",
    ],
  },
  {
    when: "2026",
    title: ["Research thesis at CCUI", "Mémoire de recherche au CCUI"],
    text: [
      "An empirical evaluation of CI/CD pipelines in humanitarian software systems, using DORA metrics.",
      "Une évaluation empirique des pipelines CI/CD dans les systèmes logiciels humanitaires, avec les métriques DORA.",
    ],
  },
  {
    when: ["Now", "Maintenant"],
    title: ["Taking on projects", "Ouvert aux projets"],
    text: [
      "Fixed-price projects, custom technical consults, and tutoring.",
      "Projets au forfait, consultations techniques sur mesure, et cours.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: ["Delivery and quality", "Livraison et qualité"],
    text: [
      "Pipelines that build, check and release code automatically.",
      "Des pipelines qui construisent, vérifient et livrent le code automatiquement.",
    ],
    tools: ["GitHub Actions", "Jenkins", "GitLab", "GitHub", "SonarQube", "Nexus"],
  },
  {
    title: ["Platform and hosting", "Plateforme et hébergement"],
    text: [
      "Containers, clusters and servers that applications run on.",
      "Des conteneurs, clusters et serveurs sur lesquels tournent les applications.",
    ],
    tools: ["Docker", "Kubernetes", "AWS EC2", "NGINX", "Tomcat"],
  },
  {
    title: ["Building applications", "Construire des applications"],
    text: [
      "Back ends, databases and interfaces, from data to screen.",
      "Des back ends, bases de données et interfaces, de la donnée à l’écran.",
    ],
    tools: ["PHP", "MySQL", "Node.js", "React", "Tailwind CSS"],
  },
];

export const principles: Principle[] = [
  {
    title: ["Automate what repeats", "Automatiser ce qui se répète"],
    text: [
      "A step done by hand will eventually be done wrong. A pipeline does it the same way every time.",
      "Une étape faite à la main finira par être mal faite. Un pipeline la fait de la même façon à chaque fois.",
    ],
  },
  {
    title: ["Measure before and after", "Mesurer avant et après"],
    text: [
      "Numbers show whether a change helped. That is why my projects come with before-and-after results.",
      "Les chiffres montrent si un changement a aidé. C’est pourquoi mes projets viennent avec des résultats avant et après.",
    ],
  },
  {
    title: ["Write it down", "Le mettre par écrit"],
    text: [
      "A setup that only one person understands is a risk. Documentation lets your team run what I build.",
      "Une installation que seule une personne comprend est un risque. La documentation permet à votre équipe d’exploiter ce que je construis.",
    ],
  },
  {
    title: ["Keep it simple", "Rester simple"],
    text: [
      "Use the smallest setup that does the job, and grow it when the need is real.",
      "Utiliser la plus petite installation qui fait le travail, et la faire grandir quand le besoin est réel.",
    ],
  },
];

export const aboutFaq: Faq[] = [
  {
    q: ["What do you do?", "Que faites-vous ?"],
    a: [
      "I’m a DevOps engineer and full-stack developer. I build pipelines, servers and web applications, and I offer tutoring and training.",
      "Je suis ingénieur DevOps et développeur full-stack. Je construis des pipelines, des serveurs et des applications web, et je propose des cours et des formations.",
    ],
  },
  {
    q: ["Which tools do you use every day?", "Quels outils utilisez-vous tous les jours ?"],
    a: [
      "Kubernetes, AWS EC2, GitHub, GitLab, Docker and ExpressVPN.",
      "Kubernetes, AWS EC2, GitHub, GitLab, Docker et ExpressVPN.",
    ],
  },
  {
    q: ["Which languages do you work in?", "Dans quelles langues travaillez-vous ?"],
    a: [
      "English and French. This whole site is available in both.",
      "Anglais et français. Tout ce site est disponible dans les deux langues.",
    ],
  },
  {
    q: ["How can I work with you?", "Comment travailler avec vous ?"],
    a: [
      "Projects are fixed price for an agreed scope, and unusual needs start with a custom consultation. The pricing page explains both.",
      "Les projets sont au forfait pour un périmètre convenu, et les besoins particuliers commencent par une consultation sur mesure. La page des tarifs explique les deux.",
    ],
  },
  {
    q: ["Where can I read your research?", "Où puis-je lire vos recherches ?"],
    a: [
      "The research page describes the thesis on CI/CD pipelines in humanitarian software, measured with DORA metrics.",
      "La page de recherche décrit le mémoire sur les pipelines CI/CD dans les logiciels humanitaires, mesurés avec les métriques DORA.",
    ],
  },
];
