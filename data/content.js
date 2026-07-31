export const siteConfig = {
  name: 'Aarushi Jaitly',
  title: 'Aarushi Jaitly · AI Safety Researcher & Founder',
  description:
    'AI safety researcher, founder, and policy builder. I red-team frontier models, shape AI governance, and build the tools that keep AI accountable. MS at Carnegie Mellon.',
  url: 'https://aarushijaitly.com',
  ogImage: '/og.png',
  social: {
    email: 'mailto:aarushijaitly@gmail.com',
    linkedin: 'https://www.linkedin.com/in/aarushijaitly/',
    github: 'https://github.com/Ajaitly7',
  },
}

export const hero = {
  name: 'Aarushi Jaitly',
  roles: [
    'Red-teaming frontier models',
    'Building Regulus AI',
    'Shaping AI policy',
    'Making AI accountable',
    'Researching AI safety',
  ],
  tagline: 'AI safety researcher. Builder. Founder.',
  description:
    'I work at the intersection of AI safety, policy, and product, building at the frontier of what actually matters.',
  ctas: [
    { label: 'See my work', href: '#projects', primary: true },
    { label: 'Get in touch', href: '#contact', primary: false },
  ],
}

export const marqueeItems = [
  'AI Safety',
  'Red-Teaming',
  'Frontier Model Evals',
  'AI Governance',
  'NIST AI RMF',
  'EU AI Act',
  'IEEE ICHI 2026',
  'Founder',
  'RAG Systems',
  'Multi-Agent Systems',
  'Carnegie Mellon',
  'Regulatory Intelligence',
]

// Three pillars
export const focusAreas = [
  {
    icon: 'ShieldAlert',
    kicker: '01',
    title: 'Red-Teaming & Evals',
    body:
      'I break frontier models on purpose: adversarial testing across jailbreaks, bias, and safety to surface how they fail before anyone else does.',
    tags: ['Adversarial Testing', 'LLM Evals', 'TEVV'],
  },
  {
    icon: 'Scale',
    kicker: '02',
    title: 'AI Policy & Governance',
    body:
      'I translate technical risk into governance, mapping frameworks like the NIST AI RMF and EU AI Act into real recommendations for regulators and enterprises.',
    tags: ['NIST AI RMF', 'EU AI Act', 'Governance Gap Analysis'],
  },
  {
    icon: 'Wrench',
    kicker: '03',
    title: 'Building Safety Tools',
    body:
      'I ship the tooling that makes AI accountable, from open-source red-team harnesses to a solo-built regulatory intelligence platform.',
    tags: ['RAG Pipelines', 'Multi-Agent Systems', 'Python'],
  },
]

export const about = {
  greeting: "Hi, I'm Aarushi.",
  headline: 'I work in AI safety.',
  paragraphs: [
    "Which mostly means I spend my days trying to break frontier models on purpose, red-teaming them for the ways they fail, then writing the policy and building the tools that make them safer before they reach the rest of us.",
    "Researcher by training, founder by instinct, policy nerd by conviction. I live where AI capability meets human consequence, and the stakes are real.",
  ],
  receiptsLabel: 'The receipts',
}

// Shown as "credentials" under the intro
export const highlights = [
  {
    icon: 'FileText',
    title: 'First-Author Paper, IEEE ICHI 2026',
    context: 'Multi-agent clinical AI safety (submitted)',
  },
  {
    icon: 'ShieldAlert',
    title: 'NIST AI Red-Teaming',
    context: 'Assessed 60+ vulnerabilities in production LLMs',
  },
  {
    icon: 'Rocket',
    title: 'Founder, Regulus AI',
    context: 'Solo-built regulatory intelligence platform',
  },
  {
    icon: 'Award',
    title: 'Cooper Fellow & Merit Scholar',
    context: 'Awards that funded my education at Carnegie Mellon',
  },
  {
    icon: 'Scale',
    title: 'GAO Policy Researcher',
    context: '5 congressional recommendations on data privacy',
  },
  {
    icon: 'GraduationCap',
    title: 'BlueDot Technical AI Safety',
    context: 'Alignment, interpretability & evals curriculum',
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
    blurb:
      'A Cooper Fellowship and a Merit Scholarship from Carnegie Mellon fully funded my graduate education, backing my move into AI safety research.',
    notes: [
      'Cooper Fellow & Merit Scholar',
      'TA: Responsible AI & AI and Emerging Economies',
      'RA: Dean Krishnan, Prof. Anand Rao, Prof. Rema Padman',
      'NIST-Funded AI Safety Research (Award 60NANB24D231)',
    ],
    current: true,
  },
  {
    school: 'Symbiosis International University',
    degree: 'B.Sc. in Economics (Hons.)',
    concentration: '',
    period: 'Jul 2020 – May 2023',
    location: 'Pune, India',
    blurb: '',
    notes: [],
    current: false,
  },
]

