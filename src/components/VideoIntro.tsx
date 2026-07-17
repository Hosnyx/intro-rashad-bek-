import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import styles from '../styles/videoIntro.module.css';

interface VideoIntroProps {
  isActive?: boolean;
  onComplete: () => void;
}

const VideoIntro = ({ isActive = true, onComplete }: VideoIntroProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Play video when isActive becomes true
    if (isActive && videoRef.current) {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.warn("Auto-play failed:", error);
        });
      }
    } else if (!isActive && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isActive]);

  const handleEnded = () => {
    if (!containerRef.current) return;
    
    gsap.to(containerRef.current, {
      opacity: 0,
      duration: 1.0,
      ease: 'power2.inOut',
      onComplete: onComplete
    });
  };

  return (
    <div 
      className={styles.container} 
      ref={containerRef}
      style={{ 
        opacity: isActive ? 1 : 0,
        pointerEvents: isActive ? 'all' : 'none',
        zIndex: isActive ? 100000 : -1
      }}
    >
      <video 
        id="intro-video"
        ref={videoRef}
        className={styles.videoPlayer}
        src="/assets/intro.mp4"
        playsInline
        onEnded={handleEnded}
      />
    </div>
  );
};

export default VideoIntro;
