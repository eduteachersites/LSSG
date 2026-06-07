import React, { useState, useEffect } from "react";
import BingoCardFr from "./BingoCard_fr";
import GameInfoFr from "./GameInfo_fr";
import CelebrationFr from "./Celebration_fr";

const BingoGameFr = () => {
  const [currentNumber, setCurrentNumber] = useState<number | null>(null);
  const [calledNumbers, setCalledNumbers] = useState<number[]>([]);
  const [isGameActive, setIsGameActive] = useState(false);
  const [isAutoMarkEnabled, setIsAutoMarkEnabled] = useState(true);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);
  const [availableNumbers, setAvailableNumbers] = useState<number[]>([]);

  // Initialize available numbers (1-75)
  useEffect(() => {
    const numbers = Array.from({ length: 75 }, (_, i) => i + 1);
    setAvailableNumbers(numbers);
  }, []);

  const startGame = () => {
    setIsGameActive(true);
    setCalledNumbers([]);
    setCurrentNumber(null);
    setShowCelebration(false);
    // Reset available numbers
    const numbers = Array.from({ length: 75 }, (_, i) => i + 1);
    setAvailableNumbers(numbers);
  };

  const callNextNumber = () => {
    if (availableNumbers.length === 0) {
      setIsGameActive(false);
      return;
    }

    const randomIndex = Math.floor(Math.random() * availableNumbers.length);
    const nextNumber = availableNumbers[randomIndex];

    setCurrentNumber(nextNumber);
    setCalledNumbers((prev) => [...prev, nextNumber]);
    setAvailableNumbers((prev) => prev.filter((num) => num !== nextNumber));

    // Play number call sound
    if (isSoundEnabled) {
      const audio = new Audio(`/number-call.mp3`);
      audio.volume = 0.3;
      audio
        .play()
        .catch((error) => console.error("Error playing audio:", error));
    }
  };

  const handleBingo = () => {
    setShowCelebration(true);
    setIsGameActive(false);
  };

  const closeCelebration = () => {
    setShowCelebration(false);
  };

  const toggleAutoMark = () => {
    setIsAutoMarkEnabled(!isAutoMarkEnabled);
  };

  const toggleSound = () => {
    setIsSoundEnabled(!isSoundEnabled);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-blue-800 mb-4">
            JEU DE BINGO
          </h1>
          <p className="text-2xl text-gray-600">
            Bingo grand écran conçu pour les aînés avec visibilité améliorée
          </p>
        </div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[800px]">
          {/* Left Side - Game Info */}
          <div className="order-2 lg:order-1">
            <GameInfoFr
              currentNumber={currentNumber}
              calledNumbers={calledNumbers}
              isGameActive={isGameActive}
              isAutoMarkEnabled={isAutoMarkEnabled}
              onStartGame={startGame}
              onToggleAutoMark={toggleAutoMark}
              onToggleSound={toggleSound}
              isSoundEnabled={isSoundEnabled}
              onCallNextNumber={callNextNumber}
            />
          </div>

          {/* Right Side - Bingo Card */}
          <div className="order-1 lg:order-2">
            <BingoCardFr
              autoMark={isAutoMarkEnabled}
              calledNumbers={calledNumbers}
              onBingo={handleBingo}
            />
          </div>
        </div>
      </div>

      {/* Celebration Modal */}
      <CelebrationFr isVisible={showCelebration} onClose={closeCelebration} />
    </div>
  );
};

export default BingoGameFr;
