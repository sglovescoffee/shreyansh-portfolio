import React, { useEffect, useState } from 'react';

const NAME = 'SHREYANSH';
const TARGET = 'PORTFOLIO'; // both 9 chars -> exact 1:1 letter-by-letter morph!

// Custom scatter start offsets so letters tumble in like the reference video
const SCATTER = [
  { x: -120, y: -90, r: -48, d: 0.08 },
  { x: -75, y: -115, r: 36, d: 0.16 },
  { x: -20, y: -80, r: -28, d: 0.24 },
  { x: 18, y: -125, r: 52, d: 0.32 },
  { x: 48, y: -95, r: -62, d: 0.4 },
  { x: 86, y: -120, r: 42, d: 0.48 },
  { x: 118, y: -88, r: -34, d: 0.56 },
  { x: 152, y: -112, r: 56, d: 0.64 },
  { x: 185, y: -84, r: -40, d: 0.72 },
];

export default function Preloader({ onComplete, reduced }) {
  // stage: 0 = dot, 1 = stem/!, 2 = letters assemble SHREYANSH, 3 = morph to PORTFOLIO, 4 = subtitle, 5 = exit
  const [stage, setStage] = useState(0);
  const [morphIndex, setMorphIndex] = useState(-1);
  const [skipping, setSkipping] = useState(false);

  useEffect(() => {
    if (reduced) {
      const done = window.setTimeout(onComplete, 120);
      return () => window.clearTimeout(done);
    }

    const timers = [];
    timers.push(window.setTimeout(() => setStage(1), 520));
    timers.push(window.setTimeout(() => setStage(2), 920));
    timers.push(window.setTimeout(() => setStage(3), 2050));

    // Wave morph left-to-right: SHREYANSH -> PORTFOLIO (matches ADITHYA -> PDITHYA -> PORTFYA -> PORTFOLIO)
    TARGET.split('').forEach((_, i) => {
      timers.push(
        window.setTimeout(() => setMorphIndex(i), 2080 + i * 95)
      );
    });

    timers.push(window.setTimeout(() => setStage(4), 3050));
    timers.push(window.setTimeout(() => setStage(5), 3680));
    timers.push(window.setTimeout(onComplete, 4250));

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [onComplete, reduced]);

  const handleSkip = () => {
    if (skipping) return;
    setSkipping(true);
    setStage(5);
    window.setTimeout(onComplete, 320);
  };

  return (
    <div
      className={`preloader-spot${stage === 5 ? ' is-exiting' : ''}${reduced ? ' is-reduced' : ''}`}
      aria-label="Loading Shreyansh Gupta portfolio"
    >
      <div className="ps-ambient" aria-hidden="true" />
      <div className="ps-grain" aria-hidden="true" />

      <div className="ps-center">
        {/* Stage 0 & 1: Glowing dot -> vertical exclamation/stem pop */}
        <div
          className={`ps-beacon${stage >= 1 ? ' has-stem' : ''}${stage >= 2 ? ' is-settling' : ''}`}
          aria-hidden="true"
        >
          <span className="ps-stem" />
          <span className="ps-dot" />
        </div>

        {/* Stage 2+: Physics tumble assembly -> SHREYANSH -> letter-by-letter morph -> PORTFOLIO */}
        <div className={`ps-word-stage${stage >= 2 ? ' is-visible' : ''}`}>
          <div className="ps-word" aria-label={stage >= 3 ? 'PORTFOLIO' : 'SHREYANSH'}>
            {NAME.split('').map((ch, i) => {
              const s = SCATTER[i];
              const isMorphed = i <= morphIndex;
              const isFlipping = i === morphIndex;
              return (
                <span
                  key={i}
                  className={`ps-char${stage >= 2 ? ' is-in' : ''}${isMorphed ? ' is-morphed' : ''}${isFlipping ? ' is-flipping' : ''}`}
                  style={{
                    '--sx': `${s.x}px`,
                    '--sy': `${s.y}px`,
                    '--sr': `${s.r}deg`,
                    '--sd': `${s.d}s`,
                  }}
                >
                  {isMorphed ? TARGET[i] : ch}
                </span>
              );
            })}
          </div>

          <div className={`ps-subtitle${stage >= 4 ? ' is-visible' : ''}`}>
            <span>Software, AI &amp; Security</span>
          </div>
        </div>
      </div>

      <button type="button" className="ps-skip" onClick={handleSkip}>
        SKIP →
      </button>
    </div>
  );
}
