import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@&%!$?';

function useClock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      setT(`${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')} ${['SUN','MON','TUE','WED','THU','FRI','SAT'][d.getDay()]}`);
    };
    fmt();
    const id = setInterval(fmt, 10000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/* ── Per-letter scramble component ──────────────────────────────── */
function ScrambleLetter({ char, outline = false }: { char: string; outline?: boolean }) {
  const [display, setDisplay] = useState(char);
  const [active, setActive] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearAll = () => timers.current.forEach(clearTimeout);

  const scramble = () => {
    clearAll();
    timers.current = [];
    setActive(true);
    const STEPS = 7;
    const STEP_MS = 38;
    for (let i = 0; i < STEPS; i++) {
      timers.current.push(
        setTimeout(() => setDisplay(CHARS[Math.floor(Math.random() * CHARS.length)]), i * STEP_MS)
      );
    }
    timers.current.push(setTimeout(() => setDisplay(char), STEPS * STEP_MS));
  };

  const reset = () => {
    clearAll();
    setActive(false);
    setDisplay(char);
  };

  useEffect(() => () => clearAll(), []);

  return (
    <span
      onMouseEnter={scramble}
      onMouseLeave={reset}
      style={{
        display: 'inline-block',
        cursor: 'crosshair',
        color: outline ? 'transparent' : active ? '#ff2828' : '#ffffff',
        WebkitTextStroke: outline
          ? `1.5px ${active ? '#ff2828' : 'rgba(255,255,255,0.22)'}`
          : 'none',
        transform: active ? 'translateY(-6px) skewX(-2deg)' : 'translateY(0) skewX(0)',
        textShadow: active && !outline ? '0 0 40px rgba(255,40,40,0.55), 2px 0 0 rgba(255,40,40,0.3)' : 'none',
        filter: active && outline ? 'drop-shadow(0 0 8px rgba(255,40,40,0.4))' : 'none',
        transition: 'color 0.04s, transform 0.08s ease-out, text-shadow 0.08s, -webkit-text-stroke-color 0.04s, filter 0.08s',
        willChange: 'transform',
      }}
    >
      {display}
    </span>
  );
}

function ScrambleName({ text, outline = false }: { text: string; outline?: boolean }) {
  return (
    <h1
      className="leading-[0.88] uppercase select-none"
      style={{ fontFamily: 'Anton, sans-serif', fontSize: 'clamp(72px, 15vw, 220px)' }}
    >
      {text.split('').map((char, i) => (
        <ScrambleLetter key={i} char={char} outline={outline} />
      ))}
    </h1>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const time = useClock();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen bg-black overflow-hidden flex flex-col"
      style={{ position: 'relative' }}
    >
      {/* Film grain */}
      <div className="fixed inset-0 pointer-events-none z-10 opacity-[0.038]" style={{ backgroundImage: GRAIN_SVG, backgroundSize: '180px 180px' }} />

      {/* Halftone dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.55) 1px, transparent 1px)', backgroundSize: '28px 28px', opacity: 0.055 }} />

      {/* Atmospheric glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 55%, rgba(60,30,180,0.12) 0%, transparent 70%)' }} />

      {/* Red vertical accent */}
      <motion.div
        className="absolute left-10 top-0 w-px"
        style={{ background: '#ff2828', height: '38%', transformOrigin: 'top' }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.3, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Top-left clock */}
      <motion.div className="absolute top-20 left-6 md:left-10 flex flex-col gap-1.5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
        <span className="text-white/30 text-[10px] tracking-[0.18em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{time}</span>
        <span className="text-white/20 text-[10px] tracking-[0.18em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>UDAIPUR, IN</span>
      </motion.div>

      {/* Top-right tagline */}
      <motion.div className="absolute top-20 right-6 md:right-10 text-right flex flex-col gap-1.5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
        <span className="text-white/30 text-[10px] tracking-[0.18em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>BUILDING STUFF</span>
        <span className="text-white/20 text-[10px] tracking-[0.18em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>IS AWESOME.</span>
      </motion.div>

      {/* Parallax content */}
      <motion.div style={{ y, opacity }} className="flex-1 flex flex-col justify-end px-6 md:px-12 pb-20 pt-36">
        {/* Available pill */}
        <motion.div className="flex items-center gap-2.5 mb-12" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.35 }}>
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-white/45 text-[10px] tracking-[0.25em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>AVAILABLE FOR INTERNSHIPS & WORK</span>
        </motion.div>

        {/* Giant name — scramble on hover */}
        <motion.div initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>
          <ScrambleName text="KALPESH" />
          <ScrambleName text="PALIWAL" outline />
        </motion.div>

        {/* Tagline + CTA */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-12"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-sm">
            <p className="text-white/35 text-[10px] tracking-[0.22em] mb-3 uppercase" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              Full-Stack · B.E. CSE · Class of 2027
            </p>
            <p className="text-white/60 text-base leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              Turning complex problems into scalable, real-world web solutions.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              onClick={() => scrollTo('work')}
              className="group flex items-center gap-3 bg-white text-black text-sm font-semibold px-7 py-3.5 transition-all duration-200 hover:bg-[#ff2828] hover:text-white"
              style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.08em' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              VIEW WORK
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              onClick={() => scrollTo('contact')}
              className="text-white/65 hover:text-white text-sm px-7 py-3.5 border border-white/15 hover:border-[#ff2828] hover:text-[#ff2828] transition-all duration-200"
              style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.08em' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              CONTACT
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom strip */}
      <motion.div
        className="border-t px-6 md:px-12 py-4 flex items-center justify-between"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="flex items-center gap-1.5 text-white/25 text-[10px] tracking-[0.18em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
          <MapPin className="w-3 h-3" />
          UDAIPUR, INDIA
        </div>
        <div className="text-white/15 text-[10px] tracking-[0.18em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>©2026</div>
        <div className="text-white/25 text-[10px] tracking-[0.18em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>SCROLL ↓</div>
      </motion.div>
    </section>
  );
}
