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
    role: 'Astrophysicist & Science Communicator',
    location: 'Lot II A 122 GM bis G Nanisana, Antananarivo, MG',
    availability: 'SGAC NPOC · IAAC Ambassador · MASS Coordinator',
    headline: 'Astrophysics, science communication, and space science outreach.',
    lead: "Holding a BSc in Physics and having completed Master's coursework in Astronomy & Astrophysics, I am deeply passionate about promoting STEM fields and space science. Through active youth and public outreach, I inspire the next generation to explore science, using hands-on experimentation and everyday, real-life examples that students can observe and test in daily life.",
    phone: '+261 32 81 876 79',
    email: 'randriaspace@gmail.com',
    githubUrl: 'https://github.com/randriaspace',
    linkedinUrl: 'https://www.linkedin.com/in/randriaspace/',
    heroImage: '/assets/aistudio/hero_section_org_7896118c.jpeg',
    heroArtImage: '/assets/aistudio/hero_section_art_7ca38a8d.jpeg',
    metrics: [
      {
        value: '2019–22',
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
        value: 'MASS (2019–)',
        label: 'Astronomical Community',
        context: 'Local Coordinator & Member · Malagasy Astronomical Society',
      },
    ],
    chapters: [
      {
        id: 'edu-msc',
        index: '01',
        title: 'Master of Science Student in Astronomy and Astrophysics',
        period: '2019 — 2022',
        subtitle: 'University of Antananarivo · Antananarivo, MG',
        description:
          "Completed graduate-level coursework in astrophysics, observational astronomy, data analysis, and computational methods. Master's Research Project: Visualization tools to display the density distributions of galaxy properties. Involving large-scale astronomical dataset processing, statistical modeling, and automated data pipelines.",
        highlightMetric: '2019–22',
        highlightLabel: 'Astronomy & Astrophysics · University of Antananarivo (2019–2022)',
        focusAreas: [
          'Galaxy Density Distributions',
          'Observational Astronomy',
          'Statistical Modeling',
          'Automated Data Pipelines',
        ],
      },
      {
        id: 'edu-bsc',
        index: '02',
        title: 'Bachelor of Science in Physics and Applications',
        period: '2015 — 2019',
        subtitle: 'University of Antananarivo · Antananarivo, MG',
        description:
          'Comprehensive foundation in classical and modern physics, applied mathematics, statistical analysis, computational physics, and algorithmic problem-solving.',
        highlightMetric: '2015–19',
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
        title: 'High School Diploma - Scientific (Mention Bien)',
        period: '2013',
        subtitle: 'Lycée Privé Saint Joseph Antsirabe · Antsirabe, MG',
        description:
          'Graduated with honors: Mention Bien. Strong foundation across science subjects: Physics, Chemistry, Maths, and Natural Sciences.',
        highlightMetric: '2013',
        highlightLabel: 'Baccalauréat Scientifique · Mention Bien · Antsirabe',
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
        role: "Master's Research Project in Astronomy & Astrophysics",
        company: 'Department of Physics (UoA-Astro), University of Antananarivo',
        location: 'Antananarivo, MG',
        period: '2019 — 2022',
        summary:
          'Master’s Research Project: Visualization tools to display the density distributions of galaxy properties.',
        achievements: [
          'Developed visualization tools to display the density distributions of galaxy properties.',
          'Involved large-scale astronomical dataset processing, statistical modeling, and automated data pipelines.',
        ],
        technologies: ['Galaxy Properties', 'Statistical Modeling', 'Automated Data Pipelines', 'Python'],
      },
      {
        id: 'exp-mass',
        track: 'Space Leadership',
        role: 'Local Coordinator & Member',
        company: 'Malagasy Astronomical Society (MASS)',
        location: 'Antananarivo, MG',
        period: '2019 — Present',
        summary:
          'Organized and led local stargazing, astronomy workshops, and public science outreach initiatives across schools and communities in Madagascar, expanding youth and public engagement in space science.',
        achievements: [
          'Organized and led local stargazing, astronomy workshops, and public science outreach initiatives across schools and communities in Madagascar, expanding youth and public engagement in space science.',
          'Mentoring student participants, organizing preparation sessions, and tracking national participation and performance.',
        ],
        technologies: ['Stargazing & Workshops', 'Student Mentoring', 'Public Outreach', 'Space Science'],
      },
      {
        id: 'exp-sgac',
        track: 'Space Leadership',
        role: 'National Point of Contact (NPoC) — Madagascar',
        company: 'Space Generation Advisory Council (SGAC) | spacegeneration.org',
        location: 'spacegeneration.org',
        period: '2024 — Present',
        summary:
          'Representing Madagascar within the global SGAC network in support of the United Nations Programme on Space Applications.',
        achievements: [
          'Representing Madagascar within the global SGAC network in support of the United Nations Programme on Space Applications.',
          'Connecting Malagasy students and young professionals with international space policy initiatives, scholarships, working groups, and aerospace opportunities.',
        ],
        technologies: ['UN Space Applications', 'Space Policy', 'Scholarships & Working Groups'],
      },
      {
        id: 'exp-iaac',
        track: 'Space Leadership',
        role: 'National Ambassador — Madagascar',
        company: 'International Astronomy and Astrophysics Competition (IAAC) | iaac.space',
        location: 'iaac.space',
        period: '2024 — Present',
        summary:
          'Promoting international astronomy and astrophysics problem-solving competitions across high schools and universities in Madagascar.',
        achievements: [
          'Promoting international astronomy and astrophysics problem-solving competitions across high schools and universities in Madagascar.',
          'Mentoring student participants, organizing preparation sessions, and tracking national participation and performance.',
        ],
        technologies: ['Student Mentoring', 'Competition Preparation', 'National Outreach'],
      },
      {
        id: 'exp-edu-mg',
        track: 'Space Leadership',
        role: 'Science & Astronomy Teacher',
        company: 'Education For Madagascar | educationformadagascar.com',
        location: 'Antananarivo, MG',
        period: 'Nov. 2025 – Apr. 2026',
        summary:
          'Designed and delivered interactive workshops in physical sciences and astronomy for youth and school students.',
        achievements: [
          'Designed and delivered interactive workshops in physical sciences and astronomy for youth and school students.',
          'Developed accessible educational materials to inspire scientific curiosity and STEM literacy.',
        ],
        technologies: ['Physical Sciences', 'Astronomy Workshops', 'STEM Literacy'],
      },
      {
        id: 'exp-hack4dev',
        track: 'Space Leadership',
        role: 'Main Organizing Team Member — Data Science Regional Hackathon Madagascar',
        company: 'Hach4dev | AXIAN University, Madagascar',
        location: 'AXIAN University, Madagascar',
        period: 'Apr. 2025',
        summary:
          'Co-organized the regional data science hackathon focused on applying data science and astronomical data techniques to real-world development challenges.',
        achievements: [
          'Co-organized the regional data science hackathon focused on applying data science and astronomical data techniques to real-world development challenges.',
          'Managed event logistics, participant coordination, technical resources, and prize distribution.',
        ],
        technologies: ['Data Science', 'Astronomical Data Techniques', 'Event Logistics'],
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
        role: 'Participant — AGN Populations Across Continents and Cosmic Time',
        company: 'Durham University | Durham and Newcastle, UK',
        location: 'Durham and Newcastle, UK',
        period: 'July 2024',
        summary:
          'International astronomy conference focusing on Active Galactic Nuclei (AGN) populations across continents and cosmic time.',
        achievements: [
          'Collaborated and exchanged insights with an international community of astrophysicists across Africa, Europe, and beyond, fostering cross-continental academic connections and research synergies.',
        ],
        technologies: ['Active Galactic Nuclei', 'Extragalactic Astrophysics', 'International Synergy'],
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
        role: 'Trainee — Development in Africa with Radio Astronomy Basic Training',
        company: 'DARA Project | Madagascar & Ghana',
        location: 'Madagascar & Ghana',
        period: '2022',
        summary:
          'Completed intensive training in radio astronomy fundamentals, interferometry, observational techniques, and astrophysical data reduction.',
        achievements: [
          'Completed intensive training in radio astronomy fundamentals, interferometry, observational techniques, and astrophysical data reduction.',
        ],
        technologies: ['Radio Astronomy', 'Interferometry', 'Observational Techniques', 'Data Reduction'],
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
        title: "Master's Research Project: Density Distributions of Galaxy Properties",
        category: 'Research & Tools',
        year: '2019 — 2022',
        client: 'University of Antananarivo | Antananarivo, MG',
        summary:
          'Visualization tools to display the density distributions of galaxy properties. Involving large-scale astronomical dataset processing, statistical modeling, and automated data pipelines.',
        details: [
          'Visualization tools to display the density distributions of galaxy properties.',
          'Large-scale astronomical dataset processing, statistical modeling, and automated data pipelines.',
          'Complemented by DARA Basic Training (Madagascar & Ghana, 2022) in radio astronomy and Durham University international conference collaboration (July 2024).',
        ],
        metrics: ['Galaxy Density Tools', 'UoA-Astro', '2019–2022'],
        stack: ['Python (NumPy, Pandas)', 'Galaxy Properties', 'Statistical Modeling', 'Automated Data Pipelines'],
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
        id: 'skill-personality',
        domain: 'Personality, Mindset & Additional Skills',
        description: 'Design, data modeling, creative problem-solving, and communication.',
        items: [
          { name: 'Analytical & Logical Reasoning', years: 'Core', context: 'Systematic scientific problem-solving' },
          { name: 'Creative & Self-Taught Mindset', years: 'Core', context: 'Curious, well-organized and adaptable' },
          { name: 'Data Visualization & Modeling', years: 'Applied', context: 'Scientific plots & density distributions' },
          { name: 'Web & Software Development', years: 'Professional', context: 'Interactive digital experiences & tools' },
        ],
      },
    ],
    languages: [
      { name: 'Malagasy', proficiency: 'Native' },
      { name: 'English', proficiency: 'Fluent' },
      { name: 'French', proficiency: 'Fluent' },
    ],
    professionalExperience: {
      role: 'Frontend Developer',
      company: 'SNOVIBOX SARL | snovibox.com',
      location: 'Antananarivo, MG',
      period: '2021 — Present',
      achievements: [
        'Designed and built clear, interactive web and mobile interfaces, translating complex workflows and concepts into intuitive digital experiences.',
        'Authored structured technical documentation and guided team members and clients through workflows, fostering independent problem-solving and clarity.',
        'Engineered custom web platforms and mobile applications using modern frontend technologies, WordPress, PHP, JavaScript, Kotlin, and responsive design systems.',
      ],
      technologies: [
        'Web & Software Development',
        'Interactive UI/UX',
        'Technical Documentation',
        'JavaScript & PHP',
        'WordPress',
        'Kotlin & Jetpack Compose',
        'Figma',
      ],
      portfolioUrl: 'https://h33.dev/portfolio',
    },
    education: [
      {
        id: 'edu-msc',
        degree: 'Master of Science Student in Astronomy and Astrophysics',
        institution: 'University of Antananarivo',
        location: 'Antananarivo, MG',
        period: '2019 — 2022',
        distinction:
          "Completed graduate-level coursework in astrophysics, observational astronomy, data analysis, and computational methods. Master's Research Project: Visualization tools to display the density distributions of galaxy properties.",
      },
      {
        id: 'edu-bsc',
        degree: 'Bachelor of Science in Physics and Applications',
        institution: 'University of Antananarivo',
        location: 'Antananarivo, MG',
        period: '2015 — 2019',
        distinction:
          'Comprehensive foundation in classical and modern physics, applied mathematics, statistical analysis, computational physics, and algorithmic problem-solving.',
      },
      {
        id: 'edu-bac',
        degree: 'High School Diploma - Scientific (Mention Bien)',
        institution: 'Lycée Privé Saint Joseph Antsirabe',
        location: 'Antsirabe, MG',
        period: '2013',
        distinction: 'Graduated with honors: Mention Bien · Good in Sciences Subjects: Physics, Chemistry, Maths, Natural Sciences.',
      },
    ],
  },
  fr: {
    name: 'Herman Randriamanantena',
    role: 'Astrophysicien & Communicateur Scientifique',
    location: 'Lot II A 122 GM bis G Nanisana, Antananarivo, MG',
    availability: 'SGAC NPOC · Ambassadeur IAAC · Coordinateur MASS',
    headline: 'Astrophysique, médiation scientifique et sciences spatiales.',
    lead: "Titulaire d'une Licence en physique et ayant validé le cursus de Master en Astronomie & Astrophysique, je suis profondément passionné par la promotion des filières STEM et des sciences spatiales. À travers une médiation active auprès des jeunes et du public, j'inspire la prochaine génération à explorer la science grâce à l'expérimentation pratique et aux exemples concrets observables au quotidien.",
    phone: '+261 32 81 876 79',
    email: 'randriaspace@gmail.com',
    githubUrl: 'https://github.com/randriaspace',
    linkedinUrl: 'https://www.linkedin.com/in/randriaspace/',
    heroImage: '/assets/aistudio/hero_section_org_7896118c.jpeg',
    heroArtImage: '/assets/aistudio/hero_section_art_7ca38a8d.jpeg',
    metrics: [
      {
        value: '2019–22',
        label: 'Master Astronomie & Astrophysique',
        context: "Université d'Antananarivo · Recherche & Cours",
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
        value: 'MASS (2019–)',
        label: 'Communauté Astronomique',
        context: 'Coordinateur local & Membre · Société Astronomique Malgache',
      },
    ],
    chapters: [
      {
        id: 'edu-msc',
        index: '01',
        title: "Master of Science en Astronomie et Astrophysique",
        period: '2019 — 2022',
        subtitle: "Université d'Antananarivo · Antananarivo, MG",
        description:
          "Validation du cursus de Master en astrophysique, astronomie observationnelle, analyse de données et méthodes computationnelles. Projet de recherche de Master : Outils de visualisation pour afficher les distributions de densité des propriétés des galaxies, incluant le traitement de grands catalogues astronomiques, la modélisation statistique et les pipelines de données automatisés.",
        highlightMetric: '2019–22',
        highlightLabel: "Astronomie & Astrophysique · Université d'Antananarivo (2019–2022)",
        focusAreas: [
          'Distributions de Densité des Galaxies',
          'Astronomie Observationnelle',
          'Modélisation Statistique',
          'Pipelines Automatisés',
        ],
      },
      {
        id: 'edu-bsc',
        index: '02',
        title: 'Licence en Physique et Applications',
        period: '2015 — 2019',
        subtitle: "Université d'Antananarivo · Antananarivo, MG",
        description:
          'Formation approfondie en physique classique et moderne, mathématiques appliquées, analyse statistique, physique computationnelle et résolution algorithmique de problèmes.',
        highlightMetric: '2015–19',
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
        title: 'Baccalauréat Scientifique (Mention Bien)',
        period: '2013',
        subtitle: 'Lycée Privé Saint Joseph Antsirabe · Antsirabe, MG',
        description:
          'Obtenu avec Mention Bien. Solides compétences dans les matières scientifiques : Physique, Chimie, Mathématiques et Sciences Naturelles.',
        highlightMetric: '2013',
        highlightLabel: 'Baccalauréat Scientifique · Mention Bien · Antsirabe',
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
        role: "Projet de Recherche de Master en Astronomie & Astrophysique",
        company: "Département de Physique (UoA-Astro), Université d'Antananarivo",
        location: 'Antananarivo, MG',
        period: '2019 — 2022',
        summary:
          'Projet de recherche de Master : Outils de visualisation pour afficher les distributions de densité des propriétés des galaxies.',
        achievements: [
          'Développement d’outils de visualisation pour afficher les distributions de densité des propriétés des galaxies.',
          'Traitement de grands catalogues de données astronomiques, modélisation statistique et pipelines de données automatisés.',
        ],
        technologies: ['Propriétés des Galaxies', 'Modélisation Statistique', 'Pipelines Automatisés', 'Python'],
      },
      {
        id: 'exp-mass',
        track: 'Space Leadership',
        role: 'Coordinateur Local & Membre',
        company: 'Malagasy Astronomical Society (MASS)',
        location: 'Antananarivo, MG',
        period: '2019 — Présent',
        summary:
          "Organisation et animation d'observations astronomiques, ateliers d'astronomie et initiatives de vulgarisation scientifique auprès des écoles et communautés de Madagascar.",
        achievements: [
          "Organisation et animation d'observations astronomiques, ateliers d'astronomie et initiatives de vulgarisation scientifique auprès des écoles et communautés de Madagascar.",
          'Mentorat des étudiants participants, organisation de sessions de préparation et suivi des performances nationales.',
        ],
        technologies: ["Soirées d'Observation", 'Mentorat Jeunesse', 'Médiation Scientifique', 'Culture Spatiale'],
      },
      {
        id: 'exp-sgac',
        track: 'Space Leadership',
        role: 'Point de Contact National (NPoC) — Madagascar',
        company: 'Space Generation Advisory Council (SGAC) | spacegeneration.org',
        location: 'spacegeneration.org',
        period: '2024 — Présent',
        summary:
          'Représentation de Madagascar au sein du réseau mondial SGAC en soutien au Programme des Nations Unies pour les applications spatiales.',
        achievements: [
          'Représentation de Madagascar au sein du réseau mondial SGAC en soutien au Programme des Nations Unies pour les applications spatiales.',
          'Mise en relation des étudiants et jeunes professionnels malgaches avec les initiatives de politique spatiale, bourses, groupes de travail et opportunités aérospatiales internationales.',
        ],
        technologies: ['Programme Spatial ONU', 'Politique Spatiale', 'Bourses & Groupes de Travail'],
      },
      {
        id: 'exp-iaac',
        track: 'Space Leadership',
        role: 'Ambassadeur National — Madagascar',
        company: 'International Astronomy and Astrophysics Competition (IAAC) | iaac.space',
        location: 'iaac.space',
        period: '2024 — Présent',
        summary:
          "Promotion de la compétition internationale d'astronomie et d'astrophysique auprès des lycées et universités de Madagascar.",
        achievements: [
          "Promotion de la compétition internationale d'astronomie et d'astrophysique auprès des lycées et universités de Madagascar.",
          'Mentorat des participants, organisation de séances de préparation et suivi de la participation et des résultats nationaux.',
        ],
        technologies: ['Mentorat Étudiant', 'Préparation aux Compétitions', 'Rayonnement National'],
      },
      {
        id: 'exp-edu-mg',
        track: 'Space Leadership',
        role: 'Enseignant en Sciences & Astronomie',
        company: 'Education For Madagascar | educationformadagascar.com',
        location: 'Antananarivo, MG',
        period: 'Nov. 2025 – Avr. 2026',
        summary:
          "Conception et animation d'ateliers interactifs en sciences physiques et astronomie pour les jeunes et les scolaires.",
        achievements: [
          "Conception et animation d'ateliers interactifs en sciences physiques et astronomie pour les jeunes et les scolaires.",
          'Création de supports pédagogiques accessibles pour stimuler la curiosité scientifique et la culture STEM.',
        ],
        technologies: ['Sciences Physiques', "Ateliers d'Astronomie", 'Culture STEM'],
      },
      {
        id: 'exp-hack4dev',
        track: 'Space Leadership',
        role: "Membre de l'Équipe Organisatrice — Data Science Regional Hackathon Madagascar",
        company: 'Hach4dev | AXIAN University, Madagascar',
        location: 'AXIAN University, Madagascar',
        period: 'Avr. 2025',
        summary:
          "Co-organisation du hackathon régional dédié à l'application de la science des données et des techniques astronomiques aux enjeux de développement.",
        achievements: [
          "Co-organisation du hackathon régional dédié à l'application de la science des données et des techniques astronomiques aux enjeux de développement.",
          'Gestion logistique, coordination des participants, ressources techniques et remise des prix.',
        ],
        technologies: ['Science des Données', 'Données Astronomiques', 'Logistique Événementielle'],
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
        role: 'Participant — AGN Populations Across Continents and Cosmic Time',
        company: 'Durham University | Durham and Newcastle, UK',
        location: 'Durham and Newcastle, UK',
        period: 'Juillet 2024',
        summary:
          'Conférence internationale en astrophysique consacrée aux populations de noyaux actifs de galaxies (AGN) à travers les continents et les âges cosmiques.',
        achievements: [
          'Collaboration et échanges scientifiques avec une communauté internationale d’astrophysiciens d’Afrique, d’Europe et d’ailleurs, renforçant les liens académiques et synergies de recherche intercontinentales.',
        ],
        technologies: ['Noyaux Actifs de Galaxies (AGN)', 'Astrophysique Extragalactique', 'Synergies Internationales'],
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
        role: 'Stagiaire — Formation Radioastronomie DARA Basic Training',
        company: 'DARA Project | Madagascar & Ghana',
        location: 'Madagascar & Ghana',
        period: '2022',
        summary:
          'Formation intensive aux fondamentaux de la radioastronomie, interférométrie, techniques d’observation et réduction de données astrophysiques.',
        achievements: [
          'Formation intensive aux fondamentaux de la radioastronomie, interférométrie, techniques d’observation et réduction de données astrophysiques.',
        ],
        technologies: ['Radioastronomie', 'Interférométrie', 'Techniques d’Observation', 'Réduction de Données'],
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
        title: 'Recherche de Master : Distributions de Densité des Propriétés des Galaxies',
        category: 'Research & Tools',
        year: '2019 — 2022',
        client: "Université d'Antananarivo | Antananarivo, MG",
        summary:
          'Outils de visualisation pour afficher les distributions de densité des propriétés des galaxies. Traitement de grands catalogues astronomiques, modélisation statistique et pipelines de données automatisés.',
        details: [
          'Outils de visualisation pour afficher les distributions de densité des propriétés des galaxies.',
          'Traitement de grands catalogues astronomiques, modélisation statistique et pipelines automatisés.',
          'Complété par la formation DARA (Madagascar & Ghana, 2022) et la participation internationale à Durham University (juillet 2024).',
        ],
        metrics: ['Outils Galaxies', 'UoA-Astro', '2019–2022'],
        stack: ['Python (NumPy, Pandas)', 'Propriétés des Galaxies', 'Modélisation Statistique', 'Pipelines Automatisés'],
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
        id: 'skill-personality',
        domain: 'Personnalité, Esprit & Compétences Clés',
        description: 'Design, modélisation de données, esprit autodidacte et communication.',
        items: [
          { name: 'Raisonnement Analytique & Logique', years: 'Fondamental', context: 'Résolution scientifique méthodique' },
          { name: 'Créativité & Esprit Autodidacte', years: 'Fondamental', context: 'Curieux, bien organisé et polyvalent' },
          { name: 'Visualisation & Modélisation de Données', years: 'Appliqué', context: 'Distributions de densité et graphiques' },
          { name: 'Développement Web & Logiciel', years: 'Professionnel', context: 'Applications et interfaces numériques' },
        ],
      },
    ],
    languages: [
      { name: 'Malgache', proficiency: 'Langue maternelle' },
      { name: 'Anglais', proficiency: 'Courant' },
      { name: 'Français', proficiency: 'Courant' },
    ],
    professionalExperience: {
      role: 'Frontend Developer',
      company: 'SNOVIBOX SARL | snovibox.com',
      location: 'Antananarivo, MG',
      period: '2021 — Présent',
      achievements: [
        'Conception et développement d’interfaces web et mobiles interactives, traduisant des flux et concepts complexes en expériences numériques intuitives.',
        'Rédaction de documentation technique structurée et accompagnement des membres de l’équipe et clients pour favoriser autonomie et clarté.',
        'Développement de plateformes web sur mesure et applications mobiles avec les technologies modernes, WordPress, PHP, JavaScript, Kotlin et design systems réactifs.',
      ],
      technologies: [
        'Développement Web & Logiciel',
        'Interfaces Interactives',
        'Documentation Technique',
        'JavaScript & PHP',
        'WordPress',
        'Kotlin & Jetpack Compose',
        'Figma',
      ],
      portfolioUrl: 'https://h33.dev/portfolio',
    },
    education: [
      {
        id: 'edu-msc',
        degree: 'Master of Science Student in Astronomy and Astrophysics',
        institution: "Université d'Antananarivo",
        location: 'Antananarivo, MG',
        period: '2019 — 2022',
        distinction:
          "Cours de Master en astrophysique, astronomie observationnelle, analyse de données et méthodes computationnelles. Projet de recherche de Master : Outils de visualisation pour afficher les distributions de densité des propriétés des galaxies.",
      },
      {
        id: 'edu-bsc',
        degree: 'Licence en Physique et Applications',
        institution: "Université d'Antananarivo",
        location: 'Antananarivo, MG',
        period: '2015 — 2019',
        distinction:
          'Socle complet en physique classique et moderne, mathématiques appliquées, analyse statistique, physique computationnelle et algorithmique.',
      },
      {
        id: 'edu-bac',
        degree: 'Baccalauréat Scientifique (Mention Bien)',
        institution: 'Lycée Privé Saint Joseph Antsirabe',
        location: 'Antsirabe, MG',
        period: '2013',
        distinction: 'Obtenu avec Mention Bien · Bonnes notes dans les matières scientifiques : Physique, Chimie, Mathématiques, Sciences Naturelles.',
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
