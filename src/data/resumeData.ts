export type Locale = 'en' | 'fr';

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface NarrativeChapter {
  id: string;
  index: string;
  title: string;
  period: string;
  subtitle: string;
  description: string;
  highlightMetric: string;
  highlightLabel: string;
  focusAreas: string[];
}

export type ExperienceTrack =
  | 'Research & Projects'
  | 'Space Leadership'
  | 'Training & Conferences';

export interface ExperienceItem {
  id: string;
  track: ExperienceTrack;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  technologies: string[];
  linkUrl?: string;
}

export type ProjectCategory = 'Research & Tools' | 'Training & Outreach';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  summary: string;
  details: string[];
  metrics: string[];
  stack: string[];
  imageUrl: string;
  imageAlt: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  domain: string;
  description: string;
  items: {
    name: string;
    years: string;
    context: string;
  }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  distinction: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface ProfessionalRole {
  role: string;
  company: string;
  location: string;
  period: string;
  achievements: string[];
  technologies: string[];
  portfolioUrl: string;
}

export interface ResumeData {
  name: string;
  role: string;
  location: string;
  availability: string;
  headline: string;
  lead: string;
  phone: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  heroImage: string;
  heroArtImage: string;
  metrics: ProofMetric[];
  chapters: NarrativeChapter[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  languages: LanguageItem[];
  professionalExperience: ProfessionalRole;
  education: EducationItem[];
}

export interface UiCopy {
  nav: {
    education: string;
    leadership: string;
    research: string;
    skills: string;
    experience: string;
    contact: string;
    cta: string;
  };
  controls: {
    themeLight: string;
    themeDark: string;
    switchToLight: string;
    switchToDark: string;
    languageLabel: string;
  };
  hero: {
    exploreCta: string;
    printCv: string;
  };
  educationSection: {
    kicker: string;
    heading: string;
    credentialLabel: string;
    researchLink: string;
  };
  timelineSection: {
    kicker: string;
    heading: string;
    trackLabels: Record<'All' | ExperienceTrack, string>;
    showDetails: string;
    hideDetails: string;
    focusLabel: string;
    conferenceRef: string;
  };
  worksSection: {
    kicker: string;
    heading: string;
    categoryLabels: Record<'All Work' | ProjectCategory, string>;
    inspect: string;
    contributionsLabel: string;
    focusLabel: string;
    closeModal: string;
    prevSlide: string;
    nextSlide: string;
    slideNavLabel: string;
  };
  skillsSection: {
    kicker: string;
    heading: string;
    helper: string;
    languagesLabel: string;
  };
  professionalSection: {
    kicker: string;
    heading: string;
    subtitle: string;
    portfolioCta: string;
    stackLabel: string;
  };
  contactSection: {
    kicker: string;
    heading: string;
    lead: string;
    emailLabel: string;
    phoneLabel: string;
    copy: string;
    copied: string;
    formName: string;
    formNamePlaceholder: string;
    formEmail: string;
    formEmailPlaceholder: string;
    formMessage: string;
    formMessagePlaceholder: string;
    formError: string;
    responseSla: string;
    send: string;
    sentTitle: string;
    sentLead: string;
    sendAnother: string;
  };
  footer: {
    editResume: string;
    printCv: string;
  };
  rail: {
    profile: string;
    education: string;
    leadership: string;
    research: string;
    skills: string;
    experience: string;
    contact: string;
  };
}

export const UI_COPY: Record<Locale, UiCopy> = {
  en: {
    nav: {
      education: 'Education',
      leadership: 'Leadership',
      research: 'Research',
      skills: 'Skills',
      experience: 'Experience',
      contact: 'Contact',
      cta: 'Get in Touch',
    },
    controls: {
      themeLight: 'Light',
      themeDark: 'Dark',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      languageLabel: 'Language',
    },
    hero: {
      exploreCta: 'Explore Journey',
      printCv: 'Print CV',
    },
    educationSection: {
      kicker: 'Education & Academic Foundation',
      heading: 'University of Antananarivo & scientific training.',
      credentialLabel: 'Credential',
      researchLink: 'Research & Roles',
    },
    timelineSection: {
      kicker: 'Research, Space Leadership & Training',
      heading: 'Astrophysics research, global space leadership, and technical training.',
      trackLabels: {
        All: 'All',
        'Research & Projects': 'Research & Projects',
        'Space Leadership': 'Space Leadership',
        'Training & Conferences': 'Training & Conferences',
      },
      showDetails: 'View Details',
      hideDetails: 'Hide Details',
      focusLabel: 'Focus:',
      conferenceRef: 'Conference Reference',
    },
    worksSection: {
      kicker: 'Research & Initiatives',
      heading: 'Astrophysical research, literature tools, and space outreach.',
      categoryLabels: {
        'All Work': 'All Work',
        'Research & Tools': 'Research & Tools',
        'Training & Outreach': 'Training & Outreach',
      },
      inspect: 'Inspect',
      contributionsLabel: 'Key Contributions & Scope',
      focusLabel: 'Focus:',
      closeModal: 'Close case study',
      prevSlide: 'Previous initiative',
      nextSlide: 'Next initiative',
      slideNavLabel: 'Initiative slides',
    },
    skillsSection: {
      kicker: 'Technical & Scientific Skills',
      heading: 'Astrophysics, scientific computing, and space outreach.',
      helper: 'Select any discipline row to inspect applied context across research and community leadership.',
      languagesLabel: 'Languages',
    },
    professionalSection: {
      kicker: 'Professional Experience',
      heading: 'Frontend & Mobile Engineering Practice.',
      subtitle: 'Selected software engineering background supporting scientific tool development.',
      portfolioCta: 'Navigate to Portfolio Website',
      stackLabel: 'Technologies:',
    },
    contactSection: {
      kicker: 'Contact',
      heading: 'Connect on astronomy, astrophysical data science & space initiatives.',
      lead: 'Reach out regarding astrophysical data science, astronomy education, or space science collaborations across Madagascar and Africa.',
      emailLabel: 'Direct Email',
      phoneLabel: 'Phone',
      copy: 'Copy',
      copied: 'Copied',
      formName: 'Name',
      formNamePlaceholder: 'Your name',
      formEmail: 'Email',
      formEmailPlaceholder: 'you@institution.org',
      formMessage: 'Message',
      formMessagePlaceholder: 'Share details about research collaboration, outreach, or inquiries...',
      formError: 'Please complete all fields before sending.',
      responseSla: 'Typical response within 24 hours.',
      send: 'Send Message',
      sentTitle: 'Inquiry drafted for',
      sentLead: 'Thank you,',
      sendAnother: 'Send Another Note',
    },
    footer: {
      editResume: 'Edit / Import Resume',
      printCv: 'Print CV',
    },
    rail: {
      profile: 'Profile',
      education: 'Education',
      leadership: 'Leadership',
      research: 'Research',
      skills: 'Skills',
      experience: 'Experience',
      contact: 'Contact',
    },
  },
  fr: {
    nav: {
      education: 'Formation',
      leadership: 'Leadership',
      research: 'Recherche',
      skills: 'Compétences',
      experience: 'Expérience',
      contact: 'Contact',
      cta: 'Me contacter',
    },
    controls: {
      themeLight: 'Clair',
      themeDark: 'Sombre',
      switchToLight: 'Passer en mode clair',
      switchToDark: 'Passer en mode sombre',
      languageLabel: 'Langue',
    },
    hero: {
      exploreCta: 'Découvrir le parcours',
      printCv: 'Imprimer le CV',
    },
    educationSection: {
      kicker: 'Formation & Socle Académique',
      heading: "Université d'Antananarivo & formation scientifique.",
      credentialLabel: 'Diplôme',
      researchLink: 'Recherche & Rôles',
    },
    timelineSection: {
      kicker: 'Recherche, Leadership Spatial & Formations',
      heading: 'Recherche en astrophysique, leadership spatial et formations techniques.',
      trackLabels: {
        All: 'Tout',
        'Research & Projects': 'Recherche & Projets',
        'Space Leadership': 'Leadership Spatial',
        'Training & Conferences': 'Formations & Conférences',
      },
      showDetails: 'Voir détails',
      hideDetails: 'Masquer',
      focusLabel: 'Axes :',
      conferenceRef: 'Référence conférence',
    },
    worksSection: {
      kicker: 'Recherche & Initiatives',
      heading: 'Recherche astrophysique, outils scientifiques et médiation spatiale.',
      categoryLabels: {
        'All Work': 'Tout voir',
        'Research & Tools': 'Recherche & Outils',
        'Training & Outreach': 'Formations & Médiation',
      },
      inspect: 'Consulter',
      contributionsLabel: 'Contributions clés & Périmètre',
      focusLabel: 'Axes :',
      closeModal: 'Fermer la fiche',
      prevSlide: 'Initiative précédente',
      nextSlide: 'Initiative suivante',
      slideNavLabel: 'Diapositives des initiatives',
    },
    skillsSection: {
      kicker: 'Compétences Techniques & Scientifiques',
      heading: 'Astrophysique, calcul scientifique et leadership communautaire.',
      helper: 'Sélectionnez une ligne pour consulter son contexte d’application en recherche et médiation.',
      languagesLabel: 'Langues',
    },
    professionalSection: {
      kicker: 'Expérience Professionnelle',
      heading: 'Développement Frontend & Mobile.',
      subtitle: 'Parcours en ingénierie logicielle au service des outils scientifiques et numériques.',
      portfolioCta: 'Visiter le site portfolio',
      stackLabel: 'Technologies :',
    },
    contactSection: {
      kicker: 'Contact',
      heading: 'Échanger autour de l’astronomie, de la science des données et du spatial.',
      lead: 'Contactez-moi pour des collaborations en astrophysique, des ateliers scientifiques ou des initiatives spatiales à Madagascar et en Afrique.',
      emailLabel: 'Email direct',
      phoneLabel: 'Téléphone',
      copy: 'Copier',
      copied: 'Copié',
      formName: 'Nom',
      formNamePlaceholder: 'Votre nom',
      formEmail: 'Email',
      formEmailPlaceholder: 'vous@institution.org',
      formMessage: 'Message',
      formMessagePlaceholder: 'Précisez votre demande, collaboration ou projet scientifique...',
      formError: 'Veuillez remplir tous les champs avant l’envoi.',
      responseSla: 'Réponse habituelle sous 24 heures.',
      send: 'Envoyer le message',
      sentTitle: 'Message préparé pour',
      sentLead: 'Merci,',
      sendAnother: 'Envoyer un autre message',
    },
    footer: {
      editResume: 'Modifier / Importer le CV',
      printCv: 'Imprimer le CV',
    },
    rail: {
      profile: 'Profil',
      education: 'Formation',
      leadership: 'Leadership',
      research: 'Recherche',
      skills: 'Compétences',
      experience: 'Expérience',
      contact: 'Contact',
    },
  },
};

export const RESUME_BY_LOCALE: Record<Locale, ResumeData> = {
  en: {
    name: 'Herman Randriamanantena',
    role: 'Astrophysics & Data Science Researcher · Space Science Outreach & Community Leader',
    location: 'Antananarivo, Madagascar',
    availability: 'SGAC NPOC · IAAC Ambassador · MASS Coordinator',
    headline: 'Astrophysics, data science, and space science outreach.',
    lead: "Physics graduate and Master's researcher in Astronomy and Astrophysics at the University of Antananarivo, specializing in astrophysical data science, large-scale literature discovery tools, and scientific software engineering. Proven track record in national and regional space science leadership as National Point of Contact for SGAC, Ambassador for IAAC, and Local Coordinator for MASS.",
    phone: '+261 32 81 876 79',
    email: 'randriaspace@gmail.com',
    githubUrl: 'https://github.com/randriaspace',
    linkedinUrl: 'https://www.linkedin.com/in/randriaspace/',
    heroImage: '/assets/aistudio/hero_section_org_7896118c.jpeg',
    heroArtImage: '/assets/aistudio/hero_section_art_7ca38a8d.jpeg',
    metrics: [
      {
        value: '2021–24',
        label: 'MSc Astronomy & Astrophysics',
        context: 'University of Antananarivo · Coursework & Research',
      },
      {
        value: '2015–19',
        label: 'BSc Physics & Applications',
        context: 'University of Antananarivo · Classical & Computational',
      },
      {
        value: 'SGAC / IAAC',
        label: 'National Representation',
        context: 'NPOC Madagascar & National Ambassador (2024–Present)',
      },
      {
        value: 'MASS / AfAS',
        label: 'Astronomical Community',
        context: 'Local Coordinator (2022–2025) & Active Member',
      },
    ],
    chapters: [
      {
        id: 'edu-msc',
        index: '01',
        title: 'Master of Science (MSc) Coursework in Astronomy and Astrophysics',
        period: '2021 — 2024',
        subtitle: 'University of Antananarivo · Antananarivo, Madagascar',
        description:
          "Completed graduate-level coursework in astrophysics, observational astronomy, data analysis, and computational methods. Master's Research Project focused on Data Science applications in astronomy, involving large-scale astronomical dataset processing, statistical modeling, and automated data pipelines.",
        highlightMetric: 'MSc',
        highlightLabel: 'Astronomy & Astrophysics · University of Antananarivo (2021–2024)',
        focusAreas: [
          'Observational Astronomy',
          'Astrophysical Data Science',
          'Statistical Modeling',
          'Automated Data Pipelines',
        ],
      },
      {
        id: 'edu-bsc',
        index: '02',
        title: 'Bachelor of Science (BSc) in Physics and Applications',
        period: '2015 — 2019',
        subtitle: 'University of Antananarivo · Antananarivo, Madagascar',
        description:
          'Comprehensive foundation in classical and modern physics, applied mathematics, statistical analysis, computational physics, and algorithmic problem-solving.',
        highlightMetric: 'BSc',
        highlightLabel: 'Physics and Applications · University of Antananarivo (2015–2019)',
        focusAreas: [
          'Classical & Modern Physics',
          'Applied Mathematics',
          'Statistical Analysis',
          'Computational Physics',
        ],
      },
      {
        id: 'edu-bac',
        index: '03',
        title: 'High School Diploma (Baccalauréat Série D) — Mention Bien',
        period: '2013',
        subtitle: 'Lycée Privé Saint Joseph Antsirabe · Antsirabe, Madagascar',
        description:
          'Graduated with honors (Mention Bien) with strong performance across sciences subjects: Physics, Chemistry, Mathematics, and Natural Sciences.',
        highlightMetric: '2013',
        highlightLabel: 'Baccalauréat Série D · Mention Bien · Antsirabe',
        focusAreas: ['Physics', 'Chemistry', 'Mathematics', 'Natural Sciences'],
      },
    ],
    experience: [
      {
        id: 'exp-astroxplore',
        track: 'Research & Projects',
        role: 'Creator, Lead Architect & Mobile Developer — AstroXplore',
        company: 'Mobile Research & Literature Discovery Platform for Astronomers',
        location: 'github.com/randriaspace',
        period: '2025 — Present',
        summary:
          'Designing and developing a native Android application (Kotlin, Jetpack Compose, Material 3) serving as a mobile-first academic collaboration and literature discovery platform for astronomers and astrophysics students (an offline-capable mobile alternative to Benty-Fields).',
        achievements: [
          'Integrating the NASA Astrophysics Data System (ADS) API to deliver personalized daily astrophysics paper feeds, bibliographic search, and citation exploration.',
          'Implementing offline-first local caching for reading papers without continuous internet connectivity, alongside research group management and synchronized Journal Club reading schedules.',
        ],
        technologies: ['NASA ADS API', 'Kotlin', 'Jetpack Compose', 'Material 3', 'Offline Caching'],
      },
      {
        id: 'exp-uoa-research',
        track: 'Research & Projects',
        role: "Master's Research Project in Astrophysical Data Science",
        company: 'Department of Physics (UoA-Astro), University of Antananarivo',
        location: 'Antananarivo, Madagascar',
        period: '2021 — 2024',
        summary:
          'Conducted data-driven astrophysical research applying data science methodologies, quantitative analysis, and computational scripting to process and interpret astronomical datasets.',
        achievements: [
          'Applied data science methodologies, statistical modeling, and automated data pipelines to large-scale astronomical datasets.',
          'Contributed to the UoA-Astro Journal Club academic seminar series.',
        ],
        technologies: ['Python', 'Statistical Modeling', 'Automated Data Pipelines', 'Quantitative Analysis'],
      },
      {
        id: 'exp-sgac',
        track: 'Space Leadership',
        role: 'National Point of Contact (NPOC) — Madagascar',
        company: 'Space Generation Advisory Council (SGAC)',
        location: 'spacegeneration.org',
        period: '2024 — Present',
        summary:
          'Representing Madagascar within the global SGAC network in support of the United Nations Programme on Space Applications.',
        achievements: [
          'Connecting Malagasy students and young professionals with international space policy initiatives, scholarships, working groups, and aerospace opportunities.',
        ],
        technologies: ['UN Programme on Space Applications', 'Space Policy', 'Scholarships & Working Groups'],
      },
      {
        id: 'exp-iaac',
        track: 'Space Leadership',
        role: 'National Ambassador — Madagascar',
        company: 'International Astronomy and Astrophysics Competition (IAAC)',
        location: 'iaac.space',
        period: '2024 — Present',
        summary:
          'Promoting international astronomy and astrophysics problem-solving competitions across high schools and universities in Madagascar.',
        achievements: [
          'Mentoring student participants, organizing preparation sessions, and tracking national participation and performance.',
        ],
        technologies: ['Student Mentorship', 'Preparation Sessions', 'National Outreach'],
      },
      {
        id: 'exp-mass',
        track: 'Space Leadership',
        role: 'Local Coordinator & Student Member',
        company: 'Malagasy Astronomical Society (MASS)',
        location: 'Antananarivo & National',
        period: 'Student Member: 2019 — Present · Coordinator: 2022 — 2025',
        summary:
          'Coordinated local astronomical observation nights, public outreach campaigns, and educational workshops across Madagascar.',
        achievements: [
          'Managed administrative logistics, institutional partnerships, and community engagement initiatives to foster astronomy awareness among youth and educators.',
        ],
        technologies: ['Observation Nights', 'Public Outreach', 'Educational Workshops'],
      },
      {
        id: 'exp-hack4dev',
        track: 'Space Leadership',
        role: 'Main Organizing Team Member — Data Science Regional Hackathon Madagascar',
        company: 'Hack4dev & AXIAN University',
        location: 'Antananarivo, Madagascar',
        period: 'April 2025',
        summary:
          'Co-organized the regional data science hackathon focused on applying data science and astronomical data techniques to real-world development challenges.',
        achievements: [
          'Managed event logistics, participant coordination, technical resources, and prize distribution.',
        ],
        technologies: ['Data Science', 'Astronomical Data Techniques', 'Event Coordination'],
      },
      {
        id: 'exp-edu-mg',
        track: 'Space Leadership',
        role: 'Science & Astronomy Educator',
        company: 'Education for Madagascar',
        location: 'Antananarivo, Madagascar',
        period: 'November 2025 — April 2026',
        summary:
          'Designed and delivered interactive workshops in physical sciences and astronomy for youth and school students.',
        achievements: [
          'Developed accessible educational materials to inspire scientific curiosity and STEM literacy.',
        ],
        technologies: ['Physical Sciences', 'Astronomy Workshops', 'STEM Literacy'],
      },
      {
        id: 'exp-afas',
        track: 'Space Leadership',
        role: 'Active Member',
        company: 'African Astronomical Society (AfAS)',
        location: 'Continental Network',
        period: 'Ongoing',
        summary:
          'Contributing to regional astronomical community initiatives, general assemblies, and academic seminar series (UoA-Astro Journal Club).',
        achievements: [
          'Participating in regional astronomical community initiatives, general assemblies, and academic seminars.',
        ],
        technologies: ['Regional Community Initiatives', 'General Assemblies', 'UoA-Astro Journal Club'],
      },
      {
        id: 'exp-durham',
        track: 'Training & Conferences',
        role: 'AGN Populations Across Continents and Cosmic Time',
        company: 'Participant · Durham University',
        location: 'United Kingdom',
        period: 'July 2024',
        summary:
          'International astronomy conference focusing on Active Galactic Nuclei (AGN) populations across continents and cosmic time.',
        achievements: [
          'Participated in conference sessions hosted by Durham University.',
        ],
        technologies: ['Active Galactic Nuclei', 'Extragalactic Astrophysics'],
        linkUrl: 'https://www.ncl.ac.uk/maths-physics/news/item/agn-populations-across-continents-and-cosmic-time/',
      },
      {
        id: 'exp-odc',
        track: 'Training & Conferences',
        role: 'Python & Machine Learning Bootcamp',
        company: 'Participant · Orange Digital Center',
        location: 'Antananarivo, Madagascar',
        period: 'August 2023',
        summary:
          'Hands-on training in Python scientific computing, data preprocessing, supervised/unsupervised machine learning algorithms, and predictive modeling.',
        achievements: [
          'Completed hands-on modules in Python scientific computing, data preprocessing, and predictive modeling.',
        ],
        technologies: ['Python Scientific Computing', 'Data Preprocessing', 'Supervised & Unsupervised ML'],
      },
      {
        id: 'exp-dara',
        track: 'Training & Conferences',
        role: 'Development in Africa with Radio Astronomy (DARA) Project — Basic Training (4th Cohort)',
        company: 'Trainee · DARA Project',
        location: 'Madagascar and Ghana',
        period: '2022',
        summary:
          'Completed intensive training in radio astronomy fundamentals, interferometry, observational techniques, and astrophysical data reduction.',
        achievements: [
          'Trained in radio astronomy fundamentals, interferometry, observational techniques, and astrophysical data reduction.',
        ],
        technologies: ['Radio Astronomy', 'Interferometry', 'Astrophysical Data Reduction'],
      },
    ],
    projects: [
      {
        id: 'proj-astroxplore',
        title: 'AstroXplore — Mobile Research & Literature Discovery Platform',
        category: 'Research & Tools',
        year: '2025 — Present',
        client: 'Creator, Lead Architect & Mobile Developer',
        summary:
          'Native Android application serving as a mobile-first academic collaboration and literature discovery platform for astronomers and astrophysics students (an offline-capable mobile alternative to Benty-Fields).',
        details: [
          'Integrating the NASA Astrophysics Data System (ADS) API to deliver personalized daily astrophysics paper feeds, bibliographic search, and citation exploration.',
          'Implementing offline-first local caching for reading papers without continuous internet connectivity.',
          'Building research group management and synchronized Journal Club reading schedules using Kotlin, Jetpack Compose, and Material 3.',
        ],
        metrics: ['NASA ADS API', 'Offline-First Caching', 'Journal Club Schedules'],
        stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'NASA ADS API'],
        imageUrl: '/src/assets/images/project_motion_engine_1796891589074.jpg',
        imageAlt: 'Minimalist frosted glass and brushed steel kinetic fins with subtle cobalt refraction',
      },
      {
        id: 'proj-masters-research',
        title: "Master's Research Project in Astrophysical Data Science",
        category: 'Research & Tools',
        year: '2021 — 2024',
        client: 'Department of Physics (UoA-Astro) · University of Antananarivo',
        summary:
          'Data-driven astrophysical research applying data science methodologies, quantitative analysis, and computational scripting to process and interpret astronomical datasets.',
        details: [
          'Large-scale astronomical dataset processing, statistical modeling, and automated data pipelines.',
          'Complemented by DARA Basic Training (4th Cohort, Madagascar & Ghana) in radio astronomy fundamentals, interferometry, and astrophysical data reduction.',
          'International conference participation: AGN Populations Across Continents and Cosmic Time at Durham University (July 2024).',
        ],
        metrics: ['UoA-Astro', 'DARA Cohort 4', 'Durham AGN 2024'],
        stack: ['Python (NumPy, Pandas, Scikit-learn)', 'Statistical Data Analysis', 'SQL / PostgreSQL'],
        imageUrl: '/src/assets/images/project_design_system_1796891587214.jpg',
        imageAlt: 'Overhead studio view of typographic grid cards and structured analytical sheets',
      },
      {
        id: 'proj-rdv-astro',
        title: 'RDV Astro — Le Rendez-Vous Des Astrophiles (2nd–4th Editions)',
        category: 'Training & Outreach',
        year: '2nd — 4th Editions',
        client: 'Main Organizer Team · Malagasy Astronomy & Space Science',
        summary:
          'National Malagasy astronomy quiz competition and public outreach series promoting space science, scientific literacy, and astronomy curiosity across Madagascar.',
        details: [
          'Served on the Main Organizer Team from the 2nd through the 4th edition of Le Rendez-Vous Des Astrophiles (RDV Astro), driving event coordination, quiz formatting, and participant engagement.',
          'Designed interactive Malagasy Astro Quiz games covering observational astronomy, solar system exploration, and astrophysics fundamentals for students, clubs, and the general public.',
          'Connected local astronomy enthusiasts and school communities with MASS outreach programs and international astronomy popularization frameworks (featured in IAU Office for Astronomy Outreach / IAU GA 2024 community initiatives).',
        ],
        metrics: ['2nd–4th Editions', 'Malagasy Astro Quiz', 'MASS · IAU OAO'],
        stack: ['Astronomy Quiz Games', 'Space Science Outreach', 'Event Organization', 'Public Engagement'],
        imageUrl: '/src/assets/images/project_cloud_platform_1796891585816.jpg',
        imageAlt: 'Isometric architectural visualization of structured scientific layers',
      },
    ],
    skills: [
      {
        id: 'skill-datascience',
        domain: 'Scientific Computing & Data Science',
        description: 'Quantitative analysis, machine learning, and astronomical data tooling.',
        items: [
          { name: 'Python (NumPy, Pandas, Scikit-learn)', years: 'Research', context: 'Scientific computing & predictive modeling' },
          { name: 'Statistical Data Analysis & Data Science', years: 'MSc', context: 'Large-scale dataset processing & pipelines' },
          { name: 'Radio Astronomy Data Reduction (DARA)', years: '2022', context: 'Interferometry & observational techniques' },
          { name: 'NASA ADS API Integration & SQL / PostgreSQL', years: 'AstroXplore', context: 'Bibliographic feeds & structured data' },
        ],
      },
      {
        id: 'skill-astro-tools',
        domain: 'Astronomy & Simulation Tools',
        description: 'Astrophysical simulation analysis, radio calibration, and astronomical imaging.',
        items: [
          { name: 'CAESAR & Pygadgetreader', years: 'Simulations', context: 'Cosmological snapshot reading & galaxy/halo catalogs' },
          { name: 'yt-project & Jupyter Notebook', years: 'Analysis', context: 'Volumetric astrophysical visualization & interactive workflows' },
          { name: 'CASA & SAOImage DS9', years: 'Radio / FITS', context: 'Radio interferometry calibration & astronomical FITS inspection' },
          { name: 'Astropy & NumPy', years: 'Python', context: 'Astronomical coordinates, units & numerical array computing' },
        ],
      },
      {
        id: 'skill-leadership',
        domain: 'Academic & Community Leadership',
        description: 'National representation, youth mentorship, and scientific event organization.',
        items: [
          { name: 'Scientific Outreach & Public Speaking', years: 'MASS / AfAS', context: 'Observation nights & journal clubs' },
          { name: 'STEM Curriculum & Workshop Design', years: 'EduMG / IAAC', context: 'Interactive youth astronomy workshops' },
          { name: 'Hackathon & Conference Organization', years: 'Hack4dev', context: 'Regional Data Science Hackathon Madagascar' },
          { name: 'International Youth Network Coordination', years: 'SGAC NPOC', context: 'UN Programme on Space Applications' },
        ],
      },
    ],
    languages: [
      { name: 'Malagasy', proficiency: 'Native' },
      { name: 'French', proficiency: 'Fluent' },
      { name: 'English', proficiency: 'Fluent' },
    ],
    professionalExperience: {
      role: 'Frontend & Mobile Developer',
      company: 'SNOVIBOX SARL',
      location: 'Antananarivo, Madagascar',
      period: 'May 2021 – Present',
      achievements: [
        'Engineered and deployed over 30 custom web platforms, corporate portals, and e-commerce applications using modern frontend technologies, WordPress, PHP, JavaScript, HTML5, and CSS3.',
        'Built over 5 native Android applications using Kotlin, Jetpack Compose, and Flutter, integrating REST APIs, PostgreSQL, Supabase, and Firebase.',
        'Led end-to-end UI/UX design (Figma wireframing, responsive design systems) and performance optimization.',
      ],
      technologies: [
        'WordPress',
        'PHP',
        'JavaScript',
        'HTML5 & CSS3',
        'Kotlin',
        'Jetpack Compose',
        'Flutter',
        'PostgreSQL',
        'Supabase',
        'Firebase',
        'Figma',
      ],
      portfolioUrl: 'https://h33.dev/portfolio',
    },
    education: [
      {
        id: 'edu-msc',
        degree: 'Master of Science (MSc) Coursework in Astronomy and Astrophysics',
        institution: 'University of Antananarivo',
        location: 'Antananarivo, Madagascar',
        period: '2021 — 2024',
        distinction:
          "Completed graduate-level coursework in astrophysics, observational astronomy, data analysis, and computational methods. Master's Research Project focused on Data Science applications in astronomy.",
      },
      {
        id: 'edu-bsc',
        degree: 'Bachelor of Science (BSc) in Physics and Applications',
        institution: 'University of Antananarivo',
        location: 'Antananarivo, Madagascar',
        period: '2015 — 2019',
        distinction:
          'Comprehensive foundation in classical and modern physics, applied mathematics, statistical analysis, computational physics, and algorithmic problem-solving.',
      },
      {
        id: 'edu-bac',
        degree: 'High School Diploma (Baccalauréat Série D) — Mention Bien',
        institution: 'Lycée Privé Saint Joseph Antsirabe',
        location: 'Antsirabe, Madagascar',
        period: '2013',
        distinction: 'Graduated with honors (Mention Bien) · Physics, Chemistry, Maths, Natural Sciences.',
      },
    ],
  },
  fr: {
    name: 'Herman Randriamanantena',
    role: 'Chercheur en Astrophysique & Science des Données · Leader Médiation Spatiale',
    location: 'Antananarivo, Madagascar',
    availability: 'SGAC NPOC · Ambassadeur IAAC · Coordinateur MASS',
    headline: 'Astrophysique, science des données et médiation spatiale.',
    lead: "Diplômé en physique et chercheur en Master d'Astronomie et d'Astrophysique à l'Université d'Antananarivo, spécialisé en science des données astrophysiques, outils de découverte bibliographique et génie logiciel scientifique. Engagé dans le leadership spatial national et régional en tant que Point de Contact National SGAC, Ambassadeur IAAC et Coordinateur local MASS.",
    phone: '+261 32 81 876 79',
    email: 'randriaspace@gmail.com',
    githubUrl: 'https://github.com/randriaspace',
    linkedinUrl: 'https://www.linkedin.com/in/randriaspace/',
    heroImage: '/assets/aistudio/hero_section_org_7896118c.jpeg',
    heroArtImage: '/assets/aistudio/hero_section_art_7ca38a8d.jpeg',
    metrics: [
      {
        value: '2021–24',
        label: 'Master Astronomie & Astrophysique',
        context: "Université d'Antananarivo · Cours & Recherche",
      },
      {
        value: '2015–19',
        label: 'Licence Physique & Applications',
        context: "Université d'Antananarivo · Physique & Calcul",
      },
      {
        value: 'SGAC / IAAC',
        label: 'Représentation Nationale',
        context: 'NPOC Madagascar & Ambassadeur National (2024–Présent)',
      },
      {
        value: 'MASS / AfAS',
        label: 'Communauté Astronomique',
        context: 'Coordinateur local (2022–2025) & Membre actif',
      },
    ],
    chapters: [
      {
        id: 'edu-msc',
        index: '01',
        title: "Master of Science (MSc) en Astronomie et Astrophysique",
        period: '2021 — 2024',
        subtitle: "Université d'Antananarivo · Antananarivo, Madagascar",
        description:
          "Validation du cursus de Master en astrophysique, astronomie observationnelle, analyse de données et méthodes computationnelles. Projet de recherche de Master axé sur les applications de la science des données en astronomie : traitement de grands jeux de données, modélisation statistique et pipelines automatisés.",
        highlightMetric: 'Master',
        highlightLabel: "Astronomie & Astrophysique · Université d'Antananarivo (2021–2024)",
        focusAreas: [
          'Astronomie Observationnelle',
          'Science des Données Astrophysiques',
          'Modélisation Statistique',
          'Pipelines Automatisés',
        ],
      },
      {
        id: 'edu-bsc',
        index: '02',
        title: 'Licence (BSc) en Physique et Applications',
        period: '2015 — 2019',
        subtitle: "Université d'Antananarivo · Antananarivo, Madagascar",
        description:
          'Formation approfondie en physique classique et moderne, mathématiques appliquées, analyse statistique, physique computationnelle et résolution algorithmique de problèmes.',
        highlightMetric: 'Licence',
        highlightLabel: "Physique et Applications · Université d'Antananarivo (2015–2019)",
        focusAreas: [
          'Physique Classique & Moderne',
          'Mathématiques Appliquées',
          'Analyse Statistique',
          'Physique Computationnelle',
        ],
      },
      {
        id: 'edu-bac',
        index: '03',
        title: 'Baccalauréat Série D — Mention Bien',
        period: '2013',
        subtitle: 'Lycée Privé Saint Joseph Antsirabe · Antsirabe, Madagascar',
        description:
          'Obtenu avec mention Bien avec d’excellents résultats dans les matières scientifiques : Physique, Chimie, Mathématiques et Sciences Naturelles.',
        highlightMetric: '2013',
        highlightLabel: 'Baccalauréat Série D · Mention Bien · Antsirabe',
        focusAreas: ['Physique', 'Chimie', 'Mathématiques', 'Sciences Naturelles'],
      },
    ],
    experience: [
      {
        id: 'exp-astroxplore',
        track: 'Research & Projects',
        role: 'Créateur, Architecte Principal & Développeur Mobile — AstroXplore',
        company: 'Plateforme mobile de recherche et de découverte bibliographique pour astronomes',
        location: 'github.com/randriaspace',
        period: '2025 — Présent',
        summary:
          "Conception et développement d'une application Android native (Kotlin, Jetpack Compose, Material 3) dédiée à la collaboration académique et à la veille scientifique en astrophysique (alternative mobile hors-ligne à Benty-Fields).",
        achievements: [
          "Intégration de l'API NASA Astrophysics Data System (ADS) pour fournir des flux quotidiens personnalisés d'articles, la recherche bibliographique et l'exploration de citations.",
          "Mise en place d'un cache local hors-ligne pour consulter les articles sans connexion continue, avec gestion de groupes de recherche et plannings synchronisés de Journal Club.",
        ],
        technologies: ['API NASA ADS', 'Kotlin', 'Jetpack Compose', 'Material 3', 'Cache Hors-Ligne'],
      },
      {
        id: 'exp-uoa-research',
        track: 'Research & Projects',
        role: 'Projet de Recherche de Master en Science des Données Astrophysiques',
        company: "Département de Physique (UoA-Astro), Université d'Antananarivo",
        location: 'Antananarivo, Madagascar',
        period: '2021 — 2024',
        summary:
          "Conduite de recherches astrophysiques orientées données en appliquant les méthodologies de science des données, l'analyse quantitative et le scripting computationnel sur de vastes jeux de données astronomiques.",
        achievements: [
          'Traitement de grands catalogues astronomiques via modélisation statistique et pipelines automatisés.',
          'Contribution régulière aux séminaires académiques du Journal Club UoA-Astro.',
        ],
        technologies: ['Python', 'Modélisation Statistique', 'Pipelines Automatisés', 'Analyse Quantitative'],
      },
      {
        id: 'exp-sgac',
        track: 'Space Leadership',
        role: 'Point de Contact National (NPOC) — Madagascar',
        company: 'Space Generation Advisory Council (SGAC)',
        location: 'spacegeneration.org',
        period: '2024 — Présent',
        summary:
          'Représentation de Madagascar au sein du réseau mondial SGAC en soutien au Programme des Nations Unies pour les applications spatiales.',
        achievements: [
          'Mise en relation des étudiants et jeunes professionnels malgaches avec les initiatives de politique spatiale, bourses, groupes de travail et opportunités aérospatiales internationales.',
        ],
        technologies: ['Programme Spatial ONU', 'Politique Spatiale', 'Bourses & Groupes de Travail'],
      },
      {
        id: 'exp-iaac',
        track: 'Space Leadership',
        role: 'Ambassadeur National — Madagascar',
        company: 'International Astronomy and Astrophysics Competition (IAAC)',
        location: 'iaac.space',
        period: '2024 — Présent',
        summary:
          "Promotion de la compétition internationale d'astronomie et d'astrophysique auprès des lycées et universités de Madagascar.",
        achievements: [
          'Mentorat des participants, organisation de séances de préparation et suivi de la participation et des résultats nationaux.',
        ],
        technologies: ['Mentorat Étudiant', 'Séances de Préparation', 'Rayonnement National'],
      },
      {
        id: 'exp-mass',
        track: 'Space Leadership',
        role: 'Coordinateur Local & Membre Étudiant',
        company: 'Malagasy Astronomical Society (MASS)',
        location: 'Antananarivo & National',
        period: 'Membre : 2019 — Présent · Coordinateur : 2022 — 2025',
        summary:
          "Coordination de soirées d'observation astronomique, campagnes de vulgarisation et ateliers éducatifs à travers Madagascar.",
        achievements: [
          "Gestion logistique, partenariats institutionnels et initiatives communautaires pour sensibiliser les jeunes et les enseignants à l'astronomie.",
        ],
        technologies: ["Soirées d'Observation", 'Médiation Scientifique', 'Ateliers Éducatifs'],
      },
      {
        id: 'exp-hack4dev',
        track: 'Space Leadership',
        role: "Membre de l'Équipe Organisatrice — Data Science Regional Hackathon Madagascar",
        company: 'Hack4dev & AXIAN University',
        location: 'Antananarivo, Madagascar',
        period: 'Avril 2025',
        summary:
          "Co-organisation du hackathon régional dédié à l'application de la science des données et des techniques astronomiques aux enjeux de développement.",
        achievements: [
          'Gestion logistique, coordination des participants, ressources techniques et remise des prix.',
        ],
        technologies: ['Science des Données', 'Données Astronomiques', 'Organisation Événementielle'],
      },
      {
        id: 'exp-edu-mg',
        track: 'Space Leadership',
        role: 'Éducateur en Sciences & Astronomie',
        company: 'Education for Madagascar',
        location: 'Antananarivo, Madagascar',
        period: 'Novembre 2025 — Avril 2026',
        summary:
          "Conception et animation d'ateliers interactifs en sciences physiques et astronomie pour les jeunes et les scolaires.",
        achievements: [
          'Création de supports pédagogiques accessibles pour stimuler la curiosité scientifique et la culture STEM.',
        ],
        technologies: ['Sciences Physiques', "Ateliers d'Astronomie", 'Culture STEM'],
      },
      {
        id: 'exp-afas',
        track: 'Space Leadership',
        role: 'Membre Actif',
        company: 'African Astronomical Society (AfAS)',
        location: 'Réseau Continental',
        period: 'En cours',
        summary:
          "Contribution aux initiatives communautaires régionales en astronomie, aux assemblées générales et aux séminaires académiques (UoA-Astro Journal Club).",
        achievements: [
          'Participation aux initiatives régionales, assemblées générales et séminaires de recherche.',
        ],
        technologies: ['Initiatives Régionales', 'Assemblées Générales', 'Journal Club UoA-Astro'],
      },
      {
        id: 'exp-durham',
        track: 'Training & Conferences',
        role: 'AGN Populations Across Continents and Cosmic Time',
        company: 'Participant · Durham University',
        location: 'Royaume-Uni',
        period: 'Juillet 2024',
        summary:
          'Conférence internationale en astrophysique consacrée aux populations de noyaux actifs de galaxies (AGN) à travers les continents et les âges cosmiques.',
        achievements: [
          'Participation aux sessions scientifiques organisées par Durham University.',
        ],
        technologies: ['Noyaux Actifs de Galaxies (AGN)', 'Astrophysique Extragalactique'],
        linkUrl: 'https://www.ncl.ac.uk/maths-physics/news/item/agn-populations-across-continents-and-cosmic-time/',
      },
      {
        id: 'exp-odc',
        track: 'Training & Conferences',
        role: 'Bootcamp Python & Machine Learning',
        company: 'Participant · Orange Digital Center',
        location: 'Antananarivo, Madagascar',
        period: 'Août 2023',
        summary:
          'Formation pratique au calcul scientifique en Python, prétraitement des données, apprentissage supervisé/non supervisé et modélisation prédictive.',
        achievements: [
          'Réalisation de modules pratiques en calcul scientifique Python, prétraitement et modélisation prédictive.',
        ],
        technologies: ['Python Scientifique', 'Prétraitement de Données', 'Machine Learning'],
      },
      {
        id: 'exp-dara',
        track: 'Training & Conferences',
        role: 'Formation Radioastronomie DARA (4e Cohorte)',
        company: 'Stagiaire · Development in Africa with Radio Astronomy (DARA)',
        location: 'Madagascar et Ghana',
        period: '2022',
        summary:
          'Formation intensive aux fondamentaux de la radioastronomie, interférométrie, techniques d’observation et réduction de données astrophysiques.',
        achievements: [
          'Maîtrise des bases de l’interférométrie radio, des observations et de la réduction de données astrophysiques.',
        ],
        technologies: ['Radioastronomie', 'Interférométrie', 'Réduction de Données'],
      },
    ],
    projects: [
      {
        id: 'proj-astroxplore',
        title: 'AstroXplore — Plateforme Mobile de Recherche & Veille Scientifique',
        category: 'Research & Tools',
        year: '2025 — Présent',
        client: 'Créateur, Architecte Principal & Développeur Mobile',
        summary:
          "Application Android native de collaboration académique et de découverte bibliographique pour astronomes et étudiants en astrophysique (alternative mobile hors-ligne à Benty-Fields).",
        details: [
          "Intégration de l'API NASA Astrophysics Data System (ADS) pour les flux quotidiens d'articles, la recherche bibliographique et l'exploration de citations.",
          "Cache local hors-ligne pour lire les publications scientifiques sans connexion internet permanente.",
          'Gestion de groupes de recherche et plannings synchronisés de Journal Club avec Kotlin, Jetpack Compose et Material 3.',
        ],
        metrics: ['API NASA ADS', 'Cache Hors-Ligne', 'Plannings Journal Club'],
        stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'API NASA ADS'],
        imageUrl: '/src/assets/images/project_motion_engine_1796891589074.jpg',
        imageAlt: 'Sculpture cinétique minimaliste en verre dépoli et acier brossé avec reflets bleu cobalt',
      },
      {
        id: 'proj-masters-research',
        title: 'Recherche de Master en Science des Données Astrophysiques',
        category: 'Research & Tools',
        year: '2021 — 2024',
        client: "Département de Physique (UoA-Astro) · Université d'Antananarivo",
        summary:
          "Recherche astrophysique appliquant la science des données, l'analyse quantitative et le calcul scientifique pour traiter et interpréter de grands jeux de données astronomiques.",
        details: [
          'Traitement de grands catalogues astronomiques, modélisation statistique et pipelines automatisés.',
          'Complété par la formation DARA (4e Cohorte, Madagascar & Ghana) en radioastronomie, interférométrie et réduction de données.',
          'Participation à la conférence internationale AGN Populations Across Continents and Cosmic Time à Durham University (juillet 2024).',
        ],
        metrics: ['UoA-Astro', 'Cohorte DARA 4', 'Durham AGN 2024'],
        stack: ['Python (NumPy, Pandas, Scikit-learn)', 'Analyse Statistique', 'SQL / PostgreSQL'],
        imageUrl: '/src/assets/images/project_design_system_1796891587214.jpg',
        imageAlt: 'Vue studio de fiches typographiques et grilles analytiques structurées',
      },
      {
        id: 'proj-rdv-astro',
        title: 'RDV Astro — Le Rendez-Vous Des Astrophiles (2e–4e Éditions)',
        category: 'Training & Outreach',
        year: '2e — 4e Éditions',
        client: 'Équipe Organisatrice Principale · Médiation Astronomique Madagascar',
        summary:
          "Concours national malgache de quiz d'astronomie visant à promouvoir les sciences spatiales, l'astronomie et la culture scientifique auprès des jeunes et du grand public.",
        details: [
          "Membre de l'équipe organisatrice principale de la 2e à la 4e édition du Rendez-Vous Des Astrophiles (RDV Astro) : pilotage logistique, conception du format et coordination des épreuves.",
          "Élaboration de jeux-quiz malgaches en astronomie couvrant l'observation du ciel, le système solaire et les bases de l'astrophysique pour les lycéens, étudiants et passionnés.",
          "Mise en réseau des clubs d'astronomie et du grand public autour de la vulgarisation scientifique avec MASS (initiative portée dans le cadre des actions de médiation IAU OAO / Assemblée Générale UAI 2024).",
        ],
        metrics: ['2e–4e Éditions', 'Astro Quiz Malgache', 'MASS · UAI OAO'],
        stack: ["Quiz d'Astronomie", 'Médiation Spatiale', 'Organisation Événementielle', 'Culture STEM'],
        imageUrl: '/src/assets/images/project_cloud_platform_1796891585816.jpg',
        imageAlt: 'Visualisation architecturale isométrique de strates scientifiques modulaires',
      },
    ],
    skills: [
      {
        id: 'skill-datascience',
        domain: 'Calcul Scientifique & Science des Données',
        description: 'Analyse quantitative, apprentissage automatique et données astronomiques.',
        items: [
          { name: 'Python (NumPy, Pandas, Scikit-learn)', years: 'Recherche', context: 'Calcul scientifique & modélisation prédictive' },
          { name: 'Analyse Statistique & Science des Données', years: 'Master', context: 'Traitement de grands catalogues & pipelines' },
          { name: 'Réduction de Données Radio (DARA)', years: '2022', context: 'Interférométrie & techniques observationnelles' },
          { name: 'API NASA ADS & SQL / PostgreSQL', years: 'AstroXplore', context: 'Flux bibliographiques & données structurées' },
        ],
      },
      {
        id: 'skill-astro-tools',
        domain: 'Outils Astronomiques & Simulations',
        description: 'Analyse de simulations astrophysiques, calibration radio et imagerie FITS.',
        items: [
          { name: 'CAESAR & Pygadgetreader', years: 'Simulations', context: 'Lecture de snapshots cosmologiques & extraction de halos' },
          { name: 'yt-project & Jupyter Notebook', years: 'Analyse', context: 'Visualisation volumétrique & carnets scientifiques interactifs' },
          { name: 'CASA & SAOImage DS9', years: 'Radio / FITS', context: 'Calibration radio-interférométrique & imagerie FITS' },
          { name: 'Astropy & NumPy', years: 'Python', context: 'Coordonnées astronomiques, unités & calcul matriciel' },
        ],
      },
      {
        id: 'skill-leadership',
        domain: 'Leadership Académique & Communautaire',
        description: 'Représentation nationale, mentorat jeunesse et organisation scientifique.',
        items: [
          { name: 'Médiation Scientifique & Prise de Parole', years: 'MASS / AfAS', context: "Soirées d'observation & journal clubs" },
          { name: 'Programmes STEM & Conception d’Ateliers', years: 'EduMG / IAAC', context: 'Ateliers astronomie pour les jeunes' },
          { name: 'Organisation de Hackathons & Conférences', years: 'Hack4dev', context: 'Data Science Regional Hackathon Madagascar' },
          { name: 'Coordination de Réseaux Internationaux', years: 'SGAC NPOC', context: 'Programme spatial des Nations Unies' },
        ],
      },
    ],
    languages: [
      { name: 'Malgache', proficiency: 'Langue maternelle' },
      { name: 'Français', proficiency: 'Courant' },
      { name: 'Anglais', proficiency: 'Courant' },
    ],
    professionalExperience: {
      role: 'Frontend & Mobile Developer',
      company: 'SNOVIBOX SARL',
      location: 'Antananarivo, Madagascar',
      period: 'Mai 2021 – Présent',
      achievements: [
        "Conception et déploiement de plus de 30 plateformes web sur mesure, portails d'entreprise et applications e-commerce avec les technologies frontend modernes, WordPress, PHP, JavaScript, HTML5 et CSS3.",
        "Développement de plus de 5 applications Android natives avec Kotlin, Jetpack Compose et Flutter, incluant l'intégration d'API REST, PostgreSQL, Supabase et Firebase.",
        'Pilotage complet du design UI/UX (maquettes Figma, design systems responsives) et optimisation des performances.',
      ],
      technologies: [
        'WordPress',
        'PHP',
        'JavaScript',
        'HTML5 & CSS3',
        'Kotlin',
        'Jetpack Compose',
        'Flutter',
        'PostgreSQL',
        'Supabase',
        'Firebase',
        'Figma',
      ],
      portfolioUrl: 'https://h33.dev/portfolio',
    },
    education: [
      {
        id: 'edu-msc',
        degree: 'Master of Science (MSc) en Astronomie et Astrophysique',
        institution: "Université d'Antananarivo",
        location: 'Antananarivo, Madagascar',
        period: '2021 — 2024',
        distinction:
          "Cours de Master en astrophysique, astronomie observationnelle, analyse de données et méthodes computationnelles. Projet de recherche axé sur la science des données en astronomie.",
      },
      {
        id: 'edu-bsc',
        degree: 'Licence (BSc) en Physique et Applications',
        institution: "Université d'Antananarivo",
        location: 'Antananarivo, Madagascar',
        period: '2015 — 2019',
        distinction:
          'Socle complet en physique classique et moderne, mathématiques appliquées, analyse statistique, physique computationnelle et algorithmique.',
      },
      {
        id: 'edu-bac',
        degree: 'Baccalauréat Série D — Mention Bien',
        institution: 'Lycée Privé Saint Joseph Antsirabe',
        location: 'Antsirabe, Madagascar',
        period: '2013',
        distinction: 'Obtenu avec Mention Bien · Physique, Chimie, Mathématiques, Sciences Naturelles.',
      },
    ],
  },
};

