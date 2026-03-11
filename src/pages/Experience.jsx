import useReveal from '../components/useReveal';
import MagneticButton from '../components/MagneticButton';
import { TIMELINE } from '../data';

function R({ children, delay=0, cls='' }) {
  const [ref, v] = useReveal();
  return <div ref={ref} className={`reveal ${v?'up':''} ${cls}`} style={{ transitionDelay:`${delay}s` }}>{children}</div>;
}

const TYPE_COLORS = {
  work:  { bg:'rgba(201,144,58,.12)', border:'rgba(201,144,58,.35)', dot:'var(--gold)',  label:'Work' },
  paper: { bg:'rgba(54,184,154,.12)', border:'rgba(54,184,154,.45)', dot:'var(--teal)', label:'Research' },
  study: { bg:'rgba(201,144,58,.08)', border:'rgba(201,144,58,.2)',  dot:'var(--gold)',  label:'Education' },
  cert:  { bg:'rgba(201,144,58,.06)', border:'rgba(201,144,58,.15)', dot:'var(--gold)',  label:'Milestone' },
};

export function Experience({ navigate }) {
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', paddingTop:64, position:'relative', overflow:'hidden' }}>
      <div className="bg-num">05</div>
      <div className="noise" />
      <div className="pg-inner container" style={{ position:'relative', zIndex:1 }}>
        <R><div className="eyebrow">Timeline</div></R>
        <R delay={.05}><h1 className="display" style={{ marginBottom:'2.5rem' }}>Where I've<br/><em>contributed.</em></h1></R>

        {/* Research paper HERO */}
        <R delay={.08}>
          <div style={{
            position:'relative', marginBottom:'3.5rem',
            padding:'2.5rem 3rem',
            background:'linear-gradient(135deg, rgba(54,184,154,.1) 0%, rgba(54,184,154,.03) 100%)',
            border:'1px solid rgba(54,184,154,.4)',
            clipPath:'polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px))',
          }}>
            <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at top left, rgba(54,184,154,.08) 0%, transparent 60%)', pointerEvents:'none' }} />
            <div style={{ position:'absolute', top:-1, left:-1, width:16, height:16, borderTop:'2px solid var(--teal)', borderLeft:'2px solid var(--teal)' }} />
            <div style={{ position:'absolute', bottom:-1, right:-1, width:16, height:16, borderBottom:'2px solid var(--teal)', borderRight:'2px solid var(--teal)' }} />
            <div style={{ display:'flex', alignItems:'flex-start', gap:'2rem', flexWrap:'wrap', position:'relative', zIndex:1 }}>
              <div style={{ flex:1, minWidth:260 }}>
                <div style={{ display:'flex', alignItems:'center', gap:'.8rem', marginBottom:'.9rem' }}>
                  <span style={{ fontFamily:'var(--mono)', fontSize:'.55rem', letterSpacing:'.3em', textTransform:'uppercase', color:'var(--teal)', border:'1px solid rgba(54,184,154,.4)', padding:'.25rem .7rem' }}>★ Research Paper · 2025</span>
                  <span style={{ fontFamily:'var(--mono)', fontSize:'.55rem', letterSpacing:'.2em', textTransform:'uppercase', color:'rgba(54,184,154,.6)' }}>International Conference</span>
                </div>
                <h3 style={{ fontFamily:'var(--serif)', fontSize:'clamp(2.5rem,4vw,3.5rem)', fontWeight:300, fontStyle:'italic', color:'var(--cream)', lineHeight:1.1, marginBottom:'.8rem' }}>
                  Explainable AI<br/>in Healthcare
                </h3>
                <p style={{ fontFamily:'var(--mono)', fontSize:'.65rem', letterSpacing:'.14em', color:'var(--teal)', marginBottom:'.9rem', textTransform:'uppercase' }}>INTI International University, Malaysia</p>
                <p style={{ fontSize:'1.15rem', lineHeight:1.9, color:'rgba(237,232,222,.65)', maxWidth:520 }}>
                  Presented research on how XAI improves <strong style={{ color:'var(--cream)', fontWeight:500 }}>transparency, trust, and clinical decision-making</strong> in healthcare AI systems — making black-box models interpretable for doctors and patients.
                </p>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:'.8rem', alignItems:'flex-end', minWidth:160 }}>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontFamily:'var(--serif)', fontSize:'4rem', fontWeight:300, color:'rgba(54,184,154,.2)', lineHeight:1, letterSpacing:'-.03em' }}>XAI</div>
                  <div style={{ fontFamily:'var(--mono)', fontSize:'.5rem', letterSpacing:'.2em', textTransform:'uppercase', color:'rgba(54,184,154,.5)', marginTop:'-.3rem' }}>Explainable AI</div>
                </div>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'.4rem', justifyContent:'flex-end' }}>
                  {['AI/ML','Healthcare','XAI','Research'].map(t => (
                    <span key={t} style={{ fontFamily:'var(--mono)', fontSize:'.55rem', letterSpacing:'.1em', padding:'.25rem .65rem', border:'1px solid rgba(54,184,154,.3)', color:'var(--teal)' }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </R>

        {/* Timeline */}
        <div style={{ position:'relative' }}>
          <div style={{ position:'absolute', left:72, top:0, bottom:0, width:1, background:'linear-gradient(to bottom, var(--gold), transparent)', opacity:.25 }} />
          {TIMELINE.map((item, i) => {
            const c = TYPE_COLORS[item.type] || TYPE_COLORS.work;
            return (
              <R key={i} delay={i * .1}>
                <div style={{ display:'grid', gridTemplateColumns:'72px 1fr', gap:'2rem', marginBottom:'2rem', alignItems:'flex-start' }}>
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'.5rem', paddingTop:'.5rem' }}>
                    <span style={{ fontFamily:'var(--mono)', fontSize:'.62rem', letterSpacing:'.12em', color:'var(--gold)', writingMode:'vertical-rl', transform:'rotate(180deg)' }}>{item.year}</span>
                    <div style={{ width:10, height:10, borderRadius:'50%', background:c.dot, boxShadow:`0 0 10px ${c.dot}`, border:'2px solid var(--bg)', flexShrink:0 }} />
                  </div>
                  <div style={{ padding:'1.6rem 2rem', background:c.bg, border:`1px solid ${c.border}`, position:'relative' }}>
                    <div style={{ position:'absolute', top:'1rem', right:'1rem', fontFamily:'var(--mono)', fontSize:'.5rem', letterSpacing:'.22em', textTransform:'uppercase', color:c.dot, border:`1px solid ${c.border}`, padding:'.2rem .55rem' }}>{c.label}</div>
                    <div style={{ fontFamily:'var(--serif)', fontSize:'1.6rem', fontWeight:400, color:'var(--cream)', marginBottom:'.35rem' }}>{item.title}</div>
                    <div style={{ fontFamily:'var(--mono)', fontSize:'.7rem', letterSpacing:'.12em', color:c.dot, marginBottom:'.8rem' }}>{item.org}</div>
                    <p style={{ fontSize:'1.1rem', lineHeight:1.85, color:'rgba(237,232,222,.55)' }}>{item.desc}</p>
                  </div>
                </div>
              </R>
            );
          })}
        </div>

        <R delay={.4}>
          <MagneticButton className="btn-ghost" onClick={() => navigate(5)}>View Certifications →</MagneticButton>
        </R>
      </div>
    </div>
  );
}
