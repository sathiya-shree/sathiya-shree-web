import useReveal from '../components/useReveal';
import MagneticButton from '../components/MagneticButton';

function R({ children, delay=0, cls='' }) {
  const [ref, v] = useReveal();
  return <div ref={ref} className={`reveal ${v?'up':''} ${cls}`} style={{ transitionDelay:`${delay}s` }}>{children}</div>;
}

export function About({ navigate }) {
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', paddingTop:64, position:'relative', overflow:'hidden' }}>
      <div className="bg-num">02</div>
      <div className="noise" />
      <div className="pg-inner container">
        <R><div className="eyebrow">About me</div></R>
        <div style={{ display:'grid', gridTemplateColumns:'1.15fr 1fr', gap:'6rem', alignItems:'start', position:'relative', zIndex:1 }}>
          <div>
            <R delay={.05}><h1 className="display">I build things<br/>that are <em>functional</em><br/>&amp; <em>beautiful.</em></h1></R>
            <R delay={.1}><p style={{ fontSize:'1.15rem', lineHeight:1.9, color:'rgba(237,232,222,.65)', marginBottom:'1.4rem' }}>I specialise in <strong style={{ color:'var(--cream)', fontWeight:500 }}>bridging backend logic with intuitive frontend design</strong> — creating systems that are technically sound and a pleasure to use.</p></R>
            <R delay={.15}><p style={{ fontSize:'1.15rem', lineHeight:1.9, color:'rgba(237,232,222,.65)', marginBottom:'2.5rem' }}>My approach is rooted in precision and craft. Every component is deliberate — from database schema to pixel-perfect interfaces.</p></R>
            <R delay={.2}><MagneticButton className="btn-ghost" onClick={() => navigate(2)}>View Skills →</MagneticButton></R>
          </div>
          <div>
            <R delay={.1} cls="reveal-r">
              <div style={{ border:'1px solid var(--border2)', background:'var(--surface)', padding:'2.2rem', marginBottom:'1.8rem' }}>
                <div style={{ fontFamily:'var(--mono)', fontSize:'.72rem', letterSpacing:'.28em', textTransform:'uppercase', color:'var(--gold)', marginBottom:'1.4rem', paddingBottom:'.9rem', borderBottom:'1px solid var(--border2)' }}>Quick Facts</div>
                {[['Based in','Coimbatore, Tamil Nadu'],['Studying','M.Sc Information Technology'],['Focus','Full-Stack Development'],['Status','live'],['Languages','English · Tamil']].map(([k,v]) => (
                  <div key={k} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'1rem 0', borderBottom:'1px solid rgba(237,232,222,.04)', gap:'1rem' }}>
                    <span style={{ fontFamily:'var(--mono)', fontSize:'.68rem', letterSpacing:'.18em', textTransform:'uppercase', color:'var(--muted)' }}>{k}</span>
                    <span style={{ fontSize:'1rem', color:v==='live'?'var(--teal)':'var(--cream)', display:'flex', alignItems:'center', gap:'.5rem' }}>
                      {v==='live' && <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--teal)', animation:'pulseRing 2s infinite', flexShrink:0, display:'inline-block' }} />}
                      {v==='live'?'Open to work':v}
                    </span>
                  </div>
                ))}
              </div>
            </R>
            <R delay={.2} cls="reveal-r">
              <blockquote style={{ borderLeft:'2px solid var(--gold)', padding:'1.2rem 1.8rem', fontFamily:'var(--serif)', fontSize:'1.35rem', fontStyle:'italic', color:'rgba(237,232,222,.65)', lineHeight:1.6 }}>
                "Code is craft. Every line should earn its place."
              </blockquote>
            </R>
          </div>
        </div>
      </div>
    </div>
  );
}