export const DEFAULT_RESUME_DATA: ResumeData = RESUME_BY_LOCALE.en;

/**
 * Deterministic client-side parser that converts pasted resume text (from Google Docs,
 * Notion, Word, or plain text) into structured ResumeData while preserving visual layout.
 */
export function parseRawResumeText(rawText: string, current: ResumeData): ResumeData {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) return current;

  const updated: ResumeData = structuredClone(current);

  const emailMatch = rawText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) {
    updated.email = emailMatch[0];
  }

  if (lines[0] && lines[0].length <= 64 && !lines[0].includes('@')) {
    updated.name = lines[0];
  }

  if (lines[1] && lines[1].length <= 120 && !lines[1].includes('@')) {
    updated.role = lines[1];
  }

  const sectionKeywords = [
    { key: 'summary', regex: /^(academic profile|summary|about|profile|overview|objective)\b/i },
    { key: 'experience', regex: /^(professional experience|experience|work experience|employment|career)\b/i },
    { key: 'projects', regex: /^(research & projects|projects|selected works|portfolio)\b/i },
    { key: 'skills', regex: /^(technical & scientific skills|skills|technologies|capabilities|stack)\b/i },
    { key: 'education', regex: /^(education|academic|degrees)\b/i },
  ] as const;

  const buckets: Record<string, string[]> = {
    intro: [],
    summary: [],
    experience: [],
    projects: [],
    skills: [],
    education: [],
  };

  let activeBucket = 'intro';
  for (let i = 2; i < lines.length; i++) {
    const line = lines[i];
    const cleanHeader = line.replace(/[:\-_]+$/, '').trim();
    const matched = sectionKeywords.find((s) => s.regex.test(cleanHeader) && cleanHeader.length <= 44);
    if (matched) {
      activeBucket = matched.key;
      continue;
    }
    buckets[activeBucket].push(line);
  }

  if (buckets.summary.length > 0) {
    updated.lead = buckets.summary.join(' ');
  } else if (buckets.intro.length > 0) {
    const proseLines = buckets.intro.filter((l) => l.length > 35 && !l.includes('@'));
    if (proseLines.length > 0) {
      updated.lead = proseLines.join(' ');
    }
  }

  if (buckets.experience.length > 0) {
    const dateRegex = /(20\d{2}|19\d{2})\s*[–—\-to]+\s*(20\d{2}|present|current|now)/i;
    const parsedExp: ExperienceItem[] = [];
    let currentExp: ExperienceItem | null = null;

    for (const line of buckets.experience) {
      const isBullet = /^[•\-*▪]/.test(line);
      const hasDate = dateRegex.test(line);

      if (!isBullet && (hasDate || line.includes('|') || line.includes('—') || line.includes(' at '))) {
        if (currentExp) parsedExp.push(currentExp);
        const dateMatch = line.match(dateRegex);
        const period = dateMatch ? dateMatch[0] : 'Recent';
        const titlePart = line.replace(dateRegex, '').replace(/[|]+/g, '·').trim();
        const [rolePart, companyPart] = titlePart.split(/\s+(?:at|@|·|—|-)\s+/i);

        currentExp = {
          id: `parsed-exp-${parsedExp.length + 1}`,
          track: 'Research & Projects',
          role: rolePart?.trim() || titlePart || 'Role Title',
          company: companyPart?.trim() || 'Organization',
          location: updated.location,
          period,
          summary: '',
          achievements: [],
          technologies: [],
        };
      } else if (currentExp) {
        const cleanLine = line.replace(/^[•\-*▪]\s*/, '').trim();
        if (isBullet) {
          currentExp.achievements.push(cleanLine);
        } else if (!currentExp.summary) {
          currentExp.summary = cleanLine;
        } else {
          currentExp.achievements.push(cleanLine);
        }
      } else {
        currentExp = {
          id: `parsed-exp-1`,
          track: 'Research & Projects',
          role: line,
          company: 'Organization',
          location: updated.location,
          period: 'Recent',
          summary: '',
          achievements: [],
          technologies: [],
        };
      }
    }
    if (currentExp) parsedExp.push(currentExp);
    if (parsedExp.length > 0) {
      updated.experience = parsedExp;
    }
  }

  if (buckets.skills.length > 0) {
    const tokens = buckets.skills
      .join(', ')
      .split(/[,•|/\n]+/)
      .map((t) => t.replace(/^[^:]+:\s*/, '').trim())
      .filter((t) => t.length > 1 && t.length <= 36);

    if (tokens.length >= 3) {
      const chunkSize = Math.ceil(tokens.length / 3);
      updated.skills = [
        {
          id: 'parsed-skill-1',
          domain: 'Core Disciplines',
          description: 'Primary scientific and analytical capabilities.',
          items: tokens.slice(0, chunkSize).map((name) => ({
            name,
            years: 'Core',
            context: 'Applied proficiency',
          })),
        },
        {
          id: 'parsed-skill-2',
          domain: 'Computing & Tools',
          description: 'Research software and data workflows.',
          items: tokens.slice(chunkSize, chunkSize * 2).map((name) => ({
            name,
            years: 'Applied',
            context: 'Research delivery',
          })),
        },
        {
          id: 'parsed-skill-3',
          domain: 'Outreach & Leadership',
          description: 'Supporting disciplines and community initiatives.',
          items: tokens.slice(chunkSize * 2).map((name) => ({
            name,
            years: 'Applied',
            context: 'Community practice',
          })),
        },
      ].filter((g) => g.items.length > 0);
    }
  }

  if (buckets.education.length > 0) {
    const parsedEdu: EducationItem[] = [];
    const dateRegex = /(20\d{2}|19\d{2})(?:\s*[–—\-to]+\s*(20\d{2}|present))?/i;
    for (let i = 0; i < buckets.education.length; i++) {
      const line = buckets.education[i];
      if (/^[•\-*▪]/.test(line)) continue;
      const match = line.match(dateRegex);
      if (match || parsedEdu.length === 0) {
        parsedEdu.push({
          id: `parsed-edu-${parsedEdu.length + 1}`,
          degree: line.replace(dateRegex, '').replace(/[|,]+$/, '').trim() || line,
          institution:
            buckets.education[i + 1] && !dateRegex.test(buckets.education[i + 1]) && !/^[•\-*▪]/.test(buckets.education[i + 1])
              ? buckets.education[++i]
              : 'University',
          location: '',
          period: match ? match[0] : '',
          distinction: '',
        });
      }
    }
    if (parsedEdu.length > 0) {
      updated.education = parsedEdu;
    }
  }

  return updated;
}
