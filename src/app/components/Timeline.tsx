import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const MILESTONES = [
  {
    year: '2023',
    tag: 'EDUCATION',
    tagColor: '#82aaff',
    title: 'Enrolled — Bachelor of Engineering (CSE)',
    org: 'Thapar Institute of Engineering and Technology · Patiala, Punjab',
    desc: 'Began Bachelor of Engineering in Computer Science. Focused on DSA, OOP, DBMS, and Operating Systems. Maintained a 9.40 CGPA.',
  },
  {
    year: 'Jun 2025',
    tag: 'PROJECTS',
    tagColor: '#c3e88d',
    title: 'Shipped WanderLust',
    org: 'Full-Stack · Node.js + Express + MongoDB',
    desc: 'Built an online accommodation booking platform. Integrated Mapbox location listing and a Gemini-powered AI chatbot for customer support.',
  },
  {
    year: 'Aug 2025',
    tag: 'PROJECTS',
    tagColor: '#ff2828',
    title: 'Shipped AlgoVision',
    org: 'React + Vite + Groq AI API',
    desc: 'Developed an interactive DSA visualizer. Integrated Groq AI to explain code traces and detect errors, with step-by-step array and graph animations.',
  },
  {
    year: 'Dec 2025',
    tag: 'PROJECTS',
    tagColor: '#f78c6c',
    title: 'Shipped WellNexus',
    org: 'React + Express + MongoDB + Gemini',
    desc: 'Shipped a wellness platform featuring AI-based therapy chat, nutrition tracking, workout planning, and gamification challenges and streaks.',
  },
  {
    year: '2026',
    tag: 'NOW →',
    tagColor: '#4ade80',
    title: 'Final Year — Ready to Ship',
    org: 'Class of 2027 · Actively Seeking Opportunities',
    desc: 'Entering final year. Solved 750+ DSA problems across LeetCode & GeeksforGeeks. Seeking full-stack or backend software engineering roles.',
    current: true,
  },
];

function Milestone({ m, index }: { m: typeof MILESTONES[0]; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      className="relative flex items-start gap-6 md:gap-0"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.06 }}
    >
      {/* Desktop: left side (year for even) */}
      <div className="hidden md:flex md:w-[44%] justify-end pr-10">
        {isEven && (
          <div className="text-right">
            <div
              className="text-[10px] tracking-[0.2em] mb-2 inline-block px-2 py-0.5"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                color: m.tagColor,
                border: `1px solid ${m.tagColor}30`,
                background: `${m.tagColor}08`,
              }}
            >
              {m.tag}
            </div>
            <h3
              className="text-lg font-semibold leading-tight mb-1"
              style={{ fontFamily: 'Inter, sans-serif', color: m.current ? m.tagColor : '#ffffff' }}
            >
              {m.title}
            </h3>
            <p
              className="text-[11px] tracking-widest mb-3"
              style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.3)' }}
            >
              {m.org}
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif', color: 'rgba(255,255,255,0.4)' }}
            >
              {m.desc}
            </p>
          </div>
        )}
      </div>

      {/* Center node */}
      <div className="relative flex flex-col items-center shrink-0 w-12 md:w-[12%]">
        {/* Year pill */}
        <motion.div
          className="relative z-10 px-3 py-1 mb-0"
          style={{
            fontFamily: 'Anton, sans-serif',
            fontSize: '22px',
            color: m.current ? m.tagColor : '#ffffff',
            textShadow: m.current ? `0 0 16px ${m.tagColor}60` : 'none',
            letterSpacing: '0.02em',
          }}
          whileHover={{ scale: 1.08 }}
        >
          {m.year}
        </motion.div>

        {/* Node dot */}
        <div
          className="w-3 h-3 rounded-full z-10 relative"
          style={{
            background: m.tagColor,
            boxShadow: `0 0 14px ${m.tagColor}70`,
          }}
        >
          {m.current && (
            <motion.div
              className="absolute -inset-2 rounded-full"
              style={{ border: `1px solid ${m.tagColor}40` }}
              animate={{ scale: [1, 1.6, 1], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </div>
      </div>

      {/* Desktop: right side (content for even, year for odd) */}
      <div className="hidden md:flex md:w-[44%] pl-10 flex-col">
        {!isEven && (
          <>
            <div
              className="text-[10px] tracking-[0.2em] mb-2 self-start px-2 py-0.5"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                color: m.tagColor,
                border: `1px solid ${m.tagColor}30`,
                background: `${m.tagColor}08`,
              }}
            >
              {m.tag}
            </div>
            <h3
              className="text-lg font-semibold leading-tight mb-1"
              style={{ fontFamily: 'Inter, sans-serif', color: m.current ? m.tagColor : '#ffffff' }}
            >
              {m.title}
            </h3>
            <p
              className="text-[11px] tracking-widest mb-3"
              style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.3)' }}
            >
              {m.org}
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif', color: 'rgba(255,255,255,0.4)' }}
            >
              {m.desc}
            </p>
          </>
        )}
      </div>

      {/* Mobile: content always on right */}
      <div className="flex-1 md:hidden pb-10">
        <div
          className="text-[10px] tracking-[0.2em] mb-2 inline-block px-2 py-0.5"
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            color: m.tagColor,
            border: `1px solid ${m.tagColor}30`,
            background: `${m.tagColor}08`,
          }}
        >
          {m.tag}
        </div>
        <h3
          className="text-base font-semibold leading-tight mb-1"
          style={{ fontFamily: 'Inter, sans-serif', color: m.current ? m.tagColor : '#ffffff' }}
        >
          {m.title}
        </h3>
        <p
          className="text-[10px] tracking-widest mb-2"
          style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.3)' }}
        >
          {m.org}
        </p>
        <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>
          {m.desc}
        </p>
      </div>
    </motion.div>
  );
}

