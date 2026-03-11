import { useState, useRef, useCallback, useEffect } from 'react';
import './styles/global.css';

import Cursor         from './components/Cursor';
import Nav            from './components/Nav';
import Loader         from './components/Loader';
import PageTransition from './components/PageTransition';

import Home           from './pages/Home';
import { About }         from './pages/About';
import { Skills }        from './pages/Skills';
import { Projects }      from './pages/Projects';
import { Experience }    from './pages/Experience';
import { Certifications } from './pages/Certifications';
import { Interests }     from './pages/Interests';
import { Contact }       from './pages/Contact';

const PAGES = [Home, About, Skills, Projects, Experience, Certifications, Interests, Contact];

export default function App() {
  const [loaded,  setLoaded]  = useState(false);
  const [theme,   setTheme]   = useState('dark');
  const [current, setCurrent] = useState(0);
  const [prev,    setPrev]    = useState(null);
  const [dir,     setDir]     = useState('forward');
  const [busy,    setBusy]    = useState(false);
  const timer = useRef(null);

  // Set initial theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  const navigate = useCallback((target) => {
    if (busy || target === current) return;
    clearTimeout(timer.current);
    setDir(target > current ? 'forward' : 'back');
    setPrev(current);
    setCurrent(target);
    setBusy(true);
    timer.current = setTimeout(() => { setPrev(null); setBusy(false); }, 820);
  }, [current, busy]);

  // Keyboard nav
  useEffect(() => {
    const handler = (e) => {
      if (!loaded) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown')
        navigate(Math.min(current + 1, PAGES.length - 1));
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')
        navigate(Math.max(current - 1, 0));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [navigate, current, loaded]);

  return (
    <>
      <Cursor />
      {!loaded && <Loader onDone={() => setLoaded(true)} />}

      {loaded && (
        <>
          <Nav current={current} navigate={navigate} theme={theme} setTheme={setTheme} />

          {/* Page stage */}
          <div style={{ position: 'fixed', inset: 0, overflow: 'hidden' }}>
            {PAGES.map((Page, i) => {
              const isActive = i === current;
              const isPrev   = i === prev;
              if (!isActive && !isPrev) return null;
              return (
                <PageTransition key={i} isActive={isActive} isPrev={isPrev} dir={dir}>
                  <Page navigate={navigate} />
                </PageTransition>
              );
            })}
          </div>

          {/* Right-side page indicator dots */}
          <div style={dotsStyle}>
            {PAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => navigate(i)}
                data-hover
                title={['Home','About','Skills','Projects','Experience','Certifications','Interests','Contact'][i]}
                style={{
                  ...dotBase,
                  background:  i === current ? 'var(--gold)' : 'rgba(201,144,58,.22)',
                  width:       i === current ? 22 : 6,
                  boxShadow:   i === current ? '0 0 12px var(--gold-g)' : 'none',
                }}
              />
            ))}
          </div>

          {/* Bottom page name label */}
          <div style={pageLabelStyle}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '.5rem', letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--muted)' }}>
              {String(current + 1).padStart(2,'0')} / {String(PAGES.length).padStart(2,'0')} — {['Home','About','Skills','Projects','Experience','Certifications','Interests','Contact'][current]}
            </span>
          </div>
        </>
      )}
    </>
  );
}

const dotsStyle = {
  position: 'fixed', right: '1.6rem', top: '50%',
  transform: 'translateY(-50%)',
  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '.5rem',
  zIndex: 700,
};
const dotBase = {
  height: 6, borderRadius: 3, border: 'none',
  transition: 'width .45s cubic-bezier(0.16,1,0.3,1), background .4s, box-shadow .4s',
  cursor: 'none', padding: 0,
};
const pageLabelStyle = {
  position: 'fixed', bottom: '1.4rem', left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 700, pointerEvents: 'none',
};
