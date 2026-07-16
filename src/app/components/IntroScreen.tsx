import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import boyImage from '../../imports/boy.png';

/* ── Boot log lines ────────────────────────────────────────────── */
const BOOT: Array<{ text: string; color?: string; bold?: boolean; delay: number }> = [
  { text: 'PORTFOLIO-OS  v2.0.26  [ UEFI BOOT ]  BUILD 2026.07.16', color: '#e4e4e7', bold: true, delay: 0 },
  { text: '', delay: 60 },
  { text: 'Copyright (C) 2026 Kalpesh Paliwal. All rights reserved.', color: 'rgba(255,255,255,0.3)', delay: 110 },
  { text: 'MERN Developer  ·  BTech CS  ·  Rajasthan, IN  ·  Class of 2026', color: 'rgba(255,255,255,0.22)', delay: 175 },
  { text: '', delay: 255 },
  { text: '[  OK  ] Initializing core modules', color: '#4ade80', delay: 330 },
  { text: '[  OK  ] Loading project database .............. 4 entries', color: '#4ade80', delay: 510 },
  { text: '[  OK  ] Compiling TypeScript .................. 0 errors', color: '#4ade80', delay: 690 },
  { text: '[  OK  ] Mounting React 18 engine', color: '#4ade80', delay: 860 },
  { text: '[  OK  ] Establishing MongoDB connection', color: '#4ade80', delay: 1030 },
  { text: '[  OK  ] Loading design tokens — #000000  #ffffff  #ff2828', color: '#4ade80', delay: 1200 },
  { text: '[  OK  ] Starting MERN stack services', color: '#4ade80', delay: 1370 },
  { text: '', delay: 1490 },
  { text: 'Reached target:  network.target', color: 'rgba(255,255,255,0.2)', delay: 1560 },
  { text: 'Reached target:  multi-user.target', color: 'rgba(255,255,255,0.2)', delay: 1620 },
  { text: 'Reached target:  graphical.target', color: 'rgba(255,255,255,0.2)', delay: 1680 },
  { text: '', delay: 1760 },
  { text: '──────────────────────────────────────────────────────────────────', color: 'rgba(255,255,255,0.06)', delay: 1820 },
  { text: '', delay: 1870 },
  { text: '  PORTFOLIO READY.  All systems nominal.', color: '#ffffff', bold: true, delay: 1950 },
  { text: '  Welcome, visitor. You are now entering Kalpesh Paliwal\'s world.', color: 'rgba(255,255,255,0.4)', delay: 2080 },
  { text: '', delay: 2160 },
];

const AUTO_ENTER_MS = 5000;

