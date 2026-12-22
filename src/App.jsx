import React, { useEffect, useMemo, useRef, useState } from 'react';

const projects = [
  {
    id: '01',
    name: 'ProcureShield AI',
    category: 'AI AUTOMATION · PROCUREMENT',
    status: 'WORKING PROTOTYPE',
    summary: 'An AI-assisted workflow for finding procurement exceptions before they become expensive manual detective work.',
    details: 'ProcureShield separates invoice analysis, purchase-order checks, goods-receipt verification and action decisions into a traceable exception-resolution flow. The prototype explores how structured automation can help teams identify mismatches and decide what needs review.',
    stack: ['Python', 'Streamlit', 'SQL'],
    kind: 'procure',
    note: 'Prototype only. It does not perform live financial transactions or payment execution.',
    images: [
      { src: '/assets/projects/procureshield-dashboard.png', label: 'Exception analysis dashboard' },
      { src: '/assets/projects/procureshield-decision.png', label: 'Recommended action workflow' },
      { src: '/assets/projects/procureshield-verification.png', label: 'Verification and audit output' },
    ],
  },
  {
    id: '02',
    name: 'Malware Analysis Framework',
    category: 'CYBERSECURITY · DEFENSIVE ANALYSIS',
    status: 'DEVELOPED & TESTED',
    summary: 'A static-analysis workbench that turns a suspicious file into a structured set of indicators and findings.',
    details: 'The framework performs file identification, SHA-256 hashing, printable-string extraction, IOC extraction, entropy analysis and risk scoring. It supports YARA-oriented checks and adds MITRE ATT&CK context where applicable, without executing the suspicious sample.',
    stack: ['Python', 'SHA-256', 'YARA', 'MITRE ATT&CK'],
    kind: 'malware',
    note: 'A defensive static-analysis learning framework, not a commercial malware sandbox or automated reverse-engineering platform.',
    images: [
      { src: '/assets/projects/malware-analysis-report.png', label: 'Static analysis report' },
      { src: '/assets/projects/malware-entropy-output.png', label: 'Entropy and risk output' },
      { src: '/assets/projects/malware-triage-summary.png', label: 'Triage summary and extracted indicators' },
    ],
  },
  {
    id: '03',
    name: 'OceanEmbed-NIO',
    category: 'MACHINE LEARNING · OCEAN INTELLIGENCE',
    status: 'RESEARCH PROTOTYPE',
    summary: 'A prototype exploring how surface-ocean signals can help estimate temperature below the surface.',
    details: 'A Streamlit dashboard communicates with a FastAPI service. A Random Forest baseline uses sea-surface temperature, sea-surface height anomaly, chlorophyll-a, salinity and target depth to generate a temperature estimate and a temperature-depth profile.',
    stack: ['Python', 'FastAPI', 'Streamlit', 'Random Forest'],
    kind: 'ocean',
    note: 'The current baseline is trained on synthetic data. Outputs are demonstrations, not validated ocean forecasts or operational warnings.',
    images: [
      { src: '/assets/projects/oceanembed-dashboard.png', label: 'Ocean intelligence dashboard' },
      { src: '/assets/projects/oceanembed-depth-profile.png', label: 'Temperature-depth profile' },
      { src: '/assets/projects/oceanembed-api.png', label: 'FastAPI endpoint documentation' },
    ],
  },
  {
    id: '04',
    name: 'Gleeful Creations',
    category: 'FULL-STACK · BUSINESS SYSTEMS',
    status: 'LIVE WEBSITE + ADMIN PORTAL',
    summary: 'A public-facing digital home and private enquiry-management system for an Indian folk-art venture.',
    details: 'The project brings together a public website and a connected admin portal. The backend uses Express APIs, JWT authentication and PostgreSQL for enquiry storage, retrieval, filtering, status updates and internal notes.',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
    kind: 'gleeful',
    note: 'My contribution is project-based technical work. The creative venture is led by Geetanjali Gupta.',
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
    shortTitle: 'Digital Election System',
    category: 'CRYPTOGRAPHY · APPLICATION SECURITY',
    status: 'ACADEMIC TEAM PROTOTYPE',
    summary: 'A security-focused voting prototype exploring ballot confidentiality, role separation and tamper-evident auditability.',
    details: 'Built as a B.Tech CSE team mini-project using Python, Flask and SQLite. It separates Administrator, Voter and Auditor access; uses AES-256-GCM for ballot content encryption and RSA-3072/OAEP with SHA-256 to wrap the AES key; and enforces one-vote eligibility through an atomic database update. SHA-256 hash-chained audit events and sealed checkpoints support integrity verification. The application also includes password hashing, CSRF protection, session controls, login lockout, parameterised SQL and automated security-focused tests.',
    stack: ['Python', 'Flask', 'SQLite', 'AES-256-GCM', 'RSA-3072/OAEP', 'SHA-256'],
    kind: 'election',
    note: 'Academic demonstration only, not a certified or production-ready election platform. The current scope does not include independent end-to-end vote verifiability or real-world identity proofing. A hash chain is tamper-evident, not tamper-proof; deployment would require independent security review and appropriate approval.',
    images: [
      { src: '/assets/projects/election-voter-login.png', label: 'Voter authentication and ballot-protection overview' },
      { src: '/assets/projects/election-admin-dashboard.png', label: 'Administrator election and voter management' },
      { src: '/assets/projects/election-audit-console.png', label: 'Audit-chain verification and integrity monitoring' },
      { src: '/assets/projects/election-voter-workflow.png', label: 'Voter workflow interface' },
    ],
    repo: 'https://github.com/sglovescoffee/digital-election-system-prototype',
  }

];

