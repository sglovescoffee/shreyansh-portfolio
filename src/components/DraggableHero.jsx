import React, { useEffect, useState } from 'react';
import ParticleField from './ParticleField.jsx';

const AGENT_DEFS = [
  { id: 'typeset', name: 'Typeset', color: '#E4A825', text: '#171510', start: [30, 14] },
  { id: 'copy', name: 'Copy', color: '#171510', text: '#F6F0E3', start: [66, 16] },
  { id: 'layout', name: 'Layout', color: '#C98A14', text: '#171510', start: [76, 36] },
  { id: 'palette', name: 'Palette', color: '#F5CE5A', text: '#171510', start: [84, 24] },
  { id: 'motion', name: 'Motion', color: '#394238', text: '#F6F0E3', start: [74, 72] },
  { id: 'review', name: 'Review', color: '#8F6315', text: '#F6F0E3', start: [30, 74] },
  { id: 'lint', name: 'Lint', color: '#2B261B', text: '#F5CE5A', start: [14, 18] },
  { id: 'deploy', name: 'Deploy', color: '#E9B532', text: '#171510', start: [86, 56] },
];

// Waypoints hugging the top wordmark, portrait halo, and right/lower empty space (avoiding left bio/buttons)
const WAYPOINTS = [
  [10, 14], [22, 16], [34, 12], [46, 10], [58, 12], [70, 14], [82, 14], [90, 22],
  [84, 34], [76, 44], [72, 60], [78, 72], [88, 78], [66, 80], [34, 80], [28, 66],
  [32, 34], [64, 28], [72, 22], [82, 62],
];

