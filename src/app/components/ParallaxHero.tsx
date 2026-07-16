import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Twitter, Sparkles, ChevronDown, Rocket, Code2, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { TypingAnimation } from './TypingAnimation';
import { motion, useScroll, useTransform } from 'motion/react';

export function ParallaxHero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.8]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f1a_1px,transparent_1px)] bg-[size:4rem_4rem]">
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"
          style={{ y: y1 }}
        />
      </div>

      {/* Floating 3D Elements */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          x: mousePosition.x,
          y: mousePosition.y
        }}
      >
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
              opacity: [0.2, 0.8, 0.2]
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          >
            {i % 3 === 0 ? (
              <Code2 className="w-8 h-8 text-blue-400" />
            ) : i % 3 === 1 ? (
              <Rocket className="w-8 h-8 text-cyan-400" />
            ) : (
              <Zap className="w-8 h-8 text-purple-400" />
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Glowing Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-30"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{ y: y2 }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[120px] opacity-30"
        animate={{
          scale: [1.3, 1, 1.3],
          x: [0, -50, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{ y: y1 }}
      />

      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6 py-32 text-center"
        style={{ opacity, scale }}
      >
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/50 backdrop-blur-sm"
            whileHover={{ scale: 1.05 }}
            animate={{
              boxShadow: [
                "0 0 20px rgba(59, 130, 246, 0.3)",
                "0 0 40px rgba(59, 130, 246, 0.6)",
                "0 0 20px rgba(59, 130, 246, 0.3)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-blue-300 text-sm font-medium">Available for Opportunities</span>
          </motion.div>
        </motion.div>

        {/* Name with Glitch Effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-7xl md:text-9xl font-bold mb-6 relative">
            <motion.span
              className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Kalpesh
            </motion.span>
            <br />
            <motion.span
              className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Paliwal
            </motion.span>
          </h1>

          {/* Animated Underline */}
          <motion.div
            className="h-2 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mb-8"
            initial={{ width: 0 }}
            animate={{ width: "300px" }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
        </motion.div>

        {/* Typing Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-2xl md:text-3xl text-cyan-300 mb-6 min-h-[3rem] font-semibold"
        >
          <TypingAnimation
            texts={[
              '🎓 BTech CS Student',
              '💻 MERN Stack Developer',
              '🚀 Building Cool Stuff',
              '🌟 Problem Solver'
            ]}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Turning <span className="text-blue-400 font-semibold">caffeine</span> into <span className="text-purple-400 font-semibold">code</span> and 
          <span className="text-cyan-400 font-semibold"> ideas</span> into <span className="text-pink-400 font-semibold">reality</span>. 
          Let's build something amazing together! 🚀
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap gap-4 justify-center mb-16"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => scrollToSection('projects')}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-6 text-lg shadow-lg shadow-blue-500/50 border-0"
            >
              <Rocket className="w-5 h-5 mr-2" />
              Explore Projects
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={() => scrollToSection('contact')}
              variant="outline"
              className="border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-500/10 px-8 py-6 text-lg backdrop-blur-sm"
            >
              <Mail className="w-5 h-5 mr-2" />
              Let's Connect
            </Button>
          </motion.div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex gap-6 justify-center"
        >
          {[
            { Icon: Github, href: 'https://github.com/kalpeshpaliwal', color: 'hover:text-white' },
            { Icon: Linkedin, href: 'https://linkedin.com/in/kalpeshpaliwal', color: 'hover:text-blue-400' },
            { Icon: Twitter, href: 'https://twitter.com/kalpeshpaliwal', color: 'hover:text-cyan-400' },
            { Icon: Mail, href: 'mailto:kalpesh.paliwal@example.com', color: 'hover:text-purple-400' }
          ].map(({ Icon, href, color }, index) => (
            <motion.a
              key={index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-slate-400 transition-all ${color}`}
              whileHover={{ scale: 1.3, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              >
                <Icon className="w-7 h-7" />
              </motion.div>
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{ opacity }}
      >
        <motion.button
          onClick={() => scrollToSection('journey')}
          className="flex flex-col items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span className="text-sm">Scroll to explore</span>
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </motion.div>
    </section>
  );
}
