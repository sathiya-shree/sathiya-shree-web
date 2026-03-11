import { PAGES } from '../data';
import ThemeToggle from './ThemeToggle';
import './Nav.css';

export default function Nav({ current, navigate, theme, setTheme }) {
  return (
    <nav className="nav">
      <button className="nav-logo" onClick={() => navigate(0)} data-hover>
        <span className="nav-logo__ss">SS</span>
        <span className="nav-logo__sub">Full-Stack Dev</span>
      </button>

      <ul className="nav-list">
        {PAGES.map((p, i) => (
          <li key={p}>
            <button className={`nav-item ${current === i ? 'active' : ''}`} onClick={() => navigate(i)} data-hover>
              <span className="nav-num">0{i+1}</span>
              <span className="nav-lbl">{p}</span>
              {current === i && <span className="nav-dot" />}
            </button>
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <div className="nav-status"><span className="nav-status__dot" />Open to work</div>
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>
    </nav>
  );
}
