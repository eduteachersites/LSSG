import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Player = "X" | "O" | null;

const TicTacToeFr = () => {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<"X" | "O">("X");
  const [winner, setWinner] = useState<Player>(null);
  const [gameOver, setGameOver] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [confetti, setConfetti] = useState<
    Array<{ id: number; x: number; y: number; size: number; color: string }>
  >([]);

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columns
    [0, 4, 8],
    [2, 4, 6], // diagonals
  ];

  const checkWinner = (newBoard: Player[]) => {
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ) {
        return newBoard[a];
      }
    }
    return null;
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      setGameOver(true);
      setShowCelebration(true);
    } else if (newBoard.every((cell) => cell !== null)) {
      setGameOver(true);
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
    setGameOver(false);
    setShowCelebration(false);
    setConfetti([]);
  };

  // Generate confetti pieces when celebration becomes visible
  useEffect(() => {
    if (showCelebration) {
      const newConfetti = [];
      for (let i = 0; i < 150; i++) {
        newConfetti.push({
          id: i,
          x: Math.random() * 100,
          y: -20 - Math.random() * 80, // Start above the screen
          size: 8 + Math.random() * 25, // Larger confetti pieces
          color: [
            "#FF0000", // Red
            "#00FF00", // Green
            "#0000FF", // Blue
            "#FFFF00", // Yellow
            "#FF00FF", // Magenta
            "#00FFFF", // Cyan
            "#FFA500", // Orange
            "#800080", // Purple
          ][Math.floor(Math.random() * 8)],
        });
      }
      setConfetti(newConfetti);

      // Play celebration sound
      const audio = new Audio("/celebration.mp3");
      audio.volume = 0.7;
      audio
        .play()
        .catch((error) => console.error("Error playing audio:", error));
    }
  }, [showCelebration]);

  return (
    <div className="bg-white">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-bold text-blue-800">
          Tic Tac Toe Grand Écran pour Aînés
        </h1>
      </header>

      {/* Game Status */}
      <div className="text-center mb-8">
        {winner ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-4xl font-bold text-green-600"
          >
            🎉 Joueur {winner} Gagne! 🎉
          </motion.div>
        ) : gameOver ? (
          <div className="text-4xl font-bold text-orange-600">Match Nul!</div>
        ) : (
          <div className="text-3xl font-semibold text-gray-700">
            Joueur Actuel:{" "}
            <span className="text-blue-600">{currentPlayer}</span>
          </div>
        )}
      </div>

      {/* Game Board */}
      <div className="flex justify-center mb-8">
        <div className="grid grid-cols-3 gap-4 p-6 bg-white rounded-2xl shadow-lg">
          {board.map((cell, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCellClick(index)}
              className="w-24 h-24 text-4xl font-bold border-2 border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center"
              disabled={!!cell || winner || gameOver}
            >
              {cell && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={cell === "X" ? "text-red-500" : "text-blue-500"}
                >
                  {cell}
                </motion.span>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <div className="text-center">
        <Button
          onClick={resetGame}
          size="lg"
          className="text-xl px-8 py-4 bg-blue-600 hover:bg-blue-700"
        >
          Nouveau Jeu
        </Button>
      </div>

      {/* Celebration Dialog */}
      <Dialog open={showCelebration} onOpenChange={setShowCelebration}>
        <DialogContent className="max-w-5xl w-[95vw] h-[85vh] bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 border-4 border-yellow-400">
          <DialogHeader>
            <DialogTitle className="text-center text-7xl font-bold text-yellow-300 mb-8">
              🎉 GAGNANT! 🎉
            </DialogTitle>
          </DialogHeader>

          <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
            {/* Confetti animation */}
            {confetti.map((piece) => (
              <motion.div
                key={piece.id}
                className="absolute rounded-md"
                initial={{
                  x: `${piece.x}vw`,
                  y: `${piece.y}vh`,
                  rotate: 0,
                }}
                animate={{
                  y: "120vh",
                  rotate: 360,
                  x: [
                    `${piece.x}vw`,
                    `${piece.x + (Math.random() * 30 - 15)}vw`,
                  ],
                }}
                transition={{
                  duration: 3 + Math.random() * 4,
                  ease: "linear",
                  repeat: Infinity,
                  repeatType: "loop",
                }}
                style={{
                  width: `${piece.size}px`,
                  height: `${piece.size}px`,
                  backgroundColor: piece.color,
                }}
              />
            ))}

            {/* Winner message */}
            <motion.div
              className="text-center z-10"
              initial={{ scale: 0.3, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring", bounce: 0.6 }}
            >
              <motion.h1
                className="text-9xl font-bold text-white mb-6 text-shadow-lg"
                animate={{
                  textShadow: [
                    "0 0 20px #fff",
                    "0 0 30px #ff0",
                    "0 0 40px #f0f",
                    "0 0 30px #0ff",
                    "0 0 20px #fff",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                JOUEUR {winner}
              </motion.h1>
              <motion.h2
                className="text-7xl font-bold text-yellow-300 mb-12"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                GAGNE LE JEU!
              </motion.h2>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => {
                    setShowCelebration(false);
                    resetGame();
                  }}
                  className="text-4xl py-8 px-16 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-2xl shadow-2xl border-4 border-white"
                >
                  🎮 REJOUER 🎮
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TicTacToeFr;
