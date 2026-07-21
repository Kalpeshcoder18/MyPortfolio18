import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Github, ExternalLink, Play, X, Circle,
  Minus, Square, ChevronRight, Folder, FileCode, Copy, Check,
} from 'lucide-react';

/* ── Palette ─────────────────────────────────────────────────── */
const C = {
  kw: '#c792ea', prop: '#82aaff', str: '#c3e88d',
  num: '#f78c6c', comment: '#546e7a', punct: '#89ddff',
  live: '#4ade80', white: '#e4e4e7',
};

/* ── Data ────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    id: '01', file: 'wellnexus.ts', name: 'WellNexus',
    type: 'Full-Stack Wellness Platform', year: 2025, status: 'live',
    buildTime: '0.45s',
    description: 'AI-powered wellness platform integrating nutrition tracking, workout planning, mental well-being, and AI-based therapy chat.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Gemini AI'],
    impact: 'Built secure JWT auth, RBAC APIs and responsive UI',
    github: 'https://github.com/Kalpeshcoder18/WellNexus',
    live: '#',
    highlights: ['JWT authentication & Role-Based Access Control', 'Gemini AI integration & gamification features', 'Real-time user streak challenges & leaderboards'],
  },
  {
    id: '02', file: 'wanderlust.ts', name: 'WanderLust',
    type: 'Accommodation Rental Platform', year: 2025, status: 'live',
    buildTime: '0.52s',
    description: 'Online accommodation rental and booking platform using MVC architecture with RESTful APIs, reviews, and secure checkout.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Mapbox API', 'EJS'],
    impact: 'Mapbox location integration and Gemini AI chatbot',
    github: 'https://github.com/Kalpeshcoder18/Airbnb',
    live: '#',
    highlights: ['Gemini-powered chatbot for property queries', 'Mapbox-based dynamic location listing', 'Complete user review & booking workflow'],
  },
  {
    id: '03', file: 'algovision.ts', name: 'AlgoVision',
    type: 'AI DSA Visualizer', year: 2025, status: 'live',
    buildTime: '0.38s',
    description: 'Interactive DSA visualization platform analyzing, debugging, and animating algorithms step-by-step with AI code analysis.',
    stack: ['React.js', 'Vite', 'Groq AI API', 'TypeScript', 'CSS'],
    impact: 'Analyzes time/space complexity with Groq AI API',
    github: 'https://github.com/Kalpeshcoder18/AlgoVision',
    live: '#',
    highlights: ['AI-powered code error detection & explanation', 'Interactive visualizers for trees, graphs, arrays', 'Step-by-step execution playback & run history'],
  },
];

type Project = typeof PROJECTS[0];

/* ── Build code lines ────────────────────────────────────────── */
type Span = { t: string; c: string };
type Line = Span[];

