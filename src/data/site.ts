export type Lang = 'fr' | 'en';

/**
 * Configuration centrale du site.
 * Modifie tes informations personnelles ici : tout le site se mettra à jour automatiquement.
 */
export const siteConfig = {
  // Identité affichée dans la barre de navigation, le Hero et le pied de page
  name: 'François Bruère',
  brandMark: 'Profil professionnel',

  // Compte GitHub utilisé pour la section GitHub en direct et l'import auto des repos
  githubUsername: 'FranzosicherGruyerr',
  // Tout dépôt public GitHub avec ce topic s'intègre automatiquement dans la section Projets
  githubPortfolioTopic: 'portfolio',

  // Liens de contact (email laissé vide volontairement pour ne pas l'exposer publiquement)
  email: '',
  linkedinUrl: 'https://www.linkedin.com/in/françois-bruère-66a5053b4/',
  githubUrl: 'https://github.com/FranzosicherGruyerr',

  // Chemin vers le CV PDF par langue (dans public/docs/)
  cvPath: {
    fr: '/docs/cv-francois-bruere-fr.pdf',
    en: '/docs/cv-francois-bruere-fr.pdf',
  },

  // Infos profil orientées recruteur (zéro parenthèse, clair et net)
  profile: {
    school: {
      fr: 'Polytech Sorbonne · EI FISA',
      en: 'Polytech Sorbonne · EI FISA',
    },
    diploma: {
      fr: 'Baccalauréat · Maths & Physique',
      en: 'French Baccalaureate · Math & Physics',
    },
    graduation: {
      fr: 'Promotion 2029',
      en: 'Class of 2029',
    },
    availability: {
      fr: 'Apprenti Ingénieur · Aumovio',
      en: 'Engineering Apprentice · Aumovio',
    },
    mobility: {
      fr: 'Rambouillet · Permis B',
      en: 'Rambouillet · Driver’s license',
    },
  },

  // Cartographie des compétences par domaine (style uniforme et propre)
  skills: [
    {
      title: { fr: 'Électronique, HDL & Bas niveau', en: 'Electronics, HDL & Low-Level' },
      accent: 'neutral' as const,
      items: [
        'Électronique analogique',
        'VHDL',
        'ModelSim',
        'FPGA',
        'Assembleur RISC-V · RARS',
        'Bus CAN',
        'Vérification SW & Reprogrammation',
        'C / C++',
      ],
    },
    {
      title: { fr: 'Linux, Systèmes & Réseau', en: 'Linux, Systems & Networking' },
      accent: 'neutral' as const,
      items: [
        'Void Linux / Debian',
        'Wayland / Sway',
        'Docker Compose',
        'Reverse Proxy & DNS',
        'VPN & Sauvegardes auto',
        'Scripting & Automatisation',
      ],
    },
    {
      title: { fr: 'Logiciel, Données & Outillage', en: 'Software, Data & Tooling' },
      accent: 'neutral' as const,
      items: [
        'Python',
        'HTML / CSS',
        'Git',
        'Vision / Traitement de données',
        'Outillage CLI',
      ],
    },
    {
      title: { fr: 'Langues parlées', en: 'Spoken Languages' },
      accent: 'red' as const,
      items: ['Français — Natif', 'Anglais — B2', 'Allemand — B2'],
    },
  ],

  // Engagements & centres d'intérêt (bloc sobre dans À propos)
  interests: [
    {
      title: { fr: 'Engagement', en: 'Community & Leadership' },
      text: {
        fr: 'Scoutisme (2021–2023), routier depuis 2024 et encadrant louveteaux en 2026 — 1ère Saint-Martin de Bréthencourt.',
        en: 'Scouting (2021–2023), Rover Scout since 2024, and Cub Scout leader in 2026 — 1ère Saint-Martin de Bréthencourt.',
      },
    },
    {
      title: { fr: 'Technique', en: 'Technical Hobbies' },
      text: {
        fr: 'Travail quotidien sous environnement Linux, gestion de serveur personnel, programmation, montage vidéo et drone.',
        en: 'Daily work under Linux, personal server management, programming, video editing, and drone flying.',
      },
    },
    {
      title: { fr: 'Sports', en: 'Sports' },
      text: {
        fr: 'Course à pied, vélo, natation, badminton, voile et pêche au filet.',
        en: 'Running, cycling, swimming, badminton, sailing, and net fishing.',
      },
    },
    {
      title: { fr: 'Culture & Voyages', en: 'Culture & Travel' },
      text: {
        fr: 'Cuisine, théâtre, séjours en Allemagne (Cologne, Bavière).',
        en: 'Cooking, theater, and travel in Germany (Cologne, Bavaria).',
      },
    },
  ],
};

