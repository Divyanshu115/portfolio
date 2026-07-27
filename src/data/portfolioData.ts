import { Project, Skill, Experience, Education, Certification, Stat, ThemeConfig } from '../types/portfolio';

export const HERO_DATA = {
  name: 'Divyanshu',
  role: 'Software Development Engineer',
  tagline: 'Software Development Engineer — AI Enthusiast',
  headline: "Hi, I'm Divyanshu 👋",
  subtitles: [
    'Software Development Engineer with expertise in Python, Java, Node.js, and Full-Stack AI Development.',
    'Passionate about Backend Systems, AI Applications, IoT, and Cloud Infrastructure.',
    'Building scalable web applications, real-time AI tools, and intelligent automated systems.'
  ],
  location: 'Uttar Pradesh, India',
  preferredLocations: 'Noida, Delhi, Gurgaon & All India',
  availability: 'Open for Software Engineering Roles & Internships',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://www.linkedin.com/in/divyanshu-yadav-a7395b308/',
    email: 'divyanshu6307@gmail.com'
  }
};

export const ABOUT_DATA = {
  bio: `Software Development Engineer with strong foundations in Python, Java, Node.js, MongoDB, and modern web development. Passionate about AI, IoT integration, and robust backend system architecture. Experienced in building real-world full-stack applications, optimizing pipeline performance by up to 80%, and developing generative AI platforms. Currently pursuing B.E. in Computer Science Engineering at Chitkara University.`,
  highlights: [
    {
      title: 'Full-Stack & Backend Engineering',
      description: 'Building end-to-end web applications with Node.js, Express, MongoDB, and secure JWT authentication.'
    },
    {
      title: 'AI & Machine Learning Systems',
      description: 'Integrating HuggingFace models, OpenAI API, and Google Gemini AI into production-ready platforms.'
    },
    {
      title: 'Performance & Optimization',
      description: 'Engineered prompt processing and caching mechanisms yielding 60–80% latency reductions.'
    }
  ]
};

export const STATS: Stat[] = [
  { label: 'Degree Pursuing', value: 'B.E. CSE', description: 'Chitkara University (2024–2028)' },
  { label: 'Internships Completed', value: '2', description: 'Infosys Springboard AI & Cisco' },
  { label: 'Key Projects Built', value: '4+', description: 'AI & Full-Stack Systems' },
  { label: 'Performance Gain', value: '80%', description: 'App optimization via caching' }
];

export const SKILLS: Skill[] = [
  // Languages & Core
  { name: 'Python', iconName: 'Code', category: 'Languages & Core', description: 'Core algorithms, AI models, MusicGen, Librosa' },
  { name: 'Java', iconName: 'FileCode', category: 'Languages & Core', description: 'Object-Oriented Programming, Data Structures' },
  { name: 'C', iconName: 'Cpu', category: 'Languages & Core', description: 'Low-level programming & fundamental logic' },
  { name: 'JavaScript (ES6+)', iconName: 'Atom', category: 'Languages & Core', description: 'Asynchronous JS, Promises, Modern Web DOM' },

  // Frontend & Web
  { name: 'React.js & HTML/CSS', iconName: 'Layers', category: 'Frontend & Web', description: 'Dynamic UI design, Component State Management' },
  { name: 'Tailwind CSS & Bootstrap', iconName: 'Palette', category: 'Frontend & Web', description: 'Responsive layouts, Glassmorphism, Modern CSS' },
  { name: 'EJS & Streamlit', iconName: 'Layout', category: 'Frontend & Web', description: 'Server-rendered views & rapid AI web interfaces' },

  // Backend & DB
  { name: 'Node.js & Express.js', iconName: 'Server', category: 'Backend & DB', description: 'REST APIs, Middleware, Modular Backend Architecture' },
  { name: 'MongoDB & MySQL', iconName: 'Database', category: 'Backend & DB', description: 'Schema design, Aggregations, Relational & NoSQL' },
  { name: 'JWT & Auth Security', iconName: 'Lock', category: 'Backend & DB', description: 'Token authentication, Secure sessions & routes' },

  // AI, IoT & Tools
  { name: 'Google Gemini AI & OpenAI API', iconName: 'Zap', category: 'AI, IoT & Tools', description: 'LLM integration, Prompt processing, AI assistants' },
  { name: 'HuggingFace & MusicGen', iconName: 'Sparkles', category: 'AI, IoT & Tools', description: 'Generative audio, MusicGen models, Librosa audio processing' },
  { name: 'Git & Linux', iconName: 'GitBranch', category: 'AI, IoT & Tools', description: 'Version control, Bash commands, Environment setup' },
  { name: 'ESP32 & BH1750 (IoT)', iconName: 'HardDrive', category: 'AI, IoT & Tools', description: 'Hardware automation, Sensor integration' }
];

