import { useState } from 'react';
import useReveal from '../components/useReveal';
import MagneticButton from '../components/MagneticButton';
import { CERTS } from '../data';

function R({ children, delay=0, cls='' }) {
  const [ref, v] = useReveal();
  return <div ref={ref} className={`reveal ${v?'up':''} ${cls}`} style={{ transitionDelay:`${delay}s` }}>{children}</div>;
}

const LINK_ICON = (
  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
    <path d="M1 13L13 1M13 1H5M13 1v8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

function CertCard({ c, delay }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <R delay={delay}>
      <div data-hover style={{
        display:'grid', gridTemplateColumns:'72px 1fr auto',
        alignItems:'center', gap:'1.5rem',
        padding:'1.4rem 1.2rem', borderBottom:'1px solid var(--border2)',
        position:'relative', transition:'background .3s, padding-left .3s',
        cursor:'none',
      }}
        onMouseEnter={e => { e.currentTarget.style.background='var(--gold-d)'; e.currentTarget.style.paddingLeft='1.8rem'; e.currentTarget.querySelector('.cn').style.color='var(--gold)'; }}
        onMouseLeave={e => { e.currentTarget.style.background='none'; e.currentTarget.style.paddingLeft='1.2rem'; e.currentTarget.querySelector('.cn').style.color='var(--cream)'; }}
      >
        {/* Left accent bar */}
        <div style={{
          position:'absolute', left:0, top:0, bottom:0, width:2,
          background:'var(--gold)', transform:'scaleY(0)', transformOrigin:'bottom',
          transition:'transform .35s var(--ease)',
        }}
          ref={el => { if(el){ const p=el.parentElement; p.addEventListener('mouseenter',()=>el.style.transform='scaleY(1)'); p.addEventListener('mouseleave',()=>el.style.transform='scaleY(0)'); }}}
        />

        {/* Badge image or fallback number */}
        <div style={{ width:64, height:64, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
          {c.image && !imgErr ? (
            <img
              src={c.image}
              alt={c.name}
              onError={() => setImgErr(true)}
              style={{
                width:60, height:60, objectFit:'contain',
                filter:'drop-shadow(0 0 8px rgba(201,144,58,.25))',
                transition:'transform .3s, filter .3s',
              }}
            />
          ) : (
            <div style={{
              width:52, height:52, borderRadius:'50%',
              border:'1px solid var(--border)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontFamily:'var(--mono)', fontSize:'.68rem', color:'var(--gold)',
            }}>{c.num}</div>
          )}
        </div>

        {/* Name + issuer */}
        <div>
          <div className="cn" style={{ fontFamily:'var(--serif)', fontSize:'1.3rem', fontWeight:400, color:'var(--cream)', lineHeight:1.2, marginBottom:'.25rem', transition:'color .3s' }}>{c.name}</div>
          <div style={{ fontFamily:'var(--mono)', fontSize:'.62rem', letterSpacing:'.1em', color:'var(--muted)', display:'flex', alignItems:'center', gap:'.8rem' }}>
            <span>{c.issuer}</span>
            <span style={{ color:'var(--border)', fontSize:'.8rem' }}>·</span>
            <span style={{ color:'var(--gold)' }}>{c.year}</span>
          </div>
        </div>

        {/* View credential link */}
        {c.link && (
          <a
            href={c.link}
            target="_blank"
            rel="noreferrer"
            data-hover
            onClick={e => e.stopPropagation()}
            style={{
              display:'flex', alignItems:'center', gap:'.5rem',
              padding:'.55rem 1.1rem',
              border:'1px solid var(--border)',
              fontFamily:'var(--mono)', fontSize:'.58rem',
              letterSpacing:'.15em', textTransform:'uppercase',
              color:'var(--muted)', background:'none', textDecoration:'none',
              transition:'all .3s', flexShrink:0, cursor:'none',
              position:'relative', zIndex:2,
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='var(--gold)'; e.currentTarget.style.color='var(--gold)'; e.currentTarget.style.background='var(--gold-d)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--muted)'; e.currentTarget.style.background='none'; }}
          >
            {LINK_ICON}
            View
          </a>
        )}
      </div>
    </R>
  );
}

export function Certifications({ navigate }) {
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg2)', paddingTop:64, position:'relative', overflow:'hidden' }}>
      <div className="bg-num">06</div>
      <div className="noise" />
      <div className="pg-inner container">
        <R><div className="eyebrow">Credentials</div></R>
        <div style={{ display:'grid', gridTemplateColumns:'280px 1fr', gap:'6rem', alignItems:'start', position:'relative', zIndex:1 }}>

          {/* Left intro */}
          <div>
            <R delay={.05}><h1 className="display">Proven<br/><em>Expertise.</em></h1></R>
            <R delay={.1}>
              <p style={{ fontSize:'1.05rem', lineHeight:1.85, color:'var(--muted)', marginTop:'1rem', marginBottom:'2rem' }}>
                Industry-recognised certifications across cloud architecture, agile, UX design, and development.
              </p>
            </R>
            <R delay={.15}>
              <div style={{ padding:'1.2rem 1.5rem', border:'1px solid var(--border)', background:'var(--gold-d)', marginBottom:'2rem' }}>
                <div style={{ fontFamily:'var(--mono)', fontSize:'.58rem', letterSpacing:'.22em', textTransform:'uppercase', color:'var(--gold)', marginBottom:'.4rem' }}>How to add yours</div>
                <p style={{ fontSize:'.85rem', lineHeight:1.75, color:'var(--muted)' }}>
                  Put badge images in <code style={{ color:'var(--gold)', fontFamily:'var(--mono)' }}>public/certs/</code> and update the <code style={{ color:'var(--gold)', fontFamily:'var(--mono)' }}>image</code> + <code style={{ color:'var(--gold)', fontFamily:'var(--mono)' }}>link</code> fields in <code style={{ color:'var(--gold)', fontFamily:'var(--mono)' }}>src/data.js</code>.
                </p>
              </div>
            </R>
            <R delay={.3}>
              <MagneticButton className="btn-ghost" onClick={() => navigate(6)}>Interests →</MagneticButton>
            </R>
          </div>

          {/* Right — cert list */}
          <div style={{ paddingTop:'.5rem' }}>
            {CERTS.map((c, i) => (
              <CertCard key={c.num} c={c} delay={i * .07} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
