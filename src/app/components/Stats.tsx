import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

const stats = [
  { value: 28, suffix: '+', label: 'GITHUB\nREPOS' },
  { value: 750, suffix: '+', label: 'DSA PROBLEMS\nSOLVED' },
  { value: 8, suffix: '+', label: 'PROJECTS\nBUILT' },
  { value: 4, suffix: 'TH', label: 'YEAR\nB.E. CSE' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
      else setCount(value);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="bg-black border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            className="group px-8 py-12 border-b border-r-0 sm:border-r md:border-b-0 flex flex-col justify-between hover:bg-white/[0.02] transition-colors duration-500"
            style={{ borderColor: 'rgba(255,255,255,0.06)' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-none mb-6"
              style={{
                fontFamily: 'Anton, sans-serif',
                letterSpacing: '-0.01em',
                color: i === 0 ? '#ff2828' : '#ffffff',
              }}
            >
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div
              className="text-white/30 text-[10px] tracking-[0.22em] leading-relaxed"
              style={{ fontFamily: 'JetBrains Mono, monospace', whiteSpace: 'pre-line' }}
            >
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
