'use client';

import { useEffect, useState } from 'react';

const SECONDS = 20;
const ROUND = 2 * Math.PI * 88;

/** The app's 20-second eye break, working on the page. */
export function EyeBreak() {
  const [end, setEnd] = useState<number | null>(null);
  const [left, setLeft] = useState(SECONDS);
  const done = end !== null && left === 0;
  const running = end !== null && !done;

  useEffect(() => {
    if (end === null) return;
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) clearInterval(id);
    }, 200);
    return () => clearInterval(id);
  }, [end]);

  const start = () => {
    setLeft(SECONDS);
    setEnd(Date.now() + SECONDS * 1000);
  };

  return (
    <div className="eyes">
      <div className="eyes-ring">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="88" />
          <circle cx="100" cy="100" r="88" className="eyes-left" strokeDasharray={ROUND} strokeDashoffset={ROUND * (1 - left / SECONDS)} />
        </svg>
        <strong role="timer" aria-live="off">{left}</strong>
      </div>
      <p role="status">{done ? 'Done. Your eyes say thanks.' : running ? 'Look at something far away' : 'Ready for a real one?'}</p>
      <button type="button" onClick={running ? () => { setEnd(null); setLeft(SECONDS); } : start}>
        {running ? 'Stop' : done ? 'Go again' : 'Start 20 seconds'}
      </button>
    </div>
  );
}
