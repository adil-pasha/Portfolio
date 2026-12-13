import { useEffect, useRef } from 'react';

interface ConstellationCanvasProps {
  theme: 'light' | 'dark';
  hyperspaceSignal: number;
}

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  layer: 0 | 1 | 2;
  radius: number;
  baseAlpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  tone: 'primary' | 'secondary' | 'accent';
}

const HYPERSPACE_DURATION_MS = 600;
const LAYER_PARALLAX = [0.05, 0.13, 0.24] as const;
const LAYER_SPEED = [3.5, 7, 12] as const; // calm quiet drift (px/sec)

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createStars(width: number, height: number, isMobile: boolean): Star[] {
  const rand = seededRandom(20270514);
  const count = isMobile ? 42 : 104;
  const stars: Star[] = [];

  for (let i = 0; i < count; i++) {
    const roll = rand();
    const layer: 0 | 1 | 2 = roll < 0.48 ? 0 : roll < 0.82 ? 1 : 2;
    const angle = rand() * Math.PI * 2;
    const speed = LAYER_SPEED[layer] * (0.65 + rand() * 0.7);

    const toneRoll = rand();
    const tone: Star['tone'] =
      toneRoll < 0.64 ? 'primary' : toneRoll < 0.9 ? 'secondary' : 'accent';

    stars.push({
      x: rand() * width,
      y: rand() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      layer,
      radius:
        layer === 0
          ? 0.75 + rand() * 0.6
          : layer === 1
            ? 1.0 + rand() * 0.8
            : 1.35 + rand() * 0.95,
      baseAlpha:
        layer === 0
          ? 0.24 + rand() * 0.22
          : layer === 1
            ? 0.36 + rand() * 0.26
            : 0.5 + rand() * 0.28,
      twinklePhase: rand() * Math.PI * 2,
      twinkleSpeed: 0.5 + rand() * 0.9,
      tone,
    });
  }

  return stars;
}

function wrapCoord(val: number, max: number): number {
  if (max <= 0) return 0;
  const m = val % max;
  return m < 0 ? m + max : m;
}

