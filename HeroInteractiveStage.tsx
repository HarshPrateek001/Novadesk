import React, { useEffect, useState } from 'react';
import { HeroPrismaticAtlas } from './HeroPrismaticAtlas';

export function HeroInteractiveStage() {
  const [ready, setReady] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (!interactive) return;
    const exit = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setInteractive(false);
    };
    window.addEventListener('keydown', exit);
    return () => window.removeEventListener('keydown', exit);
  }, [interactive]);

  return (
    <div className="nd-atlas-stage">
      <div className="nd-atlas-art" aria-hidden="true">
        <HeroPrismaticAtlas interactive={interactive} onReady={setReady} />
      </div>
      {ready && (
        <button type="button" className="nd-atlas-toggle" aria-pressed={interactive} onClick={() => setInteractive(!interactive)}>
          {interactive ? 'Exit 3D mode' : 'Interact with 3D'}
        </button>
      )}
    </div>
  );
}
