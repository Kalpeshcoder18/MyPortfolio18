import { motion } from 'motion/react';
import { Gamepad2, Sparkles } from 'lucide-react';

export function GamingZone() {
  return (
    <section className="py-16 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{
              scale: [0, 1, 0],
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

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-block mb-4"
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          >
            <Gamepad2 className="w-16 h-16 text-pink-400 mx-auto" />
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            <span className="inline-block">
              <motion.span
                animate={{
                  textShadow: [
                    "0 0 20px rgba(236, 72, 153, 0.5)",
                    "0 0 40px rgba(236, 72, 153, 0.8)",
                    "0 0 20px rgba(236, 72, 153, 0.5)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Gaming Zone
              </motion.span>
            </span>
            <Sparkles className="inline-block w-10 h-10 ml-3 text-yellow-400" />
          </h2>
          
          <p className="text-xl text-purple-200 max-w-2xl mx-auto mb-6">
            Take a break! Play some games and test your skills
          </p>
          
          <motion.div
            className="flex items-center justify-center gap-2"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-3 h-3 rounded-full bg-pink-400"></div>
            <div className="w-3 h-3 rounded-full bg-purple-400 delay-100"></div>
            <div className="w-3 h-3 rounded-full bg-blue-400 delay-200"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
