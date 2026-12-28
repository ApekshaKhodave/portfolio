export const LINKS = {
  email: 'apekshakhodave1106@email.com',
  github: 'https://github.com/ApekshaKhodave',
  linkedin: 'https://www.linkedin.com/in/apeksha-khodave-9644b32b9/',
  nexusRepo: 'https://github.com/ApekshaKhodave/NEXUS-AI',
  prepwiseLive: 'https://prepwise-ai-gilt.vercel.app',
  prepwiseRepo: 'https://github.com/ApekshaKhodave/PrepWise-AI',
  financeLive: 'https://ai-financial-news-impact-predictor.streamlit.app',
  financeRepo: 'https://github.com/ApekshaKhodave/ai-financial-news-impact-predictor',
} as const;

export const RESUME_PATH = `${import.meta.env.BASE_URL}Apeksha-Khodave-Resume.pdf`;

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
] as const;

export const FOCUS_AREAS = [
  {
    index: '01',
    title: 'Applied AI',
    icon: 'brain',
    accent: 'violet',
    description:
      'Machine learning that earns its place — practical models, clean data and decisions people can actually trust.',
    meta: 'ML · NLP · Decision systems',
  },
  {
    index: '02',
    title: 'Generative AI',
    icon: 'sparkles',
    accent: 'blue',
    description:
      'LLM-powered experiences that feel useful, grounded and natural — from resume intelligence to financial analysis.',
    meta: 'LLMs · Gemini · Prompt design',
  },
  {
    index: '03',
    title: 'AI Agents',
    icon: 'network',
    accent: 'cyan',
    description:
      'Systems that route, plan and act across tools — with a human approving the moments that matter.',
    meta: 'Orchestration · Routing · Tool use',
  },
] as const;

export type Project = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  accent: 'violet' | 'blue' | 'mint' | 'amber';
  visual: 'prepwise' | 'finance' | 'truthguard';
  live?: string;
  repo?: string;
  secondary?: {
    label: string;
    href: string;
    kind: 'external' | 'email';
  };
};

export const FLAGSHIP = {
  title: 'NEXUS AI',
  tagline: 'Offline. Local-first. Multi-agent.',
  description:
    'A local-first multi-agent AI system powered by Qwen, built to take real development tasks from intent to coordinated code. An AI supervisor reads the request, routes work to specialist agents and keeps a human in control before anything is executed.',
  features: [
    { title: 'AI supervisor', detail: 'Sets direction and keeps agents aligned' },
    { title: 'Specialist agents', detail: 'Focused roles for focused work' },
    { title: 'Intelligent task routing', detail: 'The right agent for each step' },
    { title: 'Code generation', detail: 'From task description to implementation' },
    { title: 'Approval-based execution', detail: 'Nothing applies without your say-so' },
    { title: 'Coordinated multi-file editing', detail: 'Changes that stay in sync' },
  ],
  stack: ['Qwen', 'Local-first', 'Multi-agent', 'Code generation'],
  repo: LINKS.nexusRepo,
} as const;

export const PROJECTS: Project[] = [
  {
    id: 'prepwise',
    index: '02',
    title: 'PrepWise AI',
    tagline: 'Placement prep, personalised.',
    description:
      'An AI-powered placement preparation platform that turns a resume into an ATS report, builds personalised interview preparation and sharpens skills with coding practice.',
    stack: ['JavaScript', 'Node.js', 'MongoDB', 'Chart.js'],
    accent: 'blue',
    visual: 'prepwise',
    live: LINKS.prepwiseLive,
    repo: LINKS.prepwiseRepo,
  },
  {
    id: 'finance',
    index: '03',
    title: 'AI Financial News Impact Predictor',
    tagline: 'From headlines to market signal.',
    description:
      'A real-time financial news dashboard combining NLP sentiment detection, sector classification and Gemini-powered analysis to predict likely market impact.',
    stack: ['Python', 'Streamlit', 'Plotly', 'Gemini'],
    accent: 'mint',
    visual: 'finance',
    live: LINKS.financeLive,
    repo: LINKS.financeRepo,
  },
  {
    id: 'truthguard',
    index: '04',
    title: 'Truthguard AI',
    tagline: 'Read critically. Share responsibly.',
    description:
      'An NLP-based fake news detection system that pairs claim analysis with source credibility signals, built to make media literacy a little more practical.',
    stack: ['NLP', 'Fake-news detection', 'Source credibility'],
    accent: 'amber',
    visual: 'truthguard',
    secondary: {
      label: 'Ask for a walkthrough',
      kind: 'email',
      href: `mailto:${LINKS.email}?subject=${encodeURIComponent('Truthguard AI — project walkthrough')}&body=${encodeURIComponent('Hi Apeksha,\n\nI would love to learn more about Truthguard AI. Would you be open to a short walkthrough?\n\nBest,\n')}`,
    },
  },
];

