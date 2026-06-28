import { useState, useRef, useEffect } from 'react';
import { createLoadingTimeline } from '../animations/loadingTimeline';
import styles from '../styles/loading.module.css';
import { initAudio, playCinematicDrone } from '../utils/audio';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [started, setStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const text1Ref = useRef<HTMLParagraphElement>(null);
  const text2Ref = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleStart = async () => {
    await initAudio();
    playCinematicDrone(); // Start ambient drone early
    setStarted(true);
  };

  useEffect(() => {
    if (!started) return;

    const tl = createLoadingTimeline(
      containerRef.current,
      logoRef.current,
      titleRef.current,
      text1Ref.current,
      text2Ref.current,
      onComplete
    );

    return () => {
      tl.kill();
    };
  }, [started, onComplete]);

  return (
    <div 
      ref={containerRef} 
      dir="rtl" 
      aria-busy="true" 
      className={styles.container}
    >
      {!started && (
        <button 
          ref={buttonRef}
          onClick={handleStart}
          className={styles.startButton}
        >
          انقر لبدء التجربة
        </button>
      )}

      <div className={styles.content} style={{ opacity: started ? 1 : 0 }}>
        <img 
          ref={logoRef} 
          src="./assets/logo.svg" 
          alt="رشاد بيك" 
          className={styles.logo}
          width="80"
          height="80"
          fetchPriority="high"
        />
        <h1 ref={titleRef} className={styles.title}>رشاد بيك</h1>
        <p ref={text1Ref} className={styles.text}>كل سر...</p>
        <p ref={text2Ref} className={styles.text}>يبدأ بسؤال</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
