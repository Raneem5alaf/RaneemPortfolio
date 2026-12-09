import React, { useEffect, useRef, useState } from 'react';
import { PixelRobot } from './PixelArt';

export const RobotCursor: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const robotContainerRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [isMoving, setIsMoving] = useState(false);
  const [isStopped, setIsStopped] = useState(false);

  const pointerRef = useRef({ x: -100, y: -100 });
  const currentRef = useRef({ x: -100, y: -100, angle: 0 });
  const lastMoveTimeRef = useRef(0);
  const pressedRef = useRef(false);
  const stopLockUntilRef = useRef(0);
  const facingRef = useRef<'left' | 'right'>('right');
  const movingRef = useRef(false);
  const stoppedRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.documentElement.classList.add('has-robot-cursor');

    const onPointerMove = (e: PointerEvent) => {
      const prevX = pointerRef.current.x;
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      setVisible(true);

      if (pressedRef.current || performance.now() < stopLockUntilRef.current) {
        return;
      }

      const dx = e.clientX - prevX;
      if (prevX > -50 && Math.abs(dx) > 1.2) {
        const nextFacing = dx < 0 ? 'left' : 'right';
        if (nextFacing !== facingRef.current) {
          facingRef.current = nextFacing;
          setFacing(nextFacing);
        }
      }

      lastMoveTimeRef.current = performance.now();
      if (!movingRef.current) {
        movingRef.current = true;
        setIsMoving(true);
      }
    };

    const onPointerDown = () => {
      pressedRef.current = true;
      stopLockUntilRef.current = performance.now() + 260;
      stoppedRef.current = true;
      setIsStopped(true);
      movingRef.current = false;
      setIsMoving(false);
    };

    const onPointerUp = () => {
      pressedRef.current = false;
      window.setTimeout(() => {
        if (!pressedRef.current) {
          stoppedRef.current = false;
          setIsStopped(false);
        }
      }, 180);
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    let frameId = 0;

    const tick = (now: number) => {
      const target = pointerRef.current;
      const curr = currentRef.current;

      const isLockedStop = pressedRef.current || now < stopLockUntilRef.current;

      if (!isLockedStop) {
        const dx = target.x - curr.x;
        const dy = target.y - curr.y;

        if (curr.x < -50) {
          curr.x = target.x;
          curr.y = target.y;
        } else {
          curr.x += dx * 0.42;
          curr.y += dy * 0.42;
        }

        const speed = Math.hypot(dx, dy);
        if (speed > 0.6) {
          // Turn / tilt dynamically with cursor movement
          const targetAngle = Math.max(-24, Math.min(24, dx * 1.35));
          curr.angle += (targetAngle - curr.angle) * 0.25;
        } else {
          curr.angle += (0 - curr.angle) * 0.22;
        }

        if (movingRef.current && now - lastMoveTimeRef.current > 110) {
          movingRef.current = false;
          setIsMoving(false);
        }
      } else {
        // Snap upright & stop when pressed
        curr.angle += (0 - curr.angle) * 0.45;
      }

      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate3d(${curr.x}px, ${curr.y}px, 0)`;
      }
      if (robotContainerRef.current) {
        const scale = isLockedStop ? 0.9 : 1;
        robotContainerRef.current.style.transform = `rotate(${curr.angle.toFixed(2)}deg) scale(${scale})`;
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      document.documentElement.classList.remove('has-robot-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <div
      ref={wrapperRef}
      className="fixed top-0 left-0 z-[100] pointer-events-none select-none will-change-transform"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      aria-hidden="true"
    >
      {/* Exact click hotspot */}
      <span
        className={`block -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#18181B] transition-transform duration-100 ${
          isStopped ? 'w-2.5 h-2.5 bg-[#18181B] scale-110' : 'w-2 h-2 bg-[#FF6B1A]'
        }`}
      />

      {/* Pixel robot cursor sprite */}
      <div
        ref={robotContainerRef}
        className="mt-1 ml-1.5 origin-center will-change-transform drop-shadow-[0_3px_6px_rgba(15,23,42,0.22)]"
      >
        <PixelRobot facing={facing} isMoving={isMoving && !isStopped} size={42} />
      </div>
    </div>
  );
};
