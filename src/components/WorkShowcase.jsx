import React, { useEffect, useState } from 'react';
import { projects, totalScreenshots } from '../data/portfolioData.js';

function CarouselView({ onOpen }) {
  const [active, setActive] = useState(0);
  const count = projects.length;

  const getOffset = (idx) => {
    let diff = idx - active;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  return (
    <div className="carousel-stage">
      <div className="carousel-track">
        {projects.map((project, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const hidden = abs > 2;
          return (
            <article
              key={project.id}
              className={`carousel-card${offset === 0 ? ' is-center' : ''}`}
              style={{
                '--offset': offset,
                '--abs': abs,
                opacity: hidden ? 0 : offset === 0 ? 1 : abs === 1 ? 0.72 : 0.34,
                zIndex: 10 - abs,
                pointerEvents: hidden ? 'none' : 'auto',
              }}
              onClick={() => (offset === 0 ? onOpen(project) : setActive(idx))}
            >
              <div className="carousel-media">
                <img
                  src={project.images[0].src}
                  alt={`${project.name}: ${project.images[0].label}`}
                  loading="lazy"
                />
                <span className="carousel-num">{project.id}</span>
                <span className="carousel-status">{project.status}</span>
              </div>
              <div className="carousel-body">
                <small>{project.category}</small>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <div className="carousel-foot">
                  <span>{project.stack.slice(0, 3).join(' · ')}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpen(project);
                    }}
                  >
                    OPEN ↗
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="carousel-controls">
        <button
          type="button"
          className="carousel-nav"
          onClick={() => setActive((c) => (c - 1 + count) % count)}
          aria-label="Previous project"
        >
          ←
        </button>
        <div className="carousel-dots" role="tablist" aria-label="Select featured project">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className={idx === active ? 'is-active' : ''}
              onClick={() => setActive(idx)}
              aria-label={`View ${p.name}`}
              aria-selected={idx === active}
            >
              {p.id}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="carousel-nav"
          onClick={() => setActive((c) => (c + 1) % count)}
          aria-label="Next project"
        >
          →
        </button>
      </div>
    </div>
  );
}

function OrbitView({ onOpen, reduced }) {
  const [selected, setSelected] = useState(0);
  const [angle, setAngle] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return undefined;
    const id = window.setInterval(() => {
      setAngle((prev) => prev + 0.35);
    }, 32);
    return () => window.clearInterval(id);
  }, [reduced, paused]);

  const current = projects[selected];

  return (
    <div className="orbit-layout">
      <div
        className="orbit-wheel-wrap"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="orbit-hex-bg" aria-hidden="true" />
        <div className="orbit-center-badge">
          <span>WORKS</span>
          <strong>&apos;26</strong>
          <small>{current.id} / 05</small>
        </div>

        <div className="orbit-ring" style={{ transform: `rotate(${angle}deg)` }}>
          {projects.map((project, idx) => {
            const deg = idx * 72 - 90;
            return (
              <button
                key={project.id}
                type="button"
                className={`orbit-tile${selected === idx ? ' is-selected' : ''}`}
                style={{
                  '--deg': `${deg}deg`,
                  '--counter': `${-(deg + angle)}deg`,
                }}
                onMouseEnter={() => setSelected(idx)}
                onFocus={() => setSelected(idx)}
                onClick={() => onOpen(project)}
                aria-label={`Inspect ${project.name}`}
              >
                <img src={project.images[0].src} alt="" loading="lazy" />
                <span>{project.id}</span>
              </button>
            );
          })}
        </div>
      </div>

      <aside className="orbit-inspector" aria-live="polite">
        <div className="orbit-inspector-top">
          <span>FILE / {current.id}</span>
          <span>{current.year}</span>
        </div>
        <div className="orbit-inspector-shot">
          <img
            src={current.images[0].src}
            alt={`${current.name}: ${current.images[0].label}`}
          />
        </div>
        <small>{current.category}</small>
        <h3>{current.name}</h3>
        <p>{current.summary}</p>
        <div className="chip-row">
          {current.stack.slice(0, 4).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="orbit-inspector-actions">
          <button type="button" className="btn-mustard" onClick={() => onOpen(current)}>
            OPEN CASE STUDY <span>↗</span>
          </button>
          {current.link && (
            <a className="btn-outline" href={current.link} target="_blank" rel="noreferrer">
              LIVE SITE ↗
            </a>
          )}
          {current.repo && (
            <a className="btn-outline" href={current.repo} target="_blank" rel="noreferrer">
              GITHUB ↗
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}

function GridView({ onOpen }) {
  return (
    <div className="work-index-grid">
      {projects.map((project, index) => (
        <article
          key={project.id}
          className={`work-card${index === 0 ? ' work-card-featured' : ''}`}
          onClick={() => onOpen(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen(project);
            }
          }}
          aria-label={`Open ${project.name} case study`}
        >
          <div className="work-card-head">
            <span className="work-card-num">{project.id}</span>
            <div className="work-card-meta">
              <span>{project.category}</span>
              <b>{project.status}</b>
            </div>
          </div>

          <div className="work-card-media">
            <img
              src={project.images[0].src}
              alt={`${project.name}: ${project.images[0].label}`}
              loading="lazy"
            />
            <span className="work-card-open">VIEW BUILD ↗</span>
          </div>

          <div className="work-card-content">
            <h3>{project.shortName}</h3>
            <p className="work-card-summary">{project.summary}</p>
            <ul className="work-card-bullets">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="work-card-foot">
              <div className="chip-row">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="work-card-links" onClick={(e) => e.stopPropagation()}>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer">
                    LIVE ↗
                  </a>
                )}
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer">
                    CODE ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function WorkShowcase({ onOpen, reduced }) {
  const [view, setView] = useState('carousel');

  return (
    <section className="work-section section-wrap" id="work">
      <div className="work-top">
        <div className="work-heading-col" data-reveal="up">
          <div className="eyebrow"><span>02</span> / SELECTED WORK</div>
          <h2 className="poster-h2">
            WORK THAT
            <br />
            <span>SHIPS.</span>
          </h2>
        </div>

        <div className="work-summary-col" data-reveal="up">
          <p>
            Five builds across AI automation, defensive cybersecurity, machine learning,
            full-stack systems and applied cryptography. Honest scope, real screenshots.
          </p>
          <div className="work-stats">
            <div><strong>05</strong><span>PROJECTS</span></div>
            <div><strong>01</strong><span>LIVE VENTURE</span></div>
            <div><strong>{totalScreenshots}</strong><span>SCREENSHOTS</span></div>
          </div>
        </div>
      </div>

      <div className="view-switcher" role="tablist" aria-label="Choose project layout">
        <button
          type="button"
          className={view === 'carousel' ? 'is-active' : ''}
          onClick={() => setView('carousel')}
          role="tab"
          aria-selected={view === 'carousel'}
        >
          3D GALLERY
        </button>
        <button
          type="button"
          className={view === 'grid' ? 'is-active' : ''}
          onClick={() => setView('grid')}
          role="tab"
          aria-selected={view === 'grid'}
        >
          INDEX GRID
        </button>
        <button
          type="button"
          className={view === 'orbit' ? 'is-active' : ''}
          onClick={() => setView('orbit')}
          role="tab"
          aria-selected={view === 'orbit'}
        >
          WORKS &apos;26 ORBIT
        </button>
      </div>

      {view === 'grid' && <GridView onOpen={onOpen} />}
      {view === 'carousel' && <CarouselView onOpen={onOpen} />}
      {view === 'orbit' && <OrbitView onOpen={onOpen} reduced={reduced} />}
    </section>
  );
}