export const experience = [
  {
    company: 'TrustModel.ai',
    role: 'AI Safety Researcher',
    period: 'Jul 2026 – Present',
    description:
      'Advise on go-to-market and sector strategy for an AI assurance platform, engaging federal, state, and healthcare stakeholders. Translate a 10-dimension, ~6-7M-prompt AI evaluation methodology (safety, bias, robustness, compliance) into board and product-ready deliverables that certify enterprise AI systems for risk and compliance.',
    skills: ['AI Assurance', 'Model Evaluation', 'Go-to-Market', 'Risk & Compliance'],
    current: true,
  },
  {
    company: 'Regulus AI',
    role: 'Founder',
    period: 'Dec 2025 – Present',
    description:
      'Founded a solo-built, AI-powered regulatory intelligence platform that monitors legislation, agency rulemaking, and enforcement guidance across jurisdictions and scores each signal by risk. Architected a RAG reasoning pipeline (Claude) generating audience-tailored executive briefs in seconds, replacing a 72-hour research lag and $150K+/yr in outside counsel.',
    skills: ['RAG', 'Claude', 'Next.js', 'Reg-Tech', 'Product'],
    current: true,
  },
  {
    company: 'Carnegie Mellon University',
    role: 'Graduate Researcher, Multi-Agent Clinical AI (DEDICATE)',
    period: 'Aug 2024 – Present',
    description:
      'Secured NIST-backed funding to build DEDICATE, an 8-agent LLM diagnostic system routing sleep-disorder cases. Architected a five-layer LangChain + ChromaDB RAG pipeline with a 224-persona generator, achieving 87.8% faithfulness, 94% retrieval accuracy, and a 100% safety pass rate on a physician-validated rubric across 1,000+ patient cases.',
    skills: ['Multi-Agent Systems', 'LangChain', 'ChromaDB', 'TEVV', 'Clinical AI'],
    current: true,
  },
  {
    company: 'Government Accountability Office (GAO)',
    role: 'Privacy & AI Governance Researcher (Contract)',
    period: 'Jan 2026 – May 2026',
    description:
      'Led a CMU capstone research contract with GAO analyzing 10+ privacy and AI governance frameworks (HIPAA, GDPR, NIST AI RMF, FTC Act, COPPA, CCPA) and 16+ manufacturer policies. Synthesized 30+ sources and 15+ stakeholder interviews into a risk-assessment framework, authoring 5 congressional policy recommendations delivered to GAO leadership.',
    skills: ['AI Governance', 'HIPAA / GDPR', 'NIST AI RMF', 'Policy Analysis'],
    current: false,
  },
  {
    company: 'Fireblocks',
    role: 'Product Policy Intern',
    period: 'Jun 2025 – Sep 2025',
    description:
      'Benchmarked 6+ competitor custody platforms into a competitive brief presented to C-suite, shaping a $20B+ market-entry strategy. Mapped 4 regulatory frameworks into a risk/opportunity matrix, and worked directly with Google, Coinbase, and Stanford on a NIST standards proposal (IR 8214C).',
    skills: ['Product Policy', 'Regulatory Strategy', 'NIST IR 8214C', 'Market Analysis'],
    current: false,
  },
  {
    company: 'KKR (via TresVista)',
    role: 'Investment Banking Analyst',
    period: 'Nov 2023 – Jul 2024',
    description:
      'Sourced and evaluated 100+ alternative-asset opportunities supporting $500M in deal flow. Built DCF, comparable-company, and underwriting models improving valuation accuracy by 7-15%.',
    skills: ['DCF Modeling', 'Valuation', 'Due Diligence'],
    current: false,
  },
  {
    company: 'KPMG',
    role: 'Junior Consultant',
    period: 'May 2023 – Nov 2023',
    description:
      'Built 50+ market assessments across geospatial, sustainable finance, and FMCG, identifying $30M+ in growth opportunities via TAM analysis and competitive positioning.',
    skills: ['Market Assessment', 'TAM Analysis', 'Strategy'],
    current: false,
  },
  {
    company: 'Grant Thornton',
    role: 'Consulting Intern',
    period: 'May 2022 – May 2023',
    description:
      'Designed a digital-transformation roadmap for 3 government services impacting 10K+ citizens, grounded in stakeholder interviews with program leads.',
    skills: ['Digital Transformation', 'Stakeholder Research'],
    current: false,
  },
]

