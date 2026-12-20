import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import {
  Activity, ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Award, BatteryCharging,
  Bot, BrainCircuit, BriefcaseBusiness, Check, CheckCircle2, ChevronDown, Code2,
  Cpu, ExternalLink, FileText, Github, GraduationCap, Instagram, Linkedin, Lock,
  Mail, Menu, MessageCircle, Mic2, Radio, Send, ShieldCheck, Sparkles, Terminal,
  Workflow, X, Zap
} from 'lucide-react';

type Mission = {
  mark: string;
  category: string;
  title: string;
  oneLine: string;
  summary: string;
  stack: string[];
  image: string;
  source: string;
  demo?: string;
  status: string;
  objective: string;
  armour: string;
  challenge: string;
  result: string;
  lesson: string;
};

const MISSION_ORDER = ['MARK I', 'MARK II', 'MARK III', 'MARK IV', 'MARK V'];

const missions: Mission[] = [
  {
    mark: 'MARK IV', category: 'PRIMARY VENTURE / FULL-STACK CLIENT WORK', title: 'Gleeful Creations',
    oneLine: 'A folk-art and art-education venture brought into a connected digital experience.',
    summary: 'A full-stack website and admin portal for an Indian folk-art and art-education venture. The work spans collection pages, books, courses, workshops, custom-art enquiries, PostgreSQL storage and protected enquiry management.',
    stack: ['React', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'JWT'], image: '/images/project-gleeful-cover.webp',
    source: 'https://github.com/sglovescoffee/gleeful-creations', demo: 'https://gleefulcreations.com', status: 'LIVE WEBSITE / CLIENT PROJECT',
    objective: 'Give an art-led venture a coherent online home for collections, books, courses, workshops and custom-art enquiries, with an internal portal to manage customer requests.',
    armour: 'React and JavaScript for the customer experience; Node.js and Express for REST APIs; PostgreSQL for persistent enquiry data; JWT-based sessions and protected admin routes for the management portal.',
    challenge: 'The difficult part was connecting a multi-page creative storefront to an authenticated admin workflow without exposing internal enquiry operations. The project brought together route protection, cookie sessions, database queries, validation and a usable admin interface.',
    result: 'A live public website plus an admin dashboard with enquiry listing, status updates, private notes and aggregate enquiry statistics. Current involvement is project-based; day-to-day CEO responsibilities ended in April 2026.',
    lesson: 'Treat the customer-facing experience and the internal operating workflow as one product. Keep public forms, admin permissions and data handling designed together.'
  },
  {
    mark: 'MARK I', category: 'DEFENSIVE CYBERSECURITY / PYTHON', title: 'Malware Analysis & Triage Framework',
    oneLine: 'A safe static-analysis workflow for inspecting suspicious files without executing them.',
    summary: 'A defensive static-analysis toolkit for preliminary triage of suspicious files. It computes SHA-256 hashes, extracts printable strings and indicators, calculates entropy and produces structured reports without executing the file under analysis.',
    stack: ['Python', 'YARA', 'SHA-256', 'MITRE ATT&CK', 'CLI'], image: '/images/project-malware.webp',
    source: 'https://github.com/sglovescoffee/malware-analysis-framework-pbel', status: 'ACADEMIC BUILD / TESTS PASS',
    objective: 'Create a repeatable first-pass workflow for analysts to inspect a suspicious sample and produce evidence that can be reviewed without running the file.',
    armour: 'Python CLI, SHA-256 hashing, printable-string extraction, IOC parsing, Shannon entropy, transparent risk scoring, YARA rule matching and Markdown/JSON report generation.',
    challenge: 'The core constraint was safety: the target file must never be executed. The framework therefore relies on static inspection and clearly labels its risk score as an indicator rather than a verdict.',
    result: 'Generated structured triage reports with file metadata, hashes, entropy, extracted indicators and risk notes. The supplied automated test run passed all three tests.',
    lesson: 'Static analysis helps prioritise investigation, but it cannot prove that a file is safe. Preserve evidence, communicate uncertainty and keep the workflow non-executing.'
  },
  {
    mark: 'MARK II', category: 'WORKFLOW AUTOMATION / AI', title: 'ProcureShield AI',
    oneLine: 'A procurement exception-resolution prototype that turns invoice mismatches into reviewable actions.',
    summary: 'A procurement exception-resolution prototype that compares invoices with purchase orders and delivery evidence, scores risk, recommends next actions and records simulated decisions in an audit trail.',
    stack: ['Python', 'SQL', 'SQLite', 'Streamlit', 'Rules Engine'], image: '/images/project-procureshield.webp',
    source: 'https://github.com/sglovescoffee/procureshield-ai', status: 'PROTOTYPE / SIMULATED ACTIONS',
    objective: 'Help a procurement reviewer investigate exceptions by surfacing discrepancies and recommending a controlled next step instead of relying on manual cross-checking alone.',
    armour: 'Python and SQL for the decision logic and data checks; SQLite for prototype persistence; Streamlit for the investigation dashboard; rule-based scoring and an action-verification flow.',
    challenge: 'The system needed to distinguish detection from execution. Payment holds and evidence requests are simulated and recorded for demonstration; no real payment system is connected.',
    result: 'A working dashboard showing invoice totals, exceptions, risk scores, recommended decisions, simulated actions and audit events. The displayed sample included six invoices and five exceptions.',
    lesson: 'Automation should make decisions explainable and reversible. Simulated execution must be clearly separated from real-world financial operations.'
  },
  {
    mark: 'MARK III', category: 'DATA APPLICATIONS / OCEAN INTELLIGENCE', title: 'OceanEmbed-NIO',
    oneLine: 'A prototype exploring subsurface ocean-temperature reconstruction from surface indicators.',
    summary: 'A Smart India Hackathon 2026 project concept exploring subsurface ocean-temperature reconstruction from ocean indicators, combining a Streamlit interface, FastAPI endpoints and a Random Forest baseline.',
    stack: ['Python', 'FastAPI', 'Streamlit', 'Pydantic', 'scikit-learn'], image: '/images/project-oceanembed.webp',
    source: 'https://github.com/sglovescoffee/oceanembed-nio', status: 'HACKATHON CONCEPT / SYNTHETIC BASELINE',
    objective: 'Explore whether surface ocean indicators can support a prototype workflow for estimating subsurface temperature profiles across the North Indian Ocean.',
    armour: 'Streamlit for the interactive dashboard, FastAPI for backend prediction endpoints, Pydantic for request validation and a Random Forest regression baseline for initial experimentation.',
    challenge: 'The key limitation is data validity. The current model was trained on synthetic data, so the output is a demonstration of the pipeline rather than an operational ocean forecast or warning.',
    result: 'A working interface and API flow with input controls, prediction summaries, depth-profile visualisation and validation schemas. Real GLORYS/Copernicus ingestion and independent ARGO validation remain future milestones.',
    lesson: 'A convincing dashboard is not evidence of scientific validity. Real-world data integration, independent validation and clear uncertainty reporting must come before operational claims.'
  },
  {
    mark: 'MARK V', category: 'SECURITY / APPLIED CRYPTOGRAPHY', title: 'Digital Election System',
    oneLine: 'An academic voting prototype focused on ballot confidentiality and verifiable audit records.',
    summary: 'An academic voting-system prototype exploring role-based access, one-vote eligibility, AES-256-GCM ballot encryption, RSA-OAEP key protection and a SHA-256 hash-chained audit trail.',
    stack: ['Python', 'Flask', 'SQLite', 'AES-256-GCM', 'RSA-OAEP', 'SHA-256'], image: '/images/project-election.webp',
    source: 'https://github.com/sglovescoffee/digital-election-system-prototype', status: 'ACADEMIC PROTOTYPE / NOT FOR REAL ELECTIONS',
    objective: 'Demonstrate how a local prototype can separate voter, administrator and auditor workflows while exploring confidentiality and integrity controls.',
    armour: 'Flask and SQLite for the local workflow; AES-256-GCM for ballot encryption; RSA-3072/OAEP for key protection; role-based access, password hashing, CSRF protection and SHA-256 hash-chained audit records.',
    challenge: 'The prototype must distinguish a successful local integrity check from the security assurance required by a real election. It is not certified, independently audited or suitable for conducting elections.',
    result: 'The local demo showed role-specific pages and a successful audit-chain verification of four linked records. No encrypted ballots had been submitted in the captured demo state.',
    lesson: 'Cryptography is only one layer. Real election systems require independent security review, operational governance, accessibility, threat modelling and verifiable end-to-end processes.'
  }
];

