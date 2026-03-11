import useReveal from '../components/useReveal';
import TiltCard from '../components/TiltCard';
import MagneticButton from '../components/MagneticButton';
import { PROJECTS } from '../data';

function R({ children, delay=0 }) {
  const [ref, v] = useReveal();
  return <div ref={ref} className={`reveal ${v?'up':''}`} style={{ transitionDelay:`${delay}s` }}>{children}</div>;
}

const GH_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

export function Projects({ navigate }) {
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', paddingTop:64, position:'relative', overflow:'hidden' }}>
      <div className="bg-num">04</div>
      <div className="noise" />
      <div className="pg-inner container" style={{ position:'relative', zIndex:1 }}>
        <R><div className="eyebrow">Selected Works</div></R>
        <R delay={.05}><h1 className="display" style={{ marginBottom:'2.5rem' }}>What I've <em>built.</em></h1></R>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:2, marginBottom:'3.5rem' }}>
          {PROJECTS.map((p, i) => (
            <R key={p.num} delay={i * .08}>
              <TiltCard>
                <div style={{
                  padding:'2.8rem', border:'1px solid var(--border2)',
                  background:'rgba(237,232,222,.01)', position:'relative',
                  overflow:'hidden', transition:'background .4s, border-color .4s',
                  display:'flex', flexDirection:'column', gap:0,
                }}
                  onMouseEnter={e => { e.currentTarget.style.background='rgba(201,144,58,.04)'; e.currentTarget.style.borderColor='var(--border)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='rgba(237,232,222,.01)'; e.currentTarget.style.borderColor='var(--border2)'; }}
                >
                  {/* Glow */}
                  <div style={{ position:'absolute', inset:0, background:`radial-gradient(ellipse at top left, ${p.color}12, transparent 55%)`, pointerEvents:'none' }} />

                  {/* Number */}
                  <div style={{ fontFamily:'var(--serif)', fontSize:'5.5rem', fontWeight:300, color:'rgba(201,144,58,.07)', lineHeight:1, marginBottom:'.3rem', letterSpacing:'-.05em' }}>{p.num}</div>

                  {/* Title */}
                  <div style={{ fontFamily:'var(--serif)', fontSize:'1.85rem', fontWeight:400, color:'var(--cream)', marginBottom:'.7rem', lineHeight:1.15 }}>{p.title}</div>

                  {/* Description */}
                  <p style={{ fontSize:'1rem', lineHeight:1.85, color:'rgba(237,232,222,.5)', marginBottom:'1.4rem', flex:1 }}>{p.desc}</p>

                  {/* Tags */}
                  <div style={{ display:'flex', flexWrap:'wrap', gap:'.4rem', marginBottom:'1.6rem' }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ fontFamily:'var(--mono)', fontSize:'.62rem', letterSpacing:'.12em', padding:'.28rem .7rem', border:`1px solid ${p.color}44`, color:p.color }}>{t}</span>
                    ))}
                  </div>

                  {/* GitHub button */}
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    data-hover
                    style={{
                      display:'inline-flex', alignItems:'center', gap:'.65rem',
                      padding:'.75rem 1.4rem',
                      border:`1px solid ${p.color}55`,
                      color: p.color,
                      fontFamily:'var(--mono)', fontSize:'.62rem',
                      letterSpacing:'.15em', textTransform:'uppercase',
                      background:'none', textDecoration:'none',
                      transition:'all .3s', position:'relative', zIndex:2,
                      alignSelf:'flex-start', cursor:'none',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background=`${p.color}18`; e.currentTarget.style.borderColor=p.color; e.currentTarget.style.transform='translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background='none'; e.currentTarget.style.borderColor=`${p.color}55`; e.currentTarget.style.transform='translateY(0)'; }}
                  >
                    {GH_ICON}
                    View on GitHub
                  </a>
                </div>
              </TiltCard>
            </R>
          ))}
        </div>

        {/* Navigation strip */}
        <R delay={.3}>
          <div style={{ borderTop:'1px solid var(--border2)', paddingTop:'2rem', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem' }}>
            <div>
              <div style={{ fontFamily:'var(--mono)', fontSize:'.65rem', letterSpacing:'.25em', textTransform:'uppercase', color:'var(--muted)', marginBottom:'.8rem' }}>Explore More</div>
              <div style={{ display:'flex', gap:'.8rem', flexWrap:'wrap' }}>
                {[
                  { label:'View Experience', pg:4 },
                  { label:'Certifications',  pg:5 },
                  { label:'Get in Touch',    pg:7 },
                ].map(t => (
                  <button key={t.label} data-hover onClick={() => navigate(t.pg)} style={{
                    display:'flex', alignItems:'center', gap:'.5rem',
                    padding:'.65rem 1.2rem', border:'1px solid var(--border2)',
                    background:'rgba(237,232,222,.02)', fontFamily:'var(--mono)',
                    fontSize:'.65rem', letterSpacing:'.14em', textTransform:'uppercase',
                    color:'var(--muted)', transition:'all .3s', cursor:'none',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor='var(--gold)'; e.currentTarget.style.color='var(--gold)'; e.currentTarget.style.background='var(--gold-d)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border2)'; e.currentTarget.style.color='var(--muted)'; e.currentTarget.style.background='rgba(237,232,222,.02)'; }}
                  >
                    → {t.label}
                  </button>
                ))}
              </div>
            </div>
            <MagneticButton className="btn-gold" onClick={() => navigate(4)}>
              <span>View Experience</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </MagneticButton>
          </div>
        </R>
      </div>
    </div>
  );
}