export const EXPERIENCE = [
  {
    id: 'google',
    role: 'Google Student Ambassador',
    org: 'Google · Student Ambassador Program',
    period: 'May 2026 – Present',
    mark: 'google',
    accent: 'blue',
    description:
      'Serving as a Google Student Ambassador — staying close to Google’s generative AI ecosystem and the student developer community.',
    tags: ['Student Ambassador', 'Generative AI', 'Community'],
  },
  {
    id: 'aws',
    role: 'AWS Student Builder Group Leader',
    org: 'AWS Student Builder Group · GCE Kolhapur',
    period: '2026 – Present',
    mark: 'aws',
    accent: 'amber',
    description:
      'Leading the AWS Student Builder Group at Government College of Engineering, Kolhapur — helping shape a campus community where students learn cloud, build together and share what they ship.',
    tags: ['AWS', 'Cloud', 'Leadership'],
  },
  {
    id: 'gssoc',
    role: 'GSSoC 2026 Contributor',
    org: 'GirlScript Summer of Code · AI/Agents & Open Source',
    period: 'May 2026 – Present',
    mark: 'gssoc',
    accent: 'violet',
    description:
      'Contributing to open-source software with a focus on AI, agents and collaborative development as part of GirlScript Summer of Code 2026.',
    tags: ['Open Source', 'AI / Agents', 'Collaboration'],
  },
] as const;

export type SkillCategory = 'languages' | 'ai' | 'cloud' | 'data';

export const SKILL_CATEGORIES: { id: SkillCategory; label: string; short: string }[] = [
  { id: 'languages', label: 'Languages', short: 'Languages' },
  { id: 'ai', label: 'AI & Generative AI', short: 'AI & GenAI' },
  { id: 'cloud', label: 'Cloud & Backend', short: 'Cloud & Backend' },
  { id: 'data', label: 'Data & Tools', short: 'Data & Tools' },
];

export type Skill = {
  name: string;
  icon: string;
  category: SkillCategory;
  blurb: string;
};

