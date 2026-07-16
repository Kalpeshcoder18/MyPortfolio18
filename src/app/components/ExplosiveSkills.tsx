import { useState } from 'react';
import { Code2, Database, Globe, Smartphone, Server, Wrench, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';

export function ExplosiveSkills() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const skillCategories = [
    {
      title: 'Frontend',
      icon: Globe,
      color: 'from-blue-500 to-cyan-500',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux'],
      particles: '🎨'
    },
    {
      title: 'Backend',
      icon: Server,
      color: 'from-green-500 to-emerald-500',
      skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs'],
      particles: '⚡'
    },
    {
      title: 'Mobile',
      icon: Smartphone,
      color: 'from-purple-500 to-pink-500',
      skills: ['React Native', 'Flutter', 'Android', 'iOS'],
      particles: '📱'
    },
    {
      title: 'Languages',
      icon: Code2,
      color: 'from-orange-500 to-red-500',
      skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++'],
      particles: '💻'
    },
    {
      title: 'Database',
      icon: Database,
      color: 'from-cyan-500 to-blue-500',
      skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase', 'Redis'],
      particles: '🗄️'
    },
    {
      title: 'Tools',
      icon: Wrench,
      color: 'from-pink-500 to-rose-500',
      skills: ['Git', 'Docker', 'AWS', 'Figma', 'VS Code'],
      particles: '🛠️'
    }
  ];

  return (
    <section id="skills" className="py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{
              scale: [0, 2, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 3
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
            className="inline-block mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-16 h-16 text-cyan-400" />
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Tech Arsenal
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Click on any skill to see the magic ✨
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(isSelected ? null : index)}
                  className="cursor-pointer"
                >
                  <Card className={`relative h-full p-6 overflow-hidden transition-all duration-500 ${
                    isSelected
                      ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-2 shadow-2xl'
                      : 'bg-slate-900/50 border border-slate-700 hover:border-slate-600'
                  } backdrop-blur-sm`}
                  style={{
                    borderColor: isSelected ? `rgb(${index * 40}, ${100 + index * 20}, 255)` : undefined,
                    boxShadow: isSelected ? `0 0 40px rgba(${index * 40}, ${100 + index * 20}, 255, 0.3)` : undefined
                  }}
                  >
                    {/* Particle Explosion Effect */}
                    <AnimatePresence>
                      {isSelected && (
                        <>
                          {[...Array(12)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="absolute text-2xl"
                              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                              animate={{
                                x: Math.cos((i * 360) / 12 * Math.PI / 180) * 100,
                                y: Math.sin((i * 360) / 12 * Math.PI / 180) * 100,
                                opacity: 0,
                                scale: 0
                              }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.8 }}
                              style={{
                                left: '50%',
                                top: '50%'
                              }}
                            >
                              {category.particles}
                            </motion.div>
                          ))}
                        </>
                      )}
                    </AnimatePresence>

                    {/* Animated Background */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0`}
                      animate={{ opacity: isSelected ? 0.1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Content */}
                    <div className="relative z-10">
                      <motion.div
                        className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4`}
                        animate={{
                          rotate: isSelected ? 360 : 0,
                          scale: isSelected ? 1.2 : 1
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </motion.div>

                      <h3 className="text-2xl font-bold text-white mb-4">{category.title}</h3>

                      <motion.div
                        initial={false}
                        animate={{
                          height: isSelected ? 'auto' : 0,
                          opacity: isSelected ? 1 : 0
                        }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-wrap gap-2 mt-2">
                          {category.skills.map((skill, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, scale: 0 }}
                              animate={isSelected ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className={`px-3 py-1 rounded-full bg-gradient-to-r ${category.color} text-white text-sm font-medium`}
                            >
                              {skill}
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>

                      {!isSelected && (
                        <p className="text-slate-400 text-sm mt-2">Click to explore →</p>
                      )}
                    </div>
                  </Card>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
