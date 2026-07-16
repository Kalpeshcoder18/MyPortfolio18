import { useState, useEffect, useRef } from 'react';
import { Keyboard, Trophy, Zap, Target, Timer } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';

const codeSnippets = [
  "const greeting = 'Hello World';",
  "function add(a, b) { return a + b; }",
  "const array = [1, 2, 3, 4, 5];",
  "if (condition) { console.log('true'); }",
  "for (let i = 0; i < 10; i++) { }",
  "const promise = new Promise();",
  "async function fetchData() { }",
  "const obj = { key: 'value' };",
  "export default MyComponent;",
  "import React from 'react';"
];

export function CodingTypingGame() {
  const [currentSnippet, setCurrentSnippet] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [highScore, setHighScore] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const startTimeRef = useRef<number>(0);
  const correctCharsRef = useRef<number>(0);
  const totalCharsRef = useRef<number>(0);

  useEffect(() => {
    if (!isPlaying || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, timeLeft]);

  const startGame = () => {
    setIsPlaying(true);
    setTimeLeft(60);
    setScore(0);
    setUserInput('');
    setWpm(0);
    setAccuracy(100);
    correctCharsRef.current = 0;
    totalCharsRef.current = 0;
    startTimeRef.current = Date.now();
    loadNewSnippet();
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const endGame = () => {
    setIsPlaying(false);
    if (score > highScore) {
      setHighScore(score);
    }
  };

  const loadNewSnippet = () => {
    const randomSnippet = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
    setCurrentSnippet(randomSnippet);
    setUserInput('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isPlaying) return;

    const input = e.target.value;
    setUserInput(input);

    // Check if character is correct
    if (input.length > userInput.length) {
      totalCharsRef.current++;
      if (input[input.length - 1] === currentSnippet[input.length - 1]) {
        correctCharsRef.current++;
      }
    }

    // Calculate accuracy
    const acc = totalCharsRef.current > 0 
      ? (correctCharsRef.current / totalCharsRef.current) * 100 
      : 100;
    setAccuracy(Math.round(acc));

    // Calculate WPM
    const timeElapsed = (Date.now() - startTimeRef.current) / 1000 / 60;
    const wordsTyped = correctCharsRef.current / 5;
    const currentWpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
    setWpm(currentWpm);

    // Check if snippet is complete
    if (input === currentSnippet) {
      setScore((prev) => prev + 10);
      loadNewSnippet();
    }
  };

  const getCharacterColor = (index: number) => {
    if (index >= userInput.length) return 'text-slate-400';
    return userInput[index] === currentSnippet[index] ? 'text-green-400' : 'text-red-400';
  };

  return (
    <section className="py-24 bg-gradient-to-br from-cyan-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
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
            ⌨️ Developer Typing Challenge
          </h2>
          <p className="text-xl text-cyan-200">
            How fast can you type code? Test your typing speed!
          </p>
        </motion.div>

        <Card className="bg-white/10 backdrop-blur-lg border-white/20 p-8">
          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="text-center p-4 bg-white/5 rounded-lg">
              <Timer className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{timeLeft}s</div>
              <div className="text-sm text-cyan-200">Time</div>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-lg">
              <Target className="w-6 h-6 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{score}</div>
              <div className="text-sm text-cyan-200">Score</div>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-lg">
              <Zap className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{wpm}</div>
              <div className="text-sm text-cyan-200">WPM</div>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-lg">
              <Keyboard className="w-6 h-6 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{accuracy}%</div>
              <div className="text-sm text-cyan-200">Accuracy</div>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-lg">
              <Trophy className="w-6 h-6 text-orange-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{highScore}</div>
              <div className="text-sm text-cyan-200">Best</div>
            </div>
          </div>

          {/* Game Area */}
          <div className="bg-slate-900 rounded-lg p-8 mb-6 min-h-[200px] flex items-center justify-center">
            {!isPlaying && timeLeft === 60 ? (
              <div className="text-center">
                <Keyboard className="w-20 h-20 text-cyan-400 mx-auto mb-4" />
                <p className="text-xl text-white mb-2">Ready to test your coding speed?</p>
                <p className="text-cyan-300 mb-6">Type the code snippets as fast as you can!</p>
                <Button
                  onClick={startGame}
                  className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white text-lg px-8 py-6"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Start Typing
                </Button>
              </div>
            ) : !isPlaying && timeLeft === 0 ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-center"
              >
                <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
                <p className="text-3xl font-bold text-white mb-2">Time's Up!</p>
                <p className="text-xl text-cyan-200 mb-2">Score: {score}</p>
                <p className="text-lg text-cyan-300 mb-2">Speed: {wpm} WPM</p>
                <p className="text-lg text-cyan-300 mb-4">Accuracy: {accuracy}%</p>
                {score === highScore && score > 0 && (
                  <p className="text-yellow-400 font-semibold mb-4">🎉 New High Score!</p>
                )}
                <Button
                  onClick={startGame}
                  className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                >
                  Try Again
                </Button>
              </motion.div>
            ) : (
              <div className="w-full">
                <div className="text-2xl font-mono mb-4 text-center">
                  {currentSnippet.split('').map((char, index) => (
                    <span key={index} className={getCharacterColor(index)}>
                      {char}
                    </span>
                  ))}
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={userInput}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 text-white text-xl font-mono p-4 rounded border-2 border-cyan-500 focus:outline-none focus:border-cyan-400"
                  placeholder="Start typing..."
                  autoComplete="off"
                />
              </div>
            )}
          </div>

          <div className="text-center text-sm text-cyan-200">
            💡 Tip: Type accurately for higher scores. Each completed snippet = 10 points!
          </div>
        </Card>
      </div>
    </section>
  );
}