export const SKILLS: Skill[] = [
  { name: 'Python', icon: 'python', category: 'languages', blurb: 'Primary language for AI, data and automation.' },
  { name: 'C++', icon: 'cpp', category: 'languages', blurb: 'Data structures and performance-minded problem solving.' },
  { name: 'Java', icon: 'java', category: 'languages', blurb: 'Object-oriented programming foundations.' },
  { name: 'JavaScript', icon: 'javascript', category: 'languages', blurb: 'Interactive interfaces and full-stack web builds.' },
  { name: 'SQL', icon: 'sql', category: 'languages', blurb: 'Querying, joining and shaping relational data.' },

  { name: 'Machine Learning', icon: 'ml', category: 'ai', blurb: 'Models that learn patterns and support decisions.' },
  { name: 'Generative AI', icon: 'genai', category: 'ai', blurb: 'LLM-powered tools and thoughtful prompt design.' },
  { name: 'AI Agents', icon: 'agents', category: 'ai', blurb: 'Routed, tool-using workflows with humans in the loop.' },
  { name: 'Google Gemini', icon: 'gemini', category: 'ai', blurb: 'Generative AI apps and structured analysis.' },

  { name: 'AWS', icon: 'aws', category: 'cloud', blurb: 'Cloud fundamentals and builder-first thinking.' },
  { name: 'FastAPI', icon: 'fastapi', category: 'cloud', blurb: 'Fast Python APIs and model-serving backends.' },
  { name: 'MongoDB', icon: 'mongodb', category: 'cloud', blurb: 'Flexible document storage for modern applications.' },

  { name: 'Streamlit', icon: 'streamlit', category: 'data', blurb: 'Data and AI apps shipped quickly with Python.' },
  { name: 'Pandas', icon: 'pandas', category: 'data', blurb: 'Cleaning, wrangling and analysing real-world data.' },
  { name: 'NumPy', icon: 'numpy', category: 'data', blurb: 'Numerical computing and array fundamentals.' },
  { name: 'Plotly', icon: 'plotly', category: 'data', blurb: 'Interactive charts and analytical dashboards.' },
  { name: 'Git', icon: 'git', category: 'data', blurb: 'Version control and collaborative development.' },
];

export type Certification = {
  id: string;
  issuer: string;
  title: string;
  date: string;
  icon: 'gcloud' | 'aws' | 'udacity' | 'award';
  accent: 'amber' | 'blue' | 'cyan' | 'rose';
  skills?: string[];
};

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'aws-sbg-leader',
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS SBG Leader Badge',
    date: 'Dec 2026',
    icon: 'aws',
    accent: 'amber',
    skills: ['Leadership', 'Student Engagement'],
  },
  {
    id: 'gssoc-2026',
    issuer: 'GirlScript Foundation',
    title: 'GirlScript Summer of Code 2026 – Certificate of Participation',
    date: 'Oct 2026',
    icon: 'award',
    accent: 'rose',
  },
  {
    id: 'future-aws-ai',
    issuer: 'Udacity',
    title: 'Future AWS AI Programmer',
    date: 'Aug 2026',
    icon: 'udacity',
    accent: 'blue',
    skills: ['AI / ML', 'Artificial Intelligence (AI)'],
  },
  {
    id: 'aws-ai-practitioner',
    issuer: 'Udacity',
    title: 'AWS AI Practitioner Challenge',
    date: 'May 2026',
    icon: 'udacity',
    accent: 'blue',
    skills: ['Artificial Intelligence (AI)', 'Cloud Computing'],
  },
  {
    id: 'google-cloud-compute',
    issuer: 'Google',
    title: 'The Basics of Google Cloud Compute Skill Badge',
    date: 'May 2026',
    icon: 'gcloud',
    accent: 'cyan',
    skills: ['Virtual Machines', 'Web Servers'],
  },
  {
    id: 'aws-cloud-club',
    issuer: 'Amazon Web Services (AWS)',
    title: 'AWS Cloud Club Core Team',
    date: 'May 2026',
    icon: 'aws',
    accent: 'amber',
    skills: ['Teamwork', 'Leadership'],
  },
  {
    id: 'genai-seminar',
    issuer: 'AWS Student Builder Group · GCE Kolhapur',
    title: 'Gen AI seminar',
    date: 'Apr 2026',
    icon: 'aws',
    accent: 'amber',
  },
  {
    id: 'cloud-computing-aws',
    issuer: 'AWS Student Builder Group · GCE Kolhapur',
    title: 'Cloud Computing and AWS',
    date: 'Apr 2026',
    icon: 'aws',
    accent: 'amber',
  },
  {
    id: 'aws-scholars-partyrock',
    issuer: 'Udacity',
    title: 'AWS Scholars Program Project Badge: Analyze Data using AI with PartyRock',
    date: 'Mar 2026',
    icon: 'udacity',
    accent: 'blue',
    skills: ['Data Analysis', 'Artificial Intelligence (AI)'],
  },
];
