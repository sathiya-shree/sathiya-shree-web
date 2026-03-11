import { useEffect, useState } from 'react';

export default function TypeWriter({ phrases, speed = 80, pause = 2000 }) {
  const [text,    setText]    = useState('');
  const [pIdx,    setPIdx]    = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting,setDeleting]= useState(false);

  useEffect(() => {
    const current = phrases[pIdx];
    let timeout;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => {
        setText(current.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      }, speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setText(current.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      }, speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setPIdx(p => (p + 1) % phrases.length);
    }
    return () => clearTimeout(timeout);
  }, [text, charIdx, deleting, pIdx, phrases, speed, pause]);

  return (
    <span>
      {text}
      <span style={{ animation: 'blink 1s step-end infinite', color: 'var(--gold)', fontWeight: 300 }}>|</span>
    </span>
  );
}
