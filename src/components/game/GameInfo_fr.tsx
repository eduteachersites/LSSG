import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Volume2, VolumeX } from "lucide-react";

interface GameInfoProps {
  currentNumber: number | null;
  calledNumbers: number[];
  isGameActive: boolean;
  isAutoMarkEnabled: boolean;
  onStartGame: () => void;
  onToggleAutoMark: () => void;
  onToggleSound: () => void;
  isSoundEnabled: boolean;
  countdown?: number;
  onCallNextNumber?: () => void;
}

const GameInfoFr = ({
  currentNumber = null,
  calledNumbers = [],
  isGameActive = false,
  isAutoMarkEnabled = true,
  onStartGame = () => {},
  onToggleAutoMark = () => {},
  onToggleSound = () => {},
  isSoundEnabled = true,
  countdown = 0,
  onCallNextNumber = () => {},
}: GameInfoProps) => {
  return (
    <div className="flex flex-col h-full gap-6 p-6 bg-slate-50">
      {/* Current Number Display */}
      <Card className="flex-1 border-4 border-primary shadow-xl">
        <CardHeader className="pb-2">
          <CardTitle className="text-4xl text-center">Numéro Actuel</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center">
          {currentNumber ? (
            <div className="flex flex-col items-center">
              <span className="text-9xl font-bold text-primary">
                {currentNumber}
              </span>
              <span className="text-3xl mt-4">
                {currentNumber <= 15
                  ? "B"
                  : currentNumber <= 30
                    ? "I"
                    : currentNumber <= 45
                      ? "N"
                      : currentNumber <= 60
                        ? "G"
                        : "O"}
                {currentNumber}
              </span>
            </div>
          ) : (
            <span className="text-4xl text-gray-400">
              {isGameActive ? "Tirage..." : "Jeu non commencé"}
            </span>
          )}
        </CardContent>
      </Card>

      {/* Game Controls */}
      <Card className="border-2 shadow-lg">
        <CardHeader className="pb-2">
          <CardTitle className="text-3xl">Contrôles du Jeu</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-between items-center">
            <span className="text-2xl font-medium">Commencer le Jeu</span>
            <Button
              size="lg"
              className="text-2xl py-6 px-8"
              onClick={onStartGame}
              disabled={isGameActive}
            >
              {isGameActive ? "Jeu en Cours" : "Commencer"}
            </Button>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-2xl font-medium">
              Appeler le Prochain Numéro
            </span>
            <Button
              size="lg"
              className="text-2xl py-6 px-8"
              onClick={onCallNextNumber}
              disabled={!isGameActive}
              variant="outline"
            >
              Appeler Suivant
            </Button>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-2xl font-medium">Marquage Automatique</span>
            <Switch
              checked={isAutoMarkEnabled}
              onCheckedChange={onToggleAutoMark}
              className="scale-150"
            />
          </div>

          <div className="flex justify-between items-center">
            <span className="text-2xl font-medium">Effets Sonores</span>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12"
              onClick={onToggleSound}
            >
              {isSoundEnabled ? (
                <Volume2 className="h-6 w-6" />
              ) : (
                <VolumeX className="h-6 w-6" />
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Called Numbers */}
      <Card className="flex-1 border-2 shadow-lg">
        <CardHeader className="pb-2">
          <CardTitle className="text-3xl">Numéros Appelés</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[200px] w-full pr-4">
            <div className="flex flex-wrap gap-2">
              {calledNumbers.length > 0 ? (
                calledNumbers.map((number) => (
                  <Badge
                    key={number}
                    className="text-xl py-2 px-3"
                    variant={currentNumber === number ? "default" : "outline"}
                  >
                    {number <= 15
                      ? "B"
                      : number <= 30
                        ? "I"
                        : number <= 45
                          ? "N"
                          : number <= 60
                            ? "G"
                            : "O"}
                    {number}
                  </Badge>
                ))
              ) : (
                <p className="text-xl text-gray-400">
                  Aucun numéro appelé encore
                </p>
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default GameInfoFr;
