import React, { useEffect, useRef, useState } from 'react';

// 5x5 pixel font glyphs spelling "CODE THAT SHIPS"
const GLYPHS = {
  C: ['1111', '1000', '1000', '1000', '1111'],
  O: ['1111', '1001', '1001', '1001', '1111'],
  D: ['1110', '1001', '1001', '1001', '1110'],
  E: ['1111', '1000', '1110', '1000', '1111'],
  T: ['11111', '00100', '00100', '00100', '00100'],
  H: ['1001', '1001', '1111', '1001', '1001'],
  A: ['0110', '1001', '1111', '1001', '1001'],
  S: ['1111', '1000', '1111', '0001', '1111'],
  I: ['111', '010', '010', '010', '111'],
  P: ['1110', '1001', '1110', '1000', '1000'],
  ' ': ['00', '00', '00', '00', '00'],
};

const LINE_ONE = 'CODE';
const LINE_TWO = 'THAT SHIPS';

function buildBricks(width) {
  const bricks = [];
  const gap = 3;
  const maxCols = 48;
  const sidePad = Math.max(24, width * 0.06);
  const availW = width - sidePad * 2;
  const size = Math.max(8, Math.min(15, Math.floor((availW - (maxCols - 1) * gap) / maxCols)));

  const placeLine = (text, startY, colorMode) => {
    const chars = text.split('');
    const cols = chars.reduce((acc, ch, i) => {
      const g = GLYPHS[ch];
      return acc + g[0].length + (i < chars.length - 1 ? 1 : 0);
    }, 0);
    const totalW = cols * (size + gap) - gap;
    let cursorX = (width - totalW) / 2;

    chars.forEach((ch) => {
      const grid = GLYPHS[ch];
      const w = grid[0].length;
      for (let r = 0; r < grid.length; r += 1) {
        for (let c = 0; c < w; c += 1) {
          if (grid[r][c] === '1') {
            bricks.push({
              x: cursorX + c * (size + gap),
              y: startY + r * (size + gap),
              w: size,
              h: size,
              alive: true,
              color:
                colorMode === 'mustard'
                  ? (r + c) % 3 === 0
                    ? '#F5CE5A'
                    : '#E4A825'
                  : '#F6F0E3',
            });
          }
        }
      }
      cursorX += (w + 1) * (size + gap);
    });
  };

  placeLine(LINE_ONE, 42, 'mustard');
  placeLine(LINE_TWO, 42 + 5 * (size + gap) + size * 1.4, 'cream');
  return bricks;
}