function buildLines(p: Project): Line[] {
  const varName = p.name.toLowerCase().replace(/[\s-]+/g, '_');
  const lines: Line[] = [];
  const push = (...s: Span[]) => lines.push(s);
  const blank = () => lines.push([{ t: '', c: '' }]);

  push({ t: 'import', c: C.kw }, { t: ' type ', c: C.white }, { t: '{ Project }', c: C.punct }, { t: " from ", c: C.white }, { t: "'@/types'", c: C.str }, { t: ';', c: C.punct });
  blank();
  push({ t: `// ${p.id} ─── ${p.type} · ${p.year}`, c: C.comment });
  blank();
  push({ t: 'const ', c: C.kw }, { t: varName, c: C.prop }, { t: ': ', c: C.punct }, { t: 'Project', c: C.kw }, { t: ' = {', c: C.punct });
  push({ t: '  name', c: C.prop }, { t: ': ', c: C.punct }, { t: `"${p.name}"`, c: C.str }, { t: ',', c: C.punct });
  push({ t: '  status', c: C.prop }, { t: ': ', c: C.punct }, { t: `"${p.status}"`, c: C.live }, { t: ',  ', c: C.punct }, { t: '// ● LIVE', c: C.comment });
  push({ t: '  impact', c: C.prop }, { t: ': ', c: C.punct }, { t: `"${p.impact}"`, c: C.str }, { t: ',', c: C.punct });
  blank();
  const mid = p.description.indexOf(' ', Math.floor(p.description.length / 2));
  push({ t: `  /* ${p.description.slice(0, mid)}`, c: C.comment });
  push({ t: `     ${p.description.slice(mid + 1)} */`, c: C.comment });
  blank();
  push({ t: '  stack', c: C.prop }, { t: ': [', c: C.punct });
  p.stack.forEach((s, i) => push({ t: `    "${s}"`, c: C.str }, { t: i < p.stack.length - 1 ? ',' : '', c: C.punct }));
  push({ t: '  ],', c: C.punct });
  blank();
  push({ t: '  highlights', c: C.prop }, { t: ': [', c: C.punct });
  p.highlights.forEach((h, i) => push({ t: `    "${h}"`, c: C.str }, { t: i < p.highlights.length - 1 ? ',' : '', c: C.punct }));
  push({ t: '  ],', c: C.punct });
  blank();
  push({ t: '  github', c: C.prop }, { t: ': ', c: C.punct }, { t: `"${p.github}"`, c: C.str }, { t: ',', c: C.punct });
  push({ t: '};', c: C.punct });
  blank();
  push({ t: 'export default ', c: C.kw }, { t: varName, c: C.prop }, { t: ';', c: C.punct });
  return lines;
}

/* ── Build terminal output lines for a project ───────────────── */
type OutputLine = { text: string; color?: string; bold?: boolean; indent?: number };

function buildOutput(p: Project, buildTime: string): OutputLine[] {
  const HR = '─'.repeat(52);
  return [
    { text: `$ ts-node ${p.file}`, color: C.white },
    { text: `▶  Compiling TypeScript...`, color: C.num },
    { text: `▶  Resolving dependencies...`, color: C.num },
    { text: `✓  Build complete in ${buildTime}`, color: C.live },
    { text: '' },
    { text: HR, color: 'rgba(255,255,255,0.08)' },
    { text: '' },
    { text: `  PROJECT    ${p.name}`, color: C.white, bold: true },
    { text: `  TYPE       ${p.type}`, color: 'rgba(255,255,255,0.55)' },
    { text: `  YEAR       ${p.year}`, color: 'rgba(255,255,255,0.55)' },
    { text: `  STATUS     ● ${p.status.toUpperCase()}`, color: C.live },
    { text: `  IMPACT     ${p.impact}`, color: C.str },
    { text: '' },
    { text: `  STACK      ${p.stack.slice(0, 3).join(' · ')}`, color: C.prop },
    { text: `             ${p.stack.slice(3).join(' · ')}`, color: C.prop },
    { text: '' },
    ...p.highlights.map(h => ({ text: `  ✓  ${h}`, color: 'rgba(255,255,255,0.6)' })),
    { text: '' },
    { text: HR, color: 'rgba(255,255,255,0.08)' },
    { text: '' },
    { text: `  Process exited with code 0`, color: 'rgba(255,255,255,0.25)' },
  ];
}

/* ── Terminal Run Modal ──────────────────────────────────────── */
const STEP_DELAYS = [80, 360, 680, 1020, 1280, 1360, 1420, 1520, 1600, 1680, 1740, 1800, 1880, 1960, 2020, 2100, 2160, 2220, 2280, 2360, 2440, 2520, 2600, 2660];

function RunModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const outputLines = buildOutput(project, project.buildTime);
  const totalLines = outputLines.length;
  const done = visibleCount >= totalLines;
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    setVisibleCount(0);
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
    outputLines.forEach((_, i) => {
      const delay = i < STEP_DELAYS.length ? STEP_DELAYS[i] : 2660 + (i - STEP_DELAYS.length) * 60;
      const t = setTimeout(() => setVisibleCount(v => Math.max(v, i + 1)), delay);
      timeouts.current.push(t);
    });
    return () => timeouts.current.forEach(clearTimeout);
  }, [project]);

  const copyLink = () => {
    navigator.clipboard.writeText(project.github);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[9990] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,8,0.88)', backdropFilter: 'blur(6px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        className="w-full max-w-2xl overflow-hidden"
        style={{
          background: '#080810',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 0 0 1px rgba(74,222,128,0.12), 0 40px 120px rgba(0,0,0,0.9), 0 0 80px rgba(74,222,128,0.06)',
        }}
        initial={{ scale: 0.88, y: 32, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 20, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Modal title bar */}
        <div
          className="flex items-center gap-3 px-4 py-3 border-b"
          style={{ background: '#050508', borderColor: 'rgba(255,255,255,0.07)' }}
        >
          <div className="flex gap-1.5">
            <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 opacity-80 hover:opacity-100 transition-opacity" />
            <span className="w-3 h-3 rounded-full bg-yellow-500 opacity-80" />
            <span className="w-3 h-3 rounded-full bg-green-500 opacity-80" />
          </div>

          <div className="flex items-center gap-2 flex-1 justify-center">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: done ? '#4ade80' : '#f78c6c' }} />
            <span className="text-[11px] tracking-widest" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.3)' }}>
              TERMINAL — {project.file}
            </span>
          </div>

          <button onClick={onClose} className="text-white/20 hover:text-white/60 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal output */}
        <div className="px-5 py-5 overflow-y-auto" style={{ maxHeight: '360px', minHeight: '260px' }}>
          {outputLines.slice(0, visibleCount).map((line, i) => (
            <motion.div
              key={i}
              className="leading-[1.75] text-[12px] md:text-[13px]"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                color: line.color ?? 'rgba(255,255,255,0.4)',
                fontWeight: line.bold ? 600 : 400,
                whiteSpace: 'pre-wrap',
              }}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.14 }}
            >
              {line.text || ' '}
            </motion.div>
          ))}

          {/* Blinking cursor while running */}
          {!done && (
            <motion.span
              className="inline-block w-2 h-3.5 align-middle"
              style={{ background: '#4ade80' }}
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.55, repeat: Infinity }}
            />
          )}
        </div>

        {/* Action buttons — appear after output is done */}
        <AnimatePresence>
          {done && (
            <motion.div
              className="px-5 pb-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Divider with label */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
                <span className="text-[9px] tracking-[0.25em]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.2)' }}>
                  ACTIONS
                </span>
                <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* GitHub — primary */}
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-1 flex flex-col items-center justify-center gap-2 py-4 border transition-all group"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    borderColor: 'rgba(255,255,255,0.1)',
                  }}
                  whileHover={{
                    background: 'rgba(255,255,255,0.07)',
                    borderColor: 'rgba(255,255,255,0.25)',
                    scale: 1.02,
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Github className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                  <span className="text-[10px] tracking-[0.15em]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.4)' }}>
                    GITHUB
                  </span>
                </motion.a>

                {/* Live Demo — accent */}
                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-1 flex flex-col items-center justify-center gap-2 py-4 border transition-all group"
                  style={{
                    background: 'rgba(74,222,128,0.06)',
                    borderColor: 'rgba(74,222,128,0.25)',
                  }}
                  whileHover={{
                    background: 'rgba(74,222,128,0.12)',
                    borderColor: 'rgba(74,222,128,0.5)',
                    scale: 1.02,
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  <ExternalLink className="w-5 h-5 transition-colors" style={{ color: '#4ade80' }} />
                  <span className="text-[10px] tracking-[0.15em]" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#4ade80' }}>
                    LIVE DEMO
                  </span>
                </motion.a>

                {/* Copy link */}
                <motion.button
                  onClick={copyLink}
                  className="col-span-1 flex flex-col items-center justify-center gap-2 py-4 border transition-all group"
                  style={{
                    background: copied ? 'rgba(74,222,128,0.06)' : 'rgba(255,255,255,0.03)',
                    borderColor: copied ? 'rgba(74,222,128,0.3)' : 'rgba(255,255,255,0.1)',
                  }}
                  whileHover={{ background: 'rgba(255,255,255,0.06)', scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <AnimatePresence mode="wait">
                    {copied
                      ? <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Check className="w-5 h-5" style={{ color: '#4ade80' }} /></motion.div>
                      : <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}><Copy className="w-5 h-5 text-white/40 group-hover:text-white/70 transition-colors" /></motion.div>
                    }
                  </AnimatePresence>
                  <span className="text-[10px] tracking-[0.15em]" style={{ fontFamily: 'JetBrains Mono, monospace', color: copied ? '#4ade80' : 'rgba(255,255,255,0.35)' }}>
                    {copied ? 'COPIED!' : 'COPY LINK'}
                  </span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

/* ── Glitch flash hook ───────────────────────────────────────── */
function useGlitch() {
  const [glitching, setGlitching] = useState(false);
  const trigger = () => { setGlitching(true); setTimeout(() => setGlitching(false), 350); };
  return { glitching, trigger };
}

/* ── Main Projects component ─────────────────────────────────── */
export function Projects() {
  const [active, setActive] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);
  const [runOpen, setRunOpen] = useState(false);
  const [runState, setRunState] = useState<'idle' | 'running'>('idle');
  const { glitching, trigger } = useGlitch();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const project = PROJECTS[active];
  const lines = buildLines(project);

  useEffect(() => {
    setVisibleLines(0);
    if (timerRef.current) clearInterval(timerRef.current);
    let i = 0;
    timerRef.current = setInterval(() => {
      i++;
      setVisibleLines(i);
      if (i >= lines.length && timerRef.current) clearInterval(timerRef.current);
    }, 38);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [active]);

  const handleSelect = (idx: number) => {
    if (idx === active) return;
    trigger();
    setRunState('idle');
    setTimeout(() => setActive(idx), 120);
  };

  const handleRun = () => {
    setRunState('running');
    setRunOpen(true);
  };

  return (
    <section id="work" className="bg-black px-4 md:px-12 py-24">
      <style>{`
        @keyframes glitch-rgb {
          0%   { clip-path:inset(0 0 100% 0); transform:translate(0); }
          10%  { clip-path:inset(20% 0 60% 0); transform:translate(-3px,1px); filter:hue-rotate(120deg); }
          20%  { clip-path:inset(60% 0 20% 0); transform:translate(3px,-1px); filter:hue-rotate(-90deg); }
          30%  { clip-path:inset(0 0 0 0); transform:translate(0); filter:none; }
          100% { clip-path:inset(0 0 0 0); }
        }
        @keyframes scanline {
          0%   { transform:translateY(-100%); }
          100% { transform:translateY(100vh); }
        }
        .glitch-layer { animation: glitch-rgb 0.35s steps(1) forwards; }
        .scan { animation: scanline 5s linear infinite; }
      `}</style>

      {/* Section label */}
      <motion.div className="flex items-center gap-4 mb-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <span className="text-white/25 text-[10px] tracking-[0.25em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>01 — SELECTED WORK</span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
        <span className="text-white/20 text-[10px] tracking-[0.15em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{PROJECTS.length} PROJECTS</span>
      </motion.div>

      {/* IDE Window */}
      <motion.div
        className="w-full overflow-hidden border"
        style={{ borderColor: 'rgba(255,255,255,0.08)', background: '#0d0d14' }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Title bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ background: '#0a0a10', borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="flex gap-1.5">
            <Circle className="w-3 h-3 fill-red-500 text-red-500 opacity-80" />
            <Circle className="w-3 h-3 fill-yellow-500 text-yellow-500 opacity-80" />
            <Circle className="w-3 h-3 fill-green-500 text-green-500 opacity-80" />
          </div>
          <span className="flex-1 text-center text-[11px] tracking-widest" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.22)' }}>
            KP-PORTFOLIO — VS DARK+
          </span>
          <Minus className="w-3 h-3 opacity-20" />
          <Square className="w-3 h-3 opacity-20" />
        </div>

        {/* Tab bar + RUN button */}
        <div className="flex items-stretch border-b" style={{ borderColor: 'rgba(255,255,255,0.06)', background: '#09090f' }}>
          {/* Tabs */}
          <div className="flex overflow-x-auto flex-1">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => handleSelect(i)}
                className="flex items-center gap-2 px-4 py-2.5 text-[11px] whitespace-nowrap border-r transition-all duration-200 shrink-0"
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  borderColor: 'rgba(255,255,255,0.06)',
                  background: i === active ? '#0d0d14' : 'transparent',
                  color: i === active ? '#c3e88d' : 'rgba(255,255,255,0.3)',
                  borderBottom: i === active ? '1px solid #c3e88d' : '1px solid transparent',
                }}
              >
                <FileCode className="w-3 h-3" />
                {p.file}
              </button>
            ))}
          </div>

          {/* ── RUN BUTTON ── */}
          <div className="flex items-center px-3 border-l shrink-0" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <motion.button
              onClick={handleRun}
              className="flex items-center gap-2 px-4 py-1.5 text-[11px] font-semibold tracking-widest transition-all"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                background: runState === 'running' ? 'rgba(74,222,128,0.15)' : 'rgba(74,222,128,0.1)',
                border: '1px solid rgba(74,222,128,0.3)',
                color: '#4ade80',
              }}
              whileHover={{
                background: 'rgba(74,222,128,0.2)',
                borderColor: 'rgba(74,222,128,0.6)',
                boxShadow: '0 0 18px rgba(74,222,128,0.2)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="w-3 h-3 fill-current" />
              RUN
            </motion.button>
          </div>
        </div>

        {/* Body: sidebar + code */}
        <div className="flex" style={{ minHeight: '480px' }}>
          {/* Sidebar */}
          <div className="w-44 shrink-0 border-r hidden md:flex flex-col" style={{ borderColor: 'rgba(255,255,255,0.05)', background: '#09090f' }}>
            <div className="px-3 py-2 flex items-center gap-1.5">
              <ChevronRight className="w-3 h-3" style={{ color: 'rgba(255,255,255,0.25)' }} />
              <span className="text-[10px] tracking-[0.15em] uppercase" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.25)' }}>Explorer</span>
            </div>
            <div className="px-3 py-1 flex items-center gap-1.5">
              <Folder className="w-3 h-3" style={{ color: '#82aaff' }} />
              <span className="text-[11px]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.3)' }}>src/projects/</span>
            </div>
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => handleSelect(i)}
                className="flex items-center gap-2 pl-6 pr-3 py-1.5 text-left w-full transition-colors"
                style={{
                  background: i === active ? 'rgba(130,170,255,0.07)' : 'transparent',
                  borderLeft: i === active ? '1px solid #82aaff' : '1px solid transparent',
                }}
              >
                <FileCode className="w-3 h-3 shrink-0" style={{ color: i === active ? '#c3e88d' : 'rgba(255,255,255,0.2)' }} />
                <span className="text-[10px] truncate" style={{ fontFamily: 'JetBrains Mono, monospace', color: i === active ? '#e4e4e7' : 'rgba(255,255,255,0.32)' }}>
                  {p.file}
                </span>
              </button>
            ))}
            {/* Sidebar bottom links */}
            <div className="mt-auto px-3 py-4 border-t flex flex-col gap-2" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[10px] hover:text-white transition-colors"
                style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.3)' }}>
                <Github className="w-3 h-3" /> GITHUB
              </a>
              <button onClick={handleRun}
                className="flex items-center gap-1.5 text-[10px] transition-colors text-left"
                style={{ fontFamily: 'JetBrains Mono, monospace', color: '#4ade80' }}>
                <Play className="w-3 h-3 fill-current" /> RUN FILE
              </button>
            </div>
          </div>

          {/* Code area */}
          <div className="flex-1 relative overflow-hidden">
            <div className="scan absolute left-0 right-0 h-16 pointer-events-none z-10"
              style={{ background: 'linear-gradient(to bottom, transparent, rgba(130,170,255,0.025), transparent)' }} />
            {glitching && (
              <div className="glitch-layer absolute inset-0 pointer-events-none z-20"
                style={{ background: 'rgba(130,170,255,0.07)', mixBlendMode: 'screen' }} />
            )}
            <div className="flex overflow-auto" style={{ maxHeight: '520px' }}>
              {/* Line numbers */}
              <div className="select-none shrink-0 pt-5 pb-5 px-3 text-right" style={{ minWidth: '3rem', background: '#0d0d14' }}>
                {lines.map((_, i) => (
                  <div key={i} className="leading-[1.7] text-[12px]"
                    style={{ fontFamily: 'JetBrains Mono, monospace', color: i < visibleLines ? 'rgba(255,255,255,0.18)' : 'transparent' }}>
                    {i + 1}
                  </div>
                ))}
              </div>
              {/* Code */}
              <div className="pt-5 pb-5 pl-4 pr-8 flex-1">
                <AnimatePresence mode="wait">
                  <motion.div key={active}>
                    {lines.map((line, li) => (
                      <motion.div key={li} className="leading-[1.7] text-[12px] md:text-[13px] whitespace-pre" style={{ fontFamily: 'JetBrains Mono, monospace', minHeight: '1.7em' }}
                        initial={{ opacity: 0, x: -6 }} animate={li < visibleLines ? { opacity: 1, x: 0 } : { opacity: 0, x: -6 }} transition={{ duration: 0.12 }}>
                        {line.map((span, si) => <span key={si} style={{ color: span.c }}>{span.t}</span>)}
                        {li === visibleLines - 1 && visibleLines < lines.length && (
                          <motion.span className="inline-block w-2 h-[1em] align-middle ml-0.5" style={{ background: '#82aaff', verticalAlign: 'text-bottom' }}
                            animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.5, repeat: Infinity }} />
                        )}
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between px-4 py-1.5 border-t" style={{ background: '#0a0a10', borderColor: 'rgba(255,255,255,0.05)' }}>
          <div className="flex items-center gap-4">
            <span className="text-[10px] tracking-widest flex items-center gap-1.5" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#4ade80' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />● {project.status.toUpperCase()}
            </span>
            <span className="text-[10px]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.2)' }}>{project.file}</span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span className="text-[10px]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.2)' }}>TypeScript</span>
            <span className="text-[10px]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.2)' }}>UTF-8</span>
            <span className="text-[10px]" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.2)' }}>Ln {visibleLines}, Col 1</span>
          </div>
        </div>
      </motion.div>

      {/* Mobile project tabs */}
      <div className="md:hidden flex gap-2 mt-4 overflow-x-auto pb-1">
        {PROJECTS.map((p, i) => (
          <button key={p.id} onClick={() => handleSelect(i)}
            className="shrink-0 px-3 py-1.5 text-[10px] tracking-widest border transition-all"
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              borderColor: i === active ? '#c3e88d' : 'rgba(255,255,255,0.1)',
              color: i === active ? '#c3e88d' : 'rgba(255,255,255,0.35)',
              background: i === active ? 'rgba(195,232,141,0.06)' : 'transparent',
            }}>
            {p.id}
          </button>
        ))}
      </div>

      {/* ── Run Modal ── */}
      <AnimatePresence>
        {runOpen && (
          <RunModal
            project={project}
            onClose={() => { setRunOpen(false); setRunState('idle'); }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