export function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end center'] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      ref={ref}
      id="journey"
      className="bg-black px-4 md:px-12 py-24 border-t relative"
      style={{ borderColor: 'rgba(255,255,255,0.06)', position: 'relative' }}
    >
      {/* Label */}
      <motion.div
        className="flex items-center gap-4 mb-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span
          className="text-white/25 text-[10px] tracking-[0.25em]"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          02 — JOURNEY
        </span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
        <span
          className="text-white/20 text-[10px] tracking-[0.15em]"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          2022 — PRESENT
        </span>
      </motion.div>

      {/* Section headline */}
      <motion.div
        className="mb-16"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2
          className="uppercase leading-[0.88]"
          style={{
            fontFamily: 'Anton, sans-serif',
            fontSize: 'clamp(40px, 6vw, 80px)',
            color: '#ffffff',
          }}
        >
          MY
        </h2>
        <h2
          className="uppercase leading-[0.88]"
          style={{
            fontFamily: 'Anton, sans-serif',
            fontSize: 'clamp(40px, 6vw, 80px)',
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(255,255,255,0.2)',
          }}
        >
          JOURNEY
        </h2>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line track */}
        <div
          className="absolute left-[24px] md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 md:-translate-x-1/2"
          style={{ background: 'rgba(255,255,255,0.05)' }}
        />

        {/* Animated fill line */}
        <div
          className="absolute left-[24px] md:left-1/2 top-0 w-px -translate-x-1/2 md:-translate-x-1/2 overflow-hidden"
          style={{ height: '100%' }}
        >
          <motion.div
            className="w-full"
            style={{
              height: lineHeight,
              background: 'linear-gradient(to bottom, #ff2828, rgba(255,40,40,0.3))',
              boxShadow: '0 0 8px rgba(255,40,40,0.3)',
            }}
          />
        </div>

        {/* Milestone entries — spaced with padding */}
        <div className="flex flex-col">
          {MILESTONES.map((m, i) => (
            <div
              key={m.year}
              className="pb-14 last:pb-0"
            >
              <Milestone m={m} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
