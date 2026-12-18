import { lazy, Suspense, useEffect, useState } from 'react';

// three.js es pesado: se descarga recien cuando el navegador queda libre,
// asi no compite con el primer render (LCP) de la pagina.
const LiquidEther = lazy(() => import('./LiquidEther.jsx'));

export default function LiquidEtherBG() {
  const [isMobile, setIsMobile] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const start = () => setReady(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(start, 500);
    return () => clearTimeout(t);
  }, []);

  if (!ready) return null;

  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
      <Suspense fallback={null}>
        <LiquidEther
          mouseForce={isMobile ? 10 : 20}
          cursorSize={isMobile ? 60 : 100}
          isViscous={false}
          viscous={30}
          iterationsViscous={isMobile ? 16 : 32}
          iterationsPoisson={isMobile ? 16 : 32}
          colors={['#ffffff', '#898989', '#ffffff']}
          autoDemo
          autoSpeed={isMobile ? 0.3 : 0.5}
          autoIntensity={isMobile ? 1.2 : 2.2}
          isBounce={false}
          resolution={isMobile ? 0.25 : 0.5}
        />
      </Suspense>
    </div>
  );
}
