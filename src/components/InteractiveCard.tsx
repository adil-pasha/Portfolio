import { useEffect, useRef, useState } from 'react';
import type { ReactNode, MouseEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
  dimmed?: boolean;
  spotlightTint?: 'teal' | 'amber';
  onClick?: () => void;
  ariaLabel?: string;
}

export function InteractiveCard({
  children,
  className = '',
  highlighted = false,
  dimmed = false,
  spotlightTint = 'teal',
  onClick,
  ariaLabel,
}: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const enableMotionEffects = canHover && !prefersReducedMotion;

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, { stiffness: 260, damping: 24, mass: 0.5 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 260, damping: 24, mass: 0.5 });

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${
    spotlightTint === 'amber'
      ? 'rgba(217, 155, 38, 0.14)'
      : 'rgba(45, 212, 191, 0.14)'
  }, transparent 72%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enableMotionEffects || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    const normalizedX = x / rect.width - 0.5;
    const normalizedY = y / rect.height - 0.5;
    rotateX.set(normalizedY * -5.5);
    rotateY.set(normalizedX * 5.5);
  };

  const handleMouseLeave = () => {
    if (!enableMotionEffects) return;
    rotateX.set(0);
    rotateY.set(0);
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const borderClasses = highlighted
    ? 'border-[#0F6E6E] dark:border-[#2DD4BF] ring-1 ring-[#0F6E6E]/35 dark:ring-[#2DD4BF]/35 shadow-[0_0_28px_-6px_rgba(45,212,191,0.3)]'
    : 'border-[#D9CEB8] dark:border-[#1D2A42] hover:border-[#9A7428]/65 dark:hover:border-[#2DD4BF]/55 hover:shadow-[0_0_24px_-8px_rgba(176,137,56,0.22)] dark:hover:shadow-[0_0_28px_-8px_rgba(45,212,191,0.24)]';

  const opacityClass = dimmed ? 'opacity-35 hover:opacity-75' : 'opacity-100';

  const interactiveAttrs = onClick
    ? {
        role: 'button' as const,
        tabIndex: 0,
        'aria-label': ariaLabel,
        onClick,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        },
      }
    : {};

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enableMotionEffects
          ? {
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformPerspective: 900,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`group relative overflow-hidden rounded-xl border bg-[#FAF6EC]/94 dark:bg-[#0C1220]/93 transition-[border-color,box-shadow,opacity,background-color] duration-200 ${borderClasses} ${opacityClass} ${
        onClick
          ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]'
          : ''
      } ${className}`}
      {...interactiveAttrs}
    >
      {enableMotionEffects && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ background: spotlightBg }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
