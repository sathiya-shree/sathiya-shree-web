import useReveal from '../components/useReveal';
import MagneticButton from '../components/MagneticButton';
import { SKILLS } from '../data';

function R({ children, delay=0, cls='' }) {
  const [ref, v] = useReveal();
  return <div ref={ref} className={`reveal ${v?'up':''} ${cls}`} style={{ transitionDelay:`${delay}s` }}>{children}</div>;
}

export function Skills({ navigate }) {
  const groups = [...new Set(SKILLS.map(s => s.group))];
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg2)', paddingTop:64, position:'relative', overflow:'hidden' }}>
      <div className="bg-num">03</div>
      <div className="noise" />
      <div className="pg-inner container">
        <R><div className="eyebrow">Technical Arsenal</div></R>
        <div style={{ display:'grid', gridTemplateColumns:'320px 1fr', gap:'6rem', alignItems:'start', position:'relative', zIndex:1 }}>
          <div>
            <R delay={.05}><h1 className="display">Tools of<br/>the <em>trade.</em></h1></R>
            <R delay={.1}><p style={{ fontSize:'1.15rem', lineHeight:1.9, color:'var(--muted)', marginTop:'.5rem', marginBottom:'2.5rem' }}>Crafted through real projects and continuous learning. Each tool chosen deliberately for maximum impact.</p></R>
            <R delay={.25}><MagneticButton className="btn-ghost" onClick={() => navigate(3)}>See Projects →</MagneticButton></R>
          </div>
          <div>
            {groups.map((group, gi) => (
              <R key={group} delay={gi * .1}>
                <div style={{ marginBottom:'2.8rem' }}>
                  <div style={{ fontFamily:'var(--mono)', fontSize:'.72rem', letterSpacing:'.28em', textTransform:'uppercase', color:'var(--gold)', marginBottom:'1.4rem', paddingBottom:'.75rem', borderBottom:'1px solid var(--border)' }}>{group}</div>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:'.65rem' }}>
                    {SKILLS.filter(s => s.group === group).map((s, i) => (
                      <span key={s.name} data-hover style={{
                        display:'inline-flex', alignItems:'center', gap:'.4rem',
                        fontFamily:'var(--sans)', fontSize:'1rem', fontWeight:500,
                        padding:'.55rem 1.2rem',
                        border:'1px solid var(--border)',
                        color:'var(--cream)',
                        background:'rgba(237,232,222,.03)',
                        clipPath:'polygon(0 0,calc(100% - 6px) 0,100% 6px,100% 100%,6px 100%,0 calc(100% - 6px))',
                        transition:'all .25s', cursor:'none',
                        opacity:0, animation:`fadeUp .5s ${gi*.1 + i*.06 + .3}s var(--ease) forwards`,
                      }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor='var(--gold)'; e.currentTarget.style.color='var(--gold)'; e.currentTarget.style.background='var(--gold-d)'; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--cream)'; e.currentTarget.style.background='rgba(237,232,222,.03)'; }}
                      >
                        <span style={{ width:5, height:5, borderRadius:'50%', background:'var(--gold)', opacity:.5, flexShrink:0 }} />
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              </R>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