const skillGroups = [
  { title: 'LANGUAGES', items: ['Python', 'C', 'C++', 'JavaScript', 'SQL'] },
  { title: 'FRONTEND', items: ['HTML5', 'CSS3', 'React', 'Responsive UI', 'DOM'] },
  { title: 'BACKEND & DATA', items: ['Node.js', 'Express.js', 'FastAPI', 'Flask', 'PostgreSQL', 'SQLite', 'Neon'] },
  { title: 'AI / DATA', items: ['Scikit-learn', 'Random Forest', 'EDA', 'Data visualisation', 'AI automation'] },
  { title: 'SECURITY', items: ['Static malware analysis', 'YARA', 'IOC extraction', 'MITRE ATT&CK', 'Entropy analysis'] },
  { title: 'TOOLS', items: ['Git', 'GitHub', 'VS Code', 'Streamlit', 'Postman', 'Render', 'Hostinger'] },
];

const timeline = [
  { date: '2025 — PRESENT', role: 'B.Tech · Computer Science & Engineering', place: 'GNIOT, Greater Noida', desc: 'Building foundations in computer science while exploring software engineering, AI, backend systems and cybersecurity.' },
  { date: 'PROJECT-BASED', role: 'Co-Founder · Technical Contributions', place: 'Gleeful Creations', desc: 'Contributing to website development, backend systems, the admin portal and digital infrastructure for an Indian folk-art venture.' },
  { date: 'JUN — OCT 2026', role: 'Co-Founder & CEO · Previous venture', place: 'QUANTM', desc: 'A previous entrepreneurial role. No current association.' },
  { date: 'JUL — SEP 2026', role: 'IBM SkillsBuild Cybersecurity Virtual Internship', place: 'IBM SkillsBuild', desc: 'Studied cybersecurity fundamentals, threat awareness and defensive security concepts; developed a static malware-analysis project.' },
  { date: 'SEP 2025 — FEB 2026', role: 'Team Lead', place: 'Altior Group', desc: 'Worked across team coordination, communication and execution of shared responsibilities.' },
];

const leadership = [
  ['HEAD BOY', 'Army Public School, Delhi Cantt', '2024–25'],
  ['EXECUTIVE HEAD', 'Army Public School, Delhi Cantt', '2023–24'],
  ['FOUNDER', 'APS DC MUN Club', 'School initiative'],
  ['HEAD', 'Oratory Society', 'School initiative'],
  ['CORE MEMBER', 'GNIOT Cultural Group', 'College'],
  ['HEAD ORGANISER & ANCHOR', 'Freshers 2K26 · GNIOT', 'College event'],
  ['EVENT COORDINATOR & ANCHOR', 'Shubharambh 2K26 · GNIOT', 'College event'],
  ['HOST', 'Nityanjali 2K25 · GNIOT', 'College event'],
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    const handler = () => setReduced(media.matches);
    media.addEventListener?.('change', handler);
    return () => media.removeEventListener?.('change', handler);
  }, []);
  return reduced;
}

