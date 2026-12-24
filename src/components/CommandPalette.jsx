import React, { useEffect, useMemo, useRef, useState } from 'react';

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      ['Home', '#home', 'HERO'],
      ['About & Matrix', '#about', 'PROFILE'],
      ['What I Can Do', '#capabilities', 'CAPABILITIES'],
      ['Selected Work', '#work', 'PROJECTS'],
      ['Breakout Game', '#play', 'PLAY'],
      ['Experience', '#experience', 'TIMELINE'],
      ['Leadership', '#leadership', 'ROLES'],
      ['Contact', '#contact', 'CONNECT'],
    ],
    []
  );

  const filtered = actions.filter(([label, , category]) =>
    `${label} ${category}`.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 25);
    }
  }, [open]);

  useEffect(() => {
    const handler = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onClose('toggle');
      }
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!open) return null;

  return (
    <div
      className="palette-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="palette" role="dialog" aria-modal="true" aria-label="Quick navigation">
        <div className="palette-input">
          <span>⌕</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to a section..."
          />
          <kbd>ESC</kbd>
        </div>
        <div className="palette-label">JUMP TO</div>
        {filtered.map(([label, href, category]) => (
          <a className="palette-item" href={href} key={href} onClick={() => onClose()}>
            <span>{label}</span>
            <small>{category}</small>
            <b>↗</b>
          </a>
        ))}
        {filtered.length === 0 && (
          <div className="palette-empty">No section found. Try another search.</div>
        )}
        <div className="palette-foot">
          PRESS <kbd>CTRL</kbd> + <kbd>K</kbd> ANYTIME
        </div>
      </div>
    </div>
  );
}
