import { useState, useRef, useEffect } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@&%';

function ScrambleFooterText({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const [display, setDisplay] = useState(text);
  const [hot, setHot] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = () => timers.current.forEach(clearTimeout);

  const scramble = () => {
    clear(); timers.current = []; setHot(true);
    const STEPS = 5, MS = 40;
    for (let i = 0; i < STEPS; i++) {
      timers.current.push(setTimeout(() => {
        setDisplay(text.split('').map(c => c === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)]).join(''));
      }, i * MS));
    }
    timers.current.push(setTimeout(() => setDisplay(text), STEPS * MS));
  };

  const reset = () => { clear(); setHot(false); setDisplay(text); };
  useEffect(() => () => clear(), []);

  return (
    <span
      onMouseEnter={scramble}
      onMouseLeave={reset}
      className={className}
      style={{
        cursor: 'crosshair',
        color: hot ? '#ff2828' : undefined,
        textShadow: hot ? '0 0 14px rgba(255,40,40,0.5)' : 'none',
        transition: 'color 0.05s, text-shadow 0.08s',
        ...style,
      }}
    >
      {display}
    </span>
  );
}

export function Footer() {
  return (
    <footer
      className="bg-black border-t px-6 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center"
      style={{ borderColor: 'rgba(255,255,255,0.06)' }}
    >
      <ScrambleFooterText
        text="© 2026 KALPESH PALIWAL"
        className="text-[10px] tracking-[0.2em]"
        style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.2)' }}
      />
      <ScrambleFooterText
        text="BUILT WITH REACT + TAILWIND"
        className="text-[10px] tracking-[0.2em]"
        style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.15)' }}
      />
    </footer>
  );
}
