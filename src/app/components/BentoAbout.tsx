import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Github, ExternalLink } from 'lucide-react';

function reveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  };
}

const skills = [
  { name: 'React.js', pct: 92 },
  { name: 'Node.js', pct: 88 },
  { name: 'TypeScript', pct: 80 },
  { name: 'MongoDB', pct: 85 },
  { name: 'Python', pct: 75 },
];

/* ── Skill bar row with hover highlight ─────────────────────────── */
function SkillBar({ name, pct, index }: { name: string; pct: number; index: number }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className="flex items-center gap-4 group"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ cursor: 'crosshair' }}
    >
      <span
        className="text-[10px] tracking-widest w-24 shrink-0 transition-colors duration-150"
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          color: hov ? '#ff2828' : 'rgba(255,255,255,0.5)',
          textShadow: hov ? '0 0 12px rgba(255,40,40,0.4)' : 'none',
        }}
      >
        {name}
      </span>
      <div className="flex-1 h-px relative" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          className="absolute left-0 top-0 h-px transition-colors duration-150"
          style={{ background: hov ? '#ff2828' : index === 0 ? '#ff2828' : 'rgba(255,255,255,0.6)' }}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Glow dot at end */}
        {hov && (
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
            style={{ left: `${pct}%`, background: '#ff2828', boxShadow: '0 0 8px rgba(255,40,40,0.8)', marginLeft: -4 }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.12 }}
          />
        )}
      </div>
      <span
        className="text-[10px] w-8 text-right transition-colors duration-150"
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          color: hov ? '#ff2828' : 'rgba(255,255,255,0.25)',
        }}
      >
        {pct}%
      </span>
    </div>
  );
}

/* ── Bento card wrapper with red border glow on hover ───────────── */
function BentoCard({
  children, style, gridArea, className,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  gridArea?: string;
  className?: string;
}) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      className={`p-6 md:p-8 border transition-all duration-200 ${className ?? ''}`}
      style={{
        gridArea,
        borderColor: hov ? 'rgba(255,40,40,0.3)' : 'rgba(255,255,255,0.07)',
        background: '#0a0a0a',
        boxShadow: hov ? '0 0 30px rgba(255,40,40,0.06), inset 0 0 30px rgba(255,40,40,0.03)' : 'none',
        cursor: 'default',
        ...style,
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      {...reveal(0.05)}
    >
      {children}
    </motion.div>
  );
}