const experience = [
  {
    label: 'VIRTUAL INTERNSHIP', period: 'JUL 2026 — SEP 2026', role: 'Cybersecurity Intern', org: 'IBM SkillsBuild · via FutureSkills Prime',
    body: 'Completed structured learning in cybersecurity fundamentals, common threats, vulnerabilities and defensive practices. Built a Malware Analysis & Reverse Engineering Framework using safe static inspection, IOC extraction, entropy analysis and structured reporting.'
  },
  {
    label: 'PRIMARY VENTURE / CLIENT PROJECTS', period: 'OCT 2020 — PRESENT', role: 'Co-Founder · Project-based involvement', org: 'Gleeful Creations',
    body: 'Co-founded an Indian folk-art and art-education venture spanning books, learning programmes, custom paintings and handmade work. Current involvement is project-based, including selected digital initiatives and planning. Previously held day-to-day CEO responsibilities through April 2026.'
  },
  {
    label: 'TEAM LEADERSHIP', period: 'SEP 2025 — FEB 2026', role: 'Team Lead', org: 'Altior Group',
    body: 'Coordinated communication between team members and leadership, supported execution of group initiatives and helped maintain task ownership and delivery quality.'
  },
  {
    label: 'PAST VENTURE ROLE', period: 'JUN 2026 — OCT 2026', role: 'Co-Founder & Chief Executive Officer', org: 'QUANTM',
    body: 'Contributed to early-stage planning, service positioning and project discussions for a digital-services venture focused on website development and digital solutions. Historical role; no current affiliation.'
  }
];

const modules = [
  { name: 'Python', area: 'PROGRAMMING CORE', mark: 'MARK III', status: 'USED IN MULTIPLE PROJECTS', description: 'CLI tools, data workflows, static analysis and prototype logic.', tags: ['Malware Lab', 'ProcureShield', 'OceanEmbed'] },
  { name: 'SQL / PostgreSQL / SQLite', area: 'DATA SYSTEMS', mark: 'MARK II', status: 'PROJECT-TESTED', description: 'Relational data modelling, queries, persistence and enquiry workflows.', tags: ['Gleeful', 'ProcureShield', 'Library System'] },
  { name: 'React / JavaScript', area: 'INTERFACE ENGINEERING', mark: 'MARK II', status: 'PROJECT-TESTED', description: 'Responsive interfaces, interactive components and front-end integration.', tags: ['Gleeful', 'Portfolio'] },
  { name: 'Node.js / Express / FastAPI / Flask', area: 'BACKEND ARMOUR', mark: 'MARK II', status: 'PROJECT-TESTED', description: 'REST endpoints, validation, middleware, authentication and application flows.', tags: ['Gleeful', 'OceanEmbed', 'Election'] },
  { name: 'Defensive Cybersecurity', area: 'SECURITY SYSTEMS', mark: 'MARK II', status: 'APPLIED FUNDAMENTALS', description: 'Static analysis, SHA-256, IOC extraction, entropy, YARA basics, RBAC and JWT.', tags: ['IBM SkillsBuild', 'Malware Lab'] },
  { name: 'Communication / Leadership', area: 'HUMAN INTERFACE', mark: 'MARK XL', status: 'FIELD-TESTED', description: 'Anchoring, public speaking, event operations, team coordination and student leadership.', tags: ['15+ Events', '10+ Roles', 'Debate'] }
];

const leadershipRoles = [
  ['QUANTM', 'Co-Founder & CEO · Past Venture Role', 'JUN 2026 — OCT 2026'],
  ['GLEEFUL CREATIONS', 'Co-Founder · Venture & Project Contributions', 'OCT 2020 — PRESENT'],
  ['ALTIOR GROUP', 'Team Lead · Team Coordination & Execution', 'SEP 2025 — FEB 2026'],
  ['GNIOT CULTURAL GROUP', 'Event Operations & Anchoring · Core Member', 'OCT 2025 — PRESENT'],
  ['FRESHERS PARTY 2K26', 'Event Operations & Anchoring Lead', '2026'],
  ['SHUBHARAMBH 2K26', 'Event Coordinator & Anchor', '2026'],
  ['APS TECHNICAL CLUB', 'Technical Club · Core Contributor', 'JUN 2021 — DEC 2024'],
  ['APS MUN CLUB', 'Founding Member · Model United Nations', 'JUL 2023 — DEC 2024'],
  ['ARMY PUBLIC SCHOOL', 'Student Leadership & Activity Coordination', 'MAY 2023 — MAR 2024'],
  ['APS ORATORY CLUB', 'Oratory Programmes & Public-Speaking Lead', 'SEP 2023 — DEC 2024'],
  ['ARMY PUBLIC SCHOOL', 'Head Boy · Student Representative', 'APR 2024 — JAN 2025']
] as const;

const missionLog = [
  { date: 'OCT 2025 — PRESENT', title: 'Campus Event Operations', type: 'EVENTS / OPERATIONS', body: 'GNIOT Cultural Group involvement across event operations, volunteer coordination, anchoring, Freshers and Shubharambh programmes.' },
  { date: 'JUL — SEP 2026', title: 'IBM SkillsBuild Cybersecurity Internship', type: 'INTERNSHIP / CYBERSECURITY', body: 'Completed the virtual internship via FutureSkills Prime and developed a defensive static malware-analysis project.' },
  { date: 'AUG 2026', title: 'Exploratory Data Analysis / Gold', type: 'CREDENTIAL', body: 'Cleared the FutureSkills Prime assessment in the Gold category, aligned to NASSCOM IT-ITeS SSC competency standards.' },
  { date: '2026', title: 'Project Workbench', type: 'ENGINEERING', body: 'Built and documented projects across cybersecurity, workflow automation, ocean-data applications, full-stack development and applied cryptography.' },
  { date: '2026', title: 'Smart India Hackathon / OceanEmbed-NIO', type: 'HACKATHON', body: 'Participated in Smart India Hackathon 2026 with OceanEmbed-NIO, a prototype concept for exploring subsurface ocean-temperature reconstruction from surface indicators.' },
  { date: 'AUG 2025', title: 'GNIOT / B.Tech CSE', type: 'EDUCATION', body: 'Started the Computer Science and Engineering programme at Greater Noida Institute of Technology, affiliated with AKTU.' },
  { date: '2024', title: 'Debate & Recognition', type: 'AWARDS', body: 'Best Speaker at the National English Debate and All Rounder of the Year; continued participation in national-level debate platforms.' },
  { date: '2021 — 2024', title: 'Leadership & Oratory', type: 'LEADERSHIP', body: 'Technical Club, MUN Club, student activity coordination, Oratory Club leadership and Head Boy responsibilities across successive school years.' },
  { date: '2013 — 2025', title: 'Army Public School / Delhi Cantt', type: 'EDUCATION', body: 'School years shaped by technical-club work, MUN, debating, public speaking and student leadership. Class X: 96.8% · Class XII: 73.5%.' }
];

