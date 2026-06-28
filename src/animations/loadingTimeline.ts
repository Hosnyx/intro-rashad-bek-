import gsap from 'gsap';
import { playTextRevealSound } from '../utils/audio';

export const createLoadingTimeline = (
  container: HTMLElement | null,
  logo: HTMLElement | null,
  title: HTMLElement | null,
  text1: HTMLElement | null,
  text2: HTMLElement | null,
  onComplete: () => void
) => {
  const tl = gsap.timeline({
    onComplete: onComplete
  });

  if (!container || !logo || !title || !text1 || !text2) {
    onComplete();
    return tl;
  }

  // Initial states
  gsap.set([logo, title, text1, text2], {
    opacity: 0,
    y: 30,
    filter: 'blur(10px)'
  });

  // Cinematic slow reveal sequence
  tl.to(logo, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out', onStart: playTextRevealSound })
    .to(title, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out', onStart: playTextRevealSound }, "+=0.5")
    .to(text1, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 2.0, ease: 'power2.out', onStart: playTextRevealSound }, "+=1.0")
    .to(text2, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 2.0, ease: 'power2.out', onStart: playTextRevealSound }, "+=1.5")
    .to(container, { opacity: 0, duration: 1.5, ease: 'power2.inOut', delay: 2.0 });

  return tl;
};