export function BentoAbout() {
  return (
    <section id="about" className="bg-black px-6 md:px-12 py-24">
      <style>{`
        .bento-link { transition: color 0.12s, border-color 0.12s; }
        .bento-link:hover { color: #ff2828 !important; border-color: rgba(255,40,40,0.4) !important; }
      `}</style>

      {/* Section label */}
      <motion.div className="flex items-center gap-4 mb-14" {...reveal()}>
        <span className="text-white/25 text-[10px] tracking-[0.25em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
          02 — ABOUT
        </span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
      </motion.div>

      {/* Bento grid */}
      <div
        className="grid gap-3"
        style={{ gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'auto auto auto' }}
      >
        {/* About text — large card */}
        <BentoCard className="flex flex-col justify-between" style={{ gridColumn: '1 / 3', gridRow: '1 / 3' }}>
          <div>
            <p className="text-white/30 text-[10px] tracking-[0.2em] mb-6" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              WHO I AM
            </p>
            <h2 className="text-white text-3xl md:text-4xl leading-[1.15] mb-6" style={{ fontFamily: 'Anton, sans-serif', letterSpacing: '0.02em' }}>
              A DEVELOPER WHO BUILDS FOR REAL IMPACT
            </h2>
            <p className="text-white/55 text-base leading-relaxed max-w-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
              I'm Kalpesh Paliwal — a Computer Science and Engineering student at Thapar Institute of Engineering and Technology.
              I specialise in full-stack development, building production-grade web products with modern API architectures.
              I've solved 750+ DSA problems, built interactive platforms like WellNexus and AlgoVision, and am always pushing to build for real-world impact.
            </p>
          </div>

          <div className="flex items-center gap-4 mt-10">
            <motion.a
              href="https://github.com/kalpeshpaliwal"
              target="_blank" rel="noopener noreferrer"
              className="bento-link flex items-center gap-2 text-white/40 text-xs tracking-widest border-b border-white/10 pb-0.5"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
              whileHover={{ x: 2 }}
            >
              <Github className="w-3.5 h-3.5" /> GITHUB
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/kalpeshpaliwal"
              target="_blank" rel="noopener noreferrer"
              className="bento-link flex items-center gap-2 text-white/40 text-xs tracking-widest border-b border-white/10 pb-0.5"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
              whileHover={{ x: 2 }}
            >
              <ExternalLink className="w-3.5 h-3.5" /> LINKEDIN
            </motion.a>
          </div>
        </BentoCard>

        {/* Location card */}
        <BentoCard className="flex flex-col justify-between">
          <MapPin className="w-5 h-5 text-white/25 mb-4" />
          <div>
            <p className="text-white text-xl leading-tight" style={{ fontFamily: 'Anton, sans-serif', letterSpacing: '0.04em' }}>UDAIPUR</p>
            <p className="text-white text-xl leading-tight" style={{ fontFamily: 'Anton, sans-serif', letterSpacing: '0.04em' }}>RAJASTHAN</p>
            <p className="text-white/30 text-[10px] tracking-widest mt-3" style={{ fontFamily: 'JetBrains Mono, monospace' }}>24.5854° N, 73.7125° E</p>
          </div>
        </BentoCard>

        {/* Open to work card */}
        <motion.div
          className="p-6 border flex flex-col justify-between transition-all duration-200"
          style={{ borderColor: 'rgba(255,40,40,0.25)', background: 'rgba(255,40,40,0.04)' }}
          {...reveal(0.15)}
          whileHover={{
            borderColor: 'rgba(255,40,40,0.5)',
            background: 'rgba(255,40,40,0.08)',
            boxShadow: '0 0 40px rgba(255,40,40,0.1)',
          }}
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/40 text-[10px] tracking-[0.2em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>STATUS</span>
          </div>
          <div className="mt-4">
            <p className="text-2xl leading-tight" style={{ fontFamily: 'Anton, sans-serif', letterSpacing: '0.04em', color: '#ff2828' }}>OPEN</p>
            <p className="text-white text-2xl leading-tight" style={{ fontFamily: 'Anton, sans-serif', letterSpacing: '0.04em' }}>TO WORK</p>
            <p className="text-white/35 text-[10px] tracking-widest mt-3" style={{ fontFamily: 'JetBrains Mono, monospace' }}>INTERNSHIPS · FREELANCE</p>
          </div>
        </motion.div>

        {/* Skills bars card */}
        <BentoCard className="col-span-2">
          <p className="text-white/30 text-[10px] tracking-[0.2em] mb-5" style={{ fontFamily: 'JetBrains Mono, monospace' }}>CORE SKILLS</p>
          <div className="flex flex-col gap-4">
            {skills.map(({ name, pct }, i) => (
              <SkillBar key={name} name={name} pct={pct} index={i} />
            ))}
          </div>
        </BentoCard>

        {/* Year card */}
        <BentoCard className="flex flex-col justify-between">
          <p className="text-white/25 text-[10px] tracking-[0.2em]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>SINCE</p>
          <p className="text-white/10 text-6xl leading-none mt-2" style={{ fontFamily: 'Anton, sans-serif' }}>2022</p>
          <p className="text-white/30 text-[10px] tracking-widest" style={{ fontFamily: 'JetBrains Mono, monospace' }}>CODING JOURNEY</p>
        </BentoCard>
      </div>
    </section>
  );
}
