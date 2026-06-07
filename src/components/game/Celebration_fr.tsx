import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface CelebrationProps {
  isVisible: boolean;
  onClose: () => void;
}

const CelebrationFr = ({
  isVisible = true,
  onClose = () => {},
}: CelebrationProps) => {
  const [confetti, setConfetti] = useState<
    Array<{ id: number; x: number; y: number; size: number; color: string }>
  >([]);

  // Generate confetti pieces when the celebration becomes visible
  useEffect(() => {
    if (isVisible) {
      const newConfetti = [];
      for (let i = 0; i < 100; i++) {
        newConfetti.push({
          id: i,
          x: Math.random() * 100,
          y: -20 - Math.random() * 80, // Start above the screen
          size: 10 + Math.random() * 30, // Larger confetti pieces
          color: [
            "#FF0000", // Red
            "#00FF00", // Green
            "#0000FF", // Blue
            "#FFFF00", // Yellow
            "#FF00FF", // Magenta
            "#00FFFF", // Cyan
          ][Math.floor(Math.random() * 6)],
        });
      }
      setConfetti(newConfetti);

      // Play celebration sound
      const audio = new Audio("/celebration.mp3");
      audio.volume = 0.5;
      audio
        .play()
        .catch((error) => console.error("Error playing audio:", error));
    }
  }, [isVisible]);

  return (
    <Dialog open={isVisible} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-[90vw] h-[80vh] bg-gradient-to-b from-blue-900 to-purple-900 border-4 border-yellow-400">
        <DialogHeader>
          <DialogTitle className="text-center text-6xl font-bold text-yellow-300 mb-8">
            BINGO!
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
                x: [`${piece.x}vw`, `${piece.x + (Math.random() * 20 - 10)}vw`],
              }}
              transition={{
                duration: 4 + Math.random() * 6,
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
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <h1 className="text-8xl font-bold text-white mb-8 text-shadow-lg">
              FÉLICITATIONS!
            </h1>
            <h2 className="text-6xl font-bold text-yellow-300 mb-12">
              VOUS ÊTES LE GAGNANT!
            </h2>
            <Button
              onClick={onClose}
              className="text-4xl py-8 px-16 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-xl"
            >
              CONTINUER
            </Button>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CelebrationFr;
