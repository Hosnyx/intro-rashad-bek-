import React, { useEffect, useRef, useMemo } from 'react';
import { createHeroTimeline } from '../animations/heroTimeline';
import CTAButton from './CTAButton';
import styles from '../styles/hero.module.css';
import { useMouseParallax } from '../hooks/useMouseParallax';

interface HeroProps {
  onComplete: () => void;
}

const Hero = ({ onComplete }: HeroProps) => {
  const containerRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const logoImgRef = useRef<HTMLImageElement>(null);
  const brandNameRef = useRef<HTMLHeadingElement>(null);
  const dividerRef = useRef<HTMLSpanElement>(null);
  const preTitle1Ref = useRef<HTMLParagraphElement>(null);
  const preTitle2Ref = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const parallaxTargets = useMemo(() => [
    { ref: backgroundRef, speed: 20 },
    { ref: logoImgRef, speed: -10 },
    { ref: brandNameRef, speed: -12 },
    { ref: dividerRef, speed: -15 },
    { ref: preTitle1Ref, speed: -25 },
    { ref: preTitle2Ref, speed: -20 },
    { ref: titleRef, speed: -40 },
    { ref: subtitleRef, speed: -20 },
    { ref: ctaRef, speed: -10 }
  ], []);

  useMouseParallax(containerRef, parallaxTargets);

  useEffect(() => {
    const tl = createHeroTimeline(
      backgroundRef.current,
      logoImgRef.current,
      brandNameRef.current,
      dividerRef.current,
      preTitle1Ref.current,
      preTitle2Ref.current,
      titleRef.current,
      subtitleRef.current,
      ctaRef.current
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className={styles.hero} dir="rtl" ref={containerRef}>
      {/* Background Image Container */}
      <div className={styles.backgroundContainer} ref={backgroundRef} aria-hidden="true">
        <img className={styles.backgroundImage} src="./assets/hero.webp" alt="" width="1920" height="1080" fetchPriority="high" decoding="async" />
      </div>

      <div className={styles.overlay}></div>

      {/* Main Content Overlay */}
      <div className={styles.content}>
        {/* Branding Area */}
        <header className={styles.header}>
          <div className={styles.logoWrapper}>
            {/* Logo Image Placeholder / Icon */}
            <img className={styles.logo} src="./assets/logo.svg" alt="R Logo" width="60" height="60" decoding="async" ref={logoImgRef} />
            <h1 className={styles.brandName} ref={brandNameRef}>رشاد بيك</h1>
            {/* Wheat icon placeholder */}
            <span className={styles.divider} aria-hidden="true" ref={dividerRef}>🌾</span>
          </div>
        </header>

        {/* Main Content */}
        <main className={styles.main}>
          {/* Pre-title */}
          <div className={styles.preTitle}>
            <p ref={preTitle1Ref}>
              مرحباً أيها المستكشف... <span aria-hidden="true">🔍</span>
            </p>
            <p ref={preTitle2Ref}>
              لقد وصلت إلى أول دليل...
            </p>
          </div>

          {/* Main Title */}
          <h2 className={styles.title} ref={titleRef}>
            <span>سر القصة</span>
            <span>الكاملة</span>
          </h2>

          {/* Subtitle */}
          <p className={styles.subtitle} ref={subtitleRef}>
            ليست كل الأسرار تُكتشف من أول نظرة...
          </p>

          {/* Call to Action */}
          <div ref={ctaRef}>
            <CTAButton 
              onComplete={onComplete}
              className={styles.ctaButton}
            >
              <span>ابدء الرحلة</span>
              <span className={styles.ctaIcon} aria-hidden="true">🧭</span>
            </CTAButton>
          </div>
        </main>
      </div>
    </section>
  );
};

export default Hero;