// Reverse-chronological achievements & recognition
export const achievements = [
  {
    title: 'First-author paper submitted to IEEE ICHI 2026',
    detail:
      'Multi-agent AI frameworks for clinical diagnosis, funded by NIST (Federal Award 60NANB24D231) and CMU AIMSEC.',
  },
  {
    title: 'Co-authored a NIST standards proposal (IR 8214C)',
    detail:
      'Worked directly with Google, Coinbase, and Stanford on MPC cryptography standards.',
  },
  {
    title: 'Founded Regulus AI',
    detail: 'A solo-built, AI-powered regulatory intelligence platform.',
  },
  {
    title: 'Cooper Fellow & Merit Scholar, Carnegie Mellon',
    detail: 'Competitive awards that fully funded my graduate education.',
  },
  {
    title: 'Secured NIST-backed research funding with UPMC',
    detail: 'To build DEDICATE, an 8-agent clinical diagnostic system.',
  },
]

// Flagship builds
export const projects = [
  {
    featured: true,
    title: 'Regulus AI',
    description:
      'Solo-built regulatory intelligence platform monitoring legislation, agency rulemaking, and enforcement across jurisdictions, scoring each signal by risk. A RAG reasoning pipeline (Claude) turns a 72-hour research lag into executive briefs in seconds.',
    tags: ['RAG', 'Claude', 'Next.js', 'Reg-Tech'],
    badge: 'Founder',
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/regulus-ai',
    status: 'active',
  },
  {
    featured: true,
    title: 'DEDICATE, Multi-Agent Clinical AI',
    description:
      'NIST-funded, 8-agent LLM diagnostic system for sleep disorders, built with UPMC. A five-layer LangChain + ChromaDB RAG pipeline and a 224-persona generator reach 87.8% faithfulness, 94% retrieval, and a 100% safety pass rate across 1,000+ cases.',
    tags: ['LangChain', 'ChromaDB', 'Multi-Agent', 'TEVV'],
    badge: 'IEEE ICHI 2026',
    link: null,
    githubUrl: null,
    status: 'published',
  },
  {
    featured: false,
    title: 'Agent Alignment Evaluation Workbench',
    description:
      'Fully local tool (Streamlit + Ollama/Qwen3) evaluating AI-agent alignment inside simulated org hierarchies, scoring responses on the RICE framework (Robustness, Interpretability, Controllability, Ethicality). Behavioral flagging auto-detects deception, power-seeking, and self-preservation.',
    tags: ['Alignment', 'RICE', 'FAISS + BM25', 'Evals'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/AgentAlignmentWorkbench',
    status: 'active',
  },
  {
    featured: false,
    title: 'LLM Red-Team Harness',
    description:
      'Open-source, provider-agnostic framework (OpenAI, Anthropic, HuggingFace) for adversarial LLM evaluation across jailbreak, prompt injection, privacy leakage, harmful instructions, misinformation, and bias, with a modular, severity-tiered scoring architecture.',
    tags: ['Python', 'Red-Teaming', 'LLM Safety', 'Open Source'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/llm-redteam-harness',
    status: 'active',
  },
  {
    featured: false,
    title: 'Red-Team Policy Analyzer',
    description:
      'Python/SQL pipeline generating adversarial prompt variations across 5 jailbreak framing patterns and 15+ attack vectors spanning a 5-domain harm taxonomy, surfacing policy coverage gaps where over 30% of variations return unsafe.',
    tags: ['Python', 'Policy AI', 'Red-Teaming', 'Governance'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/redteam-policy-analyzer',
    status: 'active',
  },
  {
    featured: false,
    title: 'ML Fairness Auditor',
    description:
      'Python/SQLite pipeline training and auditing three classifiers on the UCI Adult Income dataset (48,842 samples) for bias across sex, race, and age, operationalizing demographic parity, disparate impact, equalized odds, and calibration error with significance testing.',
    tags: ['Python', 'Fairness', 'Bias Detection', 'ML Auditing'],
    link: null,
    githubUrl: 'https://github.com/Ajaitly7/ml-fairness-auditor',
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
        'Aarushi Jaitly, Helom Berhane, Deepa Burman MD, Anand Rao, Ramayya Krishnan, Rema Padman. Carnegie Mellon University & UPMC',
      status: 'submitted',
      abstract:
        'This paper presents a multi-agent AI framework for clinical decision support using sleep disorder management as a controlled testbed. The framework introduces three components: (1) a combinatorial synthetic patient persona corpus of 224 profiles spanning clinically realistic comorbidity and etiology combinations; (2) 24-month longitudinal care pathway modeling across six clinically spaced episodes; and (3) a knowledge retrieval pipeline restricted to nine pre-approved medical sources, supporting a TEVV methodology. A pilot evaluation benchmarks five frontier LLMs (GPT-4o, Claude 3.5 Sonnet, Gemini 1.5 Pro, DeepSeek-V2, Llama 3 70B) in the Doctor Agent role. All five converged on plausible diagnoses, yet none replicated the differential diagnostic reasoning used by the physician benchmark, a gap that directly motivates the multi-agent architecture. Working paper submitted to IEEE ICHI 2026; funded by NIST (Federal Award ID 60NANB24D231) & CMU AIMSEC.',
      link: null,
      pdfPath: '/papers/ieee-ichi-2026.pdf',
      year: 2026,
    },
  ],
  // Research & policy experience, the AI-safety-aligned track
  safetyWork: [
    {
      icon: 'ShieldAlert',
      title: 'NIST AI Red-Teaming & Governance',
      role: 'AI Safety Researcher',
      period: 'Aug 2025 – Dec 2025',
      description:
        'Assessed 60+ vulnerabilities in production LLMs through adversarial testing; identified policy non-compliances across bias mitigation, fairness, trust, safety, and explainability, translating findings into actionable NIST AI RMF recommendations.',
      tags: ['Adversarial Testing', 'NIST AI RMF', 'LLM Safety'],
    },
    {
      icon: 'Scale',
      title: 'GAO, Consumer Health Data Privacy',
      role: 'Privacy & AI Governance Researcher',
      period: 'Jan 2026 – May 2026',
      description:
        'A CMU capstone contract for the U.S. Government Accountability Office: a multi-regime gap analysis across 10+ frameworks (HIPAA, GDPR, NIST AI RMF, CCPA) examining the biometric-data lifecycle in consumer wearables, producing 5 congressional recommendations on consent reform.',
      tags: ['AI Policy', 'GAO', 'Regulatory Analysis'],
      pdfUrl: '/papers/gao-smartwatch-capstone.pdf',
    },
    {
      icon: 'GraduationCap',
      title: 'BlueDot Impact, Technical AI Safety',
      role: 'Fellow',
      period: '2025',
      description:
        "Completed BlueDot Impact's 6-unit technical AI safety curriculum covering the alignment problem, training techniques for safer models, evaluations used by frontier labs (Anthropic, OpenAI, Google DeepMind, Meta), mechanistic interpretability, and harm minimization.",
      tags: ['Alignment', 'Interpretability', 'Evals'],
    },
  ],
  essays: [],
}

export const skills = {
  Technical: [
    'Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'SQL', 'R',
    'RAG Pipelines', 'Multi-Agent Systems', 'Model Evaluation', 'Tableau', 'Power BI',
    'Matplotlib', 'Plotly', 'Statistical Analysis',
  ],
  'AI Governance & Policy': [
    'Responsible AI', 'Model Governance', 'NIST AI RMF', 'EU AI Act', 'US EO 14110',
    'OECD AI Principles', 'TEVV Methodology', 'Adversarial Testing',
    'Algorithmic Accountability', 'Governance Gap Analysis', 'Regulatory Analysis',
  ],
}

// Trainings roster + headline counts
export const trainingStats = [
  { value: '17', label: 'Training modules completed' },
  { value: '25+', label: 'Tools & frameworks' },
  { value: '6', label: 'Unit AI-safety fellowship' },
]

export const trainings = [
  { n: '01', title: 'The Alignment Problem', src: 'BlueDot Impact' },
  { n: '02', title: 'Training Techniques for Safer Models', src: 'BlueDot Impact' },
  { n: '03', title: 'Frontier-Lab Safety Evaluations', src: 'BlueDot Impact' },
  { n: '04', title: 'Mechanistic Interpretability', src: 'BlueDot Impact' },
  { n: '05', title: 'Harm Minimization Strategies', src: 'BlueDot Impact' },
  { n: '06', title: 'Technical AI Safety Capstone', src: 'BlueDot Impact' },
  { n: '07', title: 'Responsible AI', src: 'Carnegie Mellon' },
  { n: '08', title: 'AI and Emerging Economies', src: 'Carnegie Mellon' },
  { n: '09', title: 'AI, Gender, and Ethics', src: 'Carnegie Mellon' },
  { n: '10', title: 'Inclusivity & Representation in Design', src: 'Carnegie Mellon' },
  { n: '11', title: 'Ethics in Brand Identity', src: 'Carnegie Mellon' },
  { n: '12', title: 'Navigating the Gig Economy', src: 'Carnegie Mellon' },
  { n: '13', title: 'Ethics of User Experience Design', src: 'Carnegie Mellon' },
  { n: '14', title: 'Intelligent Machines (Emerging Technologies)', src: 'Carnegie Mellon' },
  { n: '15', title: 'Accessibility for the Ageing', src: 'Carnegie Mellon' },
  { n: '16', title: 'Ethics in Product Design', src: 'Carnegie Mellon' },
  { n: '17', title: 'Ethics of Innovation', src: 'Carnegie Mellon' },
]

export const contact = {
  line: "Building something at the frontier? Let's talk.",
  links: [
    { label: 'Email', href: 'mailto:aarushijaitly@gmail.com', icon: 'Mail' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aarushijaitly/', icon: 'Linkedin' },
    { label: 'GitHub', href: 'https://github.com/Ajaitly7', icon: 'Github' },
  ],
}
