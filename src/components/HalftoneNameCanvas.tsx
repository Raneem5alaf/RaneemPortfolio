import React, { useEffect, useRef } from 'react';

interface DotPoint {
  ox: number;
  oy: number;
  x: number;
  y: number;
  r: number;
}

interface HalftoneNameCanvasProps {
  lines?: string[];
}

export const HalftoneNameCanvas: React.FC<HalftoneNameCanvasProps> = ({
  lines = ['RANEEM', 'ALKHALDI'],
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dots: DotPoint[] = [];
    let width = 0;
    let height = 0;
    let animFrame = 0;
    let isAnimating = false;

    const buildDots = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(220, Math.floor(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext('2d');
      if (!octx) return;

      octx.clearRect(0, 0, width, height);

      // Compute responsive font size so both lines fit cleanly inside container
      const longestLen = Math.max(...lines.map((l) => l.length));
      const fontSizeByWidth = Math.floor((width * 0.92) / (longestLen * 0.62));
      const fontSizeByHeight = Math.floor((height * 0.86) / (lines.length * 0.92));
      const fontSize = Math.max(46, Math.min(fontSizeByWidth, fontSizeByHeight, 165));

      octx.fillStyle = '#000000';
      octx.textAlign = 'left';
      octx.textBaseline = 'top';
      octx.font = `800 ${fontSize}px "Bricolage Grotesque", "Arial Black", sans-serif`;

      const lineHeight = fontSize * 0.88;
      const totalTextHeight = lineHeight * lines.length;
      const startY = Math.max(8, (height - totalTextHeight) / 2);

      lines.forEach((line, idx) => {
        octx.fillText(line, 4, startY + idx * lineHeight);
      });

      const imgData = octx.getImageData(0, 0, width, height).data;
      const step = width < 440 ? 6 : 8;
      const baseRadius = step * 0.36;
      const nextDots: DotPoint[] = [];

      for (let y = 0; y < height; y += step) {
        // Stagger odd rows slightly for an authentic halftone screen feel
        const xOffset = (Math.floor(y / step) % 2) * (step * 0.35);
        for (let x = 0; x < width; x += step) {
          const sx = Math.min(width - 1, Math.floor(x + xOffset));
          const alpha = imgData[(y * width + sx) * 4 + 3];
          if (alpha > 110) {
            nextDots.push({
              ox: sx,
              oy: y,
              x: sx,
              y,
              r: baseRadius,
            });
          }
        }
      }

      dots = nextDots;
      drawFrame();
    };

    const drawFrame = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const pointer = pointerRef.current;
      const maxDist = 105;
      let needsMoreFrames = false;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let targetX = d.ox;
        let targetY = d.oy;
        let targetScale = 1;

        if (pointer.active && !prefersReducedMotion) {
          const dx = d.ox - pointer.x;
          const dy = d.oy - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist && dist > 0.01) {
            const force = Math.pow(1 - dist / maxDist, 1.6);
            const push = force * 24;
            targetX = d.ox + (dx / dist) * push;
            targetY = d.oy + (dy / dist) * push;
            targetScale = 1 + force * 0.55;
          }
        }

        const nx = d.x + (targetX - d.x) * 0.22;
        const ny = d.y + (targetY - d.y) * 0.22;

        if (Math.abs(nx - targetX) > 0.15 || Math.abs(ny - targetY) > 0.15) {
          needsMoreFrames = true;
        }

        d.x = nx;
        d.y = ny;

        ctx.fillStyle = targetScale > 1.18 ? '#64A3F5' : '#94BDF6';
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * targetScale, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (needsMoreFrames || pointer.active) {
        animFrame = requestAnimationFrame(drawFrame);
      } else {
        isAnimating = false;
      }
    };

    const startLoop = () => {
      if (!isAnimating) {
        isAnimating = true;
        animFrame = requestAnimationFrame(drawFrame);
      }
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
      startLoop();
    };

    const handleLeave = () => {
      pointerRef.current.active = false;
      startLoop();
    };

    let ready = true;
    document.fonts?.ready.then(() => {
      if (ready) buildDots();
    });
    buildDots();

    const resizeObserver = new ResizeObserver(() => buildDots());
    resizeObserver.observe(container);

    canvas.addEventListener('pointermove', handleMove);
    canvas.addEventListener('pointerleave', handleLeave);

    return () => {
      ready = false;
      cancelAnimationFrame(animFrame);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', handleMove);
      canvas.removeEventListener('pointerleave', handleLeave);
    };
  }, [lines]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[220px] sm:h-[290px] lg:h-[360px] select-none"
      aria-label={lines.join(' ')}
    >
      <canvas ref={canvasRef} className="block w-full h-full cursor-default" />
    </div>
  );
};
