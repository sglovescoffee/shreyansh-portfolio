import React, { useEffect, useRef } from 'react';

export default function ParticleField({ reduced }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced) return undefined;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let width = 0;
    let height = 0;
    let particles = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let tick = 0;

    const buildParticles = () => {
      const count = width < 720 ? 110 : 210;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxR = Math.min(width, height) * 0.48;
      particles = [];
      for (let i = 0; i < count; i += 1) {
        const isHalo = i < count * 0.55;
        let ox;
        let oy;
        if (isHalo) {
          const angle = Math.random() * Math.PI * 2;
          const dist = (0.35 + Math.pow(Math.random(), 0.72) * 0.72) * maxR;
          ox = cx + Math.cos(angle) * dist * 1.15;
          oy = cy + Math.sin(angle) * dist * 0.92;
        } else {
          ox = Math.random() * width;
          oy = Math.random() * height;
        }
        particles.push({
          ox,
          oy,
          x: ox,
          y: oy,
          r: isHalo ? 1.1 + Math.random() * 2.1 : 0.9 + Math.random() * 1.5,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.9,
          tone: Math.random() > 0.34 ? 'mustard' : 'ink',
          alpha: isHalo ? 0.24 + Math.random() * 0.46 : 0.12 + Math.random() * 0.22,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    const draw = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        const driftX = Math.sin(tick * p.speed + p.phase) * 5.5;
        const driftY = Math.cos(tick * p.speed * 0.8 + p.phase) * 4.5;
        let tx = p.ox + driftX;
        let ty = p.oy + driftY;

        if (pointer.active) {
          const dx = tx - pointer.x;
          const dy = ty - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 0.001) {
            const push = (1 - dist / 140) * 28;
            tx += (dx / dist) * push;
            ty += (dy / dist) * push;
          }
        }

        p.x += (tx - p.x) * 0.08;
        p.y += (ty - p.y) * 0.08;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle =
          p.tone === 'mustard'
            ? `rgba(220, 160, 32, ${p.alpha})`
            : `rgba(23, 21, 16, ${p.alpha * 0.65})`;
        ctx.fill();
      }

      raf = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced]);

  return <canvas className="hero-particle-canvas" ref={canvasRef} aria-hidden="true" />;
}
