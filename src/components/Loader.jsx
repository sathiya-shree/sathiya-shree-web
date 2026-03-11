import { useEffect, useState } from 'react';
import './Loader.css';

export default function Loader({ onDone }) {
  const [phase, setPhase] = useState(0); // 0=bar, 1=reveal, 2=done

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 2000);
    const t2 = setTimeout(() => setPhase(2), 2800);
    const t3 = setTimeout(() => onDone(), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  if (phase === 2) return null;

  return (
    <div className={`loader ${phase === 1 ? 'loader--exit' : ''}`}>
      <div className="loader-grid" />
      <div className="loader-glow" />

      <div className="loader-center">
        <div className="loader-initials">
          <span className="loader-s loader-s1">S</span>
          <span className="loader-s loader-s2">S</span>
        </div>
        <div className="loader-name">Sathiya Shree</div>
        <div className="loader-role">Full-Stack Developer</div>
        <div className="loader-bar-wrap">
          <div className={`loader-bar ${phase >= 0 ? 'loader-bar--run' : ''}`} />
        </div>
        <div className="loader-pct" id="lpct">Loading...</div>
      </div>

      <div className="loader-corner loader-corner--tl">
        <span>Portfolio</span><span>v2.0</span>
      </div>
      <div className="loader-corner loader-corner--br">
        <span>2025</span><span>Coimbatore, IN</span>
      </div>
    </div>
  );
}
