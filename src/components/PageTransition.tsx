import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PageTransitionProps {
  isReady: boolean;
}

const PageTransition = ({ isReady }: PageTransitionProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const swipeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isReady && overlayRef.current && swipeRef.current) {
      const tl = gsap.timeline();
      
      tl.to(swipeRef.current, {
        scaleY: 0,
        transformOrigin: "bottom center",
        duration: 1.2,
        ease: "power3.inOut"
      })
      .to(overlayRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut"
      }, "-=0.6");
    }
  }, [isReady]);

  return (
    <div
      ref={overlayRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 9998,
        pointerEvents: 'none',
        display: isReady ? 'block' : 'none',
      }}
      aria-hidden="true"
    >
      <div 
        ref={swipeRef}
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#0a0806',
          borderBottom: '2px solid #d4af37',
          willChange: 'transform'
        }}
      />
    </div>
  );
};

export default PageTransition;
