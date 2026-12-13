export interface HighlightStat {
  metric: string;
  label: string;
  countPrefix: string;
  countTarget: number;
  countSuffix: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ArchitectureStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  context?: string;
  featured?: boolean;
  problem: string;
  built: string;
  result: string;
  tags: string[];
  relatedSkills: string[];
  link: ProjectLink;
  architectureStages?: ArchitectureStage[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  detail?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
}

export interface CertificationGroup {
  issuer: string;
  details: string;
}

export interface AchievementItem {
  title: string;
  period: string;
}

export interface ContactLink {
  label: string;
  displayValue: string;
  href: string;
  external?: boolean;
}

export interface PortfolioData {
  nav: {
    brand: string;
    links: { label: string; href: string }[];
    resumeLabel: string;
    resumeHref: string;
  };
  hero: {
    name: string;
    title: string;
    summary: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    stats: HighlightStat[];
  };
  projects: ProjectItem[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
  education: EducationItem;
  certifications: CertificationGroup[];
  achievements: AchievementItem[];
  contact: {
    email: string;
    links: ContactLink[];
  };
}

export const portfolioData: PortfolioData = {
  nav: {
    brand: 'Shaik Adil Pasha',
    links: [
      { label: 'Projects', href: '#projects' },
      { label: 'Experience', href: '#experience' },
      { label: 'Skills', href: '#skills' },
      { label: 'Contact', href: '#contact' },
    ],
    resumeLabel: 'Resume',
    resumeHref: '/assets/aistudio/Shaik-Adil-pasha-resume_e70625df.pdf',
  },
  hero: {
    name: 'Shaik Adil Pasha',
    title: 'Data Engineering, Analytics & Applied AI',
    summary:
      'Final-year B.Tech CSE student (2027) in Hyderabad who builds data pipelines and LLM systems.',
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Contact Me',
      href: '#contact',
    },
    stats: [
      {
        metric: '2–4 weeks → under 90 seconds',
        label: 'Document review',
        countPrefix: '2–4 weeks → under ',
        countTarget: 90,
        countSuffix: ' seconds',
      },
      {
        metric: '500+',
        label: 'LeetCode problems',
        countPrefix: '',
        countTarget: 500,
        countSuffix: '+',
      },
      {
        metric: '117+',
        label: 'Coding contests',
        countPrefix: '',
        countTarget: 117,
        countSuffix: '+',
      },
    ],
  },
  projects: [
    {
      id: 'tri-agent-flow-v2',
      title: 'Tri-Agent Flow V2',
      context: 'Built during IISPPR internship',
      featured: true,
      problem:
        'Document review took 2–4 weeks, and LLM review workflows were prone to citation-count hallucinations.',
      built:
        'Asynchronous multi-agent LLM pipeline across 22 n8n nodes using Gemini Pro for structure extraction, Gemini Flash for a 25-section review loop, and rule-based citation auditing.',
      result:
        'Cut review time from 2–4 weeks to 60–90 seconds at about $0.19 per review and eliminated LLM citation-count hallucinations.',
      tags: ['n8n', 'Gemini', 'Docker Compose', 'PostgreSQL'],
      relatedSkills: [
        'n8n',
        'Gemini',
        'Docker',
        'Docker Compose',
        'PostgreSQL',
        'Multi-Agent Systems',
      ],
      link: {
        label: 'Code',
        href: 'https://github.com/adil-pasha/Triagent-Supervisor-AI',
      },
      architectureStages: [
        {
          id: 'document-input',
          step: '01',
          title: 'Document input',
          subtitle: 'Async ingestion into 22-node n8n workflow',
          detail:
            'Documents enter the asynchronous multi-agent pipeline orchestrated across 22 n8n nodes, backed by Docker Compose and PostgreSQL.',
          tags: ['n8n', 'Docker Compose', 'PostgreSQL'],
        },
        {
          id: 'gemini-pro-extraction',
          step: '02',
          title: 'Gemini Pro structure extraction',
          subtitle: 'Section parsing and document structure mapping',
          detail:
            'Gemini Pro extracts document structure upfront so downstream review agents operate over well-defined sections rather than unstructured text.',
          tags: ['Gemini', 'Multi-Agent Systems'],
        },
        {
          id: 'gemini-flash-review-loop',
          step: '03',
          title: 'Gemini Flash 25-section review loop',
          subtitle: 'Fast section-by-section evaluation',
          detail:
            'Gemini Flash runs an asynchronous 25-section review loop, bringing end-to-end review turnaround down from 2–4 weeks to 60–90 seconds at about $0.19 per review.',
          tags: ['Gemini', 'n8n'],
        },
        {
          id: 'rule-based-citation-audit',
          step: '04',
          title: 'Rule-based citation audit',
          subtitle: 'Deterministic citation verification',
          detail:
            'Rule-based citation auditing replaces fragile LLM counting and eliminated LLM citation-count hallucinations across reviewed documents.',
          tags: ['PostgreSQL', 'n8n'],
        },
      ],
    },
    {
      id: 'adaptivexsc',
      title: 'AdaptiveXSC: Explainable Demand Forecasting',
      problem:
        'Mid-market supply-chain teams need demand forecasts they can interpret and evaluate under changing scenarios.',
      built:
        'Decision-support tool combining XGBoost and Prophet models with SHAP and LIME explanations and what-if scenario simulation.',
      result:
        'Reached 20% MAPE with explainable model outputs and interactive what-if scenario simulation.',
      tags: ['Python', 'XGBoost', 'Prophet', 'SHAP', 'LIME', 'Streamlit', 'PostgreSQL'],
      relatedSkills: [
        'Python',
        'XGBoost',
        'Prophet',
        'SHAP',
        'LIME',
        'Streamlit',
        'PostgreSQL',
      ],
      link: {
        label: 'Live',
        href: 'https://adaptive-xsc.streamlit.app',
      },
    },
    {
      id: 'data-jobs-analytics-warehouse',
      title: 'Data Jobs Analytics Warehouse',
      problem:
        'Raw job postings require structured modeling, automated validation, and clear lineage for analytics.',
      built:
        'Layered dbt project transforming raw job postings into a star schema.',
      result:
        'Produced a tested star schema analytics warehouse with data tests and lineage docs.',
      tags: ['dbt', 'DuckDB', 'SQL', 'Git'],
      relatedSkills: [
        'dbt',
        'DuckDB',
        'SQL',
        'Git',
        'Star Schema',
        'ETL/ELT',
        'Data Testing',
      ],
      link: {
        label: 'Code',
        href: 'https://github.com/adil-pasha/dbt_Analytics_Engineering_Course',
      },
    },
    {
      id: 'enterprise-decision-intelligence',
      title: 'Enterprise Decision Intelligence Platform',
      problem:
        'Raw business data needs to be turned into clear KPIs, forecasts, and risk assessments for decision-making.',
      built:
        'Analytics and decision-intelligence workflow built with SQL, PostgreSQL, Python, Pandas, Power BI, and Streamlit.',
      result:
        'Converts raw business data into KPIs, forecasts, and risk assessments across Power BI and Streamlit.',
      tags: ['SQL', 'PostgreSQL', 'Power BI', 'Python', 'Pandas', 'Streamlit'],
      relatedSkills: [
        'SQL',
        'PostgreSQL',
        'Power BI',
        'Python',
        'Pandas',
        'Streamlit',
      ],
      link: {
        label: 'Code',
        href: 'https://github.com/adil-pasha/Enterprise-decision-intelligence-dashboard',
      },
    },
  ],
  experience: [
    {
      role: 'Software Engineer Intern',
      organization: 'IISPPR',
      location: 'Remote',
      period: 'May–Aug 2026',
    },
    {
      role: 'Technical Trainee, Advisory Launchpad Program',
      organization: 'PwC',
      location: 'Hyderabad',
      period: 'Mar–Aug 2026',
    },
    {
      role: 'AI Developer Intern',
      organization: 'Swecha (Viswam.ai)',
      location: 'Remote',
      period: 'Jun–Jul 2025',
      detail: 'Curated 1000+ Telugu samples and built a RAG pipeline.',
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: ['Python', 'SQL', 'Java', 'JavaScript'],
    },
    {
      category: 'Data',
      items: [
        'dbt',
        'DuckDB',
        'PostgreSQL',
        'Supabase',
        'Star Schema',
        'ETL/ELT',
        'Data Testing',
        'Pandas',
      ],
    },
    {
      category: 'AI/ML',
      items: [
        'RAG',
        'Multi-Agent Systems',
        'Gemini',
        'Vertex AI',
        'XGBoost',
        'Prophet',
        'SHAP',
        'LIME',
      ],
    },
    {
      category: 'BI and Web',
      items: ['Power BI', 'Streamlit', 'Node.js', 'Express.js', 'HTML', 'CSS'],
    },
    {
      category: 'Tools',
      items: ['Git', 'Docker', 'n8n', 'Figma'],
    },
  ],
  education: {
    degree: 'B.Tech CSE',
    institution: 'CMR Technical Campus',
    period: '2023–2027',
    grade: 'CGPA 8.29/10',
  },
  certifications: [
    {
      issuer: 'PwC (5)',
      details: 'SAP, Java, Modern Data Systems, Generative AI, Soft Skills',
    },
    {
      issuer: 'Cisco',
      details: 'Python Essentials 1 and 2, Intro to Data Science, Intro to Modern AI',
    },
    {
      issuer: 'Smart Interviews',
      details: 'Smart Coder',
    },
  ],
  achievements: [
    {
      title: 'Honourable Mention, SDG-6 track, IIT Hyderabad HACK4SDG',
      period: 'Oct 2024',
    },
    {
      title: 'McKinsey Forward Program Alumnus',
      period: '2025',
    },
    {
      title: 'Technical Lead and Founding Member, Idea Genesis Club',
      period: '2024–2026',
    },
  ],
  contact: {
    email: 'aka.lord10@gmail.com',
    links: [
      {
        label: 'Email',
        displayValue: 'aka.lord10@gmail.com',
        href: 'mailto:aka.lord10@gmail.com',
        external: false,
      },
      {
        label: 'LinkedIn',
        displayValue: 'linkedin.com/in/shaik-adil-pasha',
        href: 'https://linkedin.com/in/shaik-adil-pasha',
        external: true,
      },
      {
        label: 'GitHub',
        displayValue: 'github.com/adil-pasha',
        href: 'https://github.com/adil-pasha',
        external: true,
      },
    ],
  },
};
