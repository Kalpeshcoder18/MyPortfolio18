const ROW1 = ['REACT', 'NODE.JS', 'TYPESCRIPT', 'MONGODB', 'EXPRESS', 'PYTHON', 'REST APIs', 'TAILWIND', 'GIT', 'SQL', 'VITE', 'PRISMA'];
const ROW2 = ['MERN STACK', 'PROBLEM SOLVING', 'WEB DEVELOPMENT', 'DATA STRUCTURES', 'ALGORITHMS', 'OPEN SOURCE', 'SYSTEM DESIGN', 'OOP'];

function Track({ items, reverse = false, accent = false }: { items: string[]; reverse?: boolean; accent?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="ticker-wrapper overflow-hidden py-3.5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <div
        className="ticker-track flex gap-0 whitespace-nowrap"
        style={{
          animation: `${reverse ? 'tickerRight' : 'tickerLeft'} ${reverse ? 45 : 38}s linear infinite`,
          width: 'max-content',
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="ticker-item inline-flex items-center gap-6 px-6 text-sm tracking-[0.18em]"
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              color: accent ? '#ff2828' : 'rgba(255,255,255,0.55)',
              cursor: 'crosshair',
            }}
          >
            {item}
            <span
              className="ticker-dot w-1 h-1 rounded-full"
              style={{ background: accent ? '#ff2828' : 'rgba(255,255,255,0.2)' }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}

export function SkillTicker() {
  return (
    <section className="bg-black border-t border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <style>{`
        @keyframes tickerLeft {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes tickerRight {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .ticker-wrapper:hover .ticker-track {
          animation-play-state: paused;
        }
        .ticker-item {
          transition: color 0.12s, text-shadow 0.12s;
        }
        .ticker-item:hover {
          color: #ff2828 !important;
          text-shadow: 0 0 18px rgba(255,40,40,0.55);
        }
        .ticker-item:hover .ticker-dot {
          background: #ff2828 !important;
          box-shadow: 0 0 6px rgba(255,40,40,0.7);
        }
      `}</style>
      <Track items={ROW1} />
      <Track items={ROW2} reverse accent />
    </section>
  );
}
