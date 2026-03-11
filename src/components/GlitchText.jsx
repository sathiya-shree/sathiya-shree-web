import './GlitchText.css';

export default function GlitchText({ children, className = '' }) {
  return (
    <span className={`glitch ${className}`} data-text={children}>
      {children}
      <span className="glitch__1" aria-hidden="true">{children}</span>
      <span className="glitch__2" aria-hidden="true">{children}</span>
    </span>
  );
}