function BootSequence({ onComplete }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const timer = window.setTimeout(onComplete, reduced ? 120 : 2250);
    return () => window.clearTimeout(timer);
  }, [onComplete, reduced]);
  return (
    <div className={`boot-screen boot-origin${reduced ? ' boot-reduced' : ''}`} aria-label="Loading portfolio">
      <div className="boot-singularity" aria-hidden="true">
        <span className="origin-core" />
        <span className="origin-ring origin-ring-one" />
        <span className="origin-ring origin-ring-two" />
        <span className="origin-ring origin-ring-three" />
        <div className="origin-rays">{Array.from({ length: 20 }, (_, index) => <i key={index} style={{ '--ray': `${index * 18}deg`, '--ray-delay': `${index * 24}ms` }} />)}</div>
        <div className="origin-particles">{Array.from({ length: 12 }, (_, index) => <i key={index} style={{ '--particle': `${index * 30}deg`, '--particle-delay': `${index * 35}ms` }} />)}</div>
      </div>
      <div className="boot-wordmark">SG<span>.</span></div>
      <div className="boot-copy"><span>SHREYANSH GUPTA / 2026</span><span>EVERYTHING STARTS SOMEWHERE</span></div>
      <div className="boot-track"><i /></div>
    </div>
  );
}

function SignalCanvas() {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let raf = 0;
    let points = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let tick = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const spacing = width < 700 ? 118 : 146;
      points = [];
      for (let y = -spacing; y < height + spacing; y += spacing) {
        for (let x = -spacing; x < width + spacing; x += spacing) {
          points.push({ x: x + (Math.random() - .5) * 30, y: y + (Math.random() - .5) * 30, ox: x, oy: y, phase: Math.random() * Math.PI * 2 });
        }
      }
    };
    const move = (event) => { pointer.x = event.clientX; pointer.y = event.clientY; pointer.active = true; };
    const leave = () => { pointer.active = false; };
    const draw = () => {
      tick += .004;
      ctx.clearRect(0, 0, width, height);
      for (const point of points) {
        const dx = pointer.x - point.x;
        const dy = pointer.y - point.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const influence = pointer.active ? Math.max(0, 1 - distance / 205) : 0;
        const driftX = Math.sin(tick + point.phase) * 2.1;
        const driftY = Math.cos(tick * .8 + point.phase) * 2.1;
        const push = influence * 12;
        point.rx = point.ox + driftX - (distance ? dx / distance : 0) * push;
        point.ry = point.oy + driftY - (distance ? dy / distance : 0) * push;
      }
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const q = points[j];
          const dx = p.rx - q.rx;
          const dy = p.ry - q.ry;
          const d = dx * dx + dy * dy;
          if (d < 158 * 158) {
            const alpha = (1 - Math.sqrt(d) / 158) * .105;
            ctx.strokeStyle = `rgba(155, 112, 17, ${alpha})`;
            ctx.lineWidth = .65;
            ctx.beginPath();
            ctx.moveTo(p.rx, p.ry);
            ctx.lineTo(q.rx, q.ry);
            ctx.stroke();
          }
        }
        const dx = pointer.x - p.rx;
        const dy = pointer.y - p.ry;
        const near = pointer.active && dx * dx + dy * dy < 185 * 185;
        ctx.fillStyle = near ? 'rgba(174, 128, 20, .5)' : 'rgba(174, 128, 20, .16)';
        ctx.beginPath();
        ctx.arc(p.rx, p.ry, near ? 1.7 : .9, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', leave);
    };
  }, [reduced]);
  return <canvas className="signal-canvas" ref={canvasRef} aria-hidden="true" />;
}

function HeroAvatar() {
  const stageRef = useRef(null);
  const reduced = useReducedMotion();
  const handleMove = (event) => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    stageRef.current.style.setProperty('--tilt-x', `${x * 5}deg`);
    stageRef.current.style.setProperty('--tilt-y', `${-y * 5}deg`);
  };
  const handleLeave = () => {
    if (!stageRef.current) return;
    stageRef.current.style.setProperty('--tilt-x', '0deg');
    stageRef.current.style.setProperty('--tilt-y', '0deg');
  };
  return (
    <div className="avatar-stage" ref={stageRef} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <div className="avatar-orbit orbit-one" />
      <div className="avatar-orbit orbit-two" />
      <div className="avatar-disc" />
      <div className="avatar-photo-wrap"><img src="/assets/shreyansh-avatar.webp" alt="Illustrated avatar of Shreyansh Gupta" /></div>
      <div className="avatar-tag avatar-tag-top"><span className="tag-dot" /> OPEN TO BUILDING</div>
      <div className="avatar-tag avatar-tag-bottom">SG / 001 <span>NEW DELHI, IN</span></div>
      <span className="avatar-cross cross-one">✳</span>
      <span className="avatar-cross cross-two">+</span>
      <span className="avatar-coordinate">28° 36' N / 77° 13' E</span>
    </div>
  );
}