export const PROJECTS: Project[] = [
  {
    id: 'mindvault-ai',
    title: 'MindVault — Full-Stack AI Learning Assistant',
    shortDescription: 'AI-assisted full-stack learning platform with Google Gemini AI integration and secure authentication.',
    fullDescription: 'MindVault is a complete full-stack AI learning assistant platform built using Node.js, Express.js, MongoDB, JWT, and EJS. Integrated Google Gemini AI to power dynamic content generation, interactive learning workflows, and automated user assistance.',
    category: 'Full Stack',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Google Gemini AI', 'EJS'],
    featured: true,
    liveUrl: 'https://mindvault-ysnm.onrender.com',
    githubUrl: 'https://github.com/Divyanshu115/MindVault',
    highlights: [
      'Engineered secure JWT-based user authentication and protected session routes.',
      'Integrated Google Gemini AI for real-time dynamic content generation and automated interactive Q&A.',
      'Deployed on Render with live production availability at mindvault-ysnm.onrender.com.'
    ]
  },
  {
    id: 'melodai-music',
    title: 'MelodAI — AI Music & Playlist Platform',
    shortDescription: 'Generative AI music platform using HuggingFace MusicGen models with waveform visualization.',
    fullDescription: 'MelodAI was developed during the Infosys Springboard 6.0 AI Internship. It features customized music track generation from text prompts, waveform audio visualization, prompt processing, and advanced caching.',
    category: 'AI & ML',
    thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1000&auto=format&fit=crop',
    tags: ['Python', 'Streamlit', 'HuggingFace MusicGen', 'OpenAI API', 'Librosa'],
    featured: true,
    liveUrl: 'https://example.com/melodai',
    githubUrl: 'https://github.com/Divyanshu115/melodai-ai-music-system',
    highlights: [
      'Built custom music generation workflows converting text prompts to multi-style audio tracks.',
      'Implemented intelligent audio response caching that boosted application performance by 60–80%.',
      'Added interactive waveform visualization using Librosa and Streamlit.'
    ]
  },
  {
    id: 'mood-ai-music',
    title: 'Mood-Based AI Music Recommendation System',
    shortDescription: 'Real-time AI music recommendation and generation system powered by IoT mood sensor telemetry.',
    fullDescription: 'An innovative AI system combining physical IoT sensor telemetry to detect user mood states and dynamically trigger personalized music recommendations and custom audio variations.',
    category: 'AI & ML',
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop',
    tags: ['Python', 'IoT Sensors', 'Machine Learning', 'Streamlit', 'OpenAI API'],
    featured: true,
    liveUrl: 'https://example.com/mood-music',
    githubUrl: 'https://github.com/Divyanshu115/melodai-ai-music-system',
    highlights: [
      'Processed real-time sensor telemetry for automated mood classification.',
      'Generated custom personalized music playlists based on classified emotional states.'
    ]
  },
  {
    id: 'curtain-automation',
    title: 'Automatic Curtain System (Hardware Project)',
    shortDescription: 'Physical IoT hardware project using ESP32 & BH1750 light sensor, currently on showcase at the DICE Lab, Chitkara University.',
    fullDescription: 'A physical hardware automation project engineered using the BH1750 digital light sensor and ESP32 microcontroller. Dynamically measures real-time ambient sunlight intensity to drive motor control for automated curtain position adjustment, maximizing natural indoor lighting and energy efficiency. This physical hardware prototype is currently deployed and featured for live showcase at the DICE Lab of Chitkara University.',
    category: 'IoT & Cloud',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop',
    tags: ['Hardware Project', 'DICE Lab Showcase', 'ESP32', 'BH1750 Sensor', 'IoT', 'C/C++', 'Automation'],
    featured: true,
    highlights: [
      'Engineered a physical hardware project using ESP32 microcontroller, BH1750 sensor, and motor actuation.',
      'Currently setup and featured for live showcase at the DICE Lab of Chitkara University.',
      'Automates curtain position based on ambient sunlight thresholds to improve energy efficiency.'
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    role: 'AI Developer Intern',
    company: 'Infosys Springboard 6.0 AI Internship',
    location: 'Remote',
    period: 'Nov 2025 – Jan 2026',
    type: 'Internship',
    achievements: [
      'Built MelodAI, a music and playlist generation platform using Streamlit and HuggingFace MusicGen models.',
      'Integrated waveform visualization, prompt processing, and custom caching mechanisms.',
      'Improved application performance by 60–80% using response caching techniques.'
    ],
    technologies: ['Python', 'Streamlit', 'MusicGen', 'HuggingFace', 'OpenAI API', 'Librosa']
  },
  {
    id: 'exp-2',
    role: 'Networking & Security Intern',
    company: 'Cisco Networking Internship',
    location: 'Remote / Virtual Lab',
    period: '1 Month',
    type: 'Internship',
    achievements: [
      'Completed 10+ virtual networking and cybersecurity lab exercises.',
      'Configured routing, switching, subnetting, and foundational network security protocols.'
    ],
    technologies: ['Networking', 'Cybersecurity', 'Routing & Switching', 'Network Security']
  }
];

export const EDUCATIONS: Education[] = [
  {
    degree: 'B.E. in Computer Science Engineering',
    institution: 'Chitkara University, Punjab',
    period: '2024 – 2028',
    details: 'Focus on Software Engineering, Data Structures, AI, and Full-Stack Web Development.'
  },
  {
    degree: 'Class XII (Senior Secondary)',
    institution: 'Seth M.R. Jaipuria School, Parao, Varanasi',
    period: 'Completed',
    details: 'Physics, Chemistry, Mathematics & Computer Science.'
  },
  {
    degree: 'Class X (Secondary)',
    institution: 'Seth M.R. Jaipuria School, Parao, Varanasi',
    period: 'Completed'
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: 'Artificial Intelligence Certification', issuer: 'Coursera' },
  { name: 'Cybersecurity for Everyone', issuer: 'Coursera' },
  { name: 'Personality Enhancement', issuer: 'Coursera' },
  { name: 'Social Media Business Certification', issuer: 'Coursera' }
];

export const THEMES: ThemeConfig[] = [
  { name: 'cyan', label: 'Electric Cyan', colorHex: '#06b6d4', rgb: '6, 182, 212' },
  { name: 'emerald', label: 'Neon Emerald', colorHex: '#10b981', rgb: '16, 185, 129' },
  { name: 'violet', label: 'Cyber Violet', colorHex: '#8b5cf6', rgb: '139, 92, 246' },
  { name: 'amber', label: 'Solar Amber', colorHex: '#f59e0b', rgb: '245, 158, 11' }
];