export default function DraggableHero({ reduced, booted, onExploreWork }) {
  const [agentsOn, setAgentsOn] = useState(true);
  const [buildPhase, setBuildPhase] = useState(0); // 0=waiting, 1=frame, 2=wordmark+portrait, 3=copy+cta, 4=settled
  const [positions, setPositions] = useState(() =>
    AGENT_DEFS.map((a) => ({ x: a.start[0], y: a.start[1] }))
  );

  const triggerBuildSequence = () => {
    if (reduced) {
      setBuildPhase(4);
      return undefined;
    }
    setBuildPhase(1);
    const t1 = window.setTimeout(() => setBuildPhase(2), 450);
    const t2 = window.setTimeout(() => setBuildPhase(3), 1050);
    const t3 = window.setTimeout(() => setBuildPhase(4), 1950);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  };

  useEffect(() => {
    if (!booted) return undefined;
    return triggerBuildSequence();
  }, [booted, reduced]);

  // Autonomous roaming multiplayer cursors
  useEffect(() => {
    if (reduced || !agentsOn) return undefined;
    const move = () => {
      setPositions((prev) =>
        prev.map((_, idx) => {
          const pick =
            WAYPOINTS[(Math.floor(Math.random() * WAYPOINTS.length) + idx * 3) % WAYPOINTS.length];
          return {
            x: pick[0] + (Math.random() - 0.5) * 6,
            y: pick[1] + (Math.random() - 0.5) * 5,
          };
        })
      );
    };
    const first = window.setTimeout(move, 350);
    const id = window.setInterval(move, 2900);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [reduced, agentsOn]);

  const showBoxes = buildPhase > 0 && buildPhase < 4;

  return (
    <section className="hero-agents" id="home">
      <ParticleField reduced={reduced} />

      {/* Subtle architectural blueprint crosshair grid */}
      <div className="ha-grid-overlay" aria-hidden="true" />

      {/* Massive condensed PORTFOLIO backdrop wordmark (main_inspo_0.mp4) */}
      <div
        className={`ha-wordmark-wrap${buildPhase >= 2 ? ' is-in' : ''}`}
        aria-hidden="true"
      >
        <span className="ha-wordmark">PORTFOLIO</span>
      </div>

      {/* Main Hero Canvas */}
      <div className="ha-stage">
        {/* Left stacked identity block */}
        <div className={`ha-left${buildPhase >= 1 ? ' is-in' : ''}`}>
          <div className={`ha-frame${showBoxes && buildPhase >= 1 ? ' show-box' : ''}`}>
            {showBoxes && (
              <span className="ha-dim-badge">Copy · typing</span>
            )}
            <p className="ha-hello">Hello, I&apos;m</p>
            <h1 className="ha-name">
              SHREYANSH
              <br />
              <span>GUPTA</span>
              <i>.</i>
            </h1>
          </div>

          <div
            className={`ha-sub-block${buildPhase >= 3 ? ' is-in' : ''}${
              showBoxes && buildPhase >= 2 ? ' show-box' : ''
            }`}
          >
            {showBoxes && (
              <span className="ha-dim-badge ha-dim-badge-alt">Layout · 390 × 126</span>
            )}
            <p className="ha-role">
              SOFTWARE ENGINEER
              <br />
              &amp; AI / SECURITY BUILDER
            </p>
            <p className="ha-bio">
              I build full-stack systems, AI-assisted workflows and defensive security tools
              that actually work. B.Tech CSE student at GNIOT, Greater Noida.
            </p>
          </div>

          <div className={`ha-cta-wrap${buildPhase >= 3 ? ' is-in' : ''}`}>
            <button type="button" className="ha-btn-primary" onClick={onExploreWork}>
              VIEW WORK <span>↗</span>
            </button>
            <a
              className="ha-btn-secondary"
              href="/assets/Shreyansh-Gupta-Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              RESUME ↗
            </a>
          </div>

          <div className={`ha-meta-line${buildPhase >= 3 ? ' is-in' : ''}`}>
            BASED IN NOIDA, INDIA · OPEN TO INTERNSHIPS
          </div>
        </div>

        {/* Center Portrait Overlapping Giant Wordmark */}
        <div className={`ha-center${buildPhase >= 2 ? ' is-in' : ''}`}>
          <div className={`ha-portrait-shell${showBoxes && buildPhase >= 2 ? ' show-box' : ''}`}>
            {showBoxes && (
              <span className="ha-dim-badge ha-dim-badge-center">Frame · portrait.png</span>
            )}
            <div className="ha-portrait-glow" aria-hidden="true" />
            <div className="ha-portrait-cutout">
              <img
                src="/assets/shreyansh-hero-cutout.png"
                alt="Editorial studio portrait of Shreyansh Gupta"
              />
            </div>
          </div>
        </div>

        {/* Right Vertical Stat Column (strictly real stats) */}
        <div className={`ha-stats${buildPhase >= 3 ? ' is-in' : ''}`}>
          <div className={`ha-stat${showBoxes && buildPhase >= 3 ? ' show-box' : ''}`}>
            <strong>05</strong>
            <span>SELECTED<br />BUILDS</span>
          </div>
          <div className="ha-stat">
            <strong>08</strong>
            <span>LEADERSHIP<br />ROLES</span>
          </div>
          <div className="ha-stat">
            <strong>&apos;26</strong>
            <span>PORTFOLIO<br />ARCHIVE</span>
          </div>
        </div>
      </div>

      {/* Live Multiplayer AI Agent Cursors (main_inspo_0.mp4 signature!) */}
      {agentsOn && !reduced && (
        <div className="ha-cursors-layer" aria-hidden="true">
          {AGENT_DEFS.map((agent, i) => {
            const pos = positions[i];
            return (
              <div
                key={agent.id}
                className="ha-cursor"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                }}
              >
                <svg className="ha-arrow" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M2.2 1.8L15.6 8.1L9.3 10.1L7.3 16.4L2.2 1.8Z"
                    fill={agent.color}
                    stroke="#171510"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  className="ha-cursor-tag"
                  style={{ background: agent.color, color: agent.text }}
                >
                  {agent.name}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom Floating Live Dock (main_inspo_0.mp4) */}
      <div className="ha-dock" role="toolbar" aria-label="Live agents controls">
        <span className="ha-dock-status">
          <i className={`ha-dock-dot${agentsOn ? ' is-live' : ''}`} />
          {agentsOn ? `${AGENT_DEFS.length} AGENTS LIVE` : 'AGENTS PAUSED'}
        </span>
        <span className="ha-dock-sep" />
        <button
          type="button"
          className="ha-dock-toggle"
          onClick={() => setAgentsOn((v) => !v)}
        >
          {agentsOn ? 'AGENTS ON' : 'AGENTS OFF'}
        </button>
        <button
          type="button"
          className="ha-dock-replay"
          onClick={triggerBuildSequence}
        >
          REPLAY
        </button>
      </div>
    </section>
  );
}
