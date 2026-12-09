export const experiences = [
  {
    title: 'Développeuse Logicielle',
    company: 'LGI Consulting',
    location: 'Lomé, Togo',
    date: 'Juin – Décembre 2026',
    paragraphs: [
      "Conception et développement Full Stack d’une application web interne de gestion (centralisation des clients, suivi des formations et inventaires) ; participation au développement, à la maintenance applicative et au déploiement d’une solution de gestion commerciale et comptable.",
      "Conception et intégration d’interfaces utilisateur ergonomiques (Front-end) ; réalisation de tests fonctionnels, identification des anomalies et vérification de la stabilité sur différents environnements ; assistance technique, déploiement sur site, formation des utilisateurs et création de supports visuels et vidéos promotionnelles."
    ]
  },
  {
    title: 'Assistante Archiviste',
    company: 'Eclipse Technologie',
    location: 'Tribunal de Grande Instance de Lomé, Togo',
    date: 'Février 2026 – Mai 2026',
    paragraphs: [
      'Tri, classement, numérisation et archivage de dossiers administratifs et juridiques physiques et numériques ; sécurisation documentaire et collaboration avec les équipes administratives.'
    ]
  },
  {
    title: 'Stagiaire en Programmation',
    company: 'AS Global Service Consulting (AS GSC Consulting)',
    location: 'Lomé, Togo',
    date: 'Novembre 2025 – Janvier 2026',
    paragraphs: [
      'Conception et structuration d’applications logicielles, développement de fonctionnalités, tests, correction de bugs et rédaction de documentation technique.'
    ]
  },
  {
    title: 'Assistante de caisse / Gérante polyvalente',
    company: 'ETS DELALI & Supermarché/Bar ZANKU',
    location: 'Lomé, Togo',
    date: 'Juillet 2022 – Septembre 2025',
    paragraphs: [
      'Gestion de caisse, contrôle quotidien des opérations financières, suivi des stocks et inventaires, supervision des ventes et relation client.'
    ]
  },
];

export const filters = ['Tous', 'Full Stack', 'Architecture / SaaS', 'Mobile'] as const;
export type ProjectFilter = typeof filters[number];

export const projects = [
  {
    id: 'scolaris',
    name: 'SCOLARIS',
    subtitle: 'Gestion des centres de cours de soutien',
    category: 'Full Stack',
    date: 'Septembre 2026 – En cours',
    type: 'Projet personnel',
    status: 'Projet phare',
    description: 'Application web Full Stack automatisant l’administration et le suivi financier des centres de répétition : inscriptions, groupes de niveau, emplois du temps, paiements et impayés, reçus thermiques PDF 80 mm via ReportLab.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python', 'PostgreSQL', 'ReportLab'],
    url: 'https://scolaris-sigma-coral.vercel.app/'
  },
  {
    id: 'factiva',
    name: 'FACTIVA',
    subtitle: 'Gestion commerciale & facturation SaaS',
    category: 'Architecture / SaaS',
    date: 'Novembre 2026 – En conception',
    type: 'Projet personnel',
    status: 'Architecture & Modélisation',
    description: 'Architecture d’une plateforme multi-appareils pour PME et entrepreneurs : portefeuille clients, devis, factures pro forma et reçus PDF, partage de documents et gestion d’abonnements.',
    stack: ['Laravel', 'Vue.js 3', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    url: null
  },
  {
    id: 'medilink',
    name: 'Médilink',
    subtitle: 'Système de gestion médicale complet',
    category: 'Full Stack',
    date: 'Juillet 2025 – Octobre 2025',
    type: 'Projet académique de Licence',
    status: 'Mention Très-Bien',
    description: 'Conception architecturale UML et bases de données, et développement d’une plateforme de gestion des patients, des dossiers médicaux et des informations cliniques avec des interfaces ergonomiques.',
    stack: ['Laravel', 'PHP', 'Bootstrap 5', 'CSS3', 'MySQL', 'UML'],
    url: null
  },
  {
    id: 'birthrecord',
    name: 'BirthRecord+',
    subtitle: 'Enregistrement des naissances',
    category: 'Full Stack',
    date: 'Mai 2025 – Août 2025',
    type: 'Projet personnel',
    status: 'Projet réalisé',
    description: 'Application web complète : authentification, CRUD, recherche avancée, immatriculation automatisée, génération de fiches PDF avec FPDF et optimisation des performances MySQL.',
    stack: ['PHP', 'MySQL', 'Tailwind CSS', 'HTML5', 'CSS3', 'FPDF'],
    url: null
  },
  {
    id: 'mobile',
    name: 'Applications Mobiles UI/UX',
    subtitle: 'Interfaces inspirées de Telegram & WhatsApp',
    category: 'Mobile',
    date: 'Janvier 2025 – Mai 2025',
    type: 'Projet pratique personnel',
    status: 'Interfaces mobiles',
    description: 'Conception et développement d’écrans mobiles responsives et modernes sous Android Studio avec ConstraintLayout, LinearLayout et RecyclerView.',
    stack: ['Java', 'Android Studio', 'XML', 'UI/UX Design'],
    url: null
  },
];

export function filterProjects(filter: ProjectFilter) {
  return projects.filter(project => filter === 'Tous' || project.category === filter);
}

export const skills = [
  { title: 'Développement Web', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Next.js', 'PHP', 'Laravel', 'Python', 'FastAPI', 'Flask', 'Bootstrap 5', 'Tailwind CSS'] },
  { title: 'Développement Mobile', items: ['Android Studio', 'Java', 'UI/UX Design'] },
  { title: 'Bases de données & Data', items: ['MySQL', 'PostgreSQL', 'SQLite', 'Modélisation', 'SQL', 'Optimisation', 'Indexation'] },
  { title: 'Architecture & Qualité Logicielle', items: ['UML', 'Analyse des besoins', 'Conception logicielle', 'Documentation technique', 'API REST', 'Tests fonctionnels', 'Suivi des anomalies', 'Maintenance applicative'] },
  { title: 'Outils & Environnements', items: ['Git', 'GitHub', 'VS Code', 'Docker', 'Microsoft Office'] },
  { title: 'Communication Visuelle & Multimédia', items: ['Affiches & flyers', 'Visuels réseaux sociaux', 'Montage vidéo', 'Vidéos promotionnelles', 'Motion design'] },
];