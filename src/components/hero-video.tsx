'use client';

import { useEffect, useState } from 'react';

// The still photo underneath is always shown first. The video is only loaded
// on desktop-sized screens with a decent connection, and never for people who
// have asked their device to reduce motion. It fades in once it can play, so
// slow loads just keep showing the photo.
const QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

const slowConnection = () => {
  const c = (navigator as Navigator & { connection?: NetworkInfo }).connection;
  if (!c) return false;
  return Boolean(c.saveData) || /(^|-)(2g|3g)$/.test(c.effectiveType ?? '');
};

export function HeroVideo({ src }: { src: string }) {
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => setLoad(mq.matches && !slowConnection());
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (!load) return null;

  return (
    <video
      className={`absolute inset-0 -z-20 h-full w-full object-cover scale-110 blur-[3px] transition-opacity duration-1000 ${
        ready ? 'opacity-100' : 'opacity-0'
      }`}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      onPlaying={() => setReady(true)}
      aria-hidden="true"
    />
  );
}
