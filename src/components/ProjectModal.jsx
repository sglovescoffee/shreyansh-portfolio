import React, { useEffect, useState } from 'react';

export default function ProjectModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!project) return undefined;
    setActiveImage(0);
    setLightboxOpen(false);
    const handler = (event) => {
      if (event.key === 'Escape') {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      }
      if (event.key === 'ArrowRight') {
        setActiveImage((current) => (current + 1) % project.images.length);
      }
      if (event.key === 'ArrowLeft') {
        setActiveImage((current) => (current - 1 + project.images.length) % project.images.length);
      }
    };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [project, onClose, lightboxOpen]);

  if (!project) return null;
  const currentImage = project.images[activeImage];

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Close project details">
          ×
        </button>
        <div className="modal-kicker">
          <span>PROJECT FILE / {project.id}</span>
          <span>{project.status}</span>
        </div>
        <h2 id="modal-title">
          {project.name}
          <i>.</i>
        </h2>

        <div className="modal-gallery">
          <button
            className="modal-main-image"
            onClick={() => setLightboxOpen(true)}
            aria-label="Expand selected project screenshot"
          >
            <img
              key={currentImage.src}
              src={currentImage.src}
              alt={`${project.name}: ${currentImage.label}`}
            />
            <span className="expand-label">EXPAND IMAGE ↗</span>
          </button>
          <div className="gallery-caption">
            <span>{currentImage.label}</span>
            <span>
              {String(activeImage + 1).padStart(2, '0')} /{' '}
              {String(project.images.length).padStart(2, '0')}
            </span>
          </div>
          <div className="gallery-thumbs" aria-label="Project screenshots">
            {project.images.map((image, index) => (
              <button
                key={image.src}
                className={activeImage === index ? 'active' : ''}
                onClick={() => setActiveImage(index)}
                aria-label={`Show ${image.label}`}
              >
                <img src={image.src} alt="" loading="lazy" />
                <span>{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="modal-copy-grid">
          <div>
            <div className="eyebrow">OVERVIEW</div>
            <p className="modal-lede">{project.summary}</p>
            <p className="modal-details">{project.details}</p>
          </div>
          <aside className="modal-aside">
            <div className="eyebrow">TECH STACK</div>
            <div className="chip-row modal-chips">
              {project.stack.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="eyebrow scope-label">SCOPE &amp; LIMITATIONS</div>
            <p>{project.note}</p>
            {project.link && (
              <a className="btn-mustard modal-cta" href={project.link} target="_blank" rel="noreferrer">
                VISIT LIVE WEBSITE <span>↗</span>
              </a>
            )}
            {project.repo && (
              <a className="btn-mustard modal-cta" href={project.repo} target="_blank" rel="noreferrer">
                VIEW SOURCE REPOSITORY <span>↗</span>
              </a>
            )}
          </aside>
        </div>

        {lightboxOpen && (
          <div
            className="lightbox"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setLightboxOpen(false);
            }}
          >
            <button onClick={() => setLightboxOpen(false)} aria-label="Close expanded image">
              ×
            </button>
            <img src={currentImage.src} alt={`${project.name}: ${currentImage.label}`} />
          </div>
        )}
      </section>
    </div>
  );
}
