import gsap from 'gsap';
import { playTextRevealSound } from '../utils/audio';

export const createHeroTimeline = (
  background: HTMLElement | null,
  logoImg: HTMLElement | null,
  brandName: HTMLElement | null,
  divider: HTMLElement | null,
  preTitle1: HTMLElement | null,
  preTitle2: HTMLElement | null,
  title: HTMLElement | null,
  subtitle: HTMLElement | null,
  cta: HTMLElement | null
) => {
  const tl = gsap.timeline({ 
    defaults: { ease: 'power3.out' }
  });

  if (!background || !logoImg || !brandName || !title || !cta) {
    return tl;
  }

  // Initial states setup
  gsap.set([logoImg, brandName, divider, preTitle1, preTitle2, title, subtitle, cta], { 
    y: 40, 
    opacity: 0,
    filter: 'blur(15px)'
  });
  
  gsap.set(background, { 
    scale: 1.15, 
    opacity: 0 
  });

  // Animate sequence
  tl.to(background, {
    scale: 1.05,
    opacity: 1,
    duration: 3,
    ease: 'power2.out'
  });

  tl.addLabel("startTexts", "-=1.0");

  tl.to(logoImg, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out', onStart: playTextRevealSound }, "startTexts")
    .to(brandName, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out', onStart: playTextRevealSound }, "startTexts+=0.8")
    .to(divider, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out' }, "startTexts+=1.2")
    
    .to(preTitle1, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 2.0, ease: 'power2.out', onStart: playTextRevealSound }, "startTexts+=2.5")
    .to(preTitle2, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 2.5, ease: 'power2.out', onStart: playTextRevealSound }, "startTexts+=4.5")
    
    .to(title, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 3.0, ease: 'power2.out', onStart: playTextRevealSound }, "startTexts+=7.0")
    .to(subtitle, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 3.5, ease: 'power2.out', onStart: playTextRevealSound }, "startTexts+=10.0")
    
    .to(cta, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 4.0, ease: 'power2.out', onStart: playTextRevealSound }, "startTexts+=14.0");

  tl.to(background, {
    scale: 1,
    duration: 30,
    ease: 'none',
    repeat: -1,
    yoyo: true
  }, "startTexts");

  return tl;
};
