import { useState, Suspense, lazy } from 'react';
import VideoIntro from './components/VideoIntro';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';

const Particles = lazy(() => import('./components/Particles'));
const CursorLight = lazy(() => import('./components/CursorLight'));

export default function App() {
  const [showVideo, setShowVideo] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <Suspense fallback={null}>
        <CursorLight />
      </Suspense>
      
      {/* Video is always in the DOM to allow for audio unlocking during click events */}
      <VideoIntro 
        isActive={showVideo} 
        onComplete={() => window.location.href = 'https://rashad-bek-678284731962.europe-west1.run.app'} 
      />
      
      <main dir="rtl" style={{ display: showVideo ? 'none' : 'block' }}>
        {isLoading ? (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        ) : (
          <>
            <Suspense fallback={null}>
              <Particles />
            </Suspense>
            <Hero onComplete={() => setShowVideo(true)} />
          </>
        )}
      </main>
    </>
  );
}
