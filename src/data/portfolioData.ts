export type SkillLevel = 'working' | 'foundational';

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconKey: 'code' | 'server' | 'brain' | 'database' | 'chart' | 'wrench';
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterGroup: 'ai-genai' | 'data-analytics' | 'algorithms';
  description: string;
  features: string[];
  technologies: string[];
  visualTheme: 'freight' | 'voice' | 'energy' | 'huffman';
  screenshotUrl: string;
  githubUrl: string;
  liveDemoUrl: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  kind: string;
  details: string;
  credentialUrl: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  dateLabel: string;
  source: string;
  imageUrl: string;
}

export interface AiToolItem {
  id: string;
  name: string;
  monogram: string;
  focus: string;
}

export interface PersonalDetails {
  languages: string[];
  nationality: string;
  dateOfBirth: string;
  gender: string;
}

export interface PortfolioConfig {
  profile: {
    name: string;
    role: string;
    intro: string;
    photoUrl: string;
    resumePdfPath: string;
  };
  contact: {
    email: string;
    linkedinUrl: string;
    githubUrl: string;
  };
  personal: PersonalDetails;
  projects: ProjectItem[];
  certifications: CertificationItem[];
  badges: BadgeItem[];
}

export const INITIAL_PORTFOLIO_CONFIG: PortfolioConfig = {
  profile: {
    name: 'Pulavarthy Sahana',
    role: 'Aspiring AI Engineer | B.Tech AIML Student | Generative AI Enthusiast',
    intro:
      'I am a second-year Artificial Intelligence and Machine Learning student at Aditya University, passionate about building practical AI-powered applications and exploring emerging technologies. I enjoy experimenting with Generative AI tools, developing innovative prototypes and applying technology to solve real-world problems.',
    // Actual profile photograph
    photoUrl: '/assets/aistudio/aditya_univerity_gdp_profile_36a17038.jpeg',
    // Connected CV PDF file
    resumePdfPath: '/assets/aistudio/internship_cv_c66eb7af.pdf',
  },
  contact: {
    // Add your actual email, LinkedIn, and GitHub URLs here before publishing
    email: '',
    linkedinUrl: '',
    githubUrl: '',
  },
  personal: {
    languages: ['English', 'Telugu', 'Hindi'],
    nationality: 'Indian',
    dateOfBirth: '03-03-2008',
    gender: 'Female',
  },
  projects: [
    {
      id: 'freightiq',
      title: 'FreightIQ',
      category: 'AI / Data Analysis / Intelligent Forecasting',
      filterGroup: 'ai-genai',
      description:
        "An intelligent freight forecasting prototype designed for overseas bulk cargo operations along India's East Coast.",
      features: [
        'Freight forecasting',
        'Procurement insights',
        'Vessel information',
        'Voyage economics',
        'Analysis of freight-market indicators, fuel prices, currency exchange rates, monsoon conditions and port-related factors',
      ],
      technologies: ['Python', 'AI', 'Data Analysis', 'Google AI Studio'],
      visualTheme: 'freight',
      screenshotUrl: '',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'build2defend',
      title: 'Build2Defend',
      category: 'Generative AI / Voice-Based AI Application',
      filterGroup: 'ai-genai',
      description:
        'A voice-first AI project mentor and jury simulator designed to help students develop, improve and present their technical projects.',
      features: [
        'Voice-based project guidance',
        'AI-powered project feedback',
        'Debugging assistance',
        'Simulated jury questions',
        'Project improvement suggestions',
      ],
      technologies: ['Generative AI', 'Prompt Engineering', 'Google AI Studio'],
      visualTheme: 'voice',
      screenshotUrl: '',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'electricity-consumption',
      title: 'Electricity Consumption Analysis System',
      category: 'Data Analytics',
      filterGroup: 'data-analytics',
      description:
        'An electricity consumption analysis project using a dataset containing more than 52,000 records.',
      features: [
        'Electricity consumption data analysis',
        'Data processing',
        'Consumption pattern exploration',
        'Data visualization',
      ],
      technologies: ['Python', 'Data Analysis', 'Power BI'],
      visualTheme: 'energy',
      screenshotUrl: '',
      githubUrl: '',
      liveDemoUrl: '',
    },
    {
      id: 'huffman-compression',
      title: 'Huffman File Compression Tool',
      category: 'C++ / Data Structures and Algorithms',
      filterGroup: 'algorithms',
      description:
        'A file compression application based on the Huffman coding algorithm.',
      features: [
        'Huffman coding',
        'Lossless file compression',
        'Application of data structures and algorithmic concepts',
      ],
      technologies: ['C++'],
      visualTheme: 'huffman',
      screenshotUrl: '',
      githubUrl: '',
      liveDemoUrl: '',
    },
  ],
  certifications: [
    {
      id: 'oci-genai',
      title: 'Oracle Cloud Infrastructure – Generative AI Solutions Architect and Services',
      issuer: 'Aditya University',
      kind: 'Course',
      details: 'Cloud Generative AI architecture & services coursework',
      credentialUrl: '',
    },
    {
      id: 'infosys-dms',
      title: 'Infosys DMS Course',
      issuer: 'Infosys',
      kind: 'Course',
      details: 'Database Management Systems foundational coursework',
      credentialUrl: '',
    },
    {
      id: 'technglobal-ai',
      title: 'Technglobal AI Training',
      issuer: 'Technglobal',
      kind: 'Training',
      details: 'Applied artificial intelligence training program',
      credentialUrl: '',
    },
    {
      id: 'be10x-workshop',
      title: 'BE10X AI Tools Workshop',
      issuer: 'BE10X',
      kind: 'Workshop',
      details: 'Hands-on AI productivity & workflow tools workshop',
      credentialUrl: '',
    },
    {
      id: 'skill-nation-genai',
      title: 'Skill Nation Generative AI Tools Workshop',
      issuer: 'Skill Nation',
      kind: 'Workshop',
      details: 'Practical Generative AI tooling & prompting workshop',
      credentialUrl: '',
    },
    {
      id: 'amrit-kaal-workshop',
      title: '3-Day Amrit Kaal Workshop',
      issuer: 'Aditya University',
      kind: 'Workshop',
      details: '3-day intensive student development workshop',
      credentialUrl: '',
    },
  ],
  badges: [
    {
      id: 'gdp-member',
      title: 'Google Developer Program Member',
      dateLabel: 'Joined April 21, 2026',
      source: 'Google Builders Hub',
      imageUrl: '',
    },
    {
      id: 'gdg-discovery',
      title: 'Google Developer Group Discovery Badge',
      dateLabel: 'July 1, 2026',
      source: 'Google Builders Hub',
      imageUrl: '',
    },
    {
      id: 'gdg-campus-member',
      title: 'Google Developer Group on Campus Member Badge',
      dateLabel: 'July 1, 2026',
      source: 'Google Builders Hub',
      imageUrl: '',
    },
    {
      id: 'gdg-aditya-badge',
      title: 'GDG on Campus – Aditya University, Kakinada Badge',
      dateLabel: 'July 1, 2026',
      source: 'Google Builders Hub',
      imageUrl: '',
    },
  ],
};