export function ConstellationCanvas({
  theme,
  hyperspaceSignal,
}: ConstellationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<'light' | 'dark'>(theme);
  const hyperspaceStartRef = useRef<number | null>(null);
  const renderStaticRef = useRef<(() => void) | null>(null);

  themeRef.current = theme;

  useEffect(() => {
    if (hyperspaceSignal === 0) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      renderStaticRef.current?.();
      return;
    }
    hyperspaceStartRef.current = performance.now();
  }, [hyperspaceSignal]);

  useEffect(() => {
    renderStaticRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isMobile = width < 768;
    let prefersReduced = reducedMotionQuery.matches;

    let stars = createStars(width, height, isMobile);
    let scrollY = window.scrollY;
    let rafId = 0;
    let lastFrameTime = performance.now();
    let elapsedTime = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextMobile = width < 768;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nextMobile !== isMobile) {
        isMobile = nextMobile;
        stars = createStars(width, height, isMobile);
      } else {
        for (const s of stars) {
          s.x = wrapCoord(s.x, width);
          s.y = wrapCoord(s.y, height);
        }
      }

      if (prefersReduced) {
        drawFrame(performance.now(), 0);
      }
    };

    const drawDeepSpaceBackdrop = () => {
      ctx.fillStyle = '#060913';
      ctx.fillRect(0, 0, width, height);

      // Faint indigo nebula glow
      const indigoGrad = ctx.createRadialGradient(
        width * 0.22,
        height * 0.28,
        0,
        width * 0.22,
        height * 0.28,
        Math.max(width, height) * 0.58,
      );
      indigoGrad.addColorStop(0, 'rgba(67, 56, 202, 0.14)');
      indigoGrad.addColorStop(0.5, 'rgba(30, 27, 75, 0.08)');
      indigoGrad.addColorStop(1, 'rgba(6, 9, 19, 0)');
      ctx.fillStyle = indigoGrad;
      ctx.fillRect(0, 0, width, height);

      // Faint teal nebula glow
      const tealGrad = ctx.createRadialGradient(
        width * 0.78,
        height * 0.64,
        0,
        width * 0.78,
        height * 0.64,
        Math.max(width, height) * 0.52,
      );
      tealGrad.addColorStop(0, 'rgba(20, 184, 166, 0.11)');
      tealGrad.addColorStop(0.5, 'rgba(15, 118, 110, 0.05)');
      tealGrad.addColorStop(1, 'rgba(6, 9, 19, 0)');
      ctx.fillStyle = tealGrad;
      ctx.fillRect(0, 0, width, height);
    };

    const drawStarChartBackdrop = () => {
      const parchment = ctx.createRadialGradient(
        width * 0.5,
        height * 0.38,
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85,
      );
      parchment.addColorStop(0, '#F7F2E6');
      parchment.addColorStop(0.65, '#F3ECE0');
      parchment.addColorStop(1, '#EBE1CE');
      ctx.fillStyle = parchment;
      ctx.fillRect(0, 0, width, height);

      // Faint celestial coordinate grid
      const gridStep = isMobile ? 76 : 96;
      const offsetY = -(scrollY * 0.06) % gridStep;
      ctx.save();
      ctx.strokeStyle = 'rgba(22, 36, 64, 0.05)';
      ctx.lineWidth = 0.75;

      for (let x = gridStep * 0.5; x < width; x += gridStep) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = offsetY; y < height + gridStep; y += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Faint concentric orbit rings + muted gold degree ticks
      const orbitCenterX = width * 0.72;
      const orbitCenterY = height * 0.42 - (scrollY * 0.05) % 240;
      const maxR = Math.max(width, height) * 0.62;
      const radii = [maxR * 0.24, maxR * 0.44, maxR * 0.68, maxR * 0.94];

      for (let i = 0; i < radii.length; i++) {
        const r = radii[i];
        ctx.beginPath();
        ctx.arc(orbitCenterX, orbitCenterY, r, 0, Math.PI * 2);
        ctx.strokeStyle =
          i === 1
            ? 'rgba(176, 137, 56, 0.15)'
            : 'rgba(22, 36, 64, 0.065)';
        ctx.setLineDash(i === 2 ? [5, 7] : []);
        ctx.lineWidth = i === 1 ? 1 : 0.75;
        ctx.stroke();
      }
      ctx.setLineDash([]);

      const tickRadius = radii[1];
      ctx.strokeStyle = 'rgba(176, 137, 56, 0.2)';
      ctx.lineWidth = 0.85;
      for (let deg = 0; deg < 360; deg += 15) {
        const rad = (deg * Math.PI) / 180;
        const inner = tickRadius - (deg % 45 === 0 ? 7 : 3.5);
        ctx.beginPath();
        ctx.moveTo(
          orbitCenterX + Math.cos(rad) * inner,
          orbitCenterY + Math.sin(rad) * inner,
        );
        ctx.lineTo(
          orbitCenterX + Math.cos(rad) * tickRadius,
          orbitCenterY + Math.sin(rad) * tickRadius,
        );
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawFrame = (now: number, dt: number) => {
      const isDark = themeRef.current === 'dark';

      let warpFactor = 0;
      if (hyperspaceStartRef.current !== null && !prefersReduced) {
        const jumpElapsed = now - hyperspaceStartRef.current;
        if (jumpElapsed >= HYPERSPACE_DURATION_MS) {
          hyperspaceStartRef.current = null;
          warpFactor = 0;
        } else {
          const progress = jumpElapsed / HYPERSPACE_DURATION_MS;
          warpFactor = Math.sin(progress * Math.PI);
          warpFactor = warpFactor * warpFactor;
        }
      }

      if (isDark) {
        drawDeepSpaceBackdrop();
      } else {
        drawStarChartBackdrop();
      }

      const cx = width * 0.5;
      const cy = height * 0.5;

      ctx.save();
      for (const s of stars) {
        if (!prefersReduced && dt > 0) {
          if (warpFactor > 0.01) {
            const dx = s.x - cx;
            const dy = s.y - cy;
            const dist = Math.hypot(dx, dy) || 1;
            const push = (180 + s.layer * 140) * warpFactor * dt;
            s.x = wrapCoord(s.x + (dx / dist) * push, width);
            s.y = wrapCoord(s.y + (dy / dist) * push, height);
          } else {
            s.x = wrapCoord(s.x + s.vx * dt, width);
            s.y = wrapCoord(s.y + s.vy * dt, height);
          }
        }

        const sx = s.x;
        const sy = wrapCoord(s.y - scrollY * LAYER_PARALLAX[s.layer], height);
        const twinkle = prefersReduced
          ? 1
          : 0.78 + 0.22 * Math.sin(elapsedTime * s.twinkleSpeed + s.twinklePhase);
        const alpha = s.baseAlpha * twinkle;

        let fill: string;
        if (isDark) {
          if (s.tone === 'primary') {
            fill = `rgba(248, 250, 252, ${alpha})`;
          } else if (s.tone === 'secondary') {
            fill = `rgba(186, 230, 253, ${alpha})`;
          } else {
            fill = `rgba(94, 234, 212, ${alpha * 0.88})`;
          }
        } else {
          if (s.tone === 'accent') {
            fill = `rgba(161, 114, 24, ${alpha * 0.9})`;
          } else {
            fill = `rgba(22, 36, 64, ${alpha * 0.8})`;
          }
        }

        if (warpFactor > 0.04) {
          const dx = sx - cx;
          const dy = sy - cy;
          const dist = Math.hypot(dx, dy) || 1;
          const streakLen =
            (18 + s.layer * 28 + (dist / Math.max(width, height)) * 95) * warpFactor;
          const tailX = sx - (dx / dist) * streakLen;
          const tailY = sy - (dy / dist) * streakLen;

          const grad = ctx.createLinearGradient(tailX, tailY, sx, sy);
          grad.addColorStop(0, isDark ? 'rgba(45, 212, 191, 0)' : 'rgba(176, 137, 56, 0)');
          grad.addColorStop(1, fill);

          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = grad;
          ctx.lineWidth = Math.max(1, s.radius * (1 + warpFactor * 0.55));
          ctx.lineCap = 'round';
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
          ctx.fillStyle = fill;
          ctx.fill();
        }
      }
      ctx.restore();

      if (warpFactor > 0.08) {
        const flashGrad = ctx.createRadialGradient(
          cx,
          cy,
          0,
          cx,
          cy,
          Math.max(width, height) * 0.55,
        );
        if (isDark) {
          flashGrad.addColorStop(0, `rgba(186, 230, 253, ${0.09 * warpFactor})`);
          flashGrad.addColorStop(0.5, `rgba(45, 212, 191, ${0.05 * warpFactor})`);
          flashGrad.addColorStop(1, 'rgba(6, 9, 19, 0)');
        } else {
          flashGrad.addColorStop(0, `rgba(176, 137, 56, ${0.1 * warpFactor})`);
          flashGrad.addColorStop(0.5, `rgba(22, 36, 64, ${0.04 * warpFactor})`);
          flashGrad.addColorStop(1, 'rgba(244, 238, 225, 0)');
        }
        ctx.fillStyle = flashGrad;
        ctx.fillRect(0, 0, width, height);
      }
    };

    const tick = (now: number) => {
      if (document.hidden || prefersReduced) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;
      elapsedTime += dt;

      drawFrame(now, dt);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReduced) {
        drawFrame(performance.now(), 0);
        return;
      }
      if (!rafId && !document.hidden) {
        lastFrameTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    renderStaticRef.current = () => {
      if (prefersReduced) {
        drawFrame(performance.now(), 0);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
      if (prefersReduced) {
        drawFrame(performance.now(), 0);
      }
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      prefersReduced = event.matches;
      if (prefersReduced) {
        stopLoop();
        hyperspaceStartRef.current = null;
        drawFrame(performance.now(), 0);
      } else {
        startLoop();
      }
    };

    resize();
    startLoop();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    return () => {
      stopLoop();
      renderStaticRef.current = null;
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
    />
  );
}