export const ui = {
  fr: {
    metaTitle: `${siteConfig.name} — Portfolio Ingénieur`,
    metaDescription:
      'Portfolio personnel d’apprenti ingénieur : expériences, projets techniques, mini-outils et dépôts GitHub.',
    nav: {
      about: 'À propos',
      skills: 'Compétences',
      experiences: 'Expériences',
      education: 'Formation',
      projects: 'Projets',
      github: 'GitHub',
      contact: 'Contact',
      cv: 'CV',
    },
    hero: {
      eyebrow: 'APPRENTI INGÉNIEUR · ÉLECTRONIQUE & INFORMATIQUE',
      headline: 'Systèmes embarqués, électronique numérique et informatique.',
      subheadline:
        'Apprenti ingénieur en Électronique et Informatique (EI FISA) à Polytech Sorbonne, en alternance chez Aumovio Special Vehicles à Rambouillet. Ce site rassemble mon parcours, mes projets matériels et logiciels ainsi que mes dépôts GitHub.',
      ctaProjects: 'Explorer les projets',
      ctaCv: 'Télécharger le CV',
      ctaCvSoon: 'CV bientôt disponible',
      ctaContact: 'Me contacter',
      panelTitle: 'PROFIL INGÉNIEUR',
      panelSchoolLabel: 'École / Filière',
      panelDiplomaLabel: 'Diplôme',
      panelGraduationLabel: 'Horizon diplôme',
      panelRoleLabel: 'Statut',
      panelMobilityLabel: 'Localisation',
      panelGithubLabel: 'GitHub',
      panelGithubConnected: 'Connecté en direct',
      panelGithubPending: 'En préparation',
    },
    about: {
      index: '01',
      title: 'À propos',
      lead: 'Allier rigueur électronique, développement embarqué et sens pratique sur le terrain.',
      paragraphs: [
        'Actuellement apprenti ingénieur en Électronique et Informatique (EI FISA) à Polytech Sorbonne après un cycle préparatoire intégré parcours numérique à Polytech Paris-Saclay, j’évolue en entreprise chez Aumovio Special Vehicles à Rambouillet sur la Product Line Radios.',
        'Au quotidien, mes activités portent principalement sur la vérification logicielle sur bus CAN, les tests et reprogrammations sur banc matériel, le suivi produit (PAL, datasheets, claims clients) et la coordination technique en anglais avec les fournisseurs. En parallèle, je conçois et maintiens mon propre serveur Linux (Debian, Docker Compose, VPN), travaille sous environnement Void Linux et développe en C/C++, VHDL, RISC-V et Python.',
      ],
      interestsTitle: 'Engagements & Centres d’intérêt',
    },
    skills: {
      index: '04',
      title: 'Compétences',
      subtitle: 'Vue synthétique par domaine technique et langues parlées.',
    },
    experiences: {
      index: '02',
      title: 'Expériences',
      subtitle: 'Alternance, stages et missions techniques.',
      empty: 'Aucune expérience ajoutée pour le moment.',
      languagesLabel: 'Langages',
      techLabel: 'Technologies',
    },
    education: {
      index: '05',
      title: 'Formation',
      subtitle: 'Parcours académique et diplômes d’ingénierie.',
      empty: 'Aucune formation ajoutée pour le moment.',
    },
    projects: {
      index: '03',
      title: 'Projets',
      subtitle: 'Sélection de projets techniques, prototypes et mini-outils.',
      filterAll: 'Tous',
      filterContext: 'Contexte',
      filterTech: 'Langage / Techno',
      viewDetails: 'Voir la fiche',
      github: 'Code GitHub',
      demo: 'Tester l’outil',
      empty: 'Aucun projet ne correspond à ce filtre.',
      backToProjects: 'Retour aux projets',
      galleryTitle: 'Aperçus',
      detailsTitle: 'Détails du projet',
      contextLabel: 'Contexte',
      dateLabel: 'Période',
      languagesLabel: 'Langages',
      technologiesLabel: 'Technologies',
      linksLabel: 'Liens',
      sourceGithub: 'Synchronisé GitHub',
      ghMetaTitle: 'Métadonnées du dépôt',
      starsLabel: 'Étoiles',
      forksLabel: 'Forks',
      licenseLabel: 'Licence',
      updatedLabel: 'Dernière mise à jour',
      languageBreakdownLabel: 'Répartition des langages',
    },
    github: {
      index: '06',
      title: 'GitHub en direct',
      subtitle: 'Connexion interactive à mes dépôts publics et statistiques de langages.',
      notConfiguredTitle: 'Profil GitHub prêt à être connecté',
      notConfiguredText:
        'Renseigne ton nom d’utilisateur dans src/data/site.ts (githubUsername) : ta carte profil, tes langages et tes dépôts publics s’afficheront ici automatiquement.',
      loading: 'Synchronisation avec l’API GitHub…',
      error: 'Impossible de contacter l’API GitHub pour le moment.',
      emptyReposTitle: 'Dépôts publics à venir',
      emptyReposText:
        'Le profil GitHub est connecté. Dès qu’un dépôt public sera publié, il apparaîtra ici automatiquement avec ses langages et liens de test.',
      profileRepos: 'Dépôts publics',
      profileFollowers: 'Abonnés',
      visitProfile: 'Voir le profil GitHub',
      languagesTitle: 'Répartition des langages',
      updatedLabel: 'Mis à jour',
      demoLabel: 'Tester',
      codeLabel: 'Dépôt',
      noDescription: 'Aucune description renseignée sur GitHub.',
    },
    contact: {
      index: '07',
      title: 'Contact',
      subtitle: 'Ouvert aux échanges techniques, opportunités d’ingénierie et retours sur mes projets.',
      emailLabel: 'Email',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      copyEmail: 'Copier',
      copied: 'Copié !',
    },
    footer: {
      backToTop: 'Haut de page',
      switchLang: 'English',
    },
  },
  en: {
    metaTitle: `${siteConfig.name} — Engineering Portfolio`,
    metaDescription:
      'Personal portfolio of an engineering apprentice: work experience, technical projects, mini-tools, and live GitHub repositories.',
    nav: {
      about: 'About',
      skills: 'Skills',
      experiences: 'Experience',
      education: 'Education',
      projects: 'Projects',
      github: 'GitHub',
      contact: 'Contact',
      cv: 'CV',
    },
    hero: {
      eyebrow: 'ENGINEERING APPRENTICE · ELECTRONICS & COMPUTER SCIENCE',
      headline: 'Embedded systems, digital electronics, and software engineering.',
      subheadline:
        'Engineering apprentice in Electronics & Computer Science (EI FISA) at Polytech Sorbonne, working in industry at Aumovio Special Vehicles in Rambouillet. This portfolio brings together my background, hardware/software projects, and GitHub repositories.',
      ctaProjects: 'Explore projects',
      ctaCv: 'Download Resume',
      ctaCvSoon: 'Resume coming soon',
      ctaContact: 'Get in touch',
      panelTitle: 'ENGINEERING PROFILE',
      panelSchoolLabel: 'School / Track',
      panelDiplomaLabel: 'Degree',
      panelGraduationLabel: 'Graduation',
      panelRoleLabel: 'Status',
      panelMobilityLabel: 'Location',
      panelGithubLabel: 'GitHub',
      panelGithubConnected: 'Live API linked',
      panelGithubPending: 'Ready to link',
    },
    about: {
      index: '01',
      title: 'About',
      lead: 'Combining electronics rigor, embedded software development, and hands-on execution.',
      paragraphs: [
        'Currently an engineering apprentice in Electronics & Computer Science (EI FISA) at Polytech Sorbonne following the digital preparatory cycle at Polytech Paris-Saclay, I work at Aumovio Special Vehicles in Rambouillet on the Radios Product Line.',
        'My core day-to-day work focuses on CAN-bus software verification, hardware test bench handling and reprogramming, product follow-up (PAL, datasheets, customer claims), and technical coordination in English with suppliers. Outside work, I build and run my own Linux server (Debian, Docker Compose, VPN), work daily under Void Linux, and develop in C/C++, VHDL, RISC-V, and Python.',
      ],
      interestsTitle: 'Commitments & Interests',
    },
    skills: {
      index: '04',
      title: 'Skills',
      subtitle: 'Structured overview by technical domain and spoken languages.',
    },
    experiences: {
      index: '02',
      title: 'Experience',
      subtitle: 'Apprenticeship, internships, and technical roles.',
      empty: 'No experience entries added yet.',
      languagesLabel: 'Languages',
      techLabel: 'Technologies',
    },
    education: {
      index: '05',
      title: 'Education',
      subtitle: 'Academic background and engineering degrees.',
      empty: 'No education entries added yet.',
    },
    projects: {
      index: '03',
      title: 'Projects',
      subtitle: 'Selected technical projects, prototypes, and mini-tools.',
      filterAll: 'All',
      filterContext: 'Context',
      filterTech: 'Language / Tech',
      viewDetails: 'View details',
      github: 'GitHub Code',
      demo: 'Try tool',
      empty: 'No project matches the selected filter.',
      backToProjects: 'Back to projects',
      galleryTitle: 'Previews',
      detailsTitle: 'Project details',
      contextLabel: 'Context',
      dateLabel: 'Period',
      languagesLabel: 'Languages',
      technologiesLabel: 'Technologies',
      linksLabel: 'Links',
      sourceGithub: 'Synced from GitHub',
      ghMetaTitle: 'Repository metadata',
      starsLabel: 'Stars',
      forksLabel: 'Forks',
      licenseLabel: 'License',
      updatedLabel: 'Last updated',
      languageBreakdownLabel: 'Language breakdown',
    },
    github: {
      index: '06',
      title: 'Live GitHub',
      subtitle: 'Interactive connection to my public repositories and language statistics.',
      notConfiguredTitle: 'GitHub profile ready to connect',
      notConfiguredText:
        'Set your GitHub username in src/data/site.ts (githubUsername): your profile card, language stats, and public repositories will appear here automatically.',
      loading: 'Syncing with GitHub API…',
      error: 'Unable to reach the GitHub API right now.',
      emptyReposTitle: 'Public repositories coming soon',
      emptyReposText:
        'The GitHub profile is connected. As soon as a public repository is published, it will appear here automatically with its languages and demo links.',
      profileRepos: 'Public repos',
      profileFollowers: 'Followers',
      visitProfile: 'Visit GitHub profile',
      languagesTitle: 'Language breakdown',
      updatedLabel: 'Updated',
      demoLabel: 'Live',
      codeLabel: 'Repo',
      noDescription: 'No description provided on GitHub.',
    },
    contact: {
      index: '07',
      title: 'Contact',
      subtitle: 'Open to engineering opportunities, technical discussions, and project feedback.',
      emailLabel: 'Email',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      copyEmail: 'Copy',
      copied: 'Copied!',
    },
    footer: {
      backToTop: 'Back to top',
      switchLang: 'Français',
    },
  },
} as const;

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}` || '/';
}
