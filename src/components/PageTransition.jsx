import { useEffect, useState } from 'react';

export default function PageTransition({ children, isActive, isPrev, dir }) {
  const [phase, setPhase] = useState('idle');
  useEffect(() => {
    if (isActive) {
      setPhase('entering');
      const t = setTimeout(() => setPhase('active'), 40);
      return () => clearTimeout(t);
    }
    if (isPrev) {
      setPhase('exiting');
      const t = setTimeout(() => setPhase('idle'), 800);
      return () => clearTimeout(t);
    }
    if (!isActive && !isPrev) setPhase('idle');
  }, [isActive, isPrev]);

  if (phase === 'idle') return null;
  return <div className={`pt pt--${phase} pt--${dir}`}>{children}</div>;
}