export function IntroScreen({ onEnter }: { onEnter: () => void }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showEnter, setShowEnter] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* reveal lines */
  useEffect(() => {
    BOOT.forEach((line, i) => {
      const t = setTimeout(() => setVisibleCount(v => Math.max(v, i + 1)), line.delay);
      timers.current.push(t);
    });
    const last = BOOT[BOOT.length - 1].delay + 120;
    const showT = setTimeout(() => setShowEnter(true), last);
    timers.current.push(showT);
    return () => timers.current.forEach(clearTimeout);
  }, []);

  /* progress bar */
  useEffect(() => {
    const start = Date.now();
    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min((elapsed / AUTO_ENTER_MS) * 100, 100);
      setProgress(p);
      if (p >= 100) {
        clearInterval(progressRef.current!);
        handleEnter();
      }
    }, 60);
    return () => { if (progressRef.current) clearInterval(progressRef.current); };
  }, []);

  /* cursor blink */
  useEffect(() => {
    const id = setInterval(() => setShowCursor(v => !v), 530);
    return () => clearInterval(id);
  }, []);

  const handleEnter = () => {
    if (exiting) return;
    if (progressRef.current) clearInterval(progressRef.current);
    setExiting(true);
    setTimeout(onEnter, 550);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      style={{ background: '#000000' }}
      exit={{ scaleY: 0, opacity: 0, filter: 'brightness(2)' }}
      transition={{ duration: 0.45, ease: [0.4, 0, 1, 1] }}
    >
      {/* CRT scanlines */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 3px)',
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 50%, rgba(0,0,0,0.7) 100%)',
        }}
      />

      {/* Screen flicker on exit */}
      <AnimatePresence>
        {exiting && (
          <motion.div
            className="absolute inset-0 bg-white z-50 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.9, 0, 0.6, 0, 0.3, 0] }}
            transition={{ duration: 0.45, times: [0, 0.1, 0.2, 0.3, 0.5, 0.7, 1] }}
          />
        )}
      </AnimatePresence>

      {/* Terminal container */}
      <div
        className="relative z-20 w-full max-w-4xl mx-auto px-6 md:px-12"
        style={{ maxHeight: '90vh', overflow: 'hidden' }}
      >
        {/* Terminal header bar */}
        <div
          className="flex items-center gap-3 px-4 py-2.5 mb-0 border-b"
          style={{
            background: '#0d0d0d',
            border: '1px solid rgba(74,222,128,0.15)',
            borderBottom: 'none',
          }}
        >
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
            <span className="w-3 h-3 rounded-full" style={{ background: '#febc2e' }} />
            <span className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
          </div>
          <span
            className="flex-1 text-center text-[11px] tracking-widest"
            style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(74,222,128,0.4)' }}
          >
            bash — kalpesh@portfolio-os
          </span>
        </div>

        {/* Terminal body */}
        <div
          className="p-6 overflow-y-auto"
          style={{
            background: '#060608',
            border: '1px solid rgba(74,222,128,0.15)',
            minHeight: '420px',
            maxHeight: '65vh',
            boxShadow: '0 0 60px rgba(74,222,128,0.04), inset 0 0 40px rgba(0,0,0,0.4)',
          }}
        >
          {BOOT.slice(0, visibleCount).map((line, i) => (
            <div
              key={i}
              className="text-[12px] md:text-[13px] leading-[1.8]"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                color: line.color ?? 'rgba(255,255,255,0.4)',
                fontWeight: line.bold ? 600 : 400,
                textShadow: line.color === '#4ade80' ? '0 0 8px rgba(74,222,128,0.4)' : line.bold ? '0 0 10px rgba(255,255,255,0.25)' : 'none',
                whiteSpace: 'pre',
              }}
            >
              {line.text || ' '}
            </div>
          ))}

          {/* Blinking cursor */}
          {!showEnter && (
            <span
              className="inline-block w-2 h-[13px] align-middle"
              style={{
                background: '#4ade80',
                opacity: showCursor ? 1 : 0,
                boxShadow: '0 0 6px rgba(74,222,128,0.6)',
                transition: 'opacity 0s',
              }}
            />
          )}

          {/* Enter prompt */}
          <AnimatePresence>
            {showEnter && (
              <motion.div
                className="mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <span
                  className="text-[12px] md:text-[13px] leading-[1.8]"
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    color: 'rgba(255,255,255,0.25)',
                  }}
                >
                  {'  '}visitor@portfolio-os:~${' '}
                </span>
                <motion.span
                  className="inline-block w-2 h-[13px] align-middle"
                  style={{ background: '#4ade80', boxShadow: '0 0 6px rgba(74,222,128,0.6)' }}
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.55, repeat: Infinity }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom bar: progress + button */}
        <div
          className="flex items-center gap-4 px-4 py-3 border-t"
          style={{
            background: '#0a0a0c',
            border: '1px solid rgba(74,222,128,0.15)',
            borderTop: '1px solid rgba(74,222,128,0.08)',
          }}
        >
          {/* Auto progress */}
          <div className="flex-1 flex items-center gap-3">
            <span
              className="text-[10px] tracking-widest shrink-0"
              style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.2)' }}
            >
              AUTO-ENTERING
            </span>
            <div className="flex-1 h-0.5 bg-white/5 overflow-hidden">
              <motion.div
                className="h-full"
                style={{
                  background: '#4ade80',
                  width: `${progress}%`,
                  boxShadow: '0 0 8px rgba(74,222,128,0.6)',
                  transition: 'width 60ms linear',
                }}
              />
            </div>
            <span
              className="text-[10px] shrink-0 tabular-nums"
              style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(74,222,128,0.5)' }}
            >
              {Math.round(progress)}%
            </span>
          </div>

          {/* Enter button wrapper to position the boy character */}
          <div className="relative shrink-0 flex items-center justify-end">
            {/* The Boy Character */}
            <motion.div
              className="absolute pointer-events-none select-none z-30 flex flex-col items-center"
              style={{
                bottom: 'calc(100% - 6px)',
                right: '24px', // aligned towards the button
              }}
              initial={{ opacity: 0, scale: 0.3, y: 30 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                y: [0, -3, 0]
              }}
              transition={{
                opacity: { duration: 0.5, ease: 'easeOut' },
                scale: { duration: 0.5, ease: 'easeOut' },
                y: {
                  repeat: Infinity,
                  duration: 3,
                  ease: 'easeInOut'
                }
              }}
            >
              {/* Speech bubble */}
              <motion.div
                className="px-2.5 py-1 rounded-lg text-[10px] font-bold text-[#060608] bg-[#4ade80] mb-2 relative whitespace-nowrap"
                style={{ 
                  fontFamily: 'JetBrains Mono, monospace',
                  boxShadow: '0 0 10px rgba(74,222,128,0.4)',
                }}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
              >
                Hi! 👋
                {/* Arrow */}
                <div 
                  className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-[#4ade80]" 
                />
              </motion.div>

              {/* Boy cutout avatar */}
              <div className="relative w-16 h-16 flex items-center justify-center overflow-visible">
                {/* Radial Glow behind the boy (blueish, similar to the original image) */}
                <div 
                  className="absolute inset-0 rounded-full blur-[8px] -z-10" 
                  style={{
                    background: 'radial-gradient(circle, rgba(59,130,246,0.5) 0%, rgba(59,130,246,0) 70%)',
                    transform: 'scale(1.4)',
                  }}
                />
                
                {/* Image */}
                <img
                  src={boyImage}
                  alt="Hi Boy"
                  className="w-full h-full object-contain"
                  style={{
                    filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3)) drop-shadow(0 0 10px rgba(59,130,246,0.3))',
                  }}
                />
              </div>
            </motion.div>

            {/* Enter button */}
            <motion.button
              onClick={handleEnter}
              className="shrink-0 px-5 py-1.5 text-[11px] tracking-[0.2em] font-semibold transition-all relative z-10"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                background: 'rgba(74,222,128,0.1)',
                border: '1px solid rgba(74,222,128,0.35)',
                color: '#4ade80',
                textShadow: '0 0 8px rgba(74,222,128,0.4)',
              }}
              whileHover={{
                background: 'rgba(74,222,128,0.18)',
                borderColor: 'rgba(74,222,128,0.65)',
                boxShadow: '0 0 20px rgba(74,222,128,0.2)',
              }}
              whileTap={{ scale: 0.96 }}
            >
              ▶ ENTER PORTFOLIO
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
