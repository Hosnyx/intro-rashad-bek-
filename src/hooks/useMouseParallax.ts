import { useEffect, RefObject } from 'react';
import gsap from 'gsap';

export const useMouseParallax = (
  containerRef: RefObject<HTMLElement | null>,
  targetRefs: { ref: RefObject<HTMLElement | null>; speed: number }[]
) => {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Use GSAP quickTo for performance (GPU optimized)
    const xSetters = targetRefs.map(t => t.ref.current ? gsap.quickTo(t.ref.current, "x", { duration: 0.8, ease: "power3.out" }) : null);
    const ySetters = targetRefs.map(t => t.ref.current ? gsap.quickTo(t.ref.current, "y", { duration: 0.8, ease: "power3.out" }) : null);

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xPos = (clientX / innerWidth - 0.5);
      const yPos = (clientY / innerHeight - 0.5);

      targetRefs.forEach((t, i) => {
        if (xSetters[i] && ySetters[i]) {
          xSetters[i]!(xPos * t.speed);
          ySetters[i]!(yPos * t.speed);
        }
      });
    };

    container.addEventListener('mousemove', onMouseMove);

    return () => {
      container.removeEventListener('mousemove', onMouseMove);
    };
  }, [containerRef, targetRefs]);
};
