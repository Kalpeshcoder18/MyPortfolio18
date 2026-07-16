import { useState, useEffect, useRef } from 'react';
import { Bug, Trophy, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface BugPosition {
  x: number;
  y: number;
  id: number;
}

export function CatchTheBug() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bugs, setBugs] = useState<BugPosition[]>([]);
  const [highScore, setHighScore] = useState(0);
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const bugIdRef = useRef(0);

  useEffect(() => {
    if (!isPlaying || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsPlaying(false);
          if (score > highScore) {
            setHighScore(score);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, timeLeft, score, highScore]);

  useEffect(() => {
    if (!isPlaying) return;

    const spawnBug = () => {
      if (gameAreaRef.current) {
        const maxX = gameAreaRef.current.clientWidth - 60;
        const maxY = gameAreaRef.current.clientHeight - 60;
        
        const newBug: BugPosition = {
          x: Math.random() * maxX,
          y: Math.random() * maxY,
          id: bugIdRef.current++
        };

        setBugs((prev) => [...prev, newBug]);

        setTimeout(() => {
          setBugs((prev) => prev.filter((bug) => bug.id !== newBug.id));
        }, 2000);
      }
    };

    const interval = setInterval(spawnBug, 800);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
    setBugs([]);
  };

  const catchBug = (id: number) => {
    setBugs((prev) => prev.filter((bug) => bug.id !== id));
    setScore((prev) => prev + 10);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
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
            🎮 Debug Challenge
          </h2>
          <p className="text-xl text-purple-200">
            Think you're fast? Catch the bugs before time runs out!
          </p>
        </motion.div>

        <Card className="bg-white/10 backdrop-blur-lg border-white/20 p-8">
          {/* Game Stats */}
          <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{score}</div>
                <div className="text-sm text-purple-200">Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{timeLeft}s</div>
                <div className="text-sm text-purple-200">Time Left</div>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-2 text-yellow-400">
                  <Trophy className="w-5 h-5" />
                  <span className="text-2xl font-bold">{highScore}</span>
                </div>
                <div className="text-sm text-purple-200">Best Score</div>
              </div>
            </div>

            <Button
              onClick={startGame}
              disabled={isPlaying}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
            >
              <Zap className="w-4 h-4 mr-2" />
              {isPlaying ? 'Playing...' : 'Start Game'}
            </Button>
          </div>

          {/* Game Area */}
          <div
            ref={gameAreaRef}
            className="relative w-full h-96 bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg border-4 border-purple-500/50 overflow-hidden"
            style={{ cursor: isPlaying ? 'crosshair' : 'default' }}
          >
            {!isPlaying && timeLeft === 30 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Bug className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                  <p className="text-xl text-white mb-2">Ready to hunt some bugs?</p>
                  <p className="text-purple-300">Click Start Game to begin!</p>
                </div>
              </div>
            )}

            {!isPlaying && timeLeft === 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="text-center bg-purple-900/90 p-8 rounded-xl">
                  <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
                  <p className="text-3xl font-bold text-white mb-2">Game Over!</p>
                  <p className="text-xl text-purple-200 mb-4">Final Score: {score}</p>
                  {score === highScore && score > 0 && (
                    <p className="text-yellow-400 font-semibold mb-4">🎉 New High Score!</p>
                  )}
                  <Button
                    onClick={startGame}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    Play Again
                  </Button>
                </div>
              </motion.div>
            )}

            <AnimatePresence>
              {bugs.map((bug) => (
                <motion.button
                  key={bug.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => catchBug(bug.id)}
                  className="absolute"
                  style={{
                    left: `${bug.x}px`,
                    top: `${bug.y}px`
                  }}
                >
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                      y: [0, -5, 0]
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity
                    }}
                  >
                    <Bug className="w-12 h-12 text-red-500 drop-shadow-lg" />
                  </motion.div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-4 text-center text-sm text-purple-200">
            💡 Tip: Each bug caught = 10 points. How high can you score in 30 seconds?
          </div>
        </Card>
      </div>
    </section>
  );
}
