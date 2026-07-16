import { useState } from 'react';
import { Code, Palette, Lightbulb, Rocket, Brain, Heart, Zap, Star, Award, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from './ui/card';

export function InteractiveShowcase() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  const showcaseItems = [
    {
      icon: Code,
      title: 'Clean Code Advocate',
      description: 'Writing maintainable, scalable code that stands the test of time',
      stat: '10,000+',
      statLabel: 'Lines Refactored',
      color: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/20 to-cyan-500/20'
    },
    {
      icon: Rocket,
      title: 'Fast Learner',
      description: 'Mastering new technologies and frameworks at lightning speed',
      stat: '15+',
      statLabel: 'Tech Stacks',
      color: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/20 to-pink-500/20'
    },
    {
      icon: Brain,
      title: 'Problem Solver',
      description: 'Breaking down complex challenges into elegant solutions',
      stat: '200+',
      statLabel: 'Problems Solved',
      color: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-500/20 to-emerald-500/20'
    },
    {
      icon: Palette,
      title: 'Design Enthusiast',
      description: 'Crafting beautiful UIs with attention to every pixel',
      stat: '50+',
      statLabel: 'UI Components',
      color: 'from-pink-500 to-rose-500',
      bgGradient: 'from-pink-500/20 to-rose-500/20'
    },
    {
      icon: Target,
      title: 'Goal Oriented',
      description: 'Setting ambitious targets and crushing them consistently',
      stat: '98%',
      statLabel: 'On-Time Delivery',
      color: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-500/20 to-red-500/20'
    },
    {
      icon: Heart,
      title: 'Team Collaborator',
      description: 'Building great products through effective teamwork',
      stat: '20+',
      statLabel: 'Team Projects',
      color: 'from-red-500 to-pink-500',
      bgGradient: 'from-red-500/20 to-pink-500/20'
    },
    {
      icon: Lightbulb,
      title: 'Innovative Thinker',
      description: 'Bringing creative solutions to everyday challenges',
      stat: '30+',
      statLabel: 'Ideas Implemented',
      color: 'from-yellow-500 to-orange-500',
      bgGradient: 'from-yellow-500/20 to-orange-500/20'
    },
    {
      icon: Zap,
      title: 'Performance Optimizer',
      description: 'Making applications faster and more efficient',
      stat: '60%',
      statLabel: 'Avg Speed Boost',
      color: 'from-cyan-500 to-blue-500',
      bgGradient: 'from-cyan-500/20 to-blue-500/20'
    },
    {
      icon: Star,
      title: 'Quality Focused',
      description: 'Delivering excellence in every line of code',
      stat: '99%',
      statLabel: 'Quality Score',
      color: 'from-indigo-500 to-purple-500',
      bgGradient: 'from-indigo-500/20 to-purple-500/20'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 2, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="inline-block mb-4"
          >
            <Award className="w-16 h-16 text-yellow-400" />
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            What Makes Me <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Different</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Click on any card to explore my skills and achievements in detail
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {showcaseItems.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredCard === index;
            const isSelected = selectedCard === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => setSelectedCard(isSelected ? null : index)}
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="h-full"
                >
                  <Card className={`relative h-full p-6 cursor-pointer overflow-hidden transition-all duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-blue-500 shadow-2xl shadow-blue-500/50'
                      : 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700 hover:border-slate-600'
                  } backdrop-blur-sm`}>
                    {/* Animated Background Gradient */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-0 transition-opacity duration-300`}
                      animate={{
                        opacity: isHovered || isSelected ? 1 : 0,
                      }}
                    />

                    {/* Sparkle Effect on Hover */}
                    {isHovered && (
                      <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-white rounded-full"
                            style={{
                              left: `${Math.random() * 100}%`,
                              top: `${Math.random() * 100}%`,
                            }}
                            animate={{
                              scale: [0, 1.5, 0],
                              opacity: [0, 1, 0],
                            }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              delay: i * 0.2,
                            }}
                          />
                        ))}
                      </motion.div>
                    )}

                    <div className="relative z-10">
                      {/* Icon */}
                      <motion.div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}
                        animate={{
                          rotate: isSelected ? 360 : 0,
                          scale: isHovered ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </motion.div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-white mb-2">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                        {item.description}
                      </p>

                      {/* Stats - Show on hover or select */}
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{
                          opacity: isHovered || isSelected ? 1 : 0,
                          height: isHovered || isSelected ? 'auto' : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className={`pt-4 border-t border-slate-700`}>
                          <div className={`text-3xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                            {item.stat}
                          </div>
                          <div className="text-xs text-slate-500 uppercase tracking-wider">
                            {item.statLabel}
                          </div>
                        </div>
                      </motion.div>

                      {/* Click indicator */}
                      <motion.div
                        className="absolute top-4 right-4"
                        animate={{
                          scale: isSelected ? 1 : 0,
                        }}
                      >
                        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      </motion.div>
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-slate-400 text-sm">
            💡 Hover to reveal stats • Click to pin • Click again to unpin
          </p>
        </motion.div>
      </div>
    </section>
  );
}