function HeroConstellation({ onOpen }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const constellationRef = useRef(null);
  const activeProject = projects[activeIndex];

  useEffect(() => {
    if (reduced) return undefined;
    const timer = window.setTimeout(() => setActiveIndex((current) => (current + 1) % projects.length), 4600);
    return () => window.clearTimeout(timer);
  }, [activeIndex, reduced]);

  const handleConstellationMove = (event) => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches || !constellationRef.current) return;
    const rect = constellationRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    constellationRef.current.style.setProperty('--pointer-x', `${x * 32}px`);
    constellationRef.current.style.setProperty('--pointer-y', `${y * 32}px`);
  };
  const resetConstellation = () => {
    if (!constellationRef.current) return;
    constellationRef.current.style.setProperty('--pointer-x', '0px');
    constellationRef.current.style.setProperty('--pointer-y', '0px');
  };

  return (
    <div className="hero-constellation" ref={constellationRef} onPointerMove={handleConstellationMove} onPointerLeave={resetConstellation} aria-label="Interactive constellation of selected projects">
      <div className="constellation-orbit constellation-orbit-outer" />
      <div className="constellation-orbit constellation-orbit-inner" />
      <div className="constellation-sweep" />
      <div className="constellation-core"><HeroAvatar /></div>
      {projects.map((project, index) => {
        const angle = -90 + index * 72;
        return (
          <button
            className={`constellation-node${activeIndex === index ? ' is-active' : ''}`}
            key={project.id}
            style={{ '--node-angle': `${angle}deg`, '--node-angle-neg': `${-angle}deg`, '--node-index': index }}
            onPointerEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => onOpen(project)}
            aria-label={`Open ${project.name} project`}
            aria-pressed={activeIndex === index}
          >
            <span>{project.id}</span>
          </button>
        );
      })}
      <div className="constellation-readout" aria-live="polite" aria-atomic="true">
        <div className="readout-top"><span><i /> AUTO / PROJECT IN ROTATION</span><span>{activeProject.id} / 05</span></div>
        <div className="readout-feature" key={activeProject.id}>
          <div className="readout-thumb"><img src={activeProject.images[0].src} alt="" /></div>
          <div className="readout-feature-copy"><strong>{activeProject.name}</strong><small>{activeProject.category}</small></div>
        </div>
        <p className="readout-summary" key={`${activeProject.id}-summary`}>{activeProject.summary}</p>
        <div className="readout-bottom"><span>{activeProject.status}</span><button onClick={() => onOpen(activeProject)}>OPEN FILE <b>↗</b></button></div>
        <div className="readout-progress"><i key={activeProject.id} /></div>
      </div>
      <div className="constellation-coordinate">SELECT A NODE / ENTER A PROJECT</div>
    </div>
  );
}