export default function BreakoutGame() {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    running: false,
    won: false,
    over: false,
    score: 0,
    lives: 3,
    left: 0,
    paddleX: 0,
    paddleW: 112,
    paddleH: 10,
    ballX: 0,
    ballY: 0,
    vx: 3.8,
    vy: -4.2,
    bricks: [],
    width: 820,
    height: 360,
    keys: { left: false, right: false },
  });

  const [hud, setHud] = useState({
    score: 0,
    lives: 3,
    left: 0,
    status: 'idle', // idle | playing | won | over
  });

  const resetRound = (autoStart = false) => {
    const s = stateRef.current;
    s.bricks = buildBricks(s.width);
    s.left = s.bricks.length;
    s.score = 0;
    s.lives = 3;
    s.won = false;
    s.over = false;
    s.running = autoStart;
    s.paddleW = Math.max(82, Math.min(126, s.width * 0.14));
    s.paddleX = s.width / 2 - s.paddleW / 2;
    s.ballX = s.width / 2;
    s.ballY = s.height - 56;
    s.vx = (Math.random() > 0.5 ? 1 : -1) * 3.8;
    s.vy = -4.3;
    setHud({
      score: 0,
      lives: 3,
      left: s.left,
      status: autoStart ? 'playing' : 'idle',
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let raf = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = Math.min(920, Math.max(300, parent.clientWidth));
      const h = w < 520 ? 310 : 370;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stateRef.current.width = w;
      stateRef.current.height = h;
      resetRound(false);
    };

    const drawRoundedRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fill();
    };

    const loop = () => {
      const s = stateRef.current;
      ctx.clearRect(0, 0, s.width, s.height);

      // Subtle grid background
      ctx.strokeStyle = 'rgba(246, 240, 227, 0.045)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < s.width; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, s.height);
        ctx.stroke();
      }
      for (let gy = 0; gy < s.height; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(s.width, gy);
        ctx.stroke();
      }

      // Keyboard paddle movement
      if (s.keys.left) s.paddleX -= 7;
      if (s.keys.right) s.paddleX += 7;
      s.paddleX = Math.max(12, Math.min(s.width - s.paddleW - 12, s.paddleX));

      // Physics update
      if (s.running && !s.won && !s.over) {
        s.ballX += s.vx;
        s.ballY += s.vy;

        // Wall collisions
        if (s.ballX <= 7 || s.ballX >= s.width - 7) {
          s.vx *= -1;
          s.ballX = Math.max(7, Math.min(s.width - 7, s.ballX));
        }
        if (s.ballY <= 7) {
          s.vy *= -1;
          s.ballY = 7;
        }

        // Paddle collision
        const py = s.height - 28;
        if (
          s.vy > 0 &&
          s.ballY + 7 >= py &&
          s.ballY - 7 <= py + s.paddleH &&
          s.ballX >= s.paddleX - 4 &&
          s.ballX <= s.paddleX + s.paddleW + 4
        ) {
          const hit = (s.ballX - (s.paddleX + s.paddleW / 2)) / (s.paddleW / 2);
          s.vx = hit * 5.2;
          s.vy = -Math.max(4.1, Math.min(6.2, Math.abs(s.vy) + 0.08));
          s.ballY = py - 7;
        }

        // Brick collisions
        let hitAny = false;
        for (const b of s.bricks) {
          if (!b.alive) continue;
          if (
            s.ballX + 6 >= b.x &&
            s.ballX - 6 <= b.x + b.w &&
            s.ballY + 6 >= b.y &&
            s.ballY - 6 <= b.y + b.h
          ) {
            b.alive = false;
            hitAny = true;
            s.left -= 1;
            s.score += 10;
            const overlapX = Math.min(s.ballX + 6 - b.x, b.x + b.w - (s.ballX - 6));
            const overlapY = Math.min(s.ballY + 6 - b.y, b.y + b.h - (s.ballY - 6));
            if (overlapX < overlapY) s.vx *= -1;
            else s.vy *= -1;
            break;
          }
        }

        if (hitAny) {
          if (s.left === 0) {
            s.won = true;
            s.running = false;
            setHud({ score: s.score, lives: s.lives, left: 0, status: 'won' });
          } else {
            setHud({ score: s.score, lives: s.lives, left: s.left, status: 'playing' });
          }
        }

        // Ball missed bottom
        if (s.ballY > s.height + 12) {
          s.lives -= 1;
          if (s.lives <= 0) {
            s.over = true;
            s.running = false;
            setHud({ score: s.score, lives: 0, left: s.left, status: 'over' });
          } else {
            s.ballX = s.paddleX + s.paddleW / 2;
            s.ballY = s.height - 54;
            s.vx = (Math.random() > 0.5 ? 1 : -1) * 3.8;
            s.vy = -4.3;
            setHud({ score: s.score, lives: s.lives, left: s.left, status: 'playing' });
          }
        }
      }

      // Draw bricks
      for (const b of s.bricks) {
        if (!b.alive) continue;
        ctx.fillStyle = b.color;
        drawRoundedRect(b.x, b.y, b.w, b.h, 2);
      }

      // Draw paddle
      const py = s.height - 28;
      ctx.fillStyle = '#E4A825';
      drawRoundedRect(s.paddleX, py, s.paddleW, s.paddleH, 5);

      // Draw ball
      ctx.beginPath();
      ctx.arc(s.ballX, s.ballY, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#F6F0E3';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#E4A825';
      ctx.stroke();

      raf = window.requestAnimationFrame(loop);
    };

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') stateRef.current.keys.left = true;
      if (e.key === 'ArrowRight') stateRef.current.keys.right = true;
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft') stateRef.current.keys.left = false;
      if (e.key === 'ArrowRight') stateRef.current.keys.right = false;
    };

    resize();
    loop();
    window.addEventListener('resize', resize);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const handlePointerMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const s = stateRef.current;
    s.paddleX = Math.max(12, Math.min(s.width - s.paddleW - 12, x - s.paddleW / 2));
  };

  const handleLaunch = () => {
    const s = stateRef.current;
    if (s.won || s.over) {
      resetRound(true);
      return;
    }
    s.running = !s.running;
    setHud({
      score: s.score,
      lives: s.lives,
      left: s.left,
      status: s.running ? 'playing' : 'idle',
    });
  };

  return (
    <section className="breakout-section" id="play">
      <div className="section-wrap">
        <div className="breakout-head" data-reveal="up">
          <div className="eyebrow eyebrow-light"><span>PLAY</span> / INTERACTIVE BREAKOUT</div>
          <h2 className="poster-h2 poster-h2-light">
            BREAK IT IF
            <br />
            <span>YOU CAN.</span>
          </h2>
          <p className="breakout-sub">
            Move your cursor or use arrow keys to bounce the ball and shatter the pixel blocks.
          </p>
        </div>

        <div className="breakout-shell">
          <div className="breakout-hud">
            <span>SCORE <b>{String(hud.score).padStart(4, '0')}</b></span>
            <span>BRICKS <b>{String(hud.left).padStart(3, '0')}</b></span>
            <span>LIVES <b>{'●'.repeat(hud.lives)}{'○'.repeat(Math.max(0, 3 - hud.lives))}</b></span>
          </div>

          <div
            className="breakout-canvas-wrap"
            onPointerMove={handlePointerMove}
            onClick={() => {
              if (!stateRef.current.running) handleLaunch();
            }}
          >
            <canvas ref={canvasRef} aria-label="Playable Breakout brick breaker game" />
            {hud.status !== 'playing' && (
              <div className="breakout-overlay">
                <strong>
                  {hud.status === 'won'
                    ? 'CLEAN SWEEP.'
                    : hud.status === 'over'
                    ? 'TRY AGAIN.'
                    : 'CLICK OR PRESS PLAY'}
                </strong>
                <button
                  type="button"
                  className="btn-mustard"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLaunch();
                  }}
                >
                  {hud.status === 'won' || hud.status === 'over' ? 'PLAY AGAIN ↺' : 'START GAME ▶'}
                </button>
              </div>
            )}
          </div>

          <div className="breakout-controls">
            <span>MOUSE / TOUCH / ← → ARROWS</span>
            <div>
              <button type="button" className="dock-btn dock-btn-dark" onClick={handleLaunch}>
                {hud.status === 'playing' ? 'PAUSE' : 'PLAY'}
              </button>
              <button
                type="button"
                className="dock-btn dock-btn-accent"
                onClick={() => resetRound(false)}
              >
                RESET
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
