import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import styles from '../styles/videoIntro.module.css';

interface VideoIntroProps {
  onComplete: () => void;
}

const VideoIntro = ({ onComplete }: VideoIntroProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Attempt to force play if autoPlay attribute isn't enough
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.warn("Auto-play failed, video might need muted attribute or user interaction:", error);
        });
      }
    }
  }, []);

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
    <div className={styles.container} ref={containerRef}>
      <video 
        ref={videoRef}
        className={styles.videoPlayer}
        src="./assets/intro.mp4"
        playsInline
        autoPlay
        onEnded={handleEnded}
      />
    </div>
  );
};

export default VideoIntro;