function ProjectCard({ project, index, onOpen }) {
  const onMove = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty('--tilt-x', `${(x - .5) * 5}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(.5 - y) * 4}deg`);
    event.currentTarget.style.setProperty('--shine-x', `${x * 100}%`);
    event.currentTarget.style.setProperty('--shine-y', `${y * 100}%`);
  };
  const onLeave = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };
  return (
    <article className={`shelf-book shelf-book-${project.kind}`} data-reveal="book" style={{ '--book-index': index }} onPointerMove={onMove} onPointerLeave={onLeave}>
      <button className="book-hit" onClick={() => onOpen(project)} aria-label={`Open ${project.name} case study`}>
        <div className="book-object">
          <div className="book-pages" aria-hidden="true" />
          <div className="book-spine" aria-hidden="true"><span>{project.name}</span><i>{project.id}</i></div>
          <div className="book-cover">
            <div className="book-cover-head"><span>FIELD NOTES / {project.id}</span><span>SG—26</span></div>
            <div className="book-cover-title"><b>{project.shortTitle || project.name}</b><small>{project.category}</small></div>
            <div className="book-screen"><img src={project.images[0].src} alt={`${project.name}: ${project.images[0].label}`} loading="lazy" /></div>
            <div className="book-cover-foot"><span>{project.status}</span><span>↗</span></div>
            <span className="book-cover-stamp">{project.kind === 'election' ? 'SECURE\nBY DESIGN' : project.kind === 'malware' ? 'STATIC\nANALYSIS' : project.kind === 'ocean' ? 'OCEAN\nINTELLIGENCE' : project.kind === 'gleeful' ? 'ART MEETS\nSYSTEMS' : 'AUTOMATE\nTHE EXCEPTION'}</span>
          </div>
        </div>
        <div className="book-caption">
          <div className="book-caption-meta"><span>VOL. {project.id}</span><span>{project.status}</span></div>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          <div className="book-tags">{project.stack.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
          <span className="book-open-link">OPEN CASE STUDY <b>↗</b></span>
        </div>
      </button>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  useEffect(() => {
    if (!project) return;
    setActiveImage(0);
    setLightboxOpen(false);
    const handler = (event) => {
      if (event.key === 'Escape') {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      }
      if (event.key === 'ArrowRight') setActiveImage((current) => (current + 1) % project.images.length);
      if (event.key === 'ArrowLeft') setActiveImage((current) => (current - 1 + project.images.length) % project.images.length);
    };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = ''; };
  }, [project, onClose, lightboxOpen]);
  if (!project) return null;
  const currentImage = project.images[activeImage];
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Close project details">×</button>
        <div className="modal-kicker"><span>PROJECT FILE / {project.id}</span><span>{project.status}</span></div>
        <h2 id="modal-title">{project.name}<i>.</i></h2>
        <div className="modal-gallery">
          <button className="modal-main-image" onClick={() => setLightboxOpen(true)} aria-label="Expand selected project screenshot">
            <img key={currentImage.src} src={currentImage.src} alt={`${project.name}: ${currentImage.label}`} />
            <span className="expand-label">EXPAND IMAGE ↗</span>
          </button>
          <div className="gallery-caption"><span>{currentImage.label}</span><span>{String(activeImage + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}</span></div>
          <div className="gallery-thumbs" aria-label="Project screenshots">
            {project.images.map((image, index) => (
              <button key={image.src} className={activeImage === index ? 'active' : ''} onClick={() => setActiveImage(index)} aria-label={`Show ${image.label}`}>
                <img src={image.src} alt="" loading="lazy" /><span>{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="modal-copy-grid">
          <div><div className="eyebrow">OVERVIEW</div><p className="modal-lede">{project.summary}</p><p className="modal-details">{project.details}</p></div>
          <aside className="modal-aside"><div className="eyebrow">TECH STACK</div><div className="stack-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="eyebrow scope-label">SCOPE & LIMITATIONS</div><p>{project.note}</p>{project.link && <a className="button button-dark modal-live" href={project.link} target="_blank" rel="noreferrer">VISIT LIVE WEBSITE <span>↗</span></a>}{project.repo && <a className="button button-dark modal-live" href={project.repo} target="_blank" rel="noreferrer">VIEW SOURCE REPOSITORY <span>↗</span></a>}</aside>
        </div>
        {lightboxOpen && <div className="lightbox" onMouseDown={(event) => { if (event.target === event.currentTarget) setLightboxOpen(false); }}><button onClick={() => setLightboxOpen(false)} aria-label="Close expanded image">×</button><img src={currentImage.src} alt={`${project.name}: ${currentImage.label}`} /></div>}
      </section>
    </div>
  );
}

function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const actions = useMemo(() => [
    ['Selected work', '#work', 'PROJECTS'], ['About', '#about', 'PROFILE'], ['Experience', '#experience', 'EXPERIENCE'], ['Leadership', '#leadership', 'LEADERSHIP'], ['Contact', '#contact', 'CONTACT'],
  ], []);
  const filtered = actions.filter(([label, href, category]) => `${label} ${category}`.toLowerCase().includes(query.toLowerCase()));
  useEffect(() => { if (open) { setQuery(''); window.setTimeout(() => inputRef.current?.focus(), 25); } }, [open]);
  useEffect(() => {
    const handler = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); onClose('toggle'); }
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);
  if (!open) return null;
  return (
    <div className="palette-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Quick navigation">
        <div className="palette-input"><span>⌕</span><input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Where do you want to go?" /><kbd>ESC</kbd></div>
        <div className="palette-label">JUMP TO</div>
        {filtered.map(([label, href, category]) => <a className="palette-item" href={href} key={href} onClick={onClose}><span>{label}</span><small>{category}</small><b>↗</b></a>)}
        {filtered.length === 0 && <div className="palette-empty">No section found. Try another search.</div>}
        <div className="palette-foot">PRESS <kbd>CTRL</kbd> + <kbd>K</kbd> TO OPEN ANYTIME</div>
      </div>
    </div>
  );
}

function App() {
  const [booted, setBooted] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const reduced = useReducedMotion();
  const closePalette = (mode) => setPaletteOpen((current) => mode === 'toggle' ? !current : false);

  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
      const sections = ['home', 'about', 'work', 'experience', 'leadership', 'contact'];
      let current = 'home';
      for (const id of sections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top < window.innerHeight * .4) current = id;
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const reveal = Array.from(document.querySelectorAll('[data-reveal]'));
    if (reduced || !('IntersectionObserver' in window)) {
      reveal.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    const markVisible = (element) => element.classList.add('is-visible');
    const revealNearViewport = () => {
      reveal.forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight + 620 && rect.bottom > -620) markVisible(element);
      });
    };
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { markVisible(entry.target); observer.unobserve(entry.target); }
    }), { threshold: 0, rootMargin: '620px 0px 620px 0px' });
    reveal.forEach((element) => observer.observe(element));
    revealNearViewport();
    window.addEventListener('scroll', revealNearViewport, { passive: true });
    window.addEventListener('resize', revealNearViewport, { passive: true });
    // If fonts/layout shift confuse the observer, never leave a heading or section hidden.
    const safetyTimer = window.setTimeout(() => reveal.forEach(markVisible), 6500);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealNearViewport);
      window.removeEventListener('resize', revealNearViewport);
      window.clearTimeout(safetyTimer);
    };
  }, [booted, reduced]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('shreyanshgupta.main@gmail.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = 'mailto:shreyanshgupta.main@gmail.com';
    }
  };

  return (
    <>
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      <SignalCanvas />
      <div className={`site-shell${booted ? ' site-shell-revealed' : ''}`}>
        <div className="scroll-progress"><i style={{ transform: `scaleX(${scrollProgress})` }} /></div>
        <header className="site-header">
          <a className="brand" href="#home" aria-label="Shreyansh Gupta home"><span className="brand-monogram">SG<span>.</span></span><span className="brand-divider" /><span className="brand-sub">SHREYANSH GUPTA<br />SOFTWARE / SYSTEMS</span></a>
          <nav className="main-nav" aria-label="Main navigation">{[['about', 'ABOUT'], ['work', 'WORK'], ['experience', 'EXPERIENCE'], ['leadership', 'LEADERSHIP']].map(([id, label]) => <a href={`#${id}`} className={activeSection === id ? 'active' : ''} key={id}>{label}</a>)}</nav>
          <div className="header-actions"><button className="command-trigger" onClick={() => setPaletteOpen(true)}><span>⌕</span><kbd>CTRL K</kbd></button><a className="header-contact" href="#contact">LET'S TALK <span>↗</span></a></div>
        </header>

        <main>
          <section className="hero section-wrap" id="home">
            <div className="hero-copy">
              <div className="hero-kicker"><span className="availability-dot" /> BUILDING THINGS THAT SOLVE REAL PROBLEMS</div>
              <p className="hero-overline">COMPUTER SCIENCE / SOFTWARE / CREATIVE PROBLEM-SOLVING</p>
              <h1>Ideas into<br /><span>working</span> things<i>.</i></h1>
              <p className="hero-description">I’m <strong>Shreyansh Gupta</strong>, a Computer Science student interested in software engineering, AI and cybersecurity. I like understanding the moving parts, then building something useful with them.</p>
              <div className="hero-actions"><a className="button button-yellow" href="#work">EXPLORE SELECTED WORK <span>↘</span></a><a className="button button-quiet" href="#about">A LITTLE ABOUT ME <span>↘</span></a></div>
              <div className="hero-footnote"><span>GREATER NOIDA / INDIA</span><span className="footnote-rule" /><span>BUILD · LEARN · REFINE</span></div>
            </div>
            <div className="hero-visual"><HeroConstellation onOpen={setSelectedProject} /></div>
            <a href="#about" className="scroll-cue"><span className="scroll-cue-line" />SCROLL TO EXPLORE</a>
            <div className="hero-index">PORTFOLIO / 2026</div>
          </section>

          <section className="project-reel" aria-label="Projects currently in the archive"><div className="project-reel-label"><span className="availability-dot" /> CURRENTLY IN THE ARCHIVE</div><div className="project-reel-window"><div className="project-reel-track">{[...projects, ...projects].map((project, index) => <span className="project-reel-item" key={`${project.id}-${index}`}><b>{project.id}</b>{project.name}<i>✳</i></span>)}</div></div><span className="project-reel-index">AUTO ROTATION / 05 VOLUMES</span></section>

          <section className="intro-strip" aria-label="Profile highlights"><div><span className="strip-number">01</span><b>SOFTWARE<br />ENGINEERING</b></div><div><span className="strip-number">02</span><b>ARTIFICIAL<br />INTELLIGENCE</b></div><div><span className="strip-number">03</span><b>DEFENSIVE<br />CYBERSECURITY</b></div><div><span className="strip-number">04</span><b>LEADERSHIP &<br />COMMUNICATION</b></div></section>

          <section className="section about-section section-wrap" id="about">
            <div className="section-heading" data-reveal="wipe-left"><div className="eyebrow"><span>01</span> / THE PERSON</div><h2>Technical by instinct.<br /><em>Curious by default.</em></h2></div>
            <div className="about-grid">
              <div className="about-side-note" data-reveal="stamp"><span className="about-stamp">SG<span>.</span></span><p>COMPUTER SCIENCE<br />STUDENT / BUILDER<br />INDIA · 2026</p><div className="about-side-rule" /></div>
              <div className="about-copy" data-reveal="from-right">
                <p className="about-lede">I enjoy the space where <span>logic meets making.</span> I like understanding how systems work, finding the awkward gaps, then building something practical around them.</p>
                <p>My work so far spans full-stack business tools, AI-assisted procurement, defensive malware analysis, ocean-temperature modelling and a cryptography-focused digital election prototype. I’m interested in the engineering underneath the interface as much as the interface itself.</p>
                <p>Outside code, I’ve spent years in student leadership, debate, MUN, event organisation and stage hosting. It taught me to communicate an idea, organise people and stay useful when plans inevitably become experimental.</p>
                <div className="about-facts"><div><small>EDUCATION</small><b>B.Tech · CSE Core</b><span>GNIOT, Greater Noida</span></div><div><small>CURRENT GPA</small><b>7.3</b><span>AKTU affiliated</span></div><div><small>CLASS X</small><b>96.8%</b><span>Army Public School</span></div></div>
                <a className="text-link" href="https://linkedin.com/in/shreyanshguptaa" target="_blank" rel="noreferrer">CONNECT ON LINKEDIN <span>↗</span></a>
              </div>
            </div>
          </section>

          <section className="ticker-band" aria-label="Areas of interest"><div className="ticker-track"><span>SOFTWARE ENGINEERING</span><i>✳</i><span>AI & AUTOMATION</span><i>✳</i><span>CYBERSECURITY</span><i>✳</i><span>FULL-STACK DEVELOPMENT</span><i>✳</i><span>PRODUCT THINKING</span><i>✳</i><span>SOFTWARE ENGINEERING</span><i>✳</i><span>AI & AUTOMATION</span><i>✳</i><span>CYBERSECURITY</span><i>✳</i><span>FULL-STACK DEVELOPMENT</span><i>✳</i><span>PRODUCT THINKING</span><i>✳</i></div></section>

          <section className="section work-section section-wrap" id="work">
            <div className="section-heading work-heading" data-reveal="wipe-right"><div><div className="eyebrow"><span>02</span> / THE ENGINEERING ARCHIVE</div><h2>A library of<br /><em>things I’ve built.</em></h2></div><p>Five volumes from five different problem spaces. Pick a spine, pull it from the shelf and step inside the build.</p></div>
            <div className="bookshelf"><div className="bookshelf-topline"><span>THE ENGINEERING ARCHIVE</span><span>SELECTED WORKS · 2025—2026</span></div><div className="shelf-row"><div className="bookshelf-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={setSelectedProject} />)}</div><div className="shelf-ledge"><span>SG / PERSONAL WORKS ARCHIVE</span><span>01—05</span></div></div><div className="bookshelf-foot"><span>SCREENSHOTS FROM THE ACTUAL BUILDS</span><span>SELECT A VOLUME TO READ THE CASE STUDY <b>↗</b></span></div></div>
          </section>

          <section className="skills-band section-wrap" data-reveal="unfold">
            <div className="skills-band-head"><div className="eyebrow"><span>03</span> / TOOLKIT</div><h2>Tools are tools.<br /><em>Understanding is the edge.</em></h2><p>Technologies I’ve used while learning, prototyping and shipping working pieces of software.</p></div>
            <div className="skills-grid">{skillGroups.map((group) => <div className="skill-group" key={group.title}><h3>{group.title}</h3><div>{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
          </section>

          <section className="section experience-section section-wrap" id="experience">
            <div className="section-heading experience-heading" data-reveal="fold-up"><div className="eyebrow"><span>04</span> / EXPERIENCE & WORK</div><h2>Where I’ve<br /><em>put the work in.</em></h2><p className="section-deck">Roles, internships and project-based contributions that shaped how I build and work with people.</p></div>
            <div className="experience-layout"><div className="experience-intro" data-reveal="from-left"><p>My experience is a mix of technical learning, team coordination and building digital infrastructure for a real creative business.</p><div className="exp-stamp"><b>OWNERSHIP<br />OVER OUTPUT</b><span>MAKE IT WORK<br />MAKE IT CLEAR</span></div></div><div className="timeline">{timeline.map((item, index) => <article className="timeline-item" key={`${item.role}-${index}`} data-reveal={index % 2 === 0 ? 'timeline-left' : 'timeline-right'}><div className="timeline-date">{item.date}</div><div className="timeline-node"><i /></div><div className="timeline-content"><h3>{item.role}</h3><div className="timeline-place">{item.place}</div><p>{item.desc}</p></div></article>)}</div></div>
          </section>

          <section className="section leadership-section section-wrap" id="leadership">
            <div className="section-heading leadership-heading" data-reveal="diagonal"><div><div className="eyebrow"><span>05</span> / LEADERSHIP / PEOPLE & PLATFORMS</div><h2>Leadership is<br /><em>also an engineering skill.</em></h2></div><p>From school representation to college stages, I’ve worked on the human side of getting things done.</p></div>
            <div className="leadership-grid">{leadership.map(([role, place, date], index) => <div className="leadership-card" key={role + place} data-reveal={index % 2 === 0 ? 'card-left' : 'card-right'}><span className="leadership-index">{String(index + 1).padStart(2, '0')}</span><div><h3>{role}</h3><p>{place}</p><small>{date}</small></div><span className="leadership-arrow">↗</span></div>)}</div>
            <div className="leadership-note"><span className="availability-dot" /> PUBLIC SPEAKING · TEAM COORDINATION · EVENT PRODUCTION · STUDENT REPRESENTATION</div>
          </section>

          <section className="credentials-section section-wrap" data-reveal="stagger">
            <div className="credentials-heading"><div className="eyebrow"><span>06</span> / CONTINUED LEARNING</div><h2>Credentials &amp; <em>curiosity.</em></h2></div>
            <div className="credential-list"><div><span>01</span><div><b>IBM SkillsBuild Cybersecurity Virtual Internship</b><small>JULY — SEPTEMBER 2026 · CYBERSECURITY</small></div><i>↗</i></div><div><span>02</span><div><b>Exploratory Data Analysis</b><small>FUTURESKILLS PRIME · NASSCOM IT-ITeS SSC · GOLD CATEGORY</small></div><i>↗</i></div><div><span>03</span><div><b>AI For All · AI Appreciate &amp; AI Aware</b><small>MINISTRY OF EDUCATION, GOVERNMENT OF INDIA</small></div><i>↗</i></div></div>
          </section>

          <section className="contact-section section-wrap" id="contact" data-reveal="contact-wipe">
            <div className="contact-top"><div><div className="eyebrow"><span>07</span> / CONTACT</div><p className="contact-section-label">THE NEXT CHAPTER STARTS WITH A CONVERSATION</p></div><span className="contact-status"><i className="availability-dot" /> CHANNEL OPEN</span></div>
            <div className="contact-main"><p className="contact-pretitle">HAVE SOMETHING INTERESTING IN MIND?</p><h2>Let’s make<br /><em>something matter.</em></h2><p>I’m interested in thoughtful engineering, useful products and teams that care about how things are made.</p><button className="email-copy" onClick={copyEmail}><span>{copied ? 'EMAIL COPIED TO CLIPBOARD' : 'SHREYANSHGUPTA.MAIN@GMAIL.COM'}</span><b>{copied ? '✓' : 'COPY ↗'}</b></button></div>
            <div className="contact-bottom"><div className="social-links"><a href="https://github.com/sglovescoffee" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://linkedin.com/in/shreyanshguptaa" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://www.instagram.com/shreyanshguptaaa/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a></div><div className="footer-meta"><span>GREATER NOIDA / INDIA</span><span>© 2026 SHREYANSH GUPTA</span><a href="#home">BACK TO TOP ↑</a></div></div>
          </section>
        </main>
      </div>
      <button className="floating-index" onClick={() => setPaletteOpen(true)} aria-label="Open quick navigation"><span>⌘</span><small>INDEX</small></button>
      <CommandPalette open={paletteOpen} onClose={closePalette} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}

export default App;
