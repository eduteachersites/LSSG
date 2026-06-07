import { useState } from "react";
import Home from "./components/home";
import HomeFr from "./components/home_fr";
import BingoGame from "./components/game/BingoGame";
import BingoGameFr from "./components/game/BingoGame_fr";
import TicTacToe from "./components/game/TicTacToe";
import TicTacToeFr from "./components/game/TicTacToe_fr";
import MatchingGame from "./components/game/MatchingGame";
import MatchingGameFr from "./components/game/MatchingGame_fr";
import WordGame from "./components/game/WordGame";
import WordGameFr from "./components/game/WordGame_fr";
import Crossword from "./components/game/Crossword";
import CrosswordFr from "./components/game/Crossword_fr";
import GeneralKnowledge from "./components/game/GeneralKnowledge";
import GeneralKnowledgeFr from "./components/game/GeneralKnowledge_fr";
import Reading from "./components/game/Reading";
import ReadingFr from "./components/game/Reading_fr";
import FillInTheBlank from "./components/game/FillInTheBlank";
import FillInTheBlankFr from "./components/game/FillInTheBlank_fr";
import CompoundMatcher from "./components/game/CompoundMatcher";
import CompoundMatcherFr from "./components/game/CompoundMatcher_fr";
import ShortSentence from "./components/game/ShortSentence";
import ShortSentenceFr from "./components/game/ShortSentence_fr";
import AboutFr from "./components/About_fr";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function App() {
  const [currentGame, setCurrentGame] = useState<
    | "home"
    | "bingo"
    | "tictactoe"
    | "matching"
    | "word"
    | "crossword"
    | "knowledge"
    | "reading"
    | "fillblank"
    | "compound"
    | "shortsentence"
    | "about"
  >("home");
  const [language, setLanguage] = useState<"en" | "fr">("en");

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Logo Header */}
      <div className="text-white py-6" style={{ backgroundColor: "#1877F2" }}>
        <div className="flex justify-between items-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide drop-shadow-lg">
            Large Screen Seniors' Games
          </h1>
          <div className="flex gap-4 items-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white/20 text-lg font-normal"
                >
                  🌐 {language === "en" ? "English" : "Français"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setLanguage("en")}>
                  🇺🇸 English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("fr")}>
                  🇫🇷 Français
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              onClick={() => window.open("https://lssg.space", "_blank")}
              variant="ghost"
              className="text-white hover:bg-white/20 text-lg font-normal"
            >
              🏠 {language === "en" ? "Home" : "Accueil"}
            </Button>
            <Button
              onClick={() => setCurrentGame("about")}
              variant="ghost"
              className="text-white hover:bg-white/20 text-lg font-normal"
            >
              {language === "en" ? "About" : "À propos"}
            </Button>
          </div>
        </div>
      </div>

      {/* Persistent Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white shadow-lg border-b-2 border-gray-200 p-4">
        <div className="flex justify-center items-center">
          {/* Navigation Buttons */}
          <div className="bg-white rounded-2xl shadow-lg p-4 flex gap-4">
            <Button
              onClick={() => setCurrentGame("bingo")}
              variant={currentGame === "bingo" ? "default" : "outline"}
              size="lg"
              className="text-xl px-6 py-3"
            >
              🎯 {language === "en" ? "Bingo Game" : "Jeu de Bingo"}
            </Button>
            <Button
              onClick={() => setCurrentGame("tictactoe")}
              variant={currentGame === "tictactoe" ? "default" : "outline"}
              size="lg"
              className="text-xl px-6 py-3"
            >
              ❌⭕ {language === "en" ? "Tic Tac Toe" : "Tic Tac Toe"}
            </Button>
            <Button
              onClick={() => setCurrentGame("matching")}
              variant={currentGame === "matching" ? "default" : "outline"}
              size="lg"
              className="text-xl px-6 py-3"
            >
              🧠 {language === "en" ? "Memory Match" : "Jeu de Mémoire"}
            </Button>
            <Button
              onClick={() => setCurrentGame("word")}
              variant={currentGame === "word" ? "default" : "outline"}
              size="lg"
              className="text-xl px-6 py-3"
            >
              📝 {language === "en" ? "Word Game" : "Jeu de Mots"}
            </Button>
            <Button
              onClick={() => setCurrentGame("crossword")}
              variant={currentGame === "crossword" ? "default" : "outline"}
              size="lg"
              className="text-xl px-6 py-3"
            >
              🧩 {language === "en" ? "Crossword" : "Mots Croisés"}
            </Button>
            <Button
              onClick={() => setCurrentGame("knowledge")}
              variant={currentGame === "knowledge" ? "default" : "outline"}
              size="lg"
              className="text-xl px-6 py-3"
            >
              🧠 {language === "en" ? "General Knowledge" : "Culture Générale"}
            </Button>
            
            {/* Reading Dropdown Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant={["reading", "fillblank", "compound", "shortsentence"].includes(currentGame) ? "default" : "outline"}
                  size="lg"
                  className="text-xl px-6 py-3"
                >
                  📖 {language === "en" ? "Reading" : "Lecture"} ▼
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64">
                <DropdownMenuItem onClick={() => setCurrentGame("reading")} className="text-lg py-3">
                  📚 {language === "en" ? "Reading Practice" : "Pratique de Lecture"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrentGame("fillblank")} className="text-lg py-3">
                  📝 {language === "en" ? "Fill in the Blank" : "Remplir les Blancs"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrentGame("compound")} className="text-lg py-3">
                  🔗 {language === "en" ? "Compound Matcher" : "Mots Composés"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrentGame("shortsentence")} className="text-lg py-3">
                  💬 {language === "en" ? "Short Sentence" : "Phrase Courte"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </nav>

      {/* Game Content */}
      <div className="p-6 flex-1">
        {currentGame === "home" ? (
          language === "en" ? (
            <Home />
          ) : (
            <HomeFr />
          )
        ) : currentGame === "bingo" ? (
          language === "en" ? (
            <BingoGame />
          ) : (
            <BingoGameFr />
          )
        ) : currentGame === "tictactoe" ? (
          language === "en" ? (
            <TicTacToe />
          ) : (
            <TicTacToeFr />
          )
        ) : currentGame === "matching" ? (
          language === "en" ? (
            <MatchingGame />
          ) : (
            <MatchingGameFr />
          )
        ) : currentGame === "word" ? (
          language === "en" ? (
            <WordGame />
          ) : (
            <WordGameFr />
          )
        ) : currentGame === "crossword" ? (
          language === "en" ? (
            <Crossword />
          ) : (
            <CrosswordFr />
          )
        ) : currentGame === "knowledge" ? (
          language === "en" ? (
            <GeneralKnowledge />
          ) : (
            <GeneralKnowledgeFr />
          )
        ) : currentGame === "reading" ? (
          language === "en" ? (
            <Reading />
          ) : (
            <ReadingFr />
          )
        ) : currentGame === "fillblank" ? (
          language === "en" ? (
            <FillInTheBlank />
          ) : (
            <FillInTheBlankFr />
          )
        ) : currentGame === "compound" ? (
          language === "en" ? (
            <CompoundMatcher />
          ) : (
            <CompoundMatcherFr />
          )
        ) : currentGame === "shortsentence" ? (
          language === "en" ? (
            <ShortSentence />
          ) : (
            <ShortSentenceFr />
          )
        ) : language === "en" ? (
          <div className="min-h-screen bg-slate-100">
            <div className="max-w-4xl mx-auto px-6 py-12">
              <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
                About Large Screen Seniors' Games
              </h1>
              <div className="bg-white rounded-lg shadow-lg p-8">
                <p className="text-xl text-gray-700 leading-relaxed">
                  I made this page for my mom after she had a stroke. Large
                  Screen Seniors Games are brain training games designed for
                  seniors who have suffered vision loss, memory challenges, or
                  other mobility issues and have trouble navigating small
                  screens and cell phones. They are designed to be played on the
                  biggest screen in your house, like an HD TV. Use the
                  navigation bar above to access our collection of games.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <AboutFr />
        )}
      </div>

      {/* Footer */}
      <footer className="bg-black text-white py-4 mt-8">
        <div className="text-center">
          <p className="text-lg">
            {language === "en"
              ? "Created with Love in Montague, PEI by "
              : "Créé avec amour à Montague, Î.-P.-É. par "}
            <a
              href="https://nejostudios.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-gray-300 underline transition-colors"
            >
              Nejo Studios
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;