import { useState, useEffect } from 'react';
import { Gamepad2, Trophy, RotateCcw, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface CardType {
  id: number;
  icon: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const cardIcons = ['⚛️', '🔥', '💻', '🚀', '⚡', '🎮'];

export function MemoryCardGame() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timer, setTimer] = useState(0);
  const [bestTime, setBestTime] = useState<number | null>(null);
  const [isWon, setIsWon] = useState(false);

  useEffect(() => {
    if (isPlaying && !isWon) {
      const interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, isWon]);

  useEffect(() => {
    if (matches === 6 && isPlaying) {
      setIsWon(true);
      setIsPlaying(false);
      if (bestTime === null || timer < bestTime) {
        setBestTime(timer);
      }
    }
  }, [matches, isPlaying, timer, bestTime]);

  const initializeGame = () => {
    const shuffledCards = [...cardIcons, ...cardIcons]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({
        id: index,
        icon,
        isFlipped: false,
        isMatched: false
      }));
    
    setCards(shuffledCards);
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
    setTimer(0);
    setIsPlaying(true);
    setIsWon(false);
  };

  const handleCardClick = (id: number) => {
    if (!isPlaying || flippedCards.length === 2 || cards[id].isMatched || flippedCards.includes(id)) {
      return;
    }

    const newFlippedCards = [...flippedCards, id];
    setFlippedCards(newFlippedCards);

    const newCards = cards.map((card) =>
      card.id === id ? { ...card, isFlipped: true } : card
    );
    setCards(newCards);

    if (newFlippedCards.length === 2) {
      setMoves((prev) => prev + 1);
      
      const [firstId, secondId] = newFlippedCards;
      if (cards[firstId].icon === cards[secondId].icon) {
        // Match found
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card) =>
              card.id === firstId || card.id === secondId
                ? { ...card, isMatched: true }
                : card
            )
          );
          setMatches((prev) => prev + 1);
          setFlippedCards([]);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card) =>
              card.id === firstId || card.id === secondId
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section className="py-16 bg-gradient-to-br from-pink-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            🎮 Memory Match Challenge
          </h2>
          <p className="text-lg text-pink-200">
            Test your memory - Match all pairs as fast as you can!
          </p>
        </motion.div>

        <Card className="bg-white/10 backdrop-blur-lg border-white/20 p-6 max-w-2xl mx-auto">
          {/* Stats - Compact */}
          <div className="flex justify-center items-center gap-6 mb-6 flex-wrap">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{formatTime(timer)}</div>
              <div className="text-xs text-pink-200">Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{moves}</div>
              <div className="text-xs text-pink-200">Moves</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{matches}/6</div>
              <div className="text-xs text-pink-200">Matches</div>
            </div>
            {bestTime !== null && (
              <div className="text-center">
                <div className="flex items-center gap-1 text-yellow-400">
                  <Trophy className="w-4 h-4" />
                  <span className="text-xl font-bold">{formatTime(bestTime)}</span>
                </div>
                <div className="text-xs text-pink-200">Best</div>
              </div>
            )}
            <Button
              onClick={initializeGame}
              size="sm"
              className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              {isPlaying ? 'Restart' : 'New'}
            </Button>
          </div>

          {/* Game Board - Compact 3x4 grid */}
          {cards.length === 0 ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Gamepad2 className="w-16 h-16 text-pink-400 mx-auto mb-3" />
                <p className="text-lg text-white mb-2">Ready to test your memory?</p>
                <Button
                  onClick={initializeGame}
                  className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-6 py-3"
                >
                  <Star className="w-4 h-4 mr-2" />
                  Start Game
                </Button>
              </div>
            </div>
          ) : (
            <div className="relative max-w-lg mx-auto">
              <div className="grid grid-cols-3 md:grid-cols-4 gap-3 mb-4">
                {cards.map((card) => (
                  <motion.button
                    key={card.id}
                    onClick={() => handleCardClick(card.id)}
                    className={`aspect-square rounded-lg flex items-center justify-center text-3xl md:text-4xl cursor-pointer transition-all ${
                      card.isMatched
                        ? 'bg-gradient-to-br from-green-500 to-emerald-500'
                        : card.isFlipped
                        ? 'bg-gradient-to-br from-pink-500 to-purple-500'
                        : 'bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{
                      rotateY: card.isFlipped || card.isMatched ? 0 : 180
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {card.isFlipped || card.isMatched ? (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {card.icon}
                      </motion.span>
                    ) : (
                      <span className="text-white text-xl md:text-2xl">?</span>
                    )}
                  </motion.button>
                ))}
              </div>
              
              {/* Win Screen Overlay */}
              <AnimatePresence>
                {isWon && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute inset-0 bg-black/90 backdrop-blur-sm rounded-lg flex items-center justify-center"
                  >
                    <div className="text-center p-6">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-3" />
                      </motion.div>
                      <h3 className="text-2xl font-bold text-white mb-2">🎉 You Won!</h3>
                      <p className="text-lg text-pink-200 mb-1">Time: {formatTime(timer)}</p>
                      <p className="text-lg text-pink-200 mb-3">Moves: {moves}</p>
                      {timer === bestTime && (
                        <p className="text-yellow-400 font-semibold mb-3">⭐ New Record!</p>
                      )}
                      <Button
                        onClick={initializeGame}
                        size="sm"
                        className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
                      >
                        Play Again
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          <div className="text-center text-xs text-pink-200">
            💡 Remember card positions to win faster with fewer moves!
          </div>
        </Card>
      </div>
    </section>
  );
}