const awards = [
  { title: 'Best Speaker', event: 'National English Debate · Army Welfare Education Society', date: 'DEC 2024' },
  { title: 'All Rounder of the Year', event: 'Army Public School, Delhi Cantt', date: 'AUG 2024' },
  { title: 'National English Debate', event: 'Directorate of Education, New Delhi', date: 'DEC 2023' },
  { title: 'National Debating Championship', event: 'National-level participation', date: '2021 & 2022' }
];

const certificates = [
  { title: 'Exploratory Data Analysis', issuer: 'FutureSkills Prime · NASSCOM IT-ITeS SSC', date: '08 AUG 2026', detail: 'GOLD CATEGORY · 70% AND ABOVE', image: '/images/certificate-data-analysis.webp' },
  { title: 'Virtual Internship in Cyber Security', issuer: 'IBM SkillsBuild · via FutureSkills Prime', date: '21 JUL — 23 SEP 2026', detail: 'VIRTUAL INTERNSHIP', image: '/images/certificate-ibm-cybersecurity.webp' },
  { title: 'AI For All', issuer: 'Ministry of Education · Government of India', date: 'NOV 2022', detail: 'AI APPRECIATE + AI AWARE BADGES', image: '' }
];

const navItems = [
  ['Arc Reactor', 'about'], ['Armory', 'armory'], ['Workshop', 'projects'],
  ['Experience', 'experience'], ['Mission Log', 'mission-log'], ['Initiate Protocol', 'contact']
] as const;

type ChatMessage = { role: 'friday' | 'user'; text: string };

function ArcReactor({ size = 'large', onClick }: { size?: 'small' | 'large'; onClick?: () => void }) {
  return (
    <button className={`arc-reactor arc-reactor-${size}`} type="button" onClick={onClick} aria-label="Arc reactor. Click three times to switch interface theme">
      <span className="arc-ring ring-outer"/><span className="arc-ring ring-middle"/><span className="arc-ring ring-inner"/>
      <span className="arc-spokes"/><span className="arc-core"><i/></span><span className="arc-crosshair arc-crosshair-x"/><span className="arc-crosshair arc-crosshair-y"/>
    </button>
  );
}

function SectionHeader({ n, label, tag }: { n: string; label: string; tag?: string }) {
  return <div className="section-header"><span className="section-index">{n}</span><span className="section-rule"/><span className="section-label">{label}</span>{tag && <span className="section-tag">{tag}</span>}</div>;
}

type RevealVariant = 'rise' | 'left' | 'right' | 'zoom' | 'wipe' | 'tilt' | 'pop';

