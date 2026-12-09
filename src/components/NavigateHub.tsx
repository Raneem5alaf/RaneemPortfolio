import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { PixelFolder, PixelRobot } from './PixelArt';
import { PageView } from './TopChrome';

interface NavigateHubProps {
  onSelectDestination: (dest: Exclude<PageView, 'hub'>) => void;
}

interface FolderNode {
  id: Exclude<PageView, 'hub'>;
  label: string;
  variant: 'blue' | 'orange' | 'amber';
  labelColor: string;
  xPct: number;
  yPct: number;
}

const FOLDERS: FolderNode[] = [
  {
    id: 'about',
    label: 'About Me',
    variant: 'blue',
    labelColor: '#1E64D8',
    xPct: 24,
    yPct: 50,
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    variant: 'orange',
    labelColor: '#EA580C',
    xPct: 50,
    yPct: 62,
  },
  {
    id: 'contact',
    label: 'Contact Me',
    variant: 'amber',
    labelColor: '#D49718',
    xPct: 76,
    yPct: 48,
  },
];

export const NavigateHub: React.FC<NavigateHubProps> = ({ onSelectDestination }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const posRef = useRef({ x: 24, y: 27 });
  const facingRef = useRef<'left' | 'right'>('right');
  const triggeredRef = useRef(false);
  const dwellTimerRef = useRef<number | null>(null);
  const activeFolderRef = useRef<Exclude<PageView, 'hub'> | null>(null);

  const [robotPos, setRobotPos] = useState({ x: 24, y: 27 });
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [isMoving, setIsMoving] = useState(false);
  const [hoveredFolder, setHoveredFolder] = useState<Exclude<PageView, 'hub'> | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        e.preventDefault();
        keysRef.current[k] = true;
      }
      if ((k === 'enter' || k === ' ') && activeFolderRef.current && !triggeredRef.current) {
        e.preventDefault();
        triggeredRef.current = true;
        onSelectDestination(activeFolderRef.current);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    let lastTime = performance.now();
    let frameId = 0;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const keys = keysRef.current;
      let dx = 0;
      let dy = 0;

      if (keys['a'] || keys['arrowleft']) dx -= 1;
      if (keys['d'] || keys['arrowright']) dx += 1;
      if (keys['w'] || keys['arrowup']) dy -= 1;
      if (keys['s'] || keys['arrowdown']) dy += 1;

      const moving = dx !== 0 || dy !== 0;
      setIsMoving(moving);

      if (moving && !triggeredRef.current) {
        const len = Math.hypot(dx, dy);
        const speed = 34; // % per second
        const nextX = Math.max(8, Math.min(92, posRef.current.x + (dx / len) * speed * dt));
        const nextY = Math.max(18, Math.min(84, posRef.current.y + (dy / len) * speed * dt));

        posRef.current = { x: nextX, y: nextY };
        setRobotPos({ x: nextX, y: nextY });

        if (dx < 0) facingRef.current = 'left';
        else if (dx > 0) facingRef.current = 'right';
        setFacing(facingRef.current);

        // Collision check against folders
        let overlapped: Exclude<PageView, 'hub'> | null = null;
        for (const folder of FOLDERS) {
          const dist = Math.hypot(nextX - folder.xPct, (nextY - folder.yPct) * 1.15);
          if (dist < 10.5) {
            overlapped = folder.id;
            break;
          }
        }

        if (overlapped !== activeFolderRef.current) {
          activeFolderRef.current = overlapped;
          setHoveredFolder(overlapped);

          if (dwellTimerRef.current) {
            window.clearTimeout(dwellTimerRef.current);
            dwellTimerRef.current = null;
          }

          if (overlapped) {
            const target = overlapped;
            dwellTimerRef.current = window.setTimeout(() => {
              if (!triggeredRef.current) {
                triggeredRef.current = true;
                onSelectDestination(target);
              }
            }, 340);
          }
        }
      }

      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frameId);
      if (dwellTimerRef.current) window.clearTimeout(dwellTimerRef.current);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [onSelectDestination]);

  const handleFolderClick = (id: Exclude<PageView, 'hub'>) => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    onSelectDestination(id);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      ref={stageRef}
      className="relative min-h-screen w-full overflow-hidden select-none"
    >
      {/* Top-right pixel title matching video frames 00:02 - 00:11 */}
      <div className="pt-16 sm:pt-7 px-6 sm:pr-32 text-right pointer-events-none">
        <h1 className="font-pixel text-2xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
          RANEEM ALKHALDI
        </h1>
        <p className="font-pixel text-xs sm:text-sm text-[#475569] mt-1 tracking-wide">
          WALK OVER A FOLDER OR CLICK
        </p>
      </div>

      {/* Desktop interactive stage */}
      <div className="hidden md:block relative w-full h-[calc(100vh-140px)] min-h-[480px]">
        {FOLDERS.map((folder) => {
          const isActive = hoveredFolder === folder.id;
          return (
            <button
              key={folder.id}
              type="button"
              onClick={() => handleFolderClick(folder.id)}
              onMouseEnter={() => setHoveredFolder(folder.id)}
              onMouseLeave={() => setHoveredFolder((prev) => (prev === folder.id ? null : prev))}
              style={{
                left: `${folder.xPct}%`,
                top: `${folder.yPct}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute flex flex-col items-center gap-2.5 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] rounded-xl p-2"
            >
              <div
                className={`transition-transform duration-150 ${
                  isActive ? '-translate-y-2 scale-105' : 'group-hover:-translate-y-1.5 group-hover:scale-105'
                }`}
              >
                <PixelFolder variant={folder.variant} isActive={isActive} size={124} />
              </div>
              <span
                className="font-pixel text-sm sm:text-base font-bold tracking-wide"
                style={{ color: folder.labelColor }}
              >
                {folder.label}
              </span>
            </button>
          );
        })}

        {/* Controllable Pixel Robot */}
        <div
          style={{
            left: `${robotPos.x}%`,
            top: `${robotPos.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
          className="absolute pointer-events-none z-20"
        >
          <div className={isMoving ? 'animate-bounce' : ''} style={{ animationDuration: '0.28s' }}>
            <PixelRobot facing={facing} isMoving={isMoving} size={86} />
          </div>
        </div>
      </div>

      {/* Responsive mobile / tablet layout */}
      <div className="md:hidden flex flex-col items-center justify-center gap-8 px-6 py-12">
        <PixelRobot size={84} isMoving={false} />
        <div className="grid grid-cols-1 gap-7 w-full max-w-xs">
          {FOLDERS.map((folder) => (
            <button
              key={folder.id}
              type="button"
              onClick={() => handleFolderClick(folder.id)}
              className="flex flex-col items-center gap-2 py-4 px-6 rounded-2xl bg-white/55 border border-slate-300/70 active:scale-95 transition-transform cursor-pointer"
            >
              <PixelFolder variant={folder.variant} size={96} />
              <span className="font-pixel text-base font-bold" style={{ color: folder.labelColor }}>
                {folder.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom-left keyboard hint matching video */}
      <div className="hidden md:block fixed bottom-5 left-6 pointer-events-none">
        <p className="font-pixel text-[11px] sm:text-xs text-[#64748B] tracking-wide">
          WASD OR ARROW KEYS TO MOVE
        </p>
      </div>
    </motion.div>
  );
};
