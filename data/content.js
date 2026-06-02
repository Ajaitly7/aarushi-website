export const siteConfig = {
  name: 'Aarushi Jaitly',
  title: 'Aarushi Jaitly — AI Safety Researcher & Founder',
  description:
    'AI safety researcher, builder, and founder. MS in Data Science & Public Policy at Carnegie Mellon.',
  url: 'https://aarushijaitly.com',
  ogImage: '/og.png',
  social: {
    email: 'mailto:aarushijaitly@gmail.com',
    linkedin: 'https://www.linkedin.com/in/aarushi-jaitly/',
    github: 'https://github.com/Ajaitly7',
  },
}

export const hero = {
  name: 'Aarushi Jaitly.',
  tagline: 'AI safety researcher. Builder. Founder.',
  description:
    'I work at the intersection of policy, AI safety, and product — building at the frontier of what actually matters.',
  ctas: [
    { label: 'See my work', href: '#projects', primary: true },
    { label: 'Get in touch', href: '#contact', primary: false },
  ],
}

export const about = {
  paragraphs: [
    "MS in Data Science and Public Policy with an AI concentration at Carnegie Mellon. I do research, build startups, and work on problems that actually matter.",
    "I have red-teamed frontier models for NIST, published at IEEE ICHI, and founded companies since I was 17. I work at the hard problems at the intersection of AI capability and human consequence, where policy meets engineering and the stakes are real.",
  ],
}

export const highlights = [
  {
    icon: 'FileText',
    title: 'First Author, IEEE ICHI 2026',
    context: 'Multi-agent clinical AI safety paper',
  },
  {
    icon: 'Shield',
    title: 'NIST ARIA Contributor',
    context: 'Red-teaming frontier AI models',
  },
  {
    icon: 'Award',
    title: 'Cooper Fellow + Merit Scholar',
    context: 'Carnegie Mellon, 2024–26',
  },
  {
    icon: 'FlaskConical',
    title: 'NIST-Funded AI Safety Research',
    context: 'Selected by Dean Ramayya Krishnan',
  },
  {
    icon: 'Globe',
    title: 'Oxford AI Ethics Collaboration',
    context: 'Safe mental health AI platform',
  },
  {
    icon: 'Rocket',
    title: 'Founded Social Venture at 17',
    context: 'Recognized by India SME Forum + NCW India',
  },
]

export const extracurriculars = []

