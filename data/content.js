export const siteConfig = {
  name: 'Aarushi Jaitly',
  title: 'Aarushi Jaitly — AI Safety Researcher & Founder',
  description:
    'AI safety researcher, builder, and founder. MS in Data Science & Public Policy at Carnegie Mellon.',
  url: 'https://aarushijaitly.com',
  ogImage: '/og.png',
  social: {
    email: 'mailto:aarushijaitly@gmail.com',
    linkedin: 'https://www.linkedin.com/in/aarushijaitly/',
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
    "MS in Data Science and Public Policy Management with an AI concentration at Carnegie Mellon. I do research, build startups, and work on problems that actually matter.",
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

export const education = [
  {
    school: 'Carnegie Mellon University',
    degree: 'M.S. in Data Science & Public Policy Management',
    concentration: 'Concentration: Artificial Intelligence',
    period: 'Aug 2024 – May 2026',
    location: 'Pittsburgh, PA',
    notes: [
      'Cooper Fellow & Merit Scholar',
      'TA: Responsible AI & AI and Emerging Economies',
      'RA: Dean Krishnan, Prof. Anand Rao, Prof. Rema Padman',
      'NIST-Funded AI Safety Research (Award ID 60NANB24D231)',
    ],
    current: true,
  },
  {
    school: 'Symbiosis International University',
    degree: 'B.Sc. in Economics (Hons.)',
    concentration: '',
    period: 'Jul 2020 – May 2023',
    location: 'Pune, India',
    notes: [
      'Founded social venture at 17',
      'Recognized by India SME Forum & NCW India',
    ],
    current: false,
  },
]

export const experience = [
  {
    company: 'Carnegie Mellon University',
    role: 'Graduate Researcher & Teaching Assistant',
    period: 'Aug 2024 – Present',
    description:
      'Led NIST-funded study benchmarking 5 frontier LLMs across 224 synthetic clinical profiles. Built physician-validated dual rubric and closed RAG pipeline (94% retrieval, 97% safety). TA for Responsible AI and AI & Emerging Economies.',
    current: true,
  },
  {
    company: 'NIST ARIA',
    role: 'AI Safety Researcher',
    period: 'Aug 2025 – Dec 2025',
    description:
      'Assessed 60+ vulnerabilities in production LLMs through adversarial testing; identified policy non-compliances across bias, fairness, safety, and explainability; translated findings into NIST AI RMF recommendations.',
    current: false,
  },
  {
    company: 'Fireblocks',
    role: 'Product Policy Intern',
    period: 'Jun 2025 – Aug 2025',
    description:
      'Developed policy recommendations across OCC, NIST, MiCA, and CFTC frameworks; enabled 90% faster executive decision-making on $20B+ digital asset custody market. Led cross-functional NIST standards proposal on MPC cryptography.',
    current: false,
  },
  {
    company: 'KKR (Tresvista)',
    role: 'Investment Banking Analyst',
    period: 'Dec 2023 – May 2024',
    description:
      'Sourced and evaluated 100+ investment opportunities across alternative assets and emerging markets; supported $500M in deal flow. Built driver-based financial models for deal screening.',
    current: false,
  },
  {
    company: 'KPMG',
    role: 'Junior Consultant',
    period: 'Jun 2023 – Nov 2023',
    description:
      'Identified $30M+ in growth opportunities across GIS, sustainable finance, and FMCG through 50+ market assessments using TAM analysis and competitive positioning.',
    current: false,
  },
  {
    company: 'Grant Thornton',
    role: 'Consulting Intern',
    period: 'May 2022 – Aug 2022',
    description:
      'Strategic research for 3 public sector clients. Developed data visualizations and narratives that increased stakeholder buy-in by 40%.',
    current: false,
  },
]

export const projects = [
  {
    featured: true,
    title: 'Regulus AI',
    description:
      'Regulatory intelligence platform for crypto and financial services. RAG pipeline with Claude reasoning layer, deployed on Vercel.',
    tags: ['RAG', 'Claude', 'Next.js', 'Policy AI'],
    badge: 'YC & Alpha Labs Interest',
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/regulus-ai',
    status: 'active',
  },
  {
    featured: true,
    title: 'Multi-Agent Sleep Disorder Diagnosis',
    description:
      'NIST-funded research with UPMC collaboration. Multi-agent LLM pipeline for safe clinical decision support — 224 synthetic patient profiles, physician-validated dual rubric, 94% retrieval and 97% safety scores.',
    tags: ['LangChain', 'ChromaDB', 'GPT-4o', 'Claude', 'Gemini'],
    badge: 'IEEE ICHI 2026',
    link: null,
    githubUrl: null,
    status: 'published',
  },
  {
    featured: false,
    title: 'LLM Red-Team Harness',
    description:
      'Open-source adversarial evaluation framework across 7 risk vectors — jailbreak, prompt injection, privacy, harmful content, misinformation, cyber abuse, and bias. Provider-agnostic backend supporting OpenAI, Anthropic, and HuggingFace.',
    tags: ['Python', 'Red-Teaming', 'LLM Safety', 'Apache 2.0'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/llm-redteam-harness',
    status: 'active',
  },
  {
    featured: false,
    title: 'GAO Consumer Health Data Privacy',
    description:
      'GAO-sponsored multi-regime regulatory gap analysis across 10+ frameworks (HIPAA, GDPR, NIST AI RMF, CCPA) examining the biometric data lifecycle across consumer wearables — producing governance recommendations for Congress on consent reform.',
    tags: ['Policy', 'GAO', 'Health Tech', 'Regulatory Analysis'],
    link: null,
    githubUrl: null,
    pdfUrl: '/papers/gao-smartwatch-capstone.pdf',
    status: 'active',
    isCapstone: true,
  },
  {
    featured: false,
    title: 'Agent Alignment Evaluation Workbench',
    description:
      'Stress-testing LLM alignment in organizational hierarchy structures — evaluating how authority, role framing, and multi-agent dynamics affect model compliance and safety boundaries.',
    tags: ['Alignment', 'LLMs', 'Evals'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/AgentAlignmentWorkbenchnch',
    status: 'research',
  },
  {
    featured: false,
    title: 'CMU x Oxford Mental Health AI',
    description:
      'Safe AI platform for mental health support developed in collaboration with Oxford AI Ethics — focused on harm prevention, appropriate escalation, and responsible conversational design.',
    tags: ['AI Safety', 'Mental Health', 'Ethics'],
    link: null,
    githubUrl: null,
    status: 'research',
  },
  {
    featured: false,
    title: 'Medical Chatbot',
    description:
      'AI-powered medical chatbot for symptom assessment and health information, built with retrieval-augmented generation over curated medical knowledge bases.',
    tags: ['Python', 'RAG', 'Healthcare AI', 'NLP'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/Medical-Chatbot',
    status: 'research',
  },
  {
    featured: false,
    title: 'Anomaly Explainer',
    description:
      'Interpretability tool for surfacing and explaining anomalies in structured datasets — combines detection algorithms with natural-language explanations for non-technical stakeholders.',
    tags: ['Python', 'Anomaly Detection', 'Explainability', 'ML'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/anomaly-explainer',
    status: 'active',
  },
  {
    featured: false,
    title: 'ML Fairness Auditor',
    description:
      'Automated auditing tool that measures and surfaces bias across protected attributes in ML models, with actionable mitigation suggestions aligned to NIST AI RMF principles.',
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
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aarushijaitly/', icon: 'Linkedin' },
    { label: 'GitHub', href: 'https://github.com/Ajaitly7', icon: 'Github' },
  ],
}
