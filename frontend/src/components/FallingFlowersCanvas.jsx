import React, { useEffect, useRef } from 'react';

const FLOWER_PALETTES = [
  { fill: '#ff4d94', inner: '#ffd166', glow: 'rgba(255, 77, 148, 0.45)' }, // Magenta blossom
  { fill: '#ff7eb3', inner: '#fff3b0', glow: 'rgba(255, 126, 179, 0.45)' }, // Sakura pink
  { fill: '#ff6b6b', inner: '#ffe066', glow: 'rgba(255, 107, 107, 0.42)' }, // Coral rose
  { fill: '#e066ff', inner: '#ffd6ff', glow: 'rgba(224, 102, 255, 0.4)' },  // Bougainvillea orchid
  { fill: '#ff9e64', inner: '#fff1c9', glow: 'rgba(255, 158, 100, 0.4)' },  // Sunset peach
  { fill: '#ffd166', inner: '#ffffff', glow: 'rgba(255, 209, 102, 0.42)' }, // Champagne gold
];

function createParticle(w, h, startRandomY = true, isBurst = false, originX = 0, originY = 0) {
  const palette = FLOWER_PALETTES[Math.floor(Math.random() * FLOWER_PALETTES.length)];
  const kindRoll = Math.random();
  const kind = kindRoll < 0.48 ? 'blossom' : kindRoll < 0.88 ? 'petal' : 'sparkle';
  const depth = 0.45 + Math.random() * 0.75; // parallax scale

  if (isBurst) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.2 + Math.random() * 5.2;
    return {
      kind,
      palette,
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.8,
      size: (kind === 'blossom' ? 9 : kind === 'petal' ? 7 : 3) * depth,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.08,
      tilt: Math.random() * Math.PI * 2,
      vTilt: 0.03 + Math.random() * 0.05,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.02 + Math.random() * 0.025,
      alpha: 0.95,
      isBurst: true,
      life: 1.0,
    };
  }

  return {
    kind,
    palette,
    x: Math.random() * w,
    y: startRandomY ? Math.random() * h : -25 - Math.random() * 60,
    vx: (Math.random() - 0.35) * 0.45,
    vy: (0.75 + Math.random() * 1.15) * depth,
    size: (kind === 'blossom' ? 9.5 : kind === 'petal' ? 8 : 2.6) * depth,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.025,
    tilt: Math.random() * Math.PI * 2,
    vTilt: 0.015 + Math.random() * 0.03,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.012 + Math.random() * 0.02,
    alpha: Math.min(0.92, 0.48 + depth * 0.4),
    isBurst: false,
    life: 1.0,
  };
}

function drawBlossom(ctx, p) {
  const r = p.size;
  const scaleY = 0.55 + 0.45 * Math.cos(p.tilt);
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(1, scaleY);
  ctx.globalAlpha = p.alpha * p.life;
  ctx.shadowColor = p.palette.glow;
  ctx.shadowBlur = 8;

  // 5 lush petals
  ctx.fillStyle = p.palette.fill;
  for (let i = 0; i < 5; i += 1) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-r * 0.55, -r * 0.45, -r * 0.42, -r * 1.25, 0, -r * 1.15);
    ctx.bezierCurveTo(r * 0.42, -r * 1.25, r * 0.55, -r * 0.45, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  // Luminous golden center
  ctx.shadowBlur = 0;
  ctx.fillStyle = p.palette.inner;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPetal(ctx, p) {
  const r = p.size;
  const scaleX = 0.4 + 0.6 * Math.abs(Math.sin(p.tilt));
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(scaleX, 1);
  ctx.globalAlpha = p.alpha * p.life;
  ctx.shadowColor = p.palette.glow;
  ctx.shadowBlur = 6;

  ctx.fillStyle = p.palette.fill;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.bezierCurveTo(r * 0.95, -r * 0.45, r * 0.8, r * 0.85, 0, r);
  ctx.bezierCurveTo(-r * 0.8, r * 0.85, -r * 0.95, -r * 0.45, 0, -r);
  ctx.fill();

  ctx.restore();
}

function drawSparkle(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.globalAlpha = (0.4 + 0.6 * Math.abs(Math.sin(p.tilt))) * p.life;
  ctx.fillStyle = p.palette.inner;
  ctx.shadowColor = p.palette.glow;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(0, 0, p.size, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export default function FallingFlowersCanvas({ active = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const baseCount = Math.min(68, Math.max(36, Math.floor(width / 22)));
    const particles = Array.from({ length: baseCount }, () => createParticle(width, height, true));
    const bursts = [];
    const mouse = { x: -9999, y: -9999 };

    const spawnBurst = (bx, by, count = 22) => {
      const cx = typeof bx === 'number' ? bx : width * 0.5;
      const cy = typeof by === 'number' ? by : height * 0.42;
      for (let i = 0; i < count; i += 1) {
        if (bursts.length < 180) {
          bursts.push(createParticle(width, height, false, true, cx, cy));
        }
      }
    };

    window.__triggerFlowerBurst = spawnBurst;

    const handlePointerMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleClick = (e) => {
      if (e.target && e.target.closest('button, a, input, select, textarea')) return;
      spawnBurst(e.clientX, e.clientY, 10);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (active) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.swayPhase += p.swaySpeed;
          p.rot += p.vRot;
          p.tilt += p.vTilt;
          p.x += p.vx + Math.sin(p.swayPhase) * 0.65;
          p.y += p.vy;

          // Gentle interactive breeze away from cursor
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 9000 && distSq > 1) {
            const force = (1 - Math.sqrt(distSq) / 95) * 1.4;
            p.x += (dx / Math.sqrt(distSq)) * force;
          }

          if (p.y > height + 30 || p.x < -40 || p.x > width + 40) {
            particles[i] = createParticle(width, height, false);
          }

          if (p.kind === 'blossom') drawBlossom(ctx, p);
          else if (p.kind === 'petal') drawPetal(ctx, p);
          else drawSparkle(ctx, p);
        }

        for (let i = bursts.length - 1; i >= 0; i -= 1) {
          const b = bursts[i];
          b.vy += 0.08;
          b.vx *= 0.985;
          b.x += b.vx;
          b.y += b.vy;
          b.rot += b.vRot;
          b.tilt += b.vTilt;
          b.life -= 0.014;

          if (b.life <= 0 || b.y > height + 40) {
            bursts.splice(i, 1);
            continue;
          }

          if (b.kind === 'blossom') drawBlossom(ctx, b);
          else if (b.kind === 'petal') drawPetal(ctx, b);
          else drawSparkle(ctx, b);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('click', handleClick);
      delete window.__triggerFlowerBurst;
    };
  }, [active]);

  return <canvas ref={canvasRef} className="falling-flowers-canvas" aria-hidden="true" />;
}
