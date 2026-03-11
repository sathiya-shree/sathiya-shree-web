import useReveal from '../components/useReveal';
import MagneticButton from '../components/MagneticButton';

function R({ children, delay=0, cls='' }) {
  const [ref, v] = useReveal();
  return <div ref={ref} className={`reveal ${v?'up':''} ${cls}`} style={{ transitionDelay:`${delay}s` }}>{children}</div>;
}

const LINKS = [
  { ico:'✉',  lbl:'Email',    val:'sathiyashree03@gmail.com',        href:'mailto:sathiyashree03@gmail.com' },
  { ico:'in', lbl:'LinkedIn', val:'linkedin.com/in/sathiya-shree-s', href:'https://linkedin.com/in/sathiya-shree-s' },
  { ico:'<>', lbl:'GitHub',   val:'github.com/sathiya-shree',        href:'https://github.com/sathiya-shree' },
];

export function Contact() {
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', paddingTop:64, position:'relative', overflow:'hidden' }}>
      <div className="bg-num">08</div>
      <div style={{ position:'absolute', width:700, height:700, borderRadius:'50%', background:'radial-gradient(ellipse,rgba(201,144,58,.06) 0%,transparent 65%)', top:-200, right:-100, pointerEvents:'none' }} />
      <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', background:'radial-gradient(ellipse,rgba(54,184,154,.04) 0%,transparent 65%)', bottom:-100, left:-100, pointerEvents:'none' }} />
      <div className="noise" />
      <div className="pg-inner container" style={{ position:'relative', zIndex:1 }}>
        <R><div className="eyebrow">Let's work together</div></R>
        <div style={{ display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:'6rem', alignItems:'start' }}>
          <div>
            <R delay={.05}>
              <h1 className="display" style={{ fontSize:'clamp(4.5rem,10vw,11rem)', marginBottom:'1.5rem' }}>Get in<br/><em>Touch.</em></h1>
            </R>
            <R delay={.1}>
              <p style={{ fontSize:'1.15rem', lineHeight:1.9, color:'var(--muted)', marginBottom:'2rem' }}>Open to full-time roles, freelance, and collaboration.<br/>Reach out — I respond within a day.</p>
            </R>
            <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
              {LINKS.map((lk, i) => (
                <R key={lk.lbl} delay={.1 + i * .08}>
                  <a href={lk.href} target={lk.href.startsWith('http')?'_blank':undefined} rel="noreferrer" data-hover
                    style={{ display:'flex', alignItems:'center', gap:'1.5rem', padding:'1.6rem 2rem', border:'1px solid var(--border2)', marginBottom:1, position:'relative', overflow:'hidden', textDecoration:'none', transition:'border-color .3s', cursor:'none' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor='var(--gold)'; const f=e.currentTarget.querySelector('.cf'); if(f)f.style.transform='translateY(0)'; e.currentTarget.querySelectorAll('.ct').forEach(el=>el.style.color='var(--bg)'); }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border2)'; const f=e.currentTarget.querySelector('.cf'); if(f)f.style.transform='translateY(100%)'; e.currentTarget.querySelectorAll('.ct').forEach(el=>el.style.color=''); }}
                  >
                    <div className="cf" style={{ position:'absolute', inset:0, background:'var(--gold)', transform:'translateY(100%)', transition:'transform .45s var(--ease)', zIndex:0 }} />
                    <span className="ct" style={{ fontFamily:'var(--mono)', fontSize:'1.1rem', color:'var(--gold)', position:'relative', zIndex:1, minWidth:'1.5rem', textAlign:'center', transition:'color .3s' }}>{lk.ico}</span>
                    <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'.15rem', position:'relative', zIndex:1 }}>
                      <span className="ct" style={{ fontFamily:'var(--mono)', fontSize:'.58rem', letterSpacing:'.28em', textTransform:'uppercase', color:'var(--gold)', transition:'color .3s' }}>{lk.lbl}</span>
                      <span className="ct" style={{ fontFamily:'var(--mono)', fontSize:'.95rem', color:'var(--cream)', transition:'color .3s' }}>{lk.val}</span>
                    </div>
                    <span className="ct" style={{ position:'relative', zIndex:1, color:'var(--muted)', transition:'color .3s, transform .3s', fontSize:'1.2rem' }}>↗</span>
                  </a>
                </R>
              ))}
            </div>
          </div>

          <div>
            <R delay={.2} cls="reveal-r">
              <div style={{ border:'1px solid var(--border2)', padding:'2rem', background:'var(--surface)', marginBottom:'1.5rem' }}>
                <div style={{ fontFamily:'var(--mono)', fontSize:'.58rem', letterSpacing:'.28em', textTransform:'uppercase', color:'var(--gold)', marginBottom:'1.2rem', paddingBottom:'.8rem', borderBottom:'1px solid var(--border2)' }}>Quick Info</div>
                {[['Location','Coimbatore, Tamil Nadu'],['Availability','Immediate'],['Role type','Full-time / Freelance'],['Response','Within 24 hours']].map(([k,v]) => (
                  <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'.85rem 0', borderBottom:'1px solid rgba(237,232,222,.04)' }}>
                    <span style={{ fontFamily:'var(--mono)', fontSize:'.62rem', letterSpacing:'.15em', textTransform:'uppercase', color:'var(--muted)' }}>{k}</span>
                    <span style={{ fontFamily:'var(--mono)', fontSize:'.75rem', color:'var(--cream)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </R>
            <R delay={.3} cls="reveal-r">
              <MagneticButton className="btn-gold" style={{ width:'100%', justifyContent:'center', display:'flex' }}>
                <span>Download Resume</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v9M2 10l5 3 5-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </MagneticButton>
            </R>
          </div>
        </div>

        <div style={{ marginTop:'5rem', paddingTop:'2rem', borderTop:'1px solid var(--border2)', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem' }}>
          <div style={{ display:'flex', flexDirection:'column', gap:'.12rem' }}>
            <span style={{ fontFamily:'var(--serif)', fontSize:'1.1rem', color:'var(--gold)' }}>Sathiya Shree</span>
            <span style={{ fontFamily:'var(--mono)', fontSize:'.56rem', letterSpacing:'.2em', color:'var(--muted)', textTransform:'uppercase' }}>Full-Stack Developer · Coimbatore</span>
          </div>
          <span style={{ fontFamily:'var(--mono)', fontSize:'.58rem', letterSpacing:'.14em', color:'var(--muted)' }}>© 2025 — Crafted with precision</span>
        </div>
      </div>
    </div>
  );
}
