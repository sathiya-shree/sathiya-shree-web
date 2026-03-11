import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dot  = useRef(null);
  const ring = useRef(null);
  const pos  = useRef({ x: -200, y: -200 });
  const rp   = useRef({ x: -200, y: -200 });

  useEffect(() => {
    let raf;
    const move = e => { pos.current = { x: e.clientX, y: e.clientY }; };
    const tick = () => {
      rp.current.x += (pos.current.x - rp.current.x) * .1;
      rp.current.y += (pos.current.y - rp.current.y) * .1;
      if (dot.current)  { dot.current.style.left  = pos.current.x + 'px'; dot.current.style.top  = pos.current.y + 'px'; }
      if (ring.current) { ring.current.style.left = rp.current.x  + 'px'; ring.current.style.top = rp.current.y  + 'px'; }
      raf = requestAnimationFrame(tick);
    };
    const enter = () => { ring.current?.classList.add('big'); dot.current?.classList.add('gone'); };
    const leave = () => { ring.current?.classList.remove('big'); dot.current?.classList.remove('gone'); };
    const attachHovers = () => {
      document.querySelectorAll('a,button,[data-hover]').forEach(el => {
        el.removeEventListener('mouseenter', enter);
        el.removeEventListener('mouseleave', leave);
        el.addEventListener('mouseenter', enter);
        el.addEventListener('mouseleave', leave);
      });
    };
    window.addEventListener('mousemove', move);
    raf = requestAnimationFrame(tick);
    attachHovers();
    const obs = new MutationObserver(attachHovers);
    obs.observe(document.body, { childList: true, subtree: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', move); obs.disconnect(); };
  }, []);

  return (
    <>
      <div ref={dot} style={{ position:'fixed',pointerEvents:'none',zIndex:9999,width:7,height:7,
        borderRadius:'50%',background:'var(--gold-l)',boxShadow:'0 0 10px var(--gold-g)',
        transform:'translate(-50%,-50%)',transition:'opacity .2s',mixBlendMode:'screen' }} />
      <div ref={ring} style={{ position:'fixed',pointerEvents:'none',zIndex:9998,width:50,height:50,
        transform:'translate(-50%,-50%)',transition:'width .4s var(--ease),height .4s var(--ease)' }}>
        <svg width="100%" height="100%" viewBox="0 0 56 56" fill="none">
          <circle cx="28" cy="28" r="26" stroke="rgba(201,144,58,.5)" strokeWidth="1"
            strokeDasharray="4 3" style={{ animation:'spin 8s linear infinite', transformOrigin:'28px 28px' }} />
        </svg>
      </div>
      <style>{`.big{width:82px!important;height:82px!important}.gone{opacity:0!important}`}</style>
    </>
  );
}
