import { useRef } from 'react';
import './TiltCard.css';

export default function TiltCard({ children, className = '', intensity = 12 }) {
  const cardRef = useRef(null);

  const onMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width  / 2;
    const cy = rect.height / 2;
    const rotX =  ((y - cy) / cy) * -intensity;
    const rotY =  ((x - cx) / cx) *  intensity;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02,1.02,1.02)`;
    // Move highlight
    const shine = card.querySelector('.tilt-shine');
    if (shine) {
      shine.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(201,144,58,0.12) 0%, transparent 65%)`;
    }
  };

  const onLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
    const shine = card.querySelector('.tilt-shine');
    if (shine) shine.style.background = 'none';
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-hover
    >
      <div className="tilt-shine" />
      {children}
    </div>
  );
}
