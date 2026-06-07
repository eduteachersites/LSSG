import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Card = {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
};

const MatchingGameFr = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [confetti, setConfetti] = useState<
    Array<{ id: number; x: number; y: number; size: number; color: string }>
  >([]);
  const [moves, setMoves] = useState(0);

  // All available emojis for matching pairs
  const allEmojis = [
    "🐶",
    "🐱",
    "🐸",
    "🦋",
    "🐵",
    "🐼",
    "🦊",
    "🐻",
    "🐯",
    "🦁",
    "🐮",
    "🐷",
    "🐭",
    "🐹",
    "🐰",
    "🐨",
    "🐺",
    "🐸",
    "🐙",
    "🦀",
    "🐢",
    "🦎",
    "🐍",
    "🐊",
    "🦈",
    "🐬",
    "🐳",
    "🐋",
    "🐟",
    "🐠",
    "🐡",
    "🦆",
    "🐧",
    "🐦",
    "🐤",
    "🐣",
    "🐥",
    "🦅",
    "🦉",
    "🦇",
    "🍎",
    "🍊",
    "🍋",
    "🍌",
    "🍉",
    "🍇",
    "🍓",
    "🍈",
    "🍒",
    "🍑",
    "🥝",
    "🍍",
    "🥭",
    "🍅",
    "🍆",
    "🥑",
    "🥦",
    "🥕",
    "🌽",
    "🌶️",
    "⚽",
    "🏀",
    "🏈",
    "⚾",
    "🎾",
    "🏐",
    "🏉",
    "🎱",
    "🏓",
    "🏸",
    "🚗",
    "🚕",
    "🚙",
    "🚌",
    "🚎",
    "🏎️",
    "🚓",
    "🚑",
    "🚒",
    "🚐",
    "🛻",
    "🚚",
    "🚛",
    "🚜",
    "🏍️",
    "🛵",
    "🚲",
    "🛴",
    "🛹",
    "🚁",
    "✈️",
    "🚀",
    "🛸",
    "🚢",
    "⛵",
    "🚤",
    "⛴️",
    "🛥️",
    "🚂",
    "🚃",
  ];

  // Function to get random emojis for the game
  const getRandomEmojis = () => {
    const shuffled = [...allEmojis].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 4); // Get 4 random emojis for pairs
  };

  // Initialize game
  const initializeGame = () => {
    const gameCards: Card[] = [];
    let id = 0;

    // Get random emojis for this game
    const cardEmojis = getRandomEmojis();

    // Create pairs of cards
    cardEmojis.forEach((emoji) => {
      // Add two cards with the same emoji
      gameCards.push(
        {
          id: id++,
          emoji,
          isFlipped: false,
          isMatched: false,
        },
        {
          id: id++,
          emoji,
          isFlipped: false,
          isMatched: false,
        },
      );
    });

    // Shuffle the cards
    const shuffledCards = gameCards.sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
    setFlippedCards([]);
    setMatchedPairs(0);
    setGameWon(false);
    setShowCelebration(false);
    setConfetti([]);
    setMoves(0);
  };

  // Handle card click
  const handleCardClick = (cardId: number) => {
    const card = cards.find((c) => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched || flippedCards.length >= 2) {
      return;
    }

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    // Update card state to show it's flipped
    setCards((prevCards) =>
      prevCards.map((c) => (c.id === cardId ? { ...c, isFlipped: true } : c)),
    );

    // Check for match when two cards are flipped
    if (newFlippedCards.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstCardId, secondCardId] = newFlippedCards;
      const firstCard = cards.find((c) => c.id === firstCardId);
      const secondCard = cards.find((c) => c.id === secondCardId);

      if (firstCard && secondCard && firstCard.emoji === secondCard.emoji) {
        // Match found!
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((c) =>
              c.id === firstCardId || c.id === secondCardId
                ? { ...c, isMatched: true }
                : c,
            ),
          );
          setMatchedPairs((prev) => {
            const newMatched = prev + 1;
            if (newMatched === 4) {
              // All pairs matched - game won!
              setGameWon(true);
              setShowCelebration(true);
            }
            return newMatched;
          });
          setFlippedCards([]);
        }, 1000);
      } else {
        // No match - flip cards back
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((c) =>
              c.id === firstCardId || c.id === secondCardId
                ? { ...c, isFlipped: false }
                : c,
            ),
          );
          setFlippedCards([]);
        }, 1500);
      }
    }
  };

  // Generate confetti when celebration starts
  useEffect(() => {
    if (showCelebration) {
      const newConfetti = [];
      for (let i = 0; i < 150; i++) {
        newConfetti.push({
          id: i,
          x: Math.random() * 100,
          y: -20 - Math.random() * 80,
          size: 8 + Math.random() * 25,
          color: [
            "#FF0000",
            "#00FF00",
            "#0000FF",
            "#FFFF00",
            "#FF00FF",
            "#00FFFF",
            "#FFA500",
            "#800080",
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

  // Initialize game on component mount
  useEffect(() => {
    initializeGame();
  }, []);

  return (
    <div className="bg-white">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-bold text-purple-800">
          Jeu de Mémoire Grand Écran pour Aînés
        </h1>
      </header>

      {/* Game Stats */}
      <div className="text-center mb-8">
        <div className="flex justify-center gap-8">
          <div className="text-2xl font-semibold text-gray-700">
            Coups: <span className="text-purple-600">{moves}</span>
          </div>
          <div className="text-2xl font-semibold text-gray-700">
            Paires: <span className="text-green-600">{matchedPairs}/4</span>
          </div>
        </div>
        {gameWon && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-4xl font-bold text-green-600 mt-4"
          >
            🎉 Félicitations! Vous avez gagné! 🎉
          </motion.div>
        )}
      </div>

      {/* Game Board */}
      <div className="flex justify-center mb-8">
        <div className="grid grid-cols-4 gap-6 p-8 bg-white rounded-2xl shadow-lg max-w-4xl">
          {cards.map((card) => (
            <motion.button
              key={card.id}
              whileHover={{ scale: card.isMatched ? 1 : 1.05 }}
              whileTap={{ scale: card.isMatched ? 1 : 0.95 }}
              onClick={() => handleCardClick(card.id)}
              className={`
                w-32 h-32 text-6xl font-bold rounded-2xl transition-all duration-300 flex items-center justify-center
                ${
                  card.isMatched
                    ? "bg-green-200 border-4 border-green-500 cursor-default"
                    : card.isFlipped
                      ? "bg-blue-100 border-4 border-blue-500"
                      : "bg-gray-200 border-4 border-gray-400 hover:bg-gray-300 cursor-pointer"
                }
              `}
              disabled={card.isMatched || gameWon}
            >
              {card.isFlipped || card.isMatched ? (
                <motion.span
                  initial={{ scale: 0, rotateY: 180 }}
                  animate={{ scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {card.emoji}
                </motion.span>
              ) : (
                <motion.span
                  className="text-4xl text-gray-500"
                  animate={{ rotateY: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ❓
                </motion.span>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* New Game Button */}
      <div className="text-center">
        <Button
          onClick={initializeGame}
          size="lg"
          className="text-xl px-8 py-4 bg-purple-600 hover:bg-purple-700"
        >
          Nouveau Jeu
        </Button>
      </div>

      {/* Celebration Dialog */}
      <Dialog open={showCelebration} onOpenChange={setShowCelebration}>
        <DialogContent className="max-w-5xl w-[95vw] h-[85vh] bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 border-4 border-yellow-400">
          <DialogHeader>
            <DialogTitle className="text-center text-7xl font-bold text-yellow-300 mb-8">
              🎉 INCROYABLE! 🎉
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
                className="text-8xl font-bold text-white mb-6 text-shadow-lg"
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
                MÉMOIRE PARFAITE!
              </motion.h1>
              <motion.h2
                className="text-6xl font-bold text-yellow-300 mb-6"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Vous avez trouvé toutes les paires en {moves} coups!
              </motion.h2>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => {
                    setShowCelebration(false);
                    initializeGame();
                  }}
                  className="text-4xl py-8 px-16 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-2xl shadow-2xl border-4 border-white"
                >
                  🧠 REJOUER 🧠
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MatchingGameFr;
