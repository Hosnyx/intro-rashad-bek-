import { useRef, MouseEvent, ReactNode } from 'react';
import gsap from 'gsap';
import { playFlashSound } from '../utils/audio';

interface CTAButtonProps {
  href?: string;
  onComplete?: () => void;
  children: ReactNode;
  className?: string;
}

const CTAButton = ({ href, onComplete, children, className }: CTAButtonProps) => {
  const buttonRef = useRef<HTMLAnchorElement>(null);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (!buttonRef.current) return;

    // Unlock video autoplay policy on iOS/Safari by playing and immediately pausing
    // during a trusted user interaction event.
    const video = document.getElementById('intro-video') as HTMLVideoElement;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          video.pause();
          video.currentTime = 0;
        }).catch(() => {
          // Ignore play errors here
        });
      }
    }

    // Play cinematic sound
    playFlashSound();

    // Create bright golden cinematic overlay
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100dvh';
    overlay.style.background = 'radial-gradient(circle at center, #ffffff 0%, #ffdf00 35%, #d4af37 80%, #1a150b 100%)';
    overlay.style.zIndex = '99998';
    overlay.style.pointerEvents = 'all';
    overlay.style.opacity = '0';
    document.body.appendChild(overlay);

    // Create white fade overlay
    const whiteOverlay = document.createElement('div');
    whiteOverlay.style.position = 'fixed';
    whiteOverlay.style.top = '0';
    whiteOverlay.style.left = '0';
    whiteOverlay.style.width = '100%';
    whiteOverlay.style.height = '100dvh';
    whiteOverlay.style.background = '#ffffff';
    whiteOverlay.style.zIndex = '99999';
    whiteOverlay.style.pointerEvents = 'none';
    whiteOverlay.style.clipPath = 'circle(0% at 50% 50%)';
    document.body.appendChild(whiteOverlay);

    // Sparks container
    const sparksContainer = document.createElement('div');
    sparksContainer.style.position = 'fixed';
    sparksContainer.style.top = '0';
    sparksContainer.style.left = '0';
    sparksContainer.style.width = '100%';
    sparksContainer.style.height = '100dvh';
    sparksContainer.style.zIndex = '100000';
    sparksContainer.style.pointerEvents = 'none';
    document.body.appendChild(sparksContainer);

    // Get button coordinates for sparks origin
    const rect = buttonRef.current.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    const sparks: HTMLDivElement[] = [];
    for (let i = 0; i < 60; i++) {
      const spark = document.createElement('div');
      spark.style.position = 'absolute';
      spark.style.left = `${originX}px`;
      spark.style.top = `${originY}px`;
      const size = Math.random() * 4 + 2;
      spark.style.width = `${size}px`;
      spark.style.height = `${size}px`;
      spark.style.backgroundColor = Math.random() > 0.4 ? '#ffffff' : '#ffd700';
      spark.style.borderRadius = '50%';
      spark.style.boxShadow = '0 0 15px 3px rgba(255, 215, 0, 0.9)';
      spark.style.opacity = '0';
      sparksContainer.appendChild(spark);
      sparks.push(spark);
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) {
          onComplete();
        } else if (href) {
          window.location.href = href;
        }
      }
    });

    // Intense click feedback
    tl.to(buttonRef.current, {
      scale: 0.95,
      duration: 0.2,
      ease: 'power2.inOut'
    })
    .to(buttonRef.current, {
      scale: 2,
      backgroundColor: '#fff',
      color: 'transparent', // writing disappears
      boxShadow: '0 0 120px 60px rgba(255, 223, 0, 1)',
      borderColor: 'transparent',
      duration: 1.0,
      ease: 'power2.out'
    })
    // Cinematic golden light fill over 5 seconds total transition
    .to(overlay, {
      opacity: 1,
      duration: 4.0,
      ease: 'power2.inOut'
    }, "-=0.8")
    // Fade to pure white at the end
    .to(whiteOverlay, {
      clipPath: 'circle(150% at 50% 50%)',
      duration: 2.0,
      ease: 'power2.in'
    }, "-=2.0");

    // Sparks animation
    sparks.forEach((spark) => {
      const angle = Math.random() * Math.PI * 2;
      // Sparks shoot outwards
      const distance = Math.random() * (window.innerWidth * 0.6) + 100; 
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      
      gsap.to(spark, {
        x: tx,
        y: ty,
        opacity: Math.random() * 0.8 + 0.2,
        scale: Math.random() * 2 + 0.5,
        duration: Math.random() * 2.5 + 1.5,
        ease: 'power3.out',
        delay: 0.2
      });
      
      gsap.to(spark, {
        opacity: 0,
        duration: 1.5,
        delay: Math.random() * 2 + 2,
        ease: 'power2.inOut'
      });
    });
  };

  return (
    <a 
      ref={buttonRef} 
      href={href}
      onClick={handleClick}
      className={className}
      aria-label="ابدأ الرحلة"
    >
      {children}
    </a>
  );
};

export default CTAButton;
