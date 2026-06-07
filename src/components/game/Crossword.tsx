import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Cell = {
  letter: string;
  isRevealed: boolean;
  isPartOfWord: boolean;
  wordIndex?: number;
};

type Word = {
  word: string;
  startRow: number;
  startCol: number;
  direction: "horizontal" | "vertical";
  found: boolean;
};

const Crossword = () => {
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [words, setWords] = useState<Word[]>([]);
  const [selectedCells, setSelectedCells] = useState<
    { row: number; col: number }[]
  >([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [confetti, setConfetti] = useState<
    Array<{ id: number; x: number; y: number; size: number; color: string }>
  >([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [feedback, setFeedback] = useState<string>("");

  // Predefined words that fit in an 8x8 grid (3-8 letters)
  const wordList = [
    // 3-4 letter words
    "CAT",
    "DOG",
    "SUN",
    "MOON",
    "STAR",
    "TREE",
    "FISH",
    "BIRD",
    "BOOK",
    "GAME",
    "PLAY",
    "LOVE",
    "HOME",
    "FIRE",
    "WIND",
    "RAIN",
    "BLUE",
    "GOLD",
    "PINK",
    "CAKE",
    "MILK",
    "BEAR",
    "LION",
    "ROSE",
    "SNOW",
    "HOPE",
    "WARM",
    "COLD",
    "SOFT",
    "HARD",
    "FAST",
    "SLOW",

    // 5 letter words
    "HAPPY",
    "SMILE",
    "PEACE",
    "LIGHT",
    "HEART",
    "DREAM",
    "MAGIC",
    "SWEET",
    "BRAVE",
    "CLEAN",
    "FRESH",
    "QUIET",
    "SMART",
    "STRONG",
    "WORLD",
    "MUSIC",
    "DANCE",
    "LAUGH",
    "SHINE",
    "GRACE",
    "TRUST",
    "OCEAN",
    "BEACH",
    "CLOUD",
    "STORM",
    "EARTH",
    "PLANT",
    "FLOWER",

    // 6 letter words
    "FAMILY",
    "FRIEND",
    "GARDEN",
    "NATURE",
    "SUMMER",
    "WINTER",
    "SPRING",
    "AUTUMN",
    "BRIGHT",
    "GENTLE",
    "KINDLY",
    "LOVELY",
    "SIMPLE",
    "WONDER",
    "BEAUTY",
    "GOLDEN",
    "SILVER",
    "PURPLE",
    "ORANGE",
    "YELLOW",
    "FOREST",
    "MEADOW",
    "STREAM",
    "VALLEY",

    // 7 letter words
    "RAINBOW",
    "SUNRISE",
    "EVENING",
    "MORNING",
    "FREEDOM",
    "JOURNEY",
    "HARMONY",
    "BALANCE",
    "COMFORT",
    "COURAGE",
    "WISDOM",
    "HEALTHY",
    "PERFECT",
    "AMAZING",
    "AWESOME",
    "SPECIAL",
    "FOREVER",
    "WELCOME",
    "CRYSTAL",
    "DIAMOND",
    "EMERALD",
    "SAPPHIRE",
    "TRIUMPH",
    "VICTORY",

    // 8 letter words
    "SUNSHINE",
    "MOONLIGHT",
    "STARLIGHT",
    "PEACEFUL",
    "CHEERFUL",
    "GRATEFUL",
    "THANKFUL",
    "POWERFUL",
    "GRACEFUL",
    "COLORFUL",
    "BEAUTIFUL",
    "WONDERFUL",
    "MARVELOUS",
    "SPLENDID",
    "GLORIOUS",
    "MAJESTIC",
    "TRANQUIL",
    "SERENITY",
    "PARADISE",
    "TREASURE",
  ];

  // Initialize empty 8x8 grid
  const initializeGrid = (): Cell[][] => {
    return Array(8)
      .fill(null)
      .map(() =>
        Array(8)
          .fill(null)
          .map(() => ({
            letter: "",
            isRevealed: false,
            isPartOfWord: false,
          })),
      );
  };

  // Check if a word can be placed at given position
  const canPlaceWord = (
    grid: Cell[][],
    word: string,
    row: number,
    col: number,
    direction: "horizontal" | "vertical",
  ): boolean => {
    if (direction === "horizontal") {
      if (col + word.length > 8) return false;
      for (let i = 0; i < word.length; i++) {
        const cell = grid[row][col + i];
        if (cell.letter !== "" && cell.letter !== word[i]) return false;
      }
    } else {
      if (row + word.length > 8) return false;
      for (let i = 0; i < word.length; i++) {
        const cell = grid[row + i][col];
        if (cell.letter !== "" && cell.letter !== word[i]) return false;
      }
    }
    return true;
  };

  // Place a word in the grid
  const placeWord = (
    grid: Cell[][],
    word: string,
    row: number,
    col: number,
    direction: "horizontal" | "vertical",
    wordIndex: number,
  ): void => {
    if (direction === "horizontal") {
      for (let i = 0; i < word.length; i++) {
        grid[row][col + i] = {
          letter: word[i],
          isRevealed: false,
          isPartOfWord: true,
          wordIndex,
        };
      }
    } else {
      for (let i = 0; i < word.length; i++) {
        grid[row + i][col] = {
          letter: word[i],
          isRevealed: false,
          isPartOfWord: true,
          wordIndex,
        };
      }
    }
  };

  // Fill empty cells with random letters
  const fillEmptyCells = (grid: Cell[][]): void => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if (grid[row][col].letter === "") {
          grid[row][col] = {
            letter: letters[Math.floor(Math.random() * letters.length)],
            isRevealed: false,
            isPartOfWord: false,
          };
        }
      }
    }
  };

  // Generate crossword puzzle
  const generateCrossword = (): void => {
    let newGrid = initializeGrid();
    let newWords: Word[] = [];
    let attempts = 0;
    const maxAttempts = 1000;

    // Shuffle word list and take first 10
    const shuffledWords = [...wordList]
      .sort(() => Math.random() - 0.5)
      .slice(0, 10);

    for (
      let wordIndex = 0;
      wordIndex < shuffledWords.length && attempts < maxAttempts;
      wordIndex++
    ) {
      const word = shuffledWords[wordIndex];
      let placed = false;
      let wordAttempts = 0;

      while (!placed && wordAttempts < 100) {
        const direction = Math.random() < 0.5 ? "horizontal" : "vertical";
        const row = Math.floor(Math.random() * 8);
        const col = Math.floor(Math.random() * 8);

        if (canPlaceWord(newGrid, word, row, col, direction)) {
          placeWord(newGrid, word, row, col, direction, wordIndex);
          newWords.push({
            word,
            startRow: row,
            startCol: col,
            direction,
            found: false,
          });
          placed = true;
        }
        wordAttempts++;
      }

      if (!placed) {
        // If we can't place this word, try the next one
        wordIndex--;
      }
      attempts++;
    }

    // Fill remaining cells with random letters
    fillEmptyCells(newGrid);

    setGrid(newGrid);
    setWords(newWords);
    setFoundWords([]);
    setSelectedCells([]);
    setGameStarted(true);
    setShowCelebration(false);
    setConfetti([]);
    setFeedback("");
  };

  // Handle cell click
  const handleCellClick = (row: number, col: number): void => {
    if (!gameStarted) return;

    const cellKey = `${row}-${col}`;
    const isAlreadySelected = selectedCells.some(
      (cell) => cell.row === row && cell.col === col,
    );

    if (isAlreadySelected) {
      // Deselect cell
      setSelectedCells((prev) =>
        prev.filter((cell) => !(cell.row === row && cell.col === col)),
      );
    } else {
      // Select cell
      setSelectedCells((prev) => [...prev, { row, col }]);
    }
  };

  // Check for word matches
  const checkForWords = (): void => {
    if (selectedCells.length < 3) return;

    // Sort selected cells to form potential words
    const sortedCells = [...selectedCells].sort((a, b) => {
      if (a.row === b.row) return a.col - b.col;
      return a.row - b.row;
    });

    // Check if selected cells form a straight line (horizontal or vertical)
    const isHorizontal = sortedCells.every(
      (cell) => cell.row === sortedCells[0].row,
    );
    const isVertical = sortedCells.every(
      (cell) => cell.col === sortedCells[0].col,
    );

    if (!isHorizontal && !isVertical) return;

    // Check if cells are consecutive
    let isConsecutive = true;
    for (let i = 1; i < sortedCells.length; i++) {
      const prev = sortedCells[i - 1];
      const curr = sortedCells[i];
      if (isHorizontal && curr.col !== prev.col + 1) {
        isConsecutive = false;
        break;
      }
      if (isVertical && curr.row !== prev.row + 1) {
        isConsecutive = false;
        break;
      }
    }

    if (!isConsecutive) return;

    // Form the word from selected cells
    const selectedWord = sortedCells
      .map((cell) => grid[cell.row][cell.col].letter)
      .join("");

    // Check if this matches any of our hidden words
    const matchedWord = words.find((word) => {
      if (word.found) return false;
      if (word.word !== selectedWord) return false;

      // Check if the selection matches the word's position and direction
      if (word.direction === "horizontal" && isHorizontal) {
        return (
          word.startRow === sortedCells[0].row &&
          word.startCol === sortedCells[0].col &&
          sortedCells.length === word.word.length
        );
      }
      if (word.direction === "vertical" && isVertical) {
        return (
          word.startCol === sortedCells[0].col &&
          word.startRow === sortedCells[0].row &&
          sortedCells.length === word.word.length
        );
      }
      return false;
    });

    if (matchedWord) {
      // Mark word as found
      setWords((prev) =>
        prev.map((w) =>
          w.word === matchedWord.word ? { ...w, found: true } : w,
        ),
      );
      setFoundWords((prev) => [...prev, matchedWord.word]);
      setFeedback(`Great! You found "${matchedWord.word}"!`);

      // Reveal the word in the grid
      setGrid((prev) => {
        const newGrid = prev.map((row) => [...row]);
        selectedCells.forEach((cell) => {
          newGrid[cell.row][cell.col].isRevealed = true;
        });
        return newGrid;
      });

      // Clear selection
      setSelectedCells([]);

      // Check if all words are found
      const allWordsFound =
        words
          .filter((w) => w.word !== matchedWord.word)
          .every((w) => w.found) && foundWords.length + 1 === words.length;
      if (allWordsFound) {
        setShowCelebration(true);
      }

      setTimeout(() => setFeedback(""), 2000);
    }
  };

  // Clear selection
  const clearSelection = (): void => {
    setSelectedCells([]);
  };

  // Check for words whenever selection changes
  useEffect(() => {
    if (selectedCells.length >= 3) {
      checkForWords();
    }
  }, [selectedCells]);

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

  return (
    <div className="bg-white">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-bold text-indigo-800">
          Large Screen Seniors' Crossword
        </h1>
        <p className="text-lg text-gray-600 mt-2">
          Find 10 hidden words in the 8x8 grid! Click and drag to select words.
        </p>
      </header>

      {!gameStarted ? (
        /* Start Screen */
        <div className="text-center">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-gray-700 mb-4">
              Ready to Play Crossword?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Find all 10 hidden words in the puzzle. Words can be horizontal or
              vertical.
            </p>
          </div>
          <Button
            onClick={generateCrossword}
            size="lg"
            className="text-2xl px-12 py-6 bg-indigo-600 hover:bg-indigo-700"
          >
            Start New Game
          </Button>
        </div>
      ) : (
        /* Game Screen */
        <>
          {/* Game Stats */}
          <div className="text-center mb-8">
            <div className="flex justify-center gap-8 mb-4">
              <div className="text-2xl font-semibold text-gray-700">
                Words Found:{" "}
                <span className="text-indigo-600">{foundWords.length}</span> /{" "}
                <span className="text-gray-500">{words.length}</span>
              </div>
              <div className="text-2xl font-semibold text-gray-700">
                Selected:{" "}
                <span className="text-purple-600">{selectedCells.length}</span>{" "}
                cells
              </div>
            </div>
            {feedback && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-2xl font-bold text-green-600"
              >
                {feedback}
              </motion.div>
            )}
          </div>

          {/* Game Layout with Word List and Grid */}
          <div className="flex justify-center gap-8 mb-8">
            {/* Word List */}
            <div className="bg-white rounded-2xl shadow-lg p-6 w-80">
              <h3 className="text-2xl font-semibold text-center mb-4 text-gray-700">
                Words to Find
              </h3>
              <div className="space-y-2">
                {words.map((word, index) => (
                  <div
                    key={index}
                    className={`px-4 py-3 rounded-lg text-center font-semibold text-lg ${
                      word.found
                        ? "bg-green-100 text-green-800 line-through"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {word.word}
                  </div>
                ))}
              </div>
            </div>

            {/* Crossword Grid */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="grid grid-cols-8 gap-1 mb-4">
                {grid.map((row, rowIndex) =>
                  row.map((cell, colIndex) => {
                    const isSelected = selectedCells.some(
                      (selected) =>
                        selected.row === rowIndex && selected.col === colIndex,
                    );

                    return (
                      <motion.button
                        key={`${rowIndex}-${colIndex}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleCellClick(rowIndex, colIndex)}
                        className={`
                          w-12 h-12 text-lg font-bold border-2 rounded-md transition-all duration-200 flex items-center justify-center
                          ${
                            cell.isRevealed
                              ? "bg-green-200 border-green-500 text-green-800"
                              : isSelected
                                ? "bg-purple-200 border-purple-500 text-purple-800"
                                : "bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200"
                          }
                        `}
                      >
                        {cell.letter}
                      </motion.button>
                    );
                  }),
                )}
              </div>

              {/* Control Buttons */}
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={clearSelection}
                  variant="outline"
                  size="lg"
                  disabled={selectedCells.length === 0}
                  className="text-lg px-6"
                >
                  Clear Selection
                </Button>
                <Button
                  onClick={generateCrossword}
                  size="lg"
                  className="text-lg px-6 bg-indigo-600 hover:bg-indigo-700"
                >
                  New Game
                </Button>
              </div>
            </div>
          </div>

          {/* Found Words */}
          {foundWords.length > 0 && (
            <div className="flex justify-center mb-8">
              <div className="bg-white rounded-2xl shadow-lg p-6 max-w-4xl">
                <h3 className="text-2xl font-semibold text-center mb-4 text-gray-700">
                  Words Found
                </h3>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                  {foundWords.map((word, index) => (
                    <motion.div
                      key={index}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="bg-green-100 text-green-800 px-3 py-2 rounded-lg text-center font-semibold"
                    >
                      {word}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Celebration Dialog */}
      <Dialog open={showCelebration} onOpenChange={setShowCelebration}>
        <DialogContent className="max-w-5xl w-[95vw] h-[85vh] bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 border-4 border-yellow-400">
          <DialogHeader>
            <DialogTitle className="text-center text-7xl font-bold text-yellow-300 mb-8">
              🎉 CROSSWORD MASTER! 🎉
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
                FANTASTIC!
              </motion.h1>
              <motion.h2
                className="text-6xl font-bold text-yellow-300 mb-12"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                You found all {words.length} words!
              </motion.h2>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => {
                    setShowCelebration(false);
                    generateCrossword();
                  }}
                  className="text-4xl py-8 px-16 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-2xl shadow-2xl border-4 border-white"
                >
                  🧩 PLAY AGAIN 🧩
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Crossword;
