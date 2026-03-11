import { useEffect, useRef } from 'react';
import { MARQUEE, STATS } from '../data';
import GlitchText     from '../components/GlitchText';
import TypeWriter     from '../components/TypeWriter';
import MagneticButton from '../components/MagneticButton';
import CountUp        from '../components/CountUp';
import './Home.css';

const PHRASES = [
  'Full-Stack Developer.',
  'React & Python Builder.',
  'UI/UX Enthusiast.',
  'AI Research Author.',
  'Open to Work.',
];

export default function Home({ navigate }) {
  const canvasRef = useRef(null);
  const mouse     = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = canvas.width  = canvas.offsetWidth;
    let H = canvas.height = canvas.offsetHeight;
    let raf;
    const pts = Array.from({ length: 75 }, () => ({
      x: Math.random()*W, y: Math.random()*H,
      vx:(Math.random()-.5)*.4, vy:(Math.random()-.5)*.4,
      r: Math.random()*1.4+.4, a: Math.random()*.5+.1,
    }));
    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      const {x:mx, y:my} = mouse.current;
      pts.forEach(p => {
        const dx=p.x-mx, dy=p.y-my, d=Math.hypot(dx,dy);
        if (d<110) { const f=(110-d)/110*.7; p.vx+=dx/d*f; p.vy+=dy/d*f; }
        p.vx*=.984; p.vy*=.984; p.x+=p.vx; p.y+=p.vy;
        if(p.x<0)p.x=W; if(p.x>W)p.x=0;
        if(p.y<0)p.y=H; if(p.y>H)p.y=0;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(201,144,58,${p.a})`; ctx.fill();
      });
      for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
        const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);
        if(d<115){ ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y);
          ctx.strokeStyle=`rgba(201,144,58,${.08*(1-d/115)})`; ctx.lineWidth=.8; ctx.stroke(); }
      }
      if(mx>0){ const g=ctx.createRadialGradient(mx,my,0,mx,my,130);
        g.addColorStop(0,'rgba(201,144,58,.07)'); g.addColorStop(1,'rgba(201,144,58,0)');
        ctx.beginPath(); ctx.arc(mx,my,130,0,Math.PI*2); ctx.fillStyle=g; ctx.fill(); }
      raf=requestAnimationFrame(tick);
    };
    tick();
    const onM = e => { mouse.current={x:e.clientX,y:e.clientY}; };
    const onR = () => { W=canvas.width=canvas.offsetWidth; H=canvas.height=canvas.offsetHeight; };
    window.addEventListener('mousemove',onM); window.addEventListener('resize',onR);
    return ()=>{ cancelAnimationFrame(raf); window.removeEventListener('mousemove',onM); window.removeEventListener('resize',onR); };
  }, []);

  return (
    <div className="home">
      <canvas ref={canvasRef} className="home-canvas" />
      <div className="noise" />
      <div className="blob b1" /><div className="blob b2" /><div className="blob b3" />
      <div className="home-grid" />

      <div className="home-center">
        <div className="home-badge">
          <span className="home-badge__dot" />
          Available for opportunities · 2025
        </div>

        <h1 className="home-name">
          <span className="home-name__a">
            <GlitchText>Sathiya</GlitchText>
          </span>
          <span className="home-name__b shimmer">
            <GlitchText>Shree</GlitchText>
          </span>
        </h1>

        <div className="home-type">
          <TypeWriter phrases={PHRASES} speed={75} pause={2200} />
        </div>

        <p className="home-desc">
          Bridging <strong>backend logic</strong> with intuitive <strong>frontend design</strong> —
          building with Python, React &amp; MySQL.
        </p>

        <div className="home-ctas">
          <MagneticButton className="btn-gold" onClick={() => navigate(1)}>
            <span>Explore Portfolio</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </MagneticButton>
          <MagneticButton className="btn-ghost" onClick={() => navigate(7)}>
            Say Hello →
          </MagneticButton>
        </div>

        {/* Stats */}
        <div className="home-stats">
          {STATS.map(s => (
            <div key={s.label} className="home-stat">
              <span className="home-stat__n">
                <CountUp target={s.num} suffix={s.suffix} />
              </span>
              <span className="home-stat__l">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Quick nav tiles */}
        <div className="home-tiles">
          {[
            {label:'About',    pg:1, icon:'◉'},
            {label:'Skills',   pg:2, icon:'⚙'},
            {label:'Projects', pg:3, icon:'⟨⟩'},
            {label:'Research', pg:5, icon:'✦'},
            {label:'Contact',  pg:7, icon:'✉'},
          ].map(t => (
            <button key={t.label} className="home-tile" onClick={() => navigate(t.pg)} data-hover>
              <span className="home-tile__icon">{t.icon}</span>
              <span>{t.label}</span>
              <svg className="home-tile__arr" width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 9L9 1M9 1H3M9 1v6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
            </button>
          ))}
        </div>
      </div>

      {/* Orbital ring */}
      <div className="home-orb">
        <div className="orb-r1"><div className="orb-dot" /></div>
        <div className="orb-r2"><div className="orb-dot orb-dot2" /></div>
        <div className="orb-r3" />
        <div className="orb-core"><span>SS</span></div>
        {['Python','React.js','MySQL','Full-Stack'].map((t,i) => (
          <div key={t} className="orb-tag" style={{
            top:  i===0?'6%':i===1?'44%':i===2?'80%':'20%',
            left: i===0?'55%':i===1?'100%':i===2?'58%':'-20%',
            animationDelay: `${i*.7}s`
          }}>{t}</div>
        ))}
      </div>

      {/* Marquee */}
      <div className="home-marquee">
        <div className="home-marquee__track">
          {MARQUEE.map((item,i) => (
            <span key={i} className="home-marquee__item">
              <span style={{color:'var(--gold)',marginRight:'.5rem'}}>✦</span>{item}
            </span>
          ))}
        </div>
      </div>

      <div className="home-hint"><div className="home-hint__ln" /><span>Scroll</span></div>
      <div className="home-corner"><span className="hc-k">Location</span><span className="hc-v">Coimbatore, IN</span></div>
    </div>
  );
}