function Reveal({ children, className = '', delay = 0, variant = 'rise' }: { children: ReactNode; className?: string; delay?: number; variant?: RevealVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const activate = () => node.classList.add('is-visible');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      activate();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        activate();
        observer.unobserve(node);
      }
    }, { threshold: 0.05, rootMargin: '0px 0px 7% 0px' });
    observer.observe(node);
    const fallback = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) activate();
    };
    window.addEventListener('scroll', fallback, { passive: true });
    window.addEventListener('pageshow', fallback);
    requestAnimationFrame(fallback);
    const timer = window.setTimeout(fallback, 1200);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', fallback);
      window.removeEventListener('pageshow', fallback);
      window.clearTimeout(timer);
    };
  }, []);
  return <div ref={ref} className={`reveal reveal-${variant} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function replyFriday(input: string): string {
  const q = input.toLowerCase();
  if (/who|about|introduce|shreyansh/.test(q)) return 'Shreyansh Gupta is a B.Tech Computer Science & Engineering student at GNIOT. His work sits across software engineering, backend development, cybersecurity, data applications and workflow automation. He also has a long-running track record in student leadership, anchoring and public speaking.';
  if (/gleeful|work|job|venture|company|profile/.test(q)) return 'Gleeful Creations is Shreyansh’s primary venture profile. He co-founded the Indian folk-art and art-education business in 2020. His current involvement is project-based, including selected digital initiatives and planning; he previously handled day-to-day CEO responsibilities through April 2026.';
  if (/project|build|portfolio|workshop|repository/.test(q)) return 'Selected work includes Gleeful Creations (full-stack client website and admin portal), Malware Analysis & Triage Framework, ProcureShield AI, OceanEmbed-NIO and the Digital Election System. Each project has a mission briefing and a source-code link in the Workshop.';
  if (/skill|technology|stack|programming|language/.test(q)) return 'The technical toolkit includes Python, SQL and JavaScript; React, Node.js, Express, FastAPI and Flask; PostgreSQL and SQLite; Streamlit and scikit-learn; plus defensive-security concepts such as SHA-256, IOC extraction, entropy, YARA basics, RBAC and JWT.';
  if (/lead|volunteer|event|anchor|speak|debate|head boy|mun/.test(q)) return 'Shreyansh has held 10+ leadership roles across school, college and ventures, and contributed to 15+ events and programmes. Roles include Head Boy, Head of the Oratory Club, APS MUN Club founding member, GNIOT Cultural Group core member, event coordinator, anchoring lead and team lead.';
  if (/certificate|award|credential|ibm|intern/.test(q)) return 'Selected credentials include the IBM SkillsBuild virtual cybersecurity internship via FutureSkills Prime, a Gold-category Exploratory Data Analysis certificate from FutureSkills Prime/NASSCOM, and AI For All badges. Recognition includes Best Speaker and All Rounder of the Year.';
  if (/contact|email|instagram|github|linkedin|reach/.test(q)) return 'You can reach Shreyansh at shreyanshgupta.main@gmail.com. GitHub: github.com/sglovescoffee · LinkedIn: linkedin.com/in/shreyanshguptaa · Instagram: @shreyanshguptaaa.';
  if (/education|college|study|gniot|degree/.test(q)) return 'Shreyansh is pursuing a B.Tech in Computer Science & Engineering at Greater Noida Institute of Technology (GNIOT), affiliated with AKTU. He studied at Army Public School, Delhi Cantt.';
  if (/location|where|based/.test(q)) return 'Shreyansh is based in the Delhi–NCR region of India and studies at GNIOT in Greater Noida.';
  return 'I can help with Shreyansh’s background, Gleeful Creations, technical projects, skills, leadership, education, credentials or contact details. Try asking about one of those.';
}

function ProjectModal({ project, onClose }: { project: Mission; onClose: () => void }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', closeOnEscape); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <article className="mission-modal" role="dialog" aria-modal="true" aria-labelledby="mission-modal-title">
        <div className="modal-topline"><span>SG-01 / MISSION BRIEFING / {project.mark}</span><button onClick={onClose} aria-label="Close mission briefing"><X size={19}/></button></div>
        <div className="modal-heading"><span>{project.category}</span><h2 id="mission-modal-title">{project.title}</h2><p>{project.oneLine}</p><b className="status-tag">{project.status}</b></div>
        <div className="modal-image"><img src={project.image} alt={`${project.title} project screen`} /></div>
        <div className="mission-brief-grid">
          <div><span>01 / OBJECTIVE</span><p>{project.objective}</p></div>
          <div><span>02 / ARMOUR USED</span><p>{project.armour}</p></div>
          <div><span>03 / CHALLENGE</span><p>{project.challenge}</p></div>
          <div><span>04 / RESULT</span><p>{project.result}</p></div>
          <div className="mission-lesson"><span>05 / LESSON</span><p>{project.lesson}</p></div>
        </div>
        <div className="modal-footer"><div className="tech-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="modal-actions">{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">LIVE SITE <ExternalLink size={14}/></a>}<a href={project.source} target="_blank" rel="noreferrer">SOURCE CODE <Github size={14}/></a></div></div>
      </article>
    </div>
  );
}

function FridayPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'friday', text: 'Good day. I’m FRIDAY, Shreyansh’s profile assistant. Ask me about his work, projects, leadership, skills or background.' }
  ]);
  const [input, setInput] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' }); }, [messages]);
  const send = (value = input) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setMessages(prev => [...prev, { role: 'user', text: trimmed }, { role: 'friday', text: replyFriday(trimmed) }]);
    setInput('');
  };
  return (
    <aside className="friday-panel" aria-label="FRIDAY profile assistant">
      <div className="friday-head"><div className="friday-avatar"><Bot size={20}/></div><div><strong>F.R.I.D.A.Y.</strong><span>PROFILE ASSISTANT / LOCAL KNOWLEDGE BASE</span></div><button onClick={onClose} aria-label="Close FRIDAY"><X size={18}/></button></div>
      <div className="friday-status"><i/> SYSTEM ONLINE <span>SG-01 PROFILE DATASET</span></div>
      <div className="friday-messages" ref={listRef}>
        {messages.map((message, index) => <div key={index} className={`friday-message ${message.role}`}><span>{message.role === 'friday' ? 'FRIDAY' : 'YOU'}</span><p>{message.text}</p></div>)}
      </div>
      <div className="friday-prompts"><button onClick={() => send('Tell me about Shreyansh')}>WHO IS SHREYANSH?</button><button onClick={() => send('Tell me about Gleeful Creations')}>GLEEFUL CREATIONS</button><button onClick={() => send('What projects has he built?')}>PROJECT FILES</button></div>
      <form className="friday-input" onSubmit={event => { event.preventDefault(); send(); }}><input value={input} onChange={event => setInput(event.target.value)} placeholder="Ask me anything about Shreyansh…" aria-label="Ask FRIDAY a question"/><button type="submit" aria-label="Send message"><Send size={17}/></button></form>
      <div className="friday-foot">LOCAL PROFILE ASSISTANT · ANSWERS ARE BASED ON THE PUBLISHED PORTFOLIO</div>
    </aside>
  );
}

function DoomOverlay({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [onClose]);
  return <div className="doom-overlay" role="dialog" aria-modal="true" aria-label="Doom protocol easter egg" onMouseDown={event => event.target === event.currentTarget && onClose()}>
    <div className="doom-card"><button className="doom-close" onClick={onClose} aria-label="Close Doom protocol"><X/></button><div className="doom-crest"><svg viewBox="0 0 160 170" aria-hidden="true"><path d="M80 8 139 33 132 111 80 158 28 111 21 33Z" fill="none" stroke="currentColor" strokeWidth="3"/><path d="M80 22 124 42 118 103 80 139 42 103 36 42Z" fill="rgba(80,210,165,.08)" stroke="currentColor"/><path d="M52 68 69 58 80 76 91 58 108 68 101 105 80 119 59 105Z" fill="none" stroke="currentColor" strokeWidth="3"/><path d="M57 80 72 84 M103 80 88 84 M71 105 89 105" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/><path d="M80 9V1 M19 32 6 25 M141 32 154 25" stroke="currentColor" strokeWidth="3"/></svg></div><span>UNAUTHORISED SIGNAL / LATVERIA</span><h2>DOOM<br/><em>PROTOCOL.</em></h2><p>A foreign intelligence has entered the channel. Victor von Doom sends his regards.</p><b>THE ARMOUR IS NOT IMPRESSED.</b><button className="doom-return" onClick={onClose}>RESTORE SYSTEM CONTROL <ArrowRight size={15}/></button></div>
  </div>;
}

export default function App() {
  const [bootComplete, setBootComplete] = useState(false);
  const [bootProgress, setBootProgress] = useState(0);
  const [bootLine, setBootLine] = useState(0);
  const [clock, setClock] = useState('--:--:--');
  const [menuOpen, setMenuOpen] = useState(false);
  const [fridayOpen, setFridayOpen] = useState(false);
  const [doomOpen, setDoomOpen] = useState(false);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [notice, setNotice] = useState('');
  const [copied, setCopied] = useState(false);
  const [latveriaTheme, setLatveriaTheme] = useState(false);
  const [dustMode, setDustMode] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [transmitStatus, setTransmitStatus] = useState('ENCRYPTED CHANNEL / STANDBY');
  const [powerOn, setPowerOn] = useState(false);
  const bootLines = ['INITIALISING SG-01 CORE', 'CONNECTING TO J.A.R.V.I.S.', 'CALIBRATING HOLOGRAPHIC ARRAY', 'RUNNING SUIT DIAGNOSTICS', 'SYSTEMS ONLINE', 'WELCOME BACK, SIR.'];
  const toastTimer = useRef<number | undefined>(undefined);
  const commandBuffer = useRef('');
  const konamiBuffer = useRef<string[]>([]);
  const reactorClicks = useRef(0);
  const reactorResetTimer = useRef<number | undefined>(undefined);
  const progressRef = useRef<HTMLDivElement>(null);
  const roles = ['ENGINEER', 'BUILDER', 'ORATOR', 'SYSTEMS THINKER', 'TEAM LEAD'];

  const notify = (text: string) => {
    setNotice(text);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setNotice(''), 3600);
  };

  useEffect(() => {
    const started = performance.now();
    const progressTimer = window.setInterval(() => {
      const elapsed = performance.now() - started;
      setBootProgress(Math.min(100, Math.round((elapsed / 2900) * 100)));
      setBootLine(Math.min(5, Math.floor(elapsed / 480)));
    }, 35);
    const finish = window.setTimeout(() => {
      setBootProgress(100);
      setBootLine(5);
      window.setTimeout(() => setBootComplete(true), 430);
    }, 2900);
    return () => { window.clearInterval(progressTimer); window.clearTimeout(finish); };
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(now));
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex(index => (index + 1) % roles.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    console.info('%cSG-01 / PERSONAL SYSTEMS ONLINE.', 'color:#f3c969;font-weight:bold;font-size:14px;letter-spacing:2px;');
    const originalTitle = document.title;
    const onVisibility = () => { document.title = document.hidden ? 'Come back, Sir...' : originalTitle; };
    document.addEventListener('visibilitychange', onVisibility);

    const sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setFridayOpen(open => !open);
        setMenuOpen(false);
        return;
      }
      if (event.key === 'Escape') { setFridayOpen(false); setDoomOpen(false); setSelectedMission(null); }
      konamiBuffer.current = [...konamiBuffer.current, event.key].slice(-sequence.length);
      if (sequence.every((key, index) => key.toLowerCase() === konamiBuffer.current[index]?.toLowerCase())) {
        notify('MARK 85 ACTIVATED // NANOTECH SYSTEMS ONLINE');
        konamiBuffer.current = [];
      }
      const target = event.target as HTMLElement | null;
      const typingField = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (typingField || event.key.length !== 1 || !/[a-z]/i.test(event.key)) return;
      commandBuffer.current = (commandBuffer.current + event.key.toLowerCase()).slice(-8);
      if (commandBuffer.current.endsWith('jarvis')) { setFridayOpen(true); notify('FRIDAY CHANNEL OPEN'); commandBuffer.current = ''; }
      if (commandBuffer.current.endsWith('snap')) { setDustMode(true); notify('SNAP PROTOCOL // REASSEMBLING INTERFACE'); window.setTimeout(() => setDustMode(false), 2200); commandBuffer.current = ''; }
      if (commandBuffer.current.endsWith('doom')) { setDoomOpen(true); notify('LATVERIAN SIGNAL DETECTED'); commandBuffer.current = ''; }
    };
    window.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('visibilitychange', onVisibility); window.removeEventListener('keydown', onKey); document.title = originalTitle; };
  }, []);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 0 && hour < 4) {
      const timer = window.setTimeout(() => notify(`Sir, it's ${hour === 0 ? 'midnight' : `${hour} AM`}. Shall I order coffee?`), 1800);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const nav = navigator as Navigator & { getBattery?: () => Promise<{ level: number; addEventListener: (type: string, listener: () => void) => void }> };
    let battery: Awaited<ReturnType<NonNullable<typeof nav.getBattery>>> | undefined;
    let warned = false;
    const check = () => {
      if (battery && battery.level < 0.2 && !warned) {
        warned = true;
        notify('POWER BELOW 20% // PLEASE CONNECT TO THE ARC REACTOR');
      }
    };
    nav.getBattery?.().then(result => { battery = result; check(); battery.addEventListener('levelchange', check); }).catch(() => undefined);
    return () => { /* Battery API support varies by browser. */ };
  }, []);

  useEffect(() => {
    let lastWidth = window.innerWidth;
    let alreadyWarned = false;
    const resize = () => {
      const width = window.innerWidth;
      if (width < 480 && lastWidth >= 480 && !alreadyWarned) { notify('SUIT COMPRESSION IN PROGRESS'); alreadyWarned = true; }
      if (width >= 480) alreadyWarned = false;
      lastWidth = width;
    };
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    let raf = 0;
    const pointer = document.querySelector<HTMLElement>('.targeting-reticle');
    const progress = progressRef.current;
    const update = (event: PointerEvent) => {
      if (pointer) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          pointer.style.left = `${event.clientX}px`;
          pointer.style.top = `${event.clientY}px`;
        });
      }
    };
    const click = (event: PointerEvent) => {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      const ripple = document.createElement('span');
      ripple.className = 'repulsor-ripple';
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 850);
    };
    const scroll = () => {
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener('pointermove', update, { passive: true });
    window.addEventListener('pointerdown', click, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', scroll);
    scroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', update);
      window.removeEventListener('pointerdown', click);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', scroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen && !fridayOpen && !doomOpen && !selectedMission) document.body.style.overflow = '';
    else document.body.style.overflow = '';
  }, [menuOpen, fridayOpen, doomOpen, selectedMission]);

  const goTo = (id: string) => {
    setMenuOpen(false);
    const node = document.getElementById(id);
    node?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('shreyanshgupta.main@gmail.com');
      setCopied(true);
      notify('EMAIL COPIED TO CLIPBOARD');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = 'mailto:shreyanshgupta.main@gmail.com';
    }
  };

  const activateReactor = () => {
    setPowerOn(on => !on);
    reactorClicks.current += 1;
    if (reactorResetTimer.current) window.clearTimeout(reactorResetTimer.current);
    reactorResetTimer.current = window.setTimeout(() => { reactorClicks.current = 0; }, 1600);
    if (reactorClicks.current >= 3) {
      setLatveriaTheme(theme => !theme);
      reactorClicks.current = 0;
      notify(latveriaTheme ? 'STARK SYSTEMS RESTORED' : 'LATVERIAN OVERRIDE // THEME SHIFTED');
    }
  };

  const transmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const subject = String(data.get('subject') || 'Portfolio enquiry').trim();
    const message = String(data.get('message') || '').trim();
    const body = `Hello Shreyansh,\n\n${message}\n\nRegards,\n${name}`;
    setTransmitStatus('TRANSMISSION PREPARED / OPENING MAIL CLIENT');
    window.location.href = `mailto:shreyanshgupta.main@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className={`app-shell js-reveal ${latveriaTheme ? 'theme-latveria' : 'theme-stark'} ${dustMode ? 'dust-mode' : ''}`}>
      {!bootComplete && <div className="boot-screen" role="status" aria-live="polite">
        <div className="boot-top"><span>SG-01 / STARK-INSPIRED PERSONAL SYSTEM</span><span>SECURE LOCAL BOOT / V 1.0.8</span></div>
        <div className="boot-center"><ArcReactor/><span className="boot-orbit-label">REACTOR CORE / INITIALISING</span><div className="boot-percent">{bootProgress}<small>%</small></div><div className="boot-progress"><i style={{ width: `${bootProgress}%` }}/></div><div className="boot-console">{bootLines.slice(0, bootLine + 1).map((line, index) => <p key={line} className={index === bootLine ? 'current' : ''}><b>{index === bootLine ? '›' : '✓'}</b> {line}</p>)}</div><div className="boot-welcome">{bootProgress >= 82 ? 'WELCOME BACK, SIR.' : 'PLEASE STAND BY.'}</div></div>
        <div className="boot-bottom"><span>IDENTITY: SHREYANSH GUPTA</span><button onClick={() => { setBootProgress(100); setBootComplete(true); }}>SKIP BOOT <ArrowUpRight size={12}/></button><span>POWER / 100%</span></div>
      </div>}

      <div className="scanlines" aria-hidden="true"/><div className="global-grid" aria-hidden="true"/><div className="targeting-reticle" aria-hidden="true"><i/><b/></div><div className="scroll-progress" ref={progressRef}/>

      <header className="hud-nav">
        <a className="hud-brand" href="#home" onClick={event => { event.preventDefault(); goTo('home'); }}><span className="hud-brand-mark">SG<span>01</span></span><span><b>SHREYANSH GUPTA</b><small>PERSONAL ARMOUR INTERFACE</small></span></a>
        <nav>{navItems.map(([label, id], index) => <a key={id} href={`#${id}`} onClick={event => { event.preventDefault(); goTo(id); }}><small>0{index + 1}</small>{label}</a>)}</nav>
        <div className="hud-status"><span className="hud-clock"><Activity size={13}/>{clock}</span><span className="hud-power"><i/>CORE 100%</span><button className="hud-menu" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={18}/></button></div>
      </header>

      {menuOpen && <div className="nav-overlay" role="dialog" aria-modal="true" aria-label="Navigation menu"><div className="nav-overlay-top"><span>SG-01 / NAVIGATION</span><button onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X/></button></div>{navItems.map(([label, id], index) => <a key={id} href={`#${id}`} onClick={event => { event.preventDefault(); goTo(id); }}><small>0{index + 1}</small>{label}<ArrowUpRight size={17}/></a>)}<div className="nav-overlay-foot">@SHREYANSHGUPTAAA / NEW DELHI, INDIA</div></div>}

      <main>
        <section className="hero-section dustable" id="home">
          <div className="hero-background-mark">SG-01</div>
          <div className="hero-reactor-anchor"><ArcReactor onClick={activateReactor}/><span>REACTOR / TAP ×3 TO SWITCH</span></div>
          <div className="hero-top-data"><span>STARK-INSPIRED SYSTEMS INTERFACE</span><span>NEW DELHI / INDIA</span><span className="live-readout"><i/> AVAILABLE FOR WHAT’S NEXT</span></div>
          <div className="hero-copy hero-copy-left"><span className="micro-label"><i/> IDENTITY CONFIRMED / CLEARANCE 03</span><h1>I AM<br/><em>SHREYANSH.</em><br/>I BUILD<br/><span>THINGS.</span></h1><p className="hero-typed">{roles[roleIndex]}<b className="typing-caret">_</b></p><p className="hero-intro">Technology is what I build. People are how I move it forward.</p><div className="hero-cta-row"><button className="btn btn-primary" onClick={() => goTo('contact')}>INITIATE COLLABORATION <ArrowUpRight size={15}/></button><button className="btn btn-ghost" onClick={() => goTo('projects')}>VIEW WORKSHOP <ArrowDownRight size={15}/></button></div></div>
          <div className="hero-hologram" aria-label="Holographic portrait of Shreyansh Gupta"><div className="holo-platform"><span>SUBJECT / SG-01</span><i/></div><div className="holo-ring holo-ring-a"/><div className="holo-ring holo-ring-b"/><div className="holo-ring holo-ring-c"/><div className="holo-scan"/><div className="holo-brackets"><i/><i/><i/><i/></div><img src="/images/hero-cutout.webp" alt="Holographic portrait of Shreyansh Gupta wearing a charcoal suit and glasses" fetchPriority="high"/><span className="holo-caption">HOLOGRAPHIC PROJECTION / STABLE</span></div>
          <div className="hero-side-readout readout-left"><span>SUIT INTEGRITY</span><strong>98.7%</strong><i><b/></i><small>DIAGNOSTIC / NOMINAL</small></div>
          <div className="hero-side-readout readout-right"><span>PROJECT FILES</span><strong>05</strong><i><b/></i><small>SELECTED BUILDS</small></div>
          <div className="hero-mini-data"><span>ROLE MATRIX</span><b>{roles[(roleIndex + 1) % roles.length]}</b><b>{roles[(roleIndex + 2) % roles.length]}</b><small>ROTATING PROFILE READOUT</small></div>
          <div className="hero-scroll"><span>SCROLL TO DEPLOY</span><i/><span>01 / 08</span></div>
        </section>

        <section className="intro-strip" aria-label="Portfolio overview"><div><strong>05</strong><span>SELECTED BUILDS</span></div><div><strong>04</strong><span>EXPERIENCE / VENTURE FILES</span></div><div><strong>10<span>+</span></strong><span>LEADERSHIP ROLES</span></div><div><strong>15<span>+</span></strong><span>EVENTS / PROGRAMMES</span></div></section>

        <section className="about-section section-titanium" id="about">
          <div className="section-inner"><SectionHeader n="01" label="ARC REACTOR / IDENTITY SCAN" tag="PERSONNEL FILE / PUBLIC"/>
            <div className="about-grid"><div className="about-heading"><Reveal><span className="eyebrow">A LITTLE CONTEXT / SUBJECT SG-01</span><h2>BUILT FROM<br/><em>CURIOSITY.</em></h2><p className="about-sig">Built from curiosity, resourcefulness and a well-used laptop.</p></Reveal><div className="scan-card"><div className="scan-card-top"><span>STARK-INSPIRED PERSONNEL FILE</span><span>NO. SG-01</span></div><div className="scan-card-main"><div className="scan-avatar">SG</div><div><h3>SHREYANSH GUPTA</h3><p>COMPUTER SCIENCE & ENGINEERING</p><span>GREATER NOIDA / INDIA</span></div></div><div className="scan-card-bottom"><span>ROLE / ENGINEER · BUILDER · ORATOR</span><b>PROFILE CLEARANCE / PUBLIC</b></div></div></div>
              <Reveal className="about-copy" delay={120}><span className="eyebrow">01 / THE INTRODUCTION</span><h3>A Computer Science & Engineering student drawn to the intersection of technology, analytical thinking and execution.</h3><p>My work spans backend development, cybersecurity, data-driven prototypes and workflow automation. Outside the editor, I’ve organised college events, led student teams, anchored programmes and spent years around debate and public speaking.</p><p>I like understanding a problem, finding its structure and making the next step tangible.</p><div className="about-tags"><span>SOFTWARE ENGINEERING</span><span>PEOPLE & SYSTEMS</span><span>PROBLEM SOLVING</span></div><button className="text-link" onClick={() => goTo('mission-log')}>FOLLOW THE MISSION LOG <ArrowDownRight size={15}/></button></Reveal>
            </div>
          </div>
        </section>

        <section className="armory-section section-gunmetal" id="armory">
          <div className="section-inner"><SectionHeader n="02" label="ARMORY / MODULE INVENTORY" tag="MARK SERIES / FIELD NOTES"/>
            <div className="section-title-row"><Reveal><span className="eyebrow">CAPABILITY MATRIX / SUIT MODULES</span><h2>THE RIGHT<br/><em>TOOLS.</em></h2></Reveal><Reveal className="section-aside" delay={100}><p>Modules are labelled by how they have been used in learning and projects, not as a claim of expert-level proficiency.</p><span>MARK I → MARK XL / DEVELOPMENT IN MOTION</span></Reveal></div>
            <div className="module-grid">{modules.map((module, index) => <Reveal key={module.name} className={`module-card module-card-${index + 1}`} delay={index * 65} variant={(['rise', 'left', 'zoom', 'right', 'tilt', 'pop'] as RevealVariant[])[index % 6]}><div className="module-card-top"><span>MODULE / 0{index + 1}</span><span className="module-state"><i/>{module.status}</span></div><div className="module-icon">{index === 0 ? <Code2/> : index === 1 ? <Workflow/> : index === 2 ? <Cpu/> : index === 3 ? <Radio/> : index === 4 ? <ShieldCheck/> : <BrainCircuit/>}</div><span className="module-area">{module.area}</span><h3>{module.name}</h3><p>{module.description}</p><div className="module-bottom"><strong>{module.mark}</strong><div className="module-tags">{module.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></Reveal>)}</div>
          </div>
        </section>

        <section className="projects-section section-carbon" id="projects">
          <div className="section-inner"><SectionHeader n="03" label="WORKSHOP / SELECTED BUILDS" tag="2024 — 2026"/>
            <div className="section-title-row projects-heading"><Reveal><span className="eyebrow">FIVE MISSIONS / FIVE DIFFERENT PROBLEMS</span><h2>BUILD.<br/><em>TEST.</em><br/>REFINE.</h2></Reveal><Reveal className="section-aside" delay={100}><p>Each build starts with a problem, a set of constraints and a working model. Open a mission file for the objective, stack, challenge, result and lesson.</p><span>SELECT A PROJECT TO OPEN ITS MISSION BRIEFING</span></Reveal></div>
            <div className="project-list">{[...missions].sort((a, b) => MISSION_ORDER.indexOf(a.mark) - MISSION_ORDER.indexOf(b.mark)).map((project, index) => <Reveal key={project.mark} className={`project-row ${index % 2 ? 'reverse' : ''}`} delay={index * 55} variant={index % 2 ? 'right' : 'left'}><div className="project-visual"><div className="project-visual-head"><span>{project.mark} / VISUAL FEED</span><span className="project-feed"><i/> IMAGE FEED / LIVE PREVIEW</span></div><button className="project-image-button" onPointerMove={event => { const rect = event.currentTarget.getBoundingClientRect(); const x = (event.clientX - rect.left) / rect.width - .5; const y = (event.clientY - rect.top) / rect.height - .5; event.currentTarget.style.setProperty("--tilt-x", `${x * 3}deg`); event.currentTarget.style.setProperty("--tilt-y", `${-y * 3}deg`); }} onPointerLeave={event => { event.currentTarget.style.setProperty("--tilt-x", "0deg"); event.currentTarget.style.setProperty("--tilt-y", "0deg"); }} onClick={() => setSelectedMission(project)} aria-label={`Open ${project.title} mission briefing`}><span className="image-corner c-tl"/><span className="image-corner c-tr"/><span className="image-corner c-bl"/><span className="image-corner c-br"/><img src={project.image} alt={`${project.title} project interface preview`} loading="lazy"/><span className="image-open">OPEN MISSION FILE <ArrowUpRight size={14}/></span></button><div className="project-visual-foot"><span>ORIGINAL PROJECT CAPTURE / UNCROPPED</span><span>{project.status}</span></div></div><div className="project-info"><div className="project-info-top"><strong>{project.mark}</strong><span>{project.category}</span></div><h3>{project.title}</h3><h4>{project.oneLine}</h4><p>{project.summary}</p><div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-status"><i/>{project.status}</div><div className="project-actions"><button className="btn btn-outline" onClick={() => setSelectedMission(project)}>MISSION BRIEFING <ArrowUpRight size={14}/></button><a className="source-link" href={project.source} target="_blank" rel="noreferrer">SOURCE CODE <Github size={14}/></a>{project.demo && <a className="source-link" href={project.demo} target="_blank" rel="noreferrer">LIVE SITE <ExternalLink size={14}/></a>}</div></div></Reveal>)}</div>
            <div className="prototype-bay"><div className="prototype-bay-title"><span>WORKSHOP / CORNER 07 · PROTOTYPE POST-MORTEMS</span><h3>OPEN EDGES.<br/><em>LESSONS LOGGED.</em></h3><p>Prototype boundaries, unfinished validation and the next engineering steps. No failure theatre; just honest technical limits.</p></div><div className="prototype-bay-notes"><div><b>PROCURESHIELD AI</b><span>PAYMENT ACTIONS ARE SIMULATED / NO LIVE PAYMENT SYSTEM CONNECTED</span></div><div><b>OCEANEMBED-NIO</b><span>SYNTHETIC BASELINE / REAL DATA + ARGO VALIDATION ARE NEXT</span></div><div><b>DIGITAL ELECTION</b><span>ACADEMIC SECURITY PROTOTYPE / NOT CERTIFIED FOR REAL ELECTIONS</span></div></div></div>
          </div>
        </section>

        <section className="experience-section section-red" id="experience">
          <div className="section-inner"><SectionHeader n="04" label="CAREER FILE / EXPERIENCE" tag="WORK HISTORY"/>
            <div className="experience-intro"><Reveal><span className="eyebrow">PROFESSIONAL EXPERIENCE / SELECTED ROLES</span><h2>WORK THAT<br/><em>CONNECTS.</em></h2></Reveal><Reveal className="experience-copy" delay={100}><p>Four different environments, one consistent thread: learning quickly, taking ownership and turning plans into working outcomes. The sequence starts with the IBM internship, followed by my primary venture work at Gleeful Creations, team leadership at Altior Group and an earlier venture role at QUANTM.</p></Reveal></div>
            <div className="experience-list">{experience.map((item, index) => <Reveal className={`experience-card ${index === 1 ? 'experience-card-primary' : ''}`} key={item.org} delay={index * 70} variant={index % 2 ? 'right' : 'left'}><div className="experience-date"><span>{item.period}</span><b>{item.label}</b></div><div className="experience-detail"><h3>{item.role}</h3><h4>{item.org}</h4><p>{item.body}</p>{index === 1 && <div className="experience-inline-links"><a href="https://gleefulcreations.com" target="_blank" rel="noreferrer">VISIT WEBSITE <ExternalLink size={12}/></a><a href="https://github.com/sglovescoffee/gleeful-creations" target="_blank" rel="noreferrer">SOURCE CODE <Github size={12}/></a></div>}</div><span className="experience-num">0{index + 1}</span></Reveal>)}</div>
          </div>
        </section>

        <section className="leadership-section section-titanium" id="leadership">
          <div className="section-inner"><SectionHeader n="05" label="LEADERSHIP / HUMAN INTERFACE" tag="SCHOOL + COLLEGE + VENTURES"/>
            <div className="leadership-heading"><Reveal><span className="eyebrow">PEOPLE / OPERATIONS / COMMUNICATION</span><h2>LEAD THE<br/><em>ROOM.</em></h2></Reveal><Reveal className="leadership-summary" delay={100}><p>Leadership is more than a title. It is preparation, communication, calm execution and the ability to help a group move together.</p><div className="leadership-stats"><strong>10+<span>ROLES</span></strong><strong>15+<span>EVENTS</span></strong><strong>10K+<span>STUDENTS IMPACTED</span></strong><strong>80–100<span>VOLUNTEERS COORDINATED</span></strong></div></Reveal></div>
            <div className="roles-ledger">{leadershipRoles.map(([org, role, period], index) => <Reveal key={role} className="role-row" delay={index * 28} variant={index % 2 ? 'right' : 'left'}><span className="role-count">{String(index + 1).padStart(2, '0')}</span><div><small>{org}</small><h3>{role}</h3></div><time>{period}</time><ArrowUpRight size={15}/></Reveal>)}</div>
            <div className="leadership-foot-grid"><div className="impact-stamp"><strong>2,500<span>+</span></strong><span>STUDENTS REPRESENTED</span><small>STUDENT REPRESENTATION / ARMY PUBLIC SCHOOL, DELHI CANTT</small></div><div className="leadership-foot-copy"><span className="eyebrow">THE MIC IS A DIFFERENT KIND OF INTERFACE</span><h3>IDEAS NEED<br/><em>TO BE HEARD.</em></h3><p>Public speaking, debate, anchoring and mentoring have been a consistent part of my journey, from the Oratory Club to national debate platforms and college stages.</p></div></div>
          </div>
        </section>

        <section className="mission-log-section section-gunmetal" id="mission-log">
          <div className="section-inner"><SectionHeader n="06" label="MISSION LOG / TIMELINE" tag="2013 — PRESENT"/>
            <div className="section-title-row"><Reveal><span className="eyebrow">THE SYSTEM DOESN’T BUILD ITSELF</span><h2>CHAPTERS IN<br/><em>THE MAKING.</em></h2></Reveal><Reveal className="section-aside" delay={100}><p>Education, competitions, projects, work and leadership. A timeline of the environments and missions that shaped the current build.</p></Reveal></div>
            <div className="mission-timeline">{missionLog.map((entry, index) => <Reveal className="timeline-entry" key={entry.title} delay={index * 45} variant={index % 2 ? 'right' : 'left'}><div className="timeline-track"><span>{String(index + 1).padStart(2, '0')}</span><i/></div><div className="timeline-date">{entry.date}</div><div className="timeline-main"><span>{entry.type}</span><h3>{entry.title}</h3><p>{entry.body}</p></div><div className="timeline-state">LOGGED <CheckCircle2 size={13}/></div></Reveal>)}</div>
          </div>
        </section>

        <section className="credentials-section section-carbon" id="credentials">
          <div className="section-inner"><SectionHeader n="07" label="CLEARANCE / CREDENTIALS" tag="PROOF OF LEARNING"/>
            <div className="credential-heading"><Reveal><span className="eyebrow">LEARN SOMETHING. APPLY IT.</span><h2>KEEP MOVING<br/><em>THE BASELINE.</em></h2></Reveal><Reveal className="credential-aside" delay={100}><p>Selected credentials and recognition that sit alongside the projects and practical work.</p></Reveal></div>
            <div className="credential-list">{certificates.map((cert, index) => <Reveal className="credential-item" key={cert.title} delay={index * 70} variant={index % 2 ? 'zoom' : 'wipe'}><span className="credential-number">0{index + 1}</span><div className="credential-info"><small>{cert.issuer}</small><h3>{cert.title}</h3><span>{cert.detail}</span></div><time>{cert.date}</time>{cert.image ? <a href={cert.image} target="_blank" rel="noreferrer" aria-label={`Open ${cert.title} certificate`}><ArrowUpRight size={18}/></a> : <span className="credential-unavailable">BADGES</span>}</Reveal>)}</div>
            <div className="awards-board"><div className="awards-board-head"><span>DECORATIONS / RECOGNITION</span><span>SELECTED LOG ENTRIES</span></div>{awards.map((award, index) => <div className="award-row" key={award.title}><span>{award.date}</span><h3>{award.title}</h3><p>{award.event}</p><Award size={16}/></div>)}</div>
          </div>
        </section>

        <section className="education-section section-red" id="education">
          <div className="section-inner"><SectionHeader n="08" label="FOUNDATION / EDUCATION" tag="ACADEMIC PROFILE"/>
            <div className="education-panel"><div className="education-seal"><GraduationCap size={42}/><span>SG-01</span></div><div className="education-main"><span>AUG 2025 — PRESENT / GREATER NOIDA</span><h2>B.TECH<br/><em>COMPUTER SCIENCE.</em></h2><p>Greater Noida Institute of Technology (GNIOT) · Affiliated with Dr. A.P.J. Abdul Kalam Technical University (AKTU).</p><div className="education-pills"><span>CGPA / 7.3</span><span>BACKEND</span><span>SOFTWARE SYSTEMS</span><span>CYBERSECURITY</span></div></div><div className="education-previous"><span>PREVIOUS CHAPTER</span><h3>ARMY PUBLIC SCHOOL</h3><p>DELHI CANTT / APR 2013 — APR 2025</p><strong>96.8% <small>CLASS X</small></strong><strong>73.5% <small>CLASS XII</small></strong></div></div>
          </div>
        </section>

        <section className="contact-section section-carbon" id="contact">
          <div className="section-inner"><SectionHeader n="09" label="INITIATE PROTOCOL / CONTACT" tag="OPEN CHANNEL"/>
            <div className="contact-heading"><Reveal><span className="eyebrow">A GOOD PROBLEM IS AN INVITATION</span><h2>LET’S<br/><em>BUILD</em><br/>WHAT’S<br/>NEXT<span>.</span></h2></Reveal><Reveal className="contact-lede" delay={110}><p>Open to conversations around software engineering, backend development, cybersecurity, AI applications, internships and collaborative projects.</p><span>SHREYANSH GUPTA / NEW DELHI, INDIA</span></Reveal></div>
            <div className="contact-workspace"><Reveal className="contact-terminal-panel"><div className="terminal-bar"><span><i/><i/><i/></span><b>SG-01 / OUTBOUND TRANSMISSION</b><span>ENCRYPTED CONNECTION</span></div><div className="terminal-content"><div className="terminal-readout"><span>CHANNEL STATUS</span><strong><i/> READY TO TRANSMIT</strong></div><form onSubmit={transmit}><label>YOUR NAME<input name="name" required placeholder="Enter your name"/></label><label>SUBJECT<input name="subject" placeholder="Project / Collaboration / Opportunity"/></label><label className="message-label">MESSAGE<textarea name="message" rows={4} required placeholder="Tell me what you're working on…"/></label><button className="btn btn-primary transmit-btn" type="submit">TRANSMIT MESSAGE <Send size={15}/></button></form><div className="terminal-bottom"><span><Lock size={12}/> ENCRYPTED CONNECTION / MAILTO HANDOFF</span><span>{transmitStatus}</span></div></div></Reveal>
              <Reveal className="contact-reactor-panel" delay={130}><div className="contact-reactor-top"><span>REACTOR / SIGNAL ROUTER</span><span>UNIT SG—01</span></div><div className={`contact-reactor-core ${powerOn ? 'powered' : ''}`}><div className="reactor-orbit-line orbit-a"/><div className="reactor-orbit-line orbit-b"/><div className="reactor-orbit-line orbit-c"/><button onClick={activateReactor} aria-label="Activate reactor signal. Click three times to change theme"><span/></button></div><h3>{powerOn ? 'SIGNAL LOCKED.' : 'CORE ON STANDBY.'}</h3><p>{powerOn ? 'The communication core is active. The theme switch is hidden in the reactor.' : 'Power up the signal router. Three quick activations switch to the Latverian interface.'}</p><button className="reactor-toggle" onClick={activateReactor}>{powerOn ? 'POWER DOWN' : 'POWER UP'} <Zap size={14}/></button><div className="signal-meters"><span>POWER <b>{powerOn ? '100%' : '12%'}</b></span><i><b style={{ width: powerOn ? '100%' : '12%' }}/></i><span>SIGNAL <b>{powerOn ? 'LOCKED' : 'SEARCHING'}</b></span><i><b style={{ width: powerOn ? '100%' : '34%' }}/></i><span>ENCRYPTION <b>AES / MAIL HANDOFF</b></span></div></Reveal></div>
            <div className="contact-bottom-row"><div><span>DIRECT LINE</span><a href="mailto:shreyanshgupta.main@gmail.com">SHREYANSHGUPTA.MAIN@GMAIL.COM <ArrowUpRight size={15}/></a><button onClick={copyEmail}>{copied ? <Check size={13}/> : <Mail size={13}/>} {copied ? 'COPIED' : 'COPY EMAIL'}</button></div><div className="contact-socials"><span>EXTERNAL CHANNELS</span><a href="https://github.com/sglovescoffee" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB</a><a href="https://www.linkedin.com/in/shreyanshguptaa/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN</a><a href="https://www.instagram.com/shreyanshguptaaa/" target="_blank" rel="noreferrer"><Instagram size={16}/> INSTAGRAM</a><a href="/Shreyansh-Gupta-Resume.pdf" target="_blank" rel="noreferrer"><FileText size={16}/> RESUME</a></div></div>
            <div className="footer-stark"><span>SG-01 / PERSONAL SYSTEMS INTERFACE</span><b>STARK-INSPIRED / SG-01 VERIFIED</b><span>INDEPENDENT FAN-INSPIRED DESIGN · NOT AFFILIATED WITH MARVEL OR STARK INDUSTRIES</span><a href="#home" onClick={event => { event.preventDefault(); goTo('home'); }}>RETURN TO TOP ↑</a></div>
          </div>
        </section>
      </main>

      <footer className="system-footer"><span>© 2026 SHREYANSH GUPTA</span><span>J.A.R.V.I.S. / F.R.I.D.A.Y. PROFILE SYSTEMS</span><button onClick={() => setFridayOpen(true)}>OPEN FRIDAY <Bot size={13}/> / CTRL+K</button></footer>

      <button className={`friday-launcher ${fridayOpen ? 'active' : ''}`} onClick={() => setFridayOpen(open => !open)} aria-label="Open FRIDAY profile assistant"><span className="friday-launcher-icon"><Bot size={19}/></span><span>ASK FRIDAY</span><kbd>CTRL K</kbd></button>
      {fridayOpen && <FridayPanel onClose={() => setFridayOpen(false)}/>}
      {selectedMission && <ProjectModal project={selectedMission} onClose={() => setSelectedMission(null)}/>}
      {doomOpen && <DoomOverlay onClose={() => setDoomOpen(false)}/>}
      {notice && <div className="system-toast" role="status"><span className="toast-icon"><Zap size={15}/></span><div><small>SG-01 SYSTEM NOTICE</small><strong>{notice}</strong></div><button onClick={() => setNotice('')} aria-label="Dismiss notification"><X size={14}/></button></div>}
    </div>
  );
}
