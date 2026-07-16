import { motion } from 'motion/react';

interface SectionDividerProps {
  variant?: 'gradient' | 'dots' | 'wave';
}

export function SectionDivider({ variant = 'gradient' }: SectionDividerProps) {
  if (variant === 'dots') {
    return (
      <div className="relative h-24 bg-gradient-to-b from-transparent via-slate-100 to-transparent overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center gap-2">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-blue-400"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'wave') {
    return (
      <div className="relative h-24 overflow-hidden">
        <svg
          className="absolute bottom-0 w-full h-24"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,0 C300,60 900,60 1200,0 L1200,120 L0,120 Z"
            fill="currentColor"
            className="text-slate-100"
            animate={{
              d: [
                "M0,0 C300,60 900,60 1200,0 L1200,120 L0,120 Z",
                "M0,60 C300,0 900,0 1200,60 L1200,120 L0,120 Z",
                "M0,0 C300,60 900,60 1200,0 L1200,120 L0,120 Z"
              ]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </svg>
      </div>
    );
  }

  // Default gradient variant
  return (
    <div className="relative h-32 bg-gradient-to-b from-white via-slate-50 to-white">
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-32 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent"
          animate={{
            scaleX: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity
          }}
        />
      </div>
    </div>
  );
}