export const ABOUT_PARAGRAPHS = [
  'Motivated B.Tech AIML student with working knowledge of Python and C++, and foundational knowledge of backend technologies, Generative AI, LLMs and data analytics. Interested in applied AI engineering, intelligent systems, prompt engineering and AI-powered product development.',
  'Currently exploring technologies such as FastAPI, Flask, REST APIs, embeddings, vector databases and Retrieval-Augmented Generation.',
  'My goal is to gain practical industry experience, contribute to meaningful AI projects and grow as an AI Engineer.',
];

export const EDUCATION_RECORD = {
  institution: 'Aditya University',
  location: 'Surampalem, Andhra Pradesh, India',
  degree: 'Bachelor of Technology',
  specialization: 'Artificial Intelligence and Machine Learning (AIML)',
  currentYear: 'Second Year',
  expectedGraduation: '2029',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconKey: 'code',
    skills: [
      { name: 'Python', level: 'working' },
      { name: 'C++', level: 'working' },
      { name: 'C', level: 'foundational' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend and APIs',
    iconKey: 'server',
    skills: [
      { name: 'FastAPI', level: 'foundational' },
      { name: 'Flask', level: 'foundational' },
      { name: 'REST APIs', level: 'foundational' },
    ],
  },
  {
    id: 'ai-genai',
    title: 'AI and Generative AI',
    iconKey: 'brain',
    skills: [
      { name: 'Generative AI', level: 'working' },
      { name: 'Prompt Engineering', level: 'working' },
      { name: 'AI Prototyping', level: 'working' },
      { name: 'Artificial Intelligence', level: 'foundational' },
      { name: 'Large Language Models (LLMs)', level: 'foundational' },
    ],
  },
  {
    id: 'rag',
    title: 'Retrieval and RAG',
    iconKey: 'database',
    skills: [
      { name: 'Embeddings', level: 'foundational' },
      { name: 'Vector Databases', level: 'foundational' },
      { name: 'Retrieval-Augmented Generation (RAG)', level: 'foundational' },
      { name: 'ChromaDB', level: 'foundational' },
      { name: 'pgvector (PostgreSQL)', level: 'foundational' },
    ],
  },
  {
    id: 'data',
    title: 'Data and Databases',
    iconKey: 'chart',
    skills: [
      { name: 'Power BI', level: 'working' },
      { name: 'Data Analysis', level: 'working' },
      { name: 'DBMS', level: 'foundational' },
      { name: 'SQL', level: 'foundational' },
      { name: 'Data Analytics and Engineering', level: 'foundational' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    iconKey: 'wrench',
    skills: [
      { name: 'Git', level: 'working' },
      { name: 'GitHub', level: 'working' },
      { name: 'Cursor', level: 'working' },
      { name: 'Google AI Studio', level: 'working' },
      { name: 'Docker', level: 'foundational' },
    ],
  },
];

export const LEADERSHIP_EXPERIENCE = {
  organization: 'AGIX AIML Club',
  position: 'Deputy – Outreach Committee',
  description:
    'Serving as Deputy of the Outreach Committee at the AGIX AIML Club. Involved in outreach-related activities, communication and coordination within the student technical community.',
};

export const HACKATHON_ACTIVITIES = [
  {
    id: 'sih',
    title: 'Smart India Hackathon (SIH)',
    detail: 'Participated in Smart India Hackathon (SIH) student innovation activities.',
  },
  {
    id: 'isro',
    title: 'ISRO-Related Hackathon Activities',
    detail: 'Participated in ISRO-related hackathon activities.',
  },
];

export const AI_TOOLS_EXPLORED: AiToolItem[] = [
  { id: 'openai', name: 'OpenAI', monogram: 'OA', focus: 'LLM reasoning & API workflows' },
  { id: 'anthropic', name: 'Anthropic', monogram: 'AN', focus: 'Claude coding & structured prompts' },
  { id: 'gemini', name: 'Google Gemini', monogram: 'GM', focus: 'Multimodal model exploration' },
  { id: 'ai-studio', name: 'Google AI Studio', monogram: 'AS', focus: 'Rapid AI app prototyping' },
  { id: 'notebooklm', name: 'NotebookLM', monogram: 'NL', focus: 'Research & source synthesis' },
  { id: 'cursor', name: 'Cursor', monogram: 'CR', focus: 'AI-assisted software development' },
  { id: 'stitch', name: 'Stitch', monogram: 'ST', focus: 'UI workflow & interface exploration' },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'leadership', label: 'Leadership', href: '#leadership' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
