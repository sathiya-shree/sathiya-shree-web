import { useRef } from 'react';

export default function MagneticButton({ children, className = '', onClick, strength = 0.35, ...props }) {
  const btnRef = useRef(null);

  const onMove = (e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width  / 2);
    const y = e.clientY - (rect.top  + rect.height / 2);
    btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const onLeave = () => {
    const btn = btnRef.current;
    if (btn) btn.style.transform = 'translate(0,0)';
  };

  return (
    <div
      style={{ display: 'inline-block' }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <button
        ref={btnRef}
        className={className}
        onClick={onClick}
        style={{ transition: 'transform .4s cubic-bezier(0.16,1,0.3,1)' }}
        data-hover
        {...props}
      >
        {children}
      </button>
    </div>
  );
}
