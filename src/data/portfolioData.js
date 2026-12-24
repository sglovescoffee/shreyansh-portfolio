export const projects = [
  {
    id: '01',
    name: 'ProcureShield AI',
    shortName: 'PROCURESHIELD AI',
    category: 'AI AUTOMATION · PROCUREMENT',
    status: 'WORKING PROTOTYPE',
    year: '2026',
    summary:
      'A procurement exception-resolution prototype comparing invoice data with purchase orders and delivery receipts.',
    details:
      'ProcureShield compares invoice data against purchase orders and delivery receipts to spot quantity or price discrepancies and flag missing delivery evidence. It includes weighted risk scoring, action recommendations for approval, payment holds or evidence requests, simulated action execution and audit logging inside a Streamlit dashboard.',
    highlights: [
      'Detects quantity/price discrepancies & missing delivery evidence',
      'Weighted risk scoring with approval, hold & evidence recommendations',
      'Simulated action execution, audit logging & Streamlit dashboard',
    ],
    stack: ['Python', 'SQL', 'SQLite', 'Streamlit'],
    kind: 'procure',
    accent: '#E4A825',
    note: 'Prototype only. Payment-system actions are simulated and are not executed against live financial systems.',
    images: [
      { src: '/assets/projects/procureshield-dashboard.png', label: 'Exception analysis dashboard' },
      { src: '/assets/projects/procureshield-decision.png', label: 'Recommended action workflow' },
      { src: '/assets/projects/procureshield-verification.png', label: 'Verification and audit output' },
    ],
    repo: 'https://github.com/sglovescoffee/procureshield-ai',
  },
  {
    id: '02',
    name: 'Malware Analysis Framework',
    shortName: 'MALWARE FRAMEWORK',
    category: 'CYBERSECURITY · DEFENSIVE ANALYSIS',
    status: 'DEVELOPED & TESTED',
    year: '2026',
    summary:
      'A defensive static-analysis workbench examining suspicious files safely without executing them.',
    details:
      'Built during the IBM SkillsBuild Cybersecurity Virtual Internship, the framework performs SHA-256 hashing, printable-string and IOC extraction (URLs, domains, IPv4 addresses and email indicators), Shannon entropy analysis and explainable rule-based risk scoring. It also adds YARA detection for a harmless training simulator, MITRE ATT&CK investigation prompts and automated JSON/Markdown report generation.',
    highlights: [
      'SHA-256 hashing, string/IOC extraction & Shannon entropy analysis',
      'Explainable rule-based risk scoring without sample execution',
      'YARA detection, MITRE ATT&CK prompts & JSON/Markdown reports',
    ],
    stack: ['Python', 'SHA-256', 'YARA', 'MITRE ATT&CK'],
    kind: 'malware',
    accent: '#2B261B',
    note: 'A defensive static-analysis learning framework, not a commercial malware sandbox or automated reverse-engineering platform.',
    images: [
      { src: '/assets/projects/malware-analysis-report.png', label: 'Static analysis report' },
      { src: '/assets/projects/malware-entropy-output.png', label: 'Entropy and risk output' },
      { src: '/assets/projects/malware-triage-summary.png', label: 'Triage summary and extracted indicators' },
    ],
    repo: 'https://github.com/sglovescoffee/malware-analysis-framework-pbel',
  },
  {
    id: '03',
    name: 'OceanEmbed-NIO',
    shortName: 'OCEANEMBED-NIO',
    category: 'MACHINE LEARNING · SIH 2026 CONCEPT',
    status: 'RESEARCH PROTOTYPE',
    year: '2026',
    summary:
      'A Smart India Hackathon 2026 concept exploring subsurface ocean-temperature reconstruction from surface indicators.',
    details:
      'A Streamlit dashboard communicates with FastAPI endpoints using Pydantic validation and visualisations. A Random Forest baseline trained on synthetic data estimates sub-surface temperature profiles from sea-surface temperature, height anomaly, chlorophyll-a, salinity and depth. Real GLORYS/Copernicus ingestion, independent ARGO validation and a temporal-attention CNN are defined as future milestones.',
    highlights: [
      'Smart India Hackathon 2026 concept with Streamlit + FastAPI',
      'Pydantic-validated endpoints & Random Forest temperature baseline',
      'GLORYS/Copernicus, ARGO & CNN milestones mapped for future work',
    ],
    stack: ['Python', 'FastAPI', 'Streamlit', 'scikit-learn'],
    kind: 'ocean',
    accent: '#C98F16',
    note: 'The current baseline is trained on synthetic data. Outputs are demonstrations, not validated ocean forecasts or operational warnings.',
    images: [
      { src: '/assets/projects/oceanembed-dashboard.png', label: 'Ocean intelligence dashboard' },
      { src: '/assets/projects/oceanembed-depth-profile.png', label: 'Temperature-depth profile' },
      { src: '/assets/projects/oceanembed-api.png', label: 'FastAPI endpoint documentation' },
    ],
    repo: 'https://github.com/sglovescoffee/oceanembed-nio',
  },
  {
    id: '04',
    name: 'Gleeful Creations',
    shortName: 'GLEEFUL CREATIONS',
    category: 'FULL-STACK · BUSINESS SYSTEMS',
    status: 'LIVE WEBSITE + ADMIN PORTAL',
    year: '2020—26',
    summary:
      'A full-stack public website and JWT-protected admin portal for an Indian folk-art and art-education venture.',
    details:
      'Covers collections, books, courses, workshops and custom artwork alongside a connected enquiry-management portal. Built with React, Node.js, Express REST APIs, JWT-protected admin routes, PostgreSQL storage, input validation, authentication middleware, rate limiting and an enquiry dashboard with statistics.',
    highlights: [
      'Full-stack website covering collections, books, courses & workshops',
      'Express REST APIs, PostgreSQL & JWT-protected enquiry dashboard',
      'Input validation, auth middleware & rate limiting in production',
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT'],
    kind: 'gleeful',
    accent: '#8D6721',
    note: 'Co-founded venture (Oct 2020 — Present). Previously held day-to-day CEO responsibilities through Apr 2026; currently project-based involvement.',
    images: [
      { src: '/assets/projects/gleeful-homepage.png', label: 'Public website homepage' },
      { src: '/assets/projects/gleeful-collections.png', label: 'Folk-art collections' },
      { src: '/assets/projects/gleeful-books.png', label: 'Books and learning resources' },
      { src: '/assets/projects/gleeful-admin-dashboard.png', label: 'Admin dashboard' },
      { src: '/assets/projects/gleeful-enquiries.png', label: 'Enquiry management' },
    ],
    link: 'https://gleefulcreations.com/',
  },
  {
    id: '05',
    name: 'Digital Election System',
    shortName: 'DIGITAL ELECTION',
    category: 'CRYPTOGRAPHY · APPLICATION SECURITY',
    status: 'ACADEMIC TEAM PROTOTYPE',
    year: '2026',
    summary:
      'An academic voting-system prototype with hybrid encryption, RBAC and tamper-evident hash-chained audit logs.',
    details:
      'Built as a B.Tech CSE team mini-project using Python, Flask and SQLite. It separates Administrator, Voter and Auditor access with RBAC and atomic duplicate-vote prevention; uses hybrid AES-256-GCM ballot encryption wrapped with RSA-3072/OAEP; maintains SHA-256 hash-chained audit logs; and implements password hashing, CSRF protection, secure sessions, login lockout and parameterised SQL.',
    highlights: [
      'Hybrid AES-256-GCM + RSA-3072/OAEP ballot confidentiality',
      'SHA-256 hash-chained audit logs & atomic one-vote enforcement',
      'Admin, Voter & Auditor RBAC with secure session handling',
    ],
    stack: ['Python', 'Flask', 'SQLite', 'AES-256-GCM', 'RSA-3072/OAEP', 'SHA-256'],
    kind: 'election',
    accent: '#E9B532',
    note: 'Academic demonstration only, not a certified or production-ready election platform. A hash chain is tamper-evident, not tamper-proof; real deployment requires independent security review and approval.',
    images: [
      { src: '/assets/projects/election-voter-login.png', label: 'Voter authentication and ballot-protection overview' },
      { src: '/assets/projects/election-admin-dashboard.png', label: 'Administrator election and voter management' },
      { src: '/assets/projects/election-audit-console.png', label: 'Audit-chain verification and integrity monitoring' },
      { src: '/assets/projects/election-voter-workflow.png', label: 'Voter workflow interface' },
    ],
    repo: 'https://github.com/sglovescoffee/digital-election-system-prototype',
  },
];

export const capabilities = [
  {
    id: '01',
    title: 'FULL-STACK WEB & BUSINESS SYSTEMS',
    summary:
      'Building public websites connected to authenticated REST APIs, PostgreSQL/SQLite storage, rate limiting and practical admin portals.',
    tags: ['React', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT'],
  },
  {
    id: '02',
    title: 'AI AUTOMATION & APPLIED PROTOTYPING',
    summary:
      'Designing structured workflows and ML-backed dashboards with FastAPI, Pydantic validation and Streamlit to surface exceptions and decision signals.',
    tags: ['Python', 'FastAPI', 'Streamlit', 'scikit-learn', 'SQL'],
  },
  {
    id: '03',
    title: 'DEFENSIVE CYBERSECURITY & TRIAGE',
    summary:
      'Safe static malware inspection, SHA-256 hashing, string/IOC extraction, Shannon entropy analysis, YARA rules and MITRE ATT&CK prompts.',
    tags: ['Static Analysis', 'SHA-256', 'YARA', 'MITRE ATT&CK', 'JSON/MD'],
  },
  {
    id: '04',
    title: 'APPLIED CRYPTOGRAPHY & APP SECURITY',
    summary:
      'Exploring hybrid encryption (AES-256-GCM + RSA-3072/OAEP), RBAC, SHA-256 hash-chained audit logs, CSRF protection and atomic updates.',
    tags: ['Flask', 'SQLite', 'AES-256-GCM', 'RSA-3072/OAEP', 'RBAC'],
  },
  {
    id: '05',
    title: 'LEADERSHIP, DEBATE & EXECUTION',
    summary:
      'Representing 2,500+ students, mentoring 500+ speakers, winning national debate honors and anchoring campus events of up to 5,000+ attendees.',
    tags: ['Public Speaking', 'MUN & Debate', 'Event Production', 'Team Lead'],
  },
];

export const skillGroups = [
  {
    title: 'PROGRAMMING LANGUAGES',
    items: ['Python', 'C', 'C++', 'JavaScript', 'SQL'],
  },
  {
    title: 'FRONTEND DEVELOPMENT',
    items: [
      'HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'JSX', 'TSX',
      'Responsive Web Design', 'UI/UX Design', 'CSS Animations',
      'Interactive Interfaces', 'Component-Based Architecture',
    ],
  },
  {
    title: 'BACKEND DEVELOPMENT',
    items: [
      'Node.js', 'Express.js', 'Python Flask', 'REST API Development',
      'API Integration', 'Server-Side Development', 'Authentication', 'JWT',
      'Cookie-Based Authentication', 'Role-Based Access Control (RBAC)',
      'Middleware Development',
    ],
  },
  {
    title: 'CYBERSECURITY & CRYPTOGRAPHY',
    items: [
      'AES-256-GCM', 'RSA-3072', 'RSA-OAEP', 'SHA-256',
      'Cryptographic Encoding', 'Secure Authentication', 'Audit Logging',
      'Malware Analysis', 'IOC Extraction', 'File Entropy Analysis',
      'Threat Analysis', 'Risk Assessment',
    ],
  },
  {
    title: 'DATABASE MANAGEMENT',
    items: [
      'PostgreSQL', 'SQLite', 'MySQL', 'Neon PostgreSQL', 'SQL Queries',
      'Database Design', 'CRUD Operations', 'Relational Database Management',
    ],
  },
  {
    title: 'PYTHON DEVELOPMENT',
    items: [
      'Python Scripting', 'Streamlit', 'Flask', 'Automation',
      'Data Processing', 'Application Development', 'Rule-Based Systems',
      'Risk Scoring',
    ],
  },
  {
    title: 'AI & AUTOMATION',
    items: [
      'AI-Based Application Development', 'Workflow Automation',
      'Rule-Based Decision Systems', 'AI Integration',
      'Data Analysis', 'Automated Reporting',
    ],
  },
  {
    title: 'DEVELOPMENT TOOLS',
    items: [
      'Git', 'GitHub', 'VS Code', 'npm', 'Node Package Manager',
      'Postman', 'GCC', 'Command Line', 'Windows Terminal',
    ],
  },
  {
    title: 'DEPLOYMENT & HOSTING',
    items: [
      'Hostinger', 'Render', 'Neon Database', 'Domain Configuration',
      'DNS Management', 'Environment Variables', 'Production Builds',
      'Website Deployment', 'Backend Deployment',
    ],
  },
  {
    title: 'SOFTWARE ENGINEERING',
    items: [
      'Object-Oriented Programming', 'Data Structures and Algorithms',
      'Debugging', 'Error Handling', 'Software Architecture',
      'Full-Stack Integration', 'Version Control',
      'Technical Documentation', 'Project Development',
    ],
  },
  {
    title: 'DESIGN & CREATIVE TECHNOLOGIES',
    items: [
      'UI/UX Design', 'Web Animation', 'Motion Design',
      'Interactive Web Experiences', 'Visual Design', 'Responsive Layouts',
    ],
  },
  {
    title: 'PROFESSIONAL SKILLS',
    items: [
      'Technical Leadership', 'Team Management', 'Problem Solving',
      'Analytical Thinking', 'Project Management', 'Public Speaking',
      'Communication', 'Event Management', 'Team Collaboration',
    ],
  },
];

export const flatTechStack = [
  'Python', 'C', 'C++', 'JavaScript', 'SQL', 'React.js', 'Next.js',
  'Node.js', 'Express.js', 'Flask', 'FastAPI', 'PostgreSQL', 'SQLite',
  'MySQL', 'Neon', 'Streamlit', 'AES-256-GCM', 'RSA-3072', 'RSA-OAEP',
  'SHA-256', 'Malware Analysis', 'IOC Extraction', 'RBAC', 'JWT',
  'Git', 'GitHub', 'Render', 'Hostinger',
];

export const timeline = [
  {
    date: 'AUG 2025 — PRESENT',
    role: 'B.Tech · Computer Science & Engineering',
    place: 'GNIOT, Greater Noida (AKTU)',
    category: 'EDUCATION',
    desc: 'Current GPA: 7.3. Building foundations across software engineering, backend systems, AI applications and defensive cybersecurity.',
  },
  {
    date: 'JUL — SEP 2026',
    role: 'Cybersecurity Intern (Virtual)',
    place: 'IBM SkillsBuild · Remote',
    category: 'TECHNICAL',
    desc: 'Completed structured learning in defensive cybersecurity and built a safe static Malware Analysis & Reverse Engineering Framework.',
  },
  {
    date: 'OCT 2020 — PRESENT',
    role: 'Co-Founder (project-based involvement)',
    place: 'Gleeful Creations · New Delhi',
    category: 'VENTURES',
    desc: 'Co-founded an Indian folk-art and art-education venture. Contribute to digital projects and planning; previously held day-to-day CEO responsibilities through Apr 2026.',
  },
  {
    date: 'JUN — OCT 2026',
    role: 'Co-Founder & Chief Executive Officer',
    place: 'QUANTM · New Delhi',
    category: 'VENTURES',
    desc: 'Contributed to early-stage planning, service positioning and technical alignment for a digital services venture. Previous role; no current association.',
  },
  {
    date: 'SEP 2025 — FEB 2026',
    role: 'Team Lead',
    place: 'Altior Group · Hybrid',
    category: 'VENTURES',
    desc: 'Coordinated communication between team members and leadership while maintaining task ownership and delivery quality.',
  },
];

export const leadership = [
  {
    id: '01',
    role: 'HEAD ORGANISER & ANCHOR',
    place: 'Freshers 2K26 · 80–100 volunteers, 2,000+ attendees',
    date: 'GNIOT · 2026',
    era: 'LATEST',
    active: true,
  },
  {
    id: '02',
    role: 'EVENT COORDINATOR & ANCHOR',
    place: 'Shubharambh 2K26 · 50–70 volunteers, 1,500+ attendees',
    date: 'GNIOT · 2026',
    era: 'COLLEGE',
    active: true,
  },
  {
    id: '03',
    role: 'HOST',
    place: 'Nityanjali 2K25 · 25th Founders\' Day, 5,000+ attendees',
    date: 'GNIOT · 2025',
    era: 'COLLEGE',
    active: false,
  },
  {
    id: '04',
    role: 'HEAD BOY',
    place: 'Army Public School, Delhi Cantt · 2,500+ students',
    date: 'APR 2024 — JAN 2025',
    era: 'SCHOOL',
    active: false,
  },
  {
    id: '05',
    role: 'HEAD, ORATORY CLUB',
    place: 'APS DC · Mentored 500+ students',
    date: 'SEP 2023 — DEC 2024',
    era: 'SCHOOL',
    active: false,
  },
  {
    id: '06',
    role: 'FOUNDING MEMBER',
    place: 'APS DC MUN Club',
    date: 'JUL 2023 — DEC 2024',
    era: 'SCHOOL',
    active: false,
  },
  {
    id: '07',
    role: 'CORE MEMBER, TECH CLUB',
    place: 'APS DC · Python/SQL & Web dev',
    date: 'JUN 2021 — DEC 2024',
    era: 'SCHOOL',
    active: false,
  },
  {
    id: '08',
    role: 'EXECUTIVE HEAD',
    place: 'Army Public School, Delhi Cantt',
    date: 'MAY 2023 — MAR 2024',
    era: 'SCHOOL',
    active: false,
  },
];

export const credentials = [
  {
    id: '01',
    title: 'IBM SkillsBuild Virtual Internship in Cyber Security',
    meta: 'ISSUED SEP 2026 · INTERNSHIP JUL 21–SEP 23, 2026 · VIA FSP',
  },
  {
    id: '02',
    title: 'Exploratory Data Analysis — FutureSkills Prime',
    meta: 'AUG 2026 · NASSCOM IT-ITeS SSC · GOLD CATEGORY',
  },
  {
    id: '03',
    title: 'AI For All · AI Appreciate & AI Aware Badges',
    meta: 'NOV 2022 · MINISTRY OF EDUCATION, GOVERNMENT OF INDIA',
  },
  {
    id: '04',
    title: 'Best Speaker — National English Debate & All Rounder of the Year',
    meta: 'ARMY WELFARE EDUCATION SOCIETY · DEC 2024 & AUG 2024',
  },
  {
    id: '05',
    title: 'National English Debate & National Debating Championship',
    meta: 'DIRECTORATE OF EDUCATION, NEW DELHI · 2021, 2022 & 2023',
  },
];

export const totalScreenshots = projects.reduce((sum, p) => sum + p.images.length, 0);
