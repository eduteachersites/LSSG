import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface BingoCardProps {
  autoMark?: boolean;
  calledNumbers?: number[];
  onBingo?: () => void;
}

type BingoCell = {
  number: number | string;
  marked: boolean;
};

const BingoCardFr = ({
  autoMark = false,
  calledNumbers = [],
  onBingo = () => {},
}: BingoCardProps) => {
  const [card, setCard] = useState<BingoCell[][]>([]);
  const [hasBingo, setHasBingo] = useState(false);

  // Generate a random bingo card on component mount
  useEffect(() => {
    generateCard();
  }, []);

  // Check for bingo when marked cells change
  useEffect(() => {
    if (card.length > 0) {
      const bingo = checkForBingo();
      if (bingo && !hasBingo) {
        setHasBingo(true);
        onBingo();
      }
    }
  }, [card]);

  // Mark numbers automatically when in auto mode
  useEffect(() => {
    if (autoMark && calledNumbers.length > 0 && card.length > 0) {
      const lastCalledNumber = calledNumbers[calledNumbers.length - 1];
      markNumberOnCard(lastCalledNumber);
    }
  }, [calledNumbers, autoMark]);

  const generateCard = () => {
    // Bingo card has 5 columns (B, I, N, G, O)
    // Each column has numbers in specific ranges:
    // B: 1-15, I: 16-30, N: 31-45, G: 46-60, O: 61-75
    const ranges = [
      { min: 1, max: 15 }, // B column
      { min: 16, max: 30 }, // I column
      { min: 31, max: 45 }, // N column
      { min: 46, max: 60 }, // G column
      { min: 61, max: 75 }, // O column
    ];

    const newCard: BingoCell[][] = [];

    // Generate 5 columns
    for (let col = 0; col < 5; col++) {
      const column: BingoCell[] = [];
      const { min, max } = ranges[col];
      const availableNumbers = Array.from(
        { length: max - min + 1 },
        (_, i) => min + i,
      );

      // Shuffle available numbers
      for (let i = availableNumbers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [availableNumbers[i], availableNumbers[j]] = [
          availableNumbers[j],
          availableNumbers[i],
        ];
      }

      // Pick 5 numbers for this column
      for (let row = 0; row < 5; row++) {
        // Center is always FREE
        if (col === 2 && row === 2) {
          column.push({ number: "G", marked: true });
        } else {
          column.push({ number: availableNumbers[row], marked: false });
        }
      }

      newCard.push(column);
    }

    setCard(newCard);
    setHasBingo(false);
  };

  const markNumberOnCard = (number: number) => {
    setCard((prevCard) => {
      const newCard = [...prevCard];
      for (let col = 0; col < 5; col++) {
        for (let row = 0; row < 5; row++) {
          if (newCard[col][row].number === number) {
            newCard[col][row] = { ...newCard[col][row], marked: true };
          }
        }
      }
      return newCard;
    });
  };

  const handleCellClick = (col: number, row: number) => {
    if (!autoMark) {
      setCard((prevCard) => {
        const newCard = [...prevCard];
        newCard[col][row] = {
          ...newCard[col][row],
          marked: !newCard[col][row].marked,
        };
        return newCard;
      });
    }
  };

  const checkForBingo = () => {
    // Check rows
    for (let row = 0; row < 5; row++) {
      let rowBingo = true;
      for (let col = 0; col < 5; col++) {
        if (!card[col][row].marked) {
          rowBingo = false;
          break;
        }
      }
      if (rowBingo) return true;
    }

    // Check columns
    for (let col = 0; col < 5; col++) {
      let colBingo = true;
      for (let row = 0; row < 5; row++) {
        if (!card[col][row].marked) {
          colBingo = false;
          break;
        }
      }
      if (colBingo) return true;
    }

    // Check diagonal (top-left to bottom-right)
    let diag1Bingo = true;
    for (let i = 0; i < 5; i++) {
      if (!card[i][i].marked) {
        diag1Bingo = false;
        break;
      }
    }
    if (diag1Bingo) return true;

    // Check diagonal (top-right to bottom-left)
    let diag2Bingo = true;
    for (let i = 0; i < 5; i++) {
      if (!card[4 - i][i].marked) {
        diag2Bingo = false;
        break;
      }
    }
    if (diag2Bingo) return true;

    return false;
  };

  // Transpose the card for rendering (convert columns to rows)
  const transposedCard =
    card.length > 0
      ? Array.from({ length: 5 }, (_, rowIndex) =>
          Array.from({ length: 5 }, (_, colIndex) => card[colIndex][rowIndex]),
        )
      : [];

  const bingoLetters = ["B", "I", "N", "G", "O"];

  return (
    <Card className="w-full h-full p-4 bg-white shadow-lg rounded-xl">
      <div className="flex flex-col h-full">
        {/* BINGO header */}
        <div className="flex justify-between mb-4">
          {bingoLetters.map((letter, index) => (
            <div
              key={index}
              className="flex-1 text-center text-5xl font-bold text-blue-700"
            >
              {letter}
            </div>
          ))}
        </div>

        {/* Bingo card grid */}
        <div className="flex-1 grid grid-rows-5 gap-2">
          {transposedCard.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-5 gap-2 h-full">
              {row.map((cell, colIndex) => (
                <motion.div
                  key={colIndex}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCellClick(colIndex, rowIndex)}
                  className={cn(
                    "flex items-center justify-center rounded-lg border-4 cursor-pointer transition-all",
                    "text-4xl md:text-5xl lg:text-6xl font-bold",
                    cell.marked
                      ? "bg-blue-600 text-white border-blue-800"
                      : "bg-white text-gray-800 border-gray-300 hover:border-blue-400",
                    cell.number === "G" &&
                      "bg-yellow-400 text-black border-yellow-600",
                  )}
                >
                  {cell.number}
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        {/* Note explaining G */}
        <div className="mt-4 text-center">
          <p className="text-lg text-gray-600">
            <span className="font-semibold">Note:</span> Le "G" au centre veut
            dire "GRATUIT"
          </p>
        </div>
      </div>
    </Card>
  );
};

export default BingoCardFr;
