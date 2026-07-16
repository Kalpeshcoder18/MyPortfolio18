import { motion } from 'motion/react';
import { Code, Cpu, Database, GitBranch, Terminal, Zap } from 'lucide-react';

export function FloatingElements() {
  const icons = [Code, Cpu, Database, GitBranch, Terminal, Zap];
  
  const floatingVariants = {
    animate: (i: number) => ({
      y: [0, -30, 0],
      x: [0, Math.sin(i) * 20, 0],
      rotate: [0, 360],
      transition: {
        y: {
          duration: 3 + i * 0.5,
          repeat: Infinity,
          ease: "easeInOut"
        },
        x: {
          duration: 4 + i * 0.3,
          repeat: Infinity,
          ease: "easeInOut"
        },
        rotate: {
          duration: 10 + i * 2,
          repeat: Infinity,
          ease: "linear"
        }
      }
    })
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((Icon, i) => {
        const positions = [
          { top: '10%', left: '10%' },
          { top: '20%', right: '15%' },
          { top: '50%', left: '5%' },
          { top: '70%', right: '10%' },
          { bottom: '20%', left: '20%' },
          { bottom: '15%', right: '25%' }
        ];
        
        return (
          <motion.div
            key={i}
            custom={i}
            variants={floatingVariants}
            animate="animate"
            className="absolute opacity-10"
            style={positions[i]}
          >
            <Icon className="w-12 h-12 md:w-16 md:h-16 text-blue-400" />
          </motion.div>
        );
      })}
    </div>
  );
}
