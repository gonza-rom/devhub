import { lazy, Suspense, useEffect, useState } from 'react';
import { hyperspeedPresets } from './HyperSpeedPresets.js';

// Hyperspeed + postprocessing pesan bastante: solo se descargan en escritorio
// y cuando la seccion esta por verse (la isla usa client:visible).
const Hyperspeed = lazy(() => import('./Hyperspeed.jsx'));

export default function HyperspeedBG() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    setIsDesktop(window.matchMedia('(min-width: 768px)').matches);
  }, []);

  // El contenedor se renderiza siempre para que client:visible tenga algo que observar
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
      {isDesktop && (
        <Suspense fallback={null}>
          <Hyperspeed effectOptions={hyperspeedPresets.two} />
        </Suspense>
      )}
    </div>
  );
}
