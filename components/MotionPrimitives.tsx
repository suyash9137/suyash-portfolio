"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { usePathname } from "next/navigation";

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    setLenisInstance(lenis);
    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, []);

  // Reset scroll smoothly on route change unless navigating to an explicit #hash anchor
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      if (!window.location.hash) {
        if (lenisInstance) {
          lenisInstance.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo(0, 0);
        }
      }
    }
  }, [pathname, lenisInstance]);

  return (
    <LenisContext.Provider value={lenisInstance}>
      <MotionConfig reducedMotion="user">
        <CustomCursor />
        {children}
      </MotionConfig>
    </LenisContext.Provider>
  );
}

function CustomCursor() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const lastPos = useRef({ x: -100, y: -100 });
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 450, damping: 35, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 35, mass: 0.4 });

  // Clear cursor pill immediately on route transitions
  useEffect(() => {
    setLabel(null);
  }, [pathname]);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const updateFromPoint = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y) as HTMLElement | null;
      const cursorEl = el?.closest("[data-cursor]") as HTMLElement | null;
      setLabel(cursorEl ? cursorEl.getAttribute("data-cursor") : null);
    };

    const onMove = (e: MouseEvent) => {
      lastPos.current = { x: e.clientX, y: e.clientY };
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      updateFromPoint(e.clientX, e.clientY);
    };

    const onScroll = () => {
      if (lastPos.current.x >= 0 && lastPos.current.y >= 0) {
        updateFromPoint(lastPos.current.x, lastPos.current.y);
      }
    };

    const onLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2"
    >
      {label ? (
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-1 rounded-full bg-lime px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink shadow-[0_8px_24px_rgba(214,255,61,0.35)]"
        >
          <span>{label}</span>
        </motion.div>
      ) : (
        <div className="h-2.5 w-2.5 rounded-full bg-primary/80 mix-blend-difference" />
      )}
    </motion.div>
  );
}

// Opacity-only page fade so ancestor CSS transforms never break position: sticky
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
