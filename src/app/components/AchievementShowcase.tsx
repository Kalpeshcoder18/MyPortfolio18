import { Trophy, Target, Zap, Crown, Star, Award, Flame, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

export function AchievementShowcase() {
  const achievements = [
    {
      icon: Crown,
      title: 'Code Master',
      description: 'Completed 100+ coding challenges',
      color: 'from-yellow-500 to-orange-500',
      borderColor: 'border-yellow-500',
      unlocked: true,
      xp: 500
    },
    {
      icon: Flame,
      title: 'On Fire',
      description: '30 day coding streak',
      color: 'from-red-500 to-pink-500',
      borderColor: 'border-red-500',
      unlocked: true,
      xp: 300
    },
    {
      icon: Zap,
      title: 'Speed Demon',
      description: 'Solved problem under 5 minutes',
      color: 'from-purple-500 to-indigo-500',
      borderColor: 'border-purple-500',
      unlocked: true,
      xp: 250
    },
    {
      icon: Target,
      title: 'Bullseye',
      description: 'Perfect score on project',
      color: 'from-green-500 to-emerald-500',
      borderColor: 'border-green-500',
      unlocked: true,
      xp: 400
    },
    {
      icon: Star,
      title: 'Rising Star',
      description: 'First open source contribution',
      color: 'from-blue-500 to-cyan-500',
      borderColor: 'border-blue-500',
      unlocked: true,
      xp: 200
    },
    {
      icon: Award,
      title: 'Team Player',
      description: 'Led successful team project',
      color: 'from-pink-500 to-rose-500',
      borderColor: 'border-pink-500',
      unlocked: true,
      xp: 350
    },
    {
      icon: Trophy,
      title: 'Hackathon Hero',
      description: 'Won coding competition',
      color: 'from-amber-500 to-yellow-500',
      borderColor: 'border-amber-500',
      unlocked: true,
      xp: 600
    },
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'Created unique solution',
      color: 'from-indigo-500 to-purple-500',
      borderColor: 'border-indigo-500',
      unlocked: false,
      xp: 450
    }
  ];

  const totalXP = achievements.filter(a => a.unlocked).reduce((sum, a) => sum + a.xp, 0);
  const level = Math.floor(totalXP / 500) + 1;
  const xpForNextLevel = (level * 500);
  const xpProgress = (totalXP % 500) / 500 * 100;

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-400 rounded-full"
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

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            🏆 Achievement Unlocked
          </h2>
          <p className="text-xl text-purple-200 mb-8">
            Gaming-style progress through my coding journey
          </p>

          {/* Level and XP Bar */}
          <Card className="max-w-md mx-auto bg-gradient-to-br from-purple-800/50 to-indigo-800/50 backdrop-blur-lg border-purple-500/30 p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <motion.div
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Crown className="w-6 h-6 text-white" />
                </motion.div>
                <div>
                  <div className="text-2xl font-bold text-white">Level {level}</div>
                  <div className="text-sm text-purple-200">Developer</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-yellow-400">{totalXP} XP</div>
                <div className="text-xs text-purple-200">{xpForNextLevel - totalXP} to next level</div>
              </div>
            </div>
            
            <div className="relative h-4 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-pink-500"
                initial={{ width: 0 }}
                whileInView={{ width: `${xpProgress}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                viewport={{ once: true }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
                {Math.round(xpProgress)}%
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className={`relative h-full p-4 text-center ${
                  achievement.unlocked 
                    ? 'bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-2 ' + achievement.borderColor
                    : 'bg-slate-800/50 border-slate-700 opacity-50'
                } backdrop-blur-sm overflow-hidden`}>
                  {/* Glowing effect for unlocked achievements */}
                  {achievement.unlocked && (
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${achievement.color} opacity-10`}
                      animate={{
                        opacity: [0.1, 0.2, 0.1]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                  
                  <div className="relative">
                    <motion.div
                      className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br ${achievement.color} flex items-center justify-center`}
                      animate={achievement.unlocked ? {
                        boxShadow: [
                          '0 0 20px rgba(255, 255, 255, 0.3)',
                          '0 0 30px rgba(255, 255, 255, 0.5)',
                          '0 0 20px rgba(255, 255, 255, 0.3)'
                        ]
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <h3 className={`font-bold mb-1 ${achievement.unlocked ? 'text-white' : 'text-slate-500'}`}>
                      {achievement.title}
                    </h3>
                    <p className={`text-xs mb-2 ${achievement.unlocked ? 'text-slate-300' : 'text-slate-600'}`}>
                      {achievement.description}
                    </p>
                    
                    {achievement.unlocked && (
                      <Badge className={`bg-gradient-to-r ${achievement.color} text-white border-0`}>
                        +{achievement.xp} XP
                      </Badge>
                    )}
                    
                    {!achievement.unlocked && (
                      <Badge variant="outline" className="border-slate-600 text-slate-500">
                        🔒 Locked
                      </Badge>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-purple-200">
            🎮 {achievements.filter(a => a.unlocked).length}/{achievements.length} achievements unlocked
          </p>
        </motion.div>
      </div>
    </section>
  );
}
