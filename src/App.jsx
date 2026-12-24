import React, { useEffect, useState } from 'react';
import {
  capabilities,
  credentials,
  flatTechStack,
  leadership,
  projects,
  skillGroups,
  timeline,
} from './data/portfolioData.js';
import Preloader from './components/Preloader.jsx';
import DraggableHero from './components/DraggableHero.jsx';
import WorkShowcase from './components/WorkShowcase.jsx';
import BreakoutGame from './components/BreakoutGame.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import CommandPalette from './components/CommandPalette.jsx';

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

export default function App() {
  const reduced = useReducedMotion();
  const [booted, setBooted] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [openCap, setOpenCap] = useState('01');
  const [expFilter, setExpFilter] = useState('ALL');
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const closePalette = (mode) =>
    setPaletteOpen((current) => (mode === 'toggle' ? !current : false));

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
      const ids = ['home', 'about', 'capabilities', 'work', 'play', 'experience', 'leadership', 'contact'];
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.42) current = id;
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.setAttribute('data-revealed', 'true'));
      return undefined;
    }
    const markVisible = (el) => el.setAttribute('data-revealed', 'true');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markVisible(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '180px 0px 180px 0px' }
    );
    elements.forEach((el) => io.observe(el));
    const safety = window.setTimeout(() => elements.forEach(markVisible), 2200);
    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, [booted, reduced]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('shreyanshgupta.main@gmail.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = 'mailto:shreyanshgupta.main@gmail.com';
    }
  };

  const filteredTimeline =
    expFilter === 'ALL' ? timeline : timeline.filter((item) => item.category === expFilter);

  const navItems = [
    ['about', 'ABOUT'],
    ['capabilities', 'DO'],
    ['work', 'WORK'],
    ['play', 'PLAY'],
    ['experience', 'EXPERIENCE'],
    ['leadership', 'LEADERSHIP'],
  ];

  return (
    <>
      {!booted && <Preloader reduced={reduced} onComplete={() => setBooted(true)} />}

      <div className={`site-shell${booted ? ' is-revealed' : ''}`}>
        <div className="scroll-rail" aria-hidden="true">
          <i style={{ transform: `scaleX(${scrollProgress})` }} />
        </div>

        {/* Sticky Minimal Header */}
        <header className="site-header">
          <a className="brand" href="#home" aria-label="Shreyansh Gupta home">
            <span className="brand-mark">
              SG<span>.</span>
            </span>
            <span className="brand-meta">
              SHREYANSH GUPTA
              <small>DEV · AI · SECURITY</small>
            </span>
          </a>

          <nav className="main-nav" aria-label="Main navigation">
            {navItems.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? 'is-active' : ''}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="cmd-btn"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
            >
              <span>⌕</span>
              <kbd>CTRL K</kbd>
            </button>
            <a className="header-cta" href="#contact">
              LET&apos;S TALK <span>↗</span>
            </a>
          </div>
        </header>

        <main>
          {/* Fused Hero: Giant PORTFOLIO Wordmark + Portrait + Live Agent Cursors (main_inspo_0.mp4) */}
          <DraggableHero
            reduced={reduced}
            booted={booted}
            onExploreWork={() =>
              document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
            }
          />

          {/* Kinetic Intro Split Band (Video 1) */}
          <section className="intro-split section-wrap" data-reveal="up">
            <div className="intro-split-label">
              <div className="eyebrow"><span>00</span> / INTRO</div>
              <h2 className="intro-word">Intro<span>.</span></h2>
            </div>
            <div className="intro-split-copy">
              <p>
                Computer Science student building <em>practical software</em>,{' '}
                <em>AI-assisted workflows</em>, and <em>defensive security tools</em>. I like
                understanding every layer underneath the interface — from database schemas and
                hash chains to the people using the final product.
              </p>
              <div className="intro-pillars">
                <span>01 / FULL-STACK</span>
                <span>02 / AI AUTOMATION</span>
                <span>03 / CYBERSECURITY</span>
                <span>04 / LEADERSHIP</span>
              </div>
            </div>
          </section>

          {/* Dual Marquee Strip (Videos 0 & 1) */}
          <section className="marquee-band" aria-label="Projects and technologies">
            <div className="marquee-track marquee-dark">
              {[...projects, ...projects].map((p, i) => (
                <button
                  type="button"
                  key={`${p.id}-${i}`}
                  className="marquee-item"
                  onClick={() => setSelectedProject(p)}
                >
                  <b>{p.id}</b> {p.shortName} <i>✳</i>
                </button>
              ))}
            </div>
            <div className="marquee-track marquee-mustard marquee-reverse" aria-hidden="true">
              {[...flatTechStack.slice(0, 14), ...flatTechStack.slice(0, 14)].map((tech, i) => (
                <span key={`${tech}-${i}`} className="marquee-tech">
                  {tech} <b>·</b>
                </span>
              ))}
            </div>
          </section>

          {/* Atmospheric Dark Espresso "ABOUT ME" Interlude + Matrix (Videos 2 & 0) */}
          <section className="about-interlude" id="about">
            <div className="about-stars" aria-hidden="true" />
            <div className="section-wrap">
              <div className="about-poster-band" data-reveal="up">
                <div className="about-poster-box">
                  <span>01 / PROFILE</span>
                  <h2>ABOUT<br />ME</h2>
                  <small>GNIOT · B.TECH CSE</small>
                </div>
                <div className="about-narrative">
                  <h3 className="poster-h2 poster-h2-light">
                    NOT JUST CODE.
                    <br />
                    <span>CODE THAT SHIPS.</span>
                  </h3>
                  <p>
                    I enjoy the space where logic meets making. My work spans full-stack business
                    tools, AI-assisted procurement workflows, static malware analysis, ocean
                    temperature modelling and a cryptography-focused digital election prototype.
                  </p>
                  <p>
                    Outside code, years in student leadership, debate, MUN, event organisation
                    and stage hosting taught me to communicate clearly, organise people and stay
                    useful when plans inevitably turn experimental.
                  </p>
                </div>
              </div>

              {/* Structured Education + Tech Matrix + Mustard Quote Card (Video 0) */}
              <div className="about-matrix-grid" data-reveal="up">
                <div className="matrix-card">
                  <div className="matrix-head">
                    <span>EDUCATION</span>
                    <b>GREATER NOIDA, IN</b>
                  </div>
                  <h4>B.Tech · Computer Science &amp; Engineering</h4>
                  <p>GNIOT, AKTU Affiliated · 2025 — Present</p>
                  <div className="matrix-stats">
                    <div>
                      <strong>7.3</strong>
                      <span>B.TECH GPA</span>
                    </div>
                    <div>
                      <strong>96.8%</strong>
                      <span>CLASS X · APS DC</span>
                    </div>
                    <div>
                      <strong>73.5%</strong>
                      <span>CLASS XII · APS DC</span>
                    </div>
                  </div>
                  <div className="matrix-stack-list">
                    {(showAllSkills ? skillGroups : skillGroups.slice(0, 4)).map((group) => (
                      <div key={group.title} className="matrix-stack-row">
                        <span className="matrix-stack-key">{group.title}</span>
                        <span className="matrix-stack-val">{group.items.join(' · ')}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="matrix-expand-btn"
                    onClick={() => setShowAllSkills((v) => !v)}
                    aria-expanded={showAllSkills}
                  >
                    {showAllSkills
                      ? 'SHOW LESS ↑'
                      : `EXPLORE MORE (+${skillGroups.length - 4} CATEGORIES) ↓`}
                  </button>
                </div>

                <aside className="matrix-quote-card">
                  <span className="quote-tag">WORKING PRINCIPLE</span>
                  <blockquote>
                    &ldquo;UNDERSTAND THE MOVING PARTS, FIND THE AWKWARD GAPS, THEN BUILD SOMETHING
                    PRACTICAL AROUND THEM.&rdquo;
                  </blockquote>
                  <div className="quote-foot">
                    <span>SHREYANSH GUPTA</span>
                    <a href="https://linkedin.com/in/shreyanshguptaa" target="_blank" rel="noreferrer">
                      LINKEDIN ↗
                    </a>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          {/* Capabilities Accordion — "WHAT I CAN DO" (Video 1) */}
          <section className="capabilities-section section-wrap" id="capabilities">
            <div className="cap-head" data-reveal="up">
              <div>
                <div className="eyebrow"><span>02A</span> / CAPABILITIES</div>
                <h2 className="poster-h2">
                  WHAT I
                  <br />
                  <span>CAN DO.</span>
                </h2>
              </div>
              <p>
                Core engineering domains and human skills refined through prototypes, live
                contributions, security coursework and campus leadership.
              </p>
            </div>

            <div className="cap-list">
              {capabilities.map((cap) => {
                const isOpen = openCap === cap.id;
                return (
                  <div
                    key={cap.id}
                    className={`cap-item${isOpen ? ' is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="cap-trigger"
                      onClick={() => setOpenCap(isOpen ? '' : cap.id)}
                      aria-expanded={isOpen}
                    >
                      <span className="cap-num">{cap.id}</span>
                      <span className="cap-title">{cap.title}</span>
                      <span className="cap-arrow" aria-hidden="true">↗</span>
                    </button>
                    <div className="cap-panel">
                      <p>{cap.summary}</p>
                      <div className="chip-row">
                        {cap.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Fused Selected Work: Index Grid + 3D Carousel + WORKS '26 Hex Orbit */}
          <WorkShowcase onOpen={setSelectedProject} reduced={reduced} />

          {/* Playable Pixel Breakout Game — "BREAK IT IF YOU CAN" (Video 1) */}
          <BreakoutGame />

          {/* Experience Timeline with Giant Kinetic Background Marquee (Video 2 + Video 0) */}
          <section className="experience-section" id="experience">
            <div className="exp-marquee-bg" aria-hidden="true">
              <span>WHERE I&apos;VE BEEN · WHERE I&apos;VE BEEN · WHERE I&apos;VE BEEN · </span>
            </div>

            <div className="section-wrap exp-inner">
              <div className="exp-top" data-reveal="up">
                <div>
                  <div className="eyebrow"><span>04</span> / EXPERIENCE &amp; WORK</div>
                  <h2 className="poster-h2">
                    WHERE I&apos;VE
                    <br />
                    <span>BEEN.</span>
                  </h2>
                </div>
                <div className="exp-filters" role="tablist" aria-label="Filter experience">
                  {['ALL', 'TECHNICAL', 'EDUCATION', 'VENTURES'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={expFilter === cat ? 'is-active' : ''}
                      onClick={() => setExpFilter(cat)}
                      role="tab"
                      aria-selected={expFilter === cat}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="exp-cards" key={expFilter}>
                {filteredTimeline.map((item, idx) => (
                  <article key={`${item.role}-${idx}`} className="exp-card">
                    <div className="exp-card-top">
                      <span className="exp-date">{item.date}</span>
                      <span className="exp-cat">{item.category}</span>
                    </div>
                    <h3>{item.role}</h3>
                    <div className="exp-place">{item.place}</div>
                    <p>{item.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Leadership & Credentials */}
          <section className="leadership-section section-wrap" id="leadership">
            <div className="cap-head" data-reveal="up">
              <div>
                <div className="eyebrow"><span>05</span> / LEADERSHIP &amp; PLATFORMS</div>
                <h2 className="poster-h2">
                  PEOPLE &amp;
                  <br />
                  <span>STAGES.</span>
                </h2>
              </div>
              <p>
                From school representation to college auditoriums — organising teams, anchoring
                events and communicating ideas clearly.
              </p>
            </div>

            <div className="orbital-stage" aria-label="Spatial orbital leadership timeline (latest first)">
              <div className="orbital-ambient orb-a" aria-hidden="true" />
              <div className="orbital-ambient orb-b" aria-hidden="true" />
              <div className="orbital-ambient orb-c" aria-hidden="true" />

              {/* Sweeping SVG orbital path behind nodes */}
              <svg
                className="orbital-spine-svg"
                viewBox="0 0 100 1000"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="orbitalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#E4A825" />
                    <stop offset="50%" stopColor="#171510" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#B87D10" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                <path
                  d="M 50 0 C 66 115, 34 225, 50 340 C 66 455, 34 565, 50 680 C 64 790, 38 900, 50 1000"
                  fill="none"
                  stroke="rgba(23, 21, 16, 0.14)"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                />
                <path
                  d="M 50 0 C 66 115, 34 225, 50 340 C 66 455, 34 565, 50 680 C 64 790, 38 900, 50 1000"
                  fill="none"
                  stroke="url(#orbitalGrad)"
                  strokeWidth="2.2"
                />
              </svg>

              <div className="orbital-list">
                {leadership.map((item, idx) => {
                  const side = idx % 2 === 0 ? 'left' : 'right';
                  return (
                    <article
                      key={`${item.id}-${item.role}`}
                      className={`orbital-row orbital-${side}${item.active ? ' is-current' : ''}`}
                    >
                      <div className="orbital-card">
                        <div className="orbital-card-top">
                          <span className="orbital-num">{item.id}</span>
                          <span className={`orbital-era${item.active ? ' is-live' : ''}`}>
                            {item.active && <i />}
                            {item.era}
                          </span>
                        </div>
                        <h3>{item.role}</h3>
                        <p>{item.place}</p>
                        <div className="orbital-date">{item.date}</div>
                      </div>

                      <div className="orbital-connector" aria-hidden="true">
                        <span className="orbital-arm" />
                        <span className={`orbital-node${item.active ? ' is-live' : ''}`}>
                          <i />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="credentials-block" data-reveal="up">
              <div className="eyebrow"><span>06</span> / CONTINUED LEARNING</div>
              <div className="credentials-list">
                {credentials.map((cred) => (
                  <div key={cred.id} className="cred-row">
                    <span>{cred.id}</span>
                    <div>
                      <b>{cred.title}</b>
                      <small>{cred.meta}</small>
                    </div>
                    <i>↗</i>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Mustard Yellow Massive Poster Contact & Footer (Videos 0, 1, 2) */}
          <section className="contact-poster" id="contact">
            <div className="section-wrap">
              <div className="contact-top-row">
                <span className="contact-pill">
                  <i className="pulse-dot pulse-dark" /> OPEN TO BUILDING &amp; INTERNSHIPS
                </span>
                <span className="contact-coords">NOIDA · INDIA / 2026</span>
              </div>

              <div className="contact-grid">
                <div className="contact-left" data-reveal="up">
                  <p className="contact-eyebrow">HAVE SOMETHING INTERESTING IN MIND?</p>
                  <h2 className="contact-h2">
                    LET&apos;S WORK
                    <br />
                    TOGETHER<span>.</span>
                  </h2>
                  <p className="contact-copy">
                    Interested in thoughtful software engineering, AI prototypes, security learning
                    and teams that care about how things are built.
                  </p>
                  <div className="contact-actions">
                    <button type="button" className="btn-ink" onClick={copyEmail}>
                      {copied ? 'EMAIL COPIED ✓' : 'COPY EMAIL ↗'}
                    </button>
                    <a
                      className="btn-ink-outline"
                      href="/assets/Shreyansh-Gupta-Resume.pdf"
                      target="_blank"
                      rel="noreferrer"
                    >
                      RESUME PDF ↗
                    </a>
                    <a className="btn-ink-outline" href="mailto:shreyanshgupta.main@gmail.com">
                      SEND MAIL →
                    </a>
                  </div>
                </div>

                <aside className="contact-card" data-reveal="up">
                  <div className="contact-card-row">
                    <small>EMAIL</small>
                    <button type="button" onClick={copyEmail}>
                      shreyanshgupta.main@gmail.com
                    </button>
                  </div>
                  <div className="contact-card-row">
                    <small>BASED IN</small>
                    <span>Noida, Uttar Pradesh, India</span>
                  </div>
                  <div className="contact-card-row">
                    <small>FOCUS</small>
                    <span>Full-Stack · AI Workflows · Defensive Security</span>
                  </div>
                  <div className="contact-tag-cloud">
                    <span>Python</span>
                    <span>React</span>
                    <span>FastAPI</span>
                    <span>Flask</span>
                    <span>PostgreSQL</span>
                    <span>YARA</span>
                  </div>
                </aside>
              </div>

              {/* Echo-style Massive Footer Bar (Video 2) */}
              <footer className="mega-footer">
                <div className="mega-footer-word" aria-hidden="true">LET&apos;S TALK</div>
                <div className="mega-footer-bar">
                  <div className="social-pills">
                    <a href="https://github.com/sglovescoffee" target="_blank" rel="noreferrer">
                      GITHUB ↗
                    </a>
                    <a href="https://linkedin.com/in/shreyanshguptaa" target="_blank" rel="noreferrer">
                      LINKEDIN ↗
                    </a>
                    <a href="https://www.instagram.com/shreyanshguptaaa/" target="_blank" rel="noreferrer">
                      INSTAGRAM ↗
                    </a>
                  </div>
                  <div className="footer-right">
                    <span>© 2026 SHREYANSH GUPTA</span>
                    <a href="#home">BACK TO TOP ↑</a>
                  </div>
                </div>
              </footer>
            </div>
          </section>
        </main>
      </div>

      <button
        type="button"
        className="floating-index"
        onClick={() => setPaletteOpen(true)}
        aria-label="Open quick navigation"
      >
        <span>⌘</span>
        <small>INDEX</small>
      </button>

      <CommandPalette open={paletteOpen} onClose={closePalette} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