export const projects = [
  {
    featured: true,
    title: 'Regulus AI',
    description:
      'Regulatory intelligence platform for crypto and financial services. RAG pipeline with Claude reasoning layer, deployed on Vercel.',
    tags: ['RAG', 'Claude', 'Next.js', 'Policy AI'],
    badge: 'YC & Alpha Labs Interest',
    link: null,
    githubUrl: 'https://github.com/Aarushijaitly/regulus-ai',
    status: 'active',
  },
  {
    featured: true,
    title: 'Multi-Agent Sleep Disorder Diagnosis',
    description:
      'NIST-funded research with UPMC collaboration. Multi-agent LLM pipeline for safe clinical decision support.',
    tags: ['LangChain', 'ChromaDB', 'GPT-4o', 'Claude', 'Gemini'],
    badge: 'IEEE ICHI 2026',
    link: null,
    githubUrl: null, // Private repository
    status: 'published',
  },
  {
    featured: false,
    title: 'Agent Alignment Evaluation Workbench',
    description:
      'Stress-testing LLM alignment in organizational hierarchy structures.',
    tags: ['Alignment', 'LLMs', 'Evals'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/AgentAlignmentWorkbenchnch',
    status: 'research',
  },
  {
    featured: false,
    title: 'CMU × Oxford Mental Health AI',
    description:
      'Safe AI platform for mental health support with Oxford AI Ethics collaboration.',
    tags: ['AI Safety', 'Mental Health', 'Ethics'],
    link: null,
    githubUrl: null, // Private repository
    status: 'research',
  },
  {
    featured: false,
    title: 'GAO Smartwatch Technology Assessment',
    description:
      'CMU capstone in collaboration with the U.S. Government Accountability Office. Policy analysis and technical assessment of consumer smartwatch health monitoring capabilities and regulatory implications.',
    tags: ['Policy', 'GAO', 'Health Tech', 'CMU Capstone'],
    link: null,
    githubUrl: null,
    pdfUrl: '/papers/gao-smartwatch-capstone.pdf',
    status: 'active',
    isCapstone: true,
  },
  {
    featured: false,
    title: 'LLM Red-Team Harness',
    description:
      'Open-source framework for adversarial red-teaming and safety evaluation of large language models — jailbreak, prompt injection, harmful content, bias and toxicity detection.',
    tags: ['Python', 'Red-Teaming', 'LLM Safety', 'Evals'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/llm-redteam-harness',
    status: 'active',
  },
  {
    featured: false,
    title: 'Medical Chatbot',
    description:
      'AI-powered medical chatbot for symptom assessment and health information, built with retrieval-augmented generation over medical knowledge bases.',
    tags: ['Python', 'RAG', 'Healthcare AI', 'NLP'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/Medical-Chatbot',
    status: 'research',
  },
  {
    featured: false,
    title: 'Anomaly Explainer',
    description:
      'Interpretability tool for surfacing and explaining anomalies in structured datasets — combines detection algorithms with natural-language explanations.',
    tags: ['Python', 'Anomaly Detection', 'Explainability', 'ML'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/anomaly-explainer',
    status: 'active',
  },
  {
    featured: false,
    title: 'ML Fairness Auditor',
    description:
      'Automated auditing tool that measures and surfaces bias across protected attributes in machine learning models, with actionable mitigation suggestions.',
    tags: ['Python', 'Fairness', 'Bias Detection', 'ML Auditing'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/ml-fairness-auditor',
    status: 'active',
  },
  {
    featured: false,
    title: 'Redteam Policy Analyzer',
    description:
      'Automated red-teaming pipeline that stress-tests AI policy documents and governance frameworks for loopholes, ambiguity, and adversarial exploitability.',
    tags: ['Python', 'Policy AI', 'Red-Teaming', 'Governance'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/redteam-policy-analyzer',
    status: 'active',
  },
]

export const education = [
  {
    school: 'Carnegie Mellon University',
    degree: 'MS in Data Science & Public Policy',
    concentration: 'AI Concentration',
    period: '2024 – 2026',
    location: 'Pittsburgh, PA',
    notes: ['Cooper Fellow & Merit Scholar', 'NIST-Funded AI Safety Research', 'TA for graduate-level courses'],
    current: true,
  },
  {
    school: 'Undergraduate Institution',
    degree: 'Bachelor of Commerce / Business',
    concentration: '',
    period: '2019 – 2022',
    location: '',
    notes: ['Founded social venture at 17', 'Recognized by India SME Forum & NCW India'],
    current: false,
  },
]

export const experience = [
  {
    company: 'Carnegie Mellon University',
    role: 'Researcher & Teaching Assistant',
    period: '2024 – Present',
    description: 'NIST-funded AI safety research. TA for graduate-level courses.',
    current: true,
  },
  {
    company: 'Fireblocks',
    role: 'Policy Intern',
    period: '2024',
    description: 'First-ever policy intern at the digital asset security firm.',
    current: false,
  },
  {
    company: 'KKR – Tresvista',
    role: 'Financial Analyst',
    period: '2023',
    description: 'Private equity analysis and portfolio reporting.',
    current: false,
  },
  {
    company: 'KPMG',
    role: 'Consultant',
    period: '2022',
    description: 'Consulting engagements across financial services clients.',
    current: false,
  },
  {
    company: 'Grant Thornton',
    role: 'Associate',
    period: '2022',
    description: 'Audit and advisory for mid-market clients.',
    current: false,
  },
]

export const research = {
  papers: [
    {
      title:
        'Multi-Agent AI Frameworks for Clinical Diagnosis Support: Benchmarking LLM Reasoning with Sleep Disorders as a Testbed',
      venue: 'IEEE ICHI 2026',
      authors:
        'Aarushi Jaitly, Helom Berhane, Deepa Burman MD, Anand Rao, Ramayya Krishnan, Rema Padman — Carnegie Mellon University & UPMC',
      status: 'accepted',
      abstract:
        'This paper presents a multi-agent AI framework for clinical decision support using sleep disorder management as a controlled testbed. The framework introduces three components: (1) a combinatorial synthetic patient persona corpus of 224 profiles spanning clinically realistic comorbidity and etiology combinations; (2) 24-month longitudinal care pathway modeling across six clinically spaced episodes; and (3) a knowledge retrieval pipeline restricted to nine pre-approved medical sources, supporting a TEVV methodology. A pilot evaluation benchmarks five frontier LLMs (GPT-4o, Claude 3.5 Sonnet, Gemini 1.5 Pro, DeepSeek-V2, Llama 3 70B) in the Doctor Agent role. All five converged on plausible diagnoses, yet none replicated the differential diagnostic reasoning used by the physician benchmark — a gap that directly motivates the multi-agent architecture. Funded by NIST (Federal Award ID 60NANB24D231).',
      link: null,
      pdfPath: '/papers/ieee-ichi-2026.pdf',
      year: 2026,
    },
  ],
  essays: [],
}

export const contact = {
  line: "Building something interesting? Let's talk.",
  links: [
    { label: 'Email', href: 'mailto:aarushijaitly@gmail.com', icon: 'Mail' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aarushi-jaitly/', icon: 'Linkedin' },
    { label: 'GitHub', href: 'https://github.com/Ajaitly7', icon: 'Github' },
  ],
}
