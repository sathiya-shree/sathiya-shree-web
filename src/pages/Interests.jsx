import useReveal from '../components/useReveal';
import MagneticButton from '../components/MagneticButton';
import { INTERESTS } from '../data';

function R({ children, delay=0, cls='' }) {
  const [ref, v] = useReveal();
  return <div ref={ref} className={`reveal ${v?'up':''} ${cls}`} style={{ transitionDelay:`${delay}s` }}>{children}</div>;
}

export function Interests({ navigate }) {
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg2)', paddingTop:64, position:'relative', overflow:'hidden' }}>
      <div className="bg-num">07</div>
      <div className="noise" />
      <div className="pg-inner container" style={{ position:'relative', zIndex:1 }}>
        <R><div className="eyebrow">Beyond the code</div></R>
        <R delay={.05}><h1 className="display" style={{ marginBottom:'2.5rem' }}>The <em>whole</em> person.</h1></R>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:2, marginBottom:'3rem' }}>
          {INTERESTS.map((item, i) => (
            <R key={item.label} delay={i * .05}>
              <div data-hover style={{ display:'flex', alignItems:'center', gap:'1.2rem', padding:'1.8rem 2rem', border:'1px solid var(--border2)', background:'rgba(237,232,222,.01)', position:'relative', overflow:'hidden', transition:'background .3s, border-color .3s, transform .3s', cursor:'none' }}
                onMouseEnter={e => { e.currentTarget.style.background='var(--gold-d)'; e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform='translateX(6px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background='rgba(237,232,222,.01)'; e.currentTarget.style.borderColor='var(--border2)'; e.currentTarget.style.transform='translateX(0)'; }}
              >
                <div style={{ position:'absolute', left:0, top:0, bottom:0, width:2, background:'var(--gold)', transform:'scaleY(0)', transformOrigin:'bottom', transition:'transform .35s var(--ease)' }}
                  ref={el => { if(el){ const p=el.parentElement; p.addEventListener('mouseenter',()=>el.style.transform='scaleY(1)'); p.addEventListener('mouseleave',()=>el.style.transform='scaleY(0)'); }}}
                />
                <span style={{ fontFamily:'var(--mono)', fontSize:'1.1rem', color:'var(--gold)', minWidth:'1.5rem', textAlign:'center' }}>{item.icon}</span>
                <span style={{ fontSize:'1.05rem', color:'rgba(237,232,222,.72)' }}>{item.label}</span>
              </div>
            </R>
          ))}
        </div>
        <R delay={.2}>
          <div className="eyebrow">Languages Spoken</div>
          <div style={{ display:'flex', gap:'1rem', marginTop:'.5rem', marginBottom:'2.5rem' }}>
            {[['English','Fluent'],['Tamil','Native']].map(([n,lv]) => (
              <div key={n} data-hover style={{ padding:'1.1rem 2rem', border:'1px solid var(--border)', display:'flex', flexDirection:'column', gap:'.2rem', transition:'all .3s', cursor:'none' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='var(--gold)'; e.currentTarget.style.background='var(--gold-d)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.background='none'; }}
              >
                <span style={{ fontFamily:'var(--serif)', fontSize:'1.3rem', color:'var(--cream)' }}>{n}</span>
                <span style={{ fontFamily:'var(--mono)', fontSize:'.6rem', letterSpacing:'.22em', textTransform:'uppercase', color:'var(--gold)' }}>{lv}</span>
              </div>
            ))}
          </div>
        </R>
        <R delay={.3}><MagneticButton className="btn-ghost" onClick={() => navigate(7)}>Get in Touch →</MagneticButton></R>
      </div>
    </div>
  );
}
