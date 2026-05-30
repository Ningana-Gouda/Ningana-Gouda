import React, { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [activeTarget, setActiveTarget] = useState<HTMLElement | null>(null);
  const [targetBounds, setTargetBounds] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
    borderRadius: string;
  } | null>(null);
  const [isHidden, setIsHidden] = useState(true);
  const [isMobile, setIsMobile] = useState(true);

  // Motion values for tracking cursor coordinates
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  useEffect(() => {
    // Detect mobile and touch-only devices
    const checkDevice = () => {
      const mobileMatch = window.matchMedia('(max-width: 768px)').matches;
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(mobileMatch || hasTouch);
    };

    checkDevice();
    if (isMobile) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsHidden(false);

      if (activeTarget) {
        const rect = activeTarget.getBoundingClientRect();
        const style = window.getComputedStyle(activeTarget);
        setTargetBounds({
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
          borderRadius: style.borderRadius,
        });
      }
    };

    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);

    // Watch for mouseover to find elements that should trigger morphing
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Find closest morphable parent (buttons, anchors, inputs)
      const morphTarget = target.closest(
        'a, button, .cursor-pointer, [role="button"], input, textarea, select'
      ) as HTMLElement;

      // Let's also check if it's a card (projects, stats, education, about highlights)
      // Cards typically have background, border, or rounded classes and are not the body/html elements
      const isCard = target.closest(
        '[class*="rounded-3xl"], [class*="rounded-2xl"], .TimelineItem, .p-6'
      ) as HTMLElement;
      
      const finalTarget = morphTarget || (isCard && !isCard.tagName.match(/HTML|BODY/i) ? isCard : null);

      if (finalTarget) {
        setActiveTarget(finalTarget);
        const rect = finalTarget.getBoundingClientRect();
        const style = window.getComputedStyle(finalTarget);
        setTargetBounds({
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
          borderRadius: style.borderRadius,
        });
      } else {
        setActiveTarget(null);
        setTargetBounds(null);
      }
    };

    const handleScroll = () => {
      if (activeTarget) {
        const rect = activeTarget.getBoundingClientRect();
        const style = window.getComputedStyle(activeTarget);
        setTargetBounds({
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
          borderRadius: style.borderRadius,
        });
      }
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Inject CSS to hide default browser cursor
    const style = document.createElement('style');
    style.id = 'hide-default-cursor';
    style.innerHTML = `
      *, *::before, *::after {
        cursor: none !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('scroll', handleScroll);
      const styleElement = document.getElementById('hide-default-cursor');
      if (styleElement) styleElement.remove();
    };
  }, [isMobile, activeTarget]);

  if (isMobile || isHidden) return null;

  const padding = 6;
  const isMorphed = targetBounds !== null;

  return (
    <>
      {/* Outer follow ring / morphing frame */}
      <motion.div
        style={{
          position: 'fixed',
          pointerEvents: 'none',
          zIndex: 9999,
          border: '1.5px solid var(--color-brand-purple)',
          // Shift coordinates slightly when not morphed to center around mouse tip
          transform: isMorphed ? 'none' : 'translate(-16px, -16px)',
        }}
        className="dark:border-brand-blue"
        animate={{
          x: isMorphed ? targetBounds.x - padding : cursorX.get(),
          y: isMorphed ? targetBounds.y - padding : cursorY.get(),
          width: isMorphed ? targetBounds.width + padding * 2 : 32,
          height: isMorphed ? targetBounds.height + padding * 2 : 32,
          borderRadius: isMorphed ? targetBounds.borderRadius : '50%',
          backgroundColor: isMorphed ? 'rgba(139, 92, 246, 0.05)' : 'rgba(0, 0, 0, 0)',
          borderColor: isMorphed ? 'var(--color-brand-purple)' : 'rgba(139, 92, 246, 0.5)',
        }}
        transition={{
          type: 'spring',
          stiffness: 350,
          damping: 28,
          mass: 0.8,
        }}
      />
      {/* Inner precise dot - stays at mouse position */}
      <motion.div
        style={{
          left: cursorX,
          top: cursorY,
          position: 'fixed',
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: 'var(--color-brand-purple)',
          pointerEvents: 'none',
          zIndex: 10000,
          transform: 'translate(-3px, -3px)', // Centers the dot at mouse coordinates
        }}
        className="dark:bg-brand-blue"
        animate={{
          scale: isMorphed ? 0.6 : 1,
          opacity: isMorphed ? 0.4 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
};
