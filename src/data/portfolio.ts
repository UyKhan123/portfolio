export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  durationBadge: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Computer Vision & AI' | 'LLMs & RAG' | 'Mobile Development';
  period: string;
  supervisor?: string;
  summary: string;
  highlights: string[];
  pipelineSteps?: string[];
  tags: string[];
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  coursework?: string[];
  fyp?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'Award' | 'Certification' | 'Activity';
  detail?: string;
}

export interface ReferenceItem {
  id: string;
  name: string;
  role: string;
  institution: string;
  email: string;
}

export const PROFILE = {
  name: 'Usama Yousaf',
  initials: 'UY',
  headline: 'Computer Science Undergraduate & ML / Computer Vision Researcher',
  tagline:
    'Building real-time sign language recognition pipelines, grounded RAG assistants, and end-to-end machine learning systems.',
  location: 'Chakdara, Khyber Pakhtunkhwa, 18800, Pakistan',
  shortLocation: 'Chakdara, KP, Pakistan',
  email: 'uykhan000@gmail.com',
  phone: '+92 343 1017441',
  phoneHref: 'tel:+923431017441',
  photoPath: '/images/profile.jpg',
  researchSummary:
    'Computer vision and pattern recognition, deep learning and sign language recognition; large language models (LLMs) and retrieval-augmented generation (RAG).',
  stats: [
    { label: 'BS CS CGPA', value: '3.65 / 4.00', sub: '4.00 GPA in 5th Sem' },
    { label: 'ML Internships', value: '2 Roles', sub: 'CodeCelix & Live Pakistan' },
    { label: 'Core Focus', value: 'CV & LLMs', sub: 'Sign Language & RAG' },
    { label: 'HSSC Score', value: '94.7%', sub: 'Pre-Medical Honors' },
  ],
  researchPillars: [
    {
      title: 'Computer Vision & Sign Language Recognition',
      description:
        'Designing spatial-temporal architectures combining MediaPipe pose/hand landmarks, CNNs, ST-GCN, and LSTMs to bridge communication barriers for deaf and hard-of-hearing communities.',
      keywords: ['MediaPipe', 'ST-GCN', 'CNN + LSTM', 'Pattern Recognition'],
    },
    {
      title: 'Large Language Models & RAG Systems',
      description:
        'Building grounded retrieval-augmented generation pipelines with semantic chunking, vector search, prompt engineering, and iterative evaluation for reliable enterprise Q&A.',
      keywords: ['LLMs', 'Vector Search', 'Context-Aware Retrieval', 'Prompt Engineering'],
    },
    {
      title: 'Applied & Explainable Machine Learning',
      description:
        'Delivering end-to-end audio, financial, and tabular ML pipelines—from offline real-time Speech-to-Text inference to SHAP-explained customer retention models.',
      keywords: ['Offline STT', 'scikit-learn', 'SHAP', 'PyTorch / TensorFlow'],
    },
  ],
  languages: [
    { name: 'Urdu', level: 'Native' },
    { name: 'English', level: 'Proficient' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'codecelix',
    role: 'Machine Learning Intern',
    company: 'CodeCelix',
    location: 'Pakistan',
    period: 'Jan 2026 – Apr 2026',
    durationBadge: '4 months',
    highlights: [
      'Developed an offline real-time Speech-to-Text (STT) system, covering audio preprocessing, feature extraction, model inference, and real-time transcription.',
      'Built a stock price trend prediction model with data preprocessing, feature engineering, training, and evaluation.',
      'Collaborated on end-to-end machine learning pipelines using Python and ML/DL techniques.',
    ],
    tags: ['Python', 'Speech-to-Text', 'Feature Engineering', 'Deep Learning', 'Real-Time Inference'],
  },
  {
    id: 'live-pakistan',
    role: 'Machine Learning Intern (2-week program)',
    company: 'Live Pakistan',
    location: 'Pakistan',
    period: 'Aug 2026',
    durationBadge: '2 weeks',
    highlights: [
      'Built an end-to-end customer churn prediction system on the Telco dataset using scikit-learn pipelines and ensemble models, with SHAP explanations for retention insights.',
    ],
    tags: ['scikit-learn', 'Ensemble Models', 'SHAP Explainability', 'Telco Churn', 'ML Pipelines'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'psl-fyp',
    title: 'Continuous PSL Recognition and Interpretation',
    subtitle: 'Final Year Project (BS Computer Science)',
    category: 'Computer Vision & AI',
    period: '2025 – Present',
    supervisor: 'Dr. Ahmad Saeed Khattak, COMSATS University Islamabad, Abbottabad Campus',
    summary:
      'An assistive AI system recognizing continuous Pakistan Sign Language (PSL) gestures and converting them into natural text and speech for deaf and hard-of-hearing communities.',
    highlights: [
      'Developing a system that recognizes continuous Pakistan Sign Language and converts it into text and speech to support deaf and hard-of-hearing communities.',
      'Pipeline combines MediaPipe landmark extraction, CNN, ST-GCN and LSTM models, with NLP and text-to-speech modules and a Django backend.',
      'Collected a custom PSL dataset, addressing the lack of Pakistan-specific sign language data.',
    ],
    pipelineSteps: [
      'Video Input & Custom PSL Dataset',
      'MediaPipe Landmark Extraction',
      'CNN + ST-GCN + LSTM Models',
      'NLP & Text-to-Speech',
      'Django Backend API',
    ],
    tags: ['MediaPipe', 'CNN', 'ST-GCN', 'LSTM', 'NLP', 'TTS', 'Django', 'Custom Dataset'],
    featured: true,
  },
  {
    id: 'ai-business-assistant',
    title: 'AI Business Assistant',
    subtitle: 'Semester Project — Machine Learning Course',
    category: 'LLMs & RAG',
    period: 'Nov 2025',
    summary:
      'An LLM-powered enterprise knowledge assistant utilizing Retrieval-Augmented Generation (RAG) to provide accurate, document-grounded responses.',
    highlights: [
      'Built an LLM-powered business assistant using RAG to give grounded answers from company documents.',
      'Designed the RAG pipeline with document chunking, embeddings, vector search, and prompt engineering.',
      'Improved response reliability through context-aware retrieval and iterative evaluation using Python and modern LLM tools.',
    ],
    pipelineSteps: [
      'Company Documents',
      'Chunking & Embeddings',
      'Vector Search',
      'Context-Aware Retrieval',
      'Grounded LLM Response',
    ],
    tags: ['LLMs', 'RAG', 'Embeddings', 'Vector Search', 'Prompt Engineering', 'Python'],
    featured: true,
  },
  {
    id: 'swiftdrive',
    title: 'SwiftDrive',
    subtitle: 'Mobile Application Development Project',
    category: 'Mobile Development',
    period: 'Academic Project',
    summary:
      'A cross-platform ride-hailing mobile application featuring live mapping, route calculation, and automated distance-based pricing.',
    highlights: [
      'Flutter ride-hailing app with Google Maps API integration and kilometer-based fare calculation.',
    ],
    pipelineSteps: [
      'Flutter UI',
      'Google Maps API',
      'Route & Distance Matrix',
      'KM-Based Fare Engine',
    ],
    tags: ['Flutter', 'Dart', 'Google Maps API', 'Mobile Development'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'comsats-bscs',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'COMSATS University Islamabad, Abbottabad Campus, Pakistan',
    period: 'March 2023 – Dec 2026 (expected)',
    scoreLabel: 'CGPA',
    scoreValue: '3.65 / 4.00',
    coursework: [
      'Machine Learning',
      'Deep Learning',
      'Computer Networks',
      'Mobile Application Development',
    ],
    fyp: 'Continuous Pakistan Sign Language (PSL) Recognition and Interpretation System',
  },
  {
    id: 'gdc-gulabad',
    degree: 'Higher Secondary School Certificate (Pre-Medical)',
    institution: 'Government Degree College Gulabad, District Lower Dir, Pakistan',
    period: '2019 – 2021',
    scoreLabel: 'Obtained Percentage',
    scoreValue: '94.7%',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    description: 'Core languages for ML research, backend systems, and mobile apps.',
    skills: ['Python', 'Dart', 'C', 'C++', 'Java', 'SQL'],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    description: 'Deep learning architectures, vision pipelines, and LLM retrieval.',
    skills: [
      'Deep Learning',
      'Computer Vision',
      'Pattern Recognition',
      'LLMs',
      'RAG',
      'scikit-learn',
      'TensorFlow',
      'PyTorch',
      'Keras',
      'CNN',
      'LSTM',
      'ST-GCN',
      'MediaPipe',
      'SHAP',
    ],
  },
  {
    id: 'dev-systems',
    title: 'Development & Systems',
    description: 'Full-stack frameworks, mobile engineering, and API integrations.',
    skills: [
      'Flutter',
      'Django',
      'REST APIs',
      'Firebase',
      'Google Maps API',
      'Computer Networks (coursework)',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    description: 'Data manipulation, scientific plotting, and version control.',
    skills: ['Git', 'GitHub', 'Pandas', 'NumPy', 'Matplotlib'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'honor-roll',
    title: 'Campus Honor Roll (4.00 GPA in 5th Semester)',
    issuer: 'COMSATS University Islamabad, Abbottabad Campus',
    year: '2025',
    category: 'Award',
    detail: 'Recognized for achieving a perfect 4.00 semester GPA in Computer Science.',
  },
  {
    id: 'pm-laptop',
    title: "Prime Minister's Laptop Scheme Awardee",
    issuer: 'Government of Pakistan',
    year: '2024',
    category: 'Award',
    detail: 'Awarded a merit-based laptop under the national academic excellence scheme.',
  },
  {
    id: 'urdu-speech',
    title: 'First Position in Urdu Speech',
    issuer: 'Annual Debate Competition, District Level',
    year: '2018',
    category: 'Award',
    detail: 'Secured 1st place in district-level public speaking and debate.',
  },
  {
    id: 'ml-andrew-ng',
    title: 'Machine Learning Certification (Andrew Ng)',
    issuer: 'Coursera',
    year: '2025',
    category: 'Certification',
  },
  {
    id: 'ai-for-everyone',
    title: 'AI For Everyone',
    issuer: 'Coursera',
    year: '2025',
    category: 'Certification',
  },
  {
    id: 'advanced-react',
    title: 'Advanced React',
    issuer: 'Coursera',
    year: '2025',
    category: 'Certification',
  },
  {
    id: 'algorithms',
    title: 'Algorithms: Divide and Conquer, Sorting & Searching, Randomized Algorithms',
    issuer: 'Coursera',
    year: '2024',
    category: 'Certification',
  },
  {
    id: 'blood-bank',
    title: 'Social Worker — COMSATS Blood Bank',
    issuer: 'COMSATS University Islamabad, Abbottabad Campus',
    year: '2023 – 2026',
    category: 'Activity',
    detail: 'Active volunteer supporting student-led blood donation drives and community outreach.',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    id: 'ref-ahmad',
    name: 'Dr. Ahmad Saeed Khattak',
    role: 'FYP Supervisor',
    institution: 'COMSATS University Islamabad, Abbottabad Campus',
    email: 'ahmadsaeed@cuiatd.edu.pk',
  },
  {
    id: 'ref-shahid',
    name: 'Dr. Shahid Khan',
    role: 'Faculty Referee',
    institution: 'COMSATS University Islamabad, Abbottabad Campus',
    email: 'shahid@cuiatd.edu.pk',
  },
];
