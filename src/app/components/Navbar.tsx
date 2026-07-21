import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@&%';

/* ── Scramble a short word on hover ─────────────────────────────── */
function ScrambleText({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const [display, setDisplay] = useState(text);
  const [active, setActive] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = () => timers.current.forEach(clearTimeout);

  const scramble = () => {
    clear();
    timers.current = [];
    setActive(true);
    const STEPS = 6, MS = 35;
    for (let i = 0; i < STEPS; i++) {
      timers.current.push(setTimeout(() => {
        setDisplay(
          text.split('').map(c => c === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)]).join('')
        );
      }, i * MS));
    }
    timers.current.push(setTimeout(() => setDisplay(text), STEPS * MS));
  };

  const reset = () => { clear(); setActive(false); setDisplay(text); };
  useEffect(() => () => clear(), []);

  return (
    <span
      onMouseEnter={scramble}
      onMouseLeave={reset}
      className={className}
      style={{
        cursor: 'crosshair',
        color: active ? '#ff2828' : undefined,
        textShadow: active ? '0 0 20px rgba(255,40,40,0.5)' : 'none',
        transition: 'color 0.05s, text-shadow 0.1s',
        ...style,
      }}
    >
      {display}
    </span>
  );
}

/* ── Nav link with sliding red underline + scramble ─────────────── */
function NavLink({ label, id, onClick }: { label: string; id: string; onClick: (id: string) => void }) {
  const [hov, setHov] = useState(false);
  const [display, setDisplay] = useState(label);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = () => timers.current.forEach(clearTimeout);

  const enter = () => {
    setHov(true);
    clear();
    timers.current = [];
    const STEPS = 5, MS = 40;
    for (let i = 0; i < STEPS; i++) {
      timers.current.push(setTimeout(() => {
        setDisplay(label.split('').map(c => CHARS[Math.floor(Math.random() * CHARS.length)]).join(''));
      }, i * MS));
    }
    timers.current.push(setTimeout(() => setDisplay(label), STEPS * MS));
  };

  const leave = () => { setHov(false); clear(); setDisplay(label); };
  useEffect(() => () => clear(), []);

  return (
    <button
      onClick={() => onClick(id)}
      onMouseEnter={enter}
      onMouseLeave={leave}
      className="group relative text-[10px] tracking-[0.2em] transition-colors duration-150"
      style={{
        fontFamily: 'JetBrains Mono, monospace',
        color: hov ? '#ff2828' : 'rgba(255,255,255,0.45)',
        cursor: 'crosshair',
        textShadow: hov ? '0 0 16px rgba(255,40,40,0.45)' : 'none',
        transition: 'color 0.04s, text-shadow 0.1s',
      }}
    >
      {display}
      {/* underline draws in */}
      <span
        className="absolute -bottom-0.5 left-0 h-px transition-all duration-300"
        style={{
          background: '#ff2828',
          width: hov ? '100%' : '0%',
          boxShadow: hov ? '0 0 8px rgba(255,40,40,0.6)' : 'none',
        }}
      />
    </button>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(0,0,0,0.92)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* KP logo — scrambles on hover */}
      <ScrambleText
        text="KP"
        className="text-white text-2xl tracking-widest select-none"
        style={{ fontFamily: 'Anton, sans-serif' }}
      />

      <div className="flex items-center gap-4 sm:gap-6 md:gap-10">
        {[
          { label: 'WORK', id: 'work' },
          { label: 'JOURNEY', id: 'journey' },
          { label: 'CONTACT', id: 'contact' },
        ].map(({ label, id }) => (
          <NavLink key={label} label={label} id={id} onClick={scrollTo} />
        ))}
      </div>
    </motion.nav>
  );
}
