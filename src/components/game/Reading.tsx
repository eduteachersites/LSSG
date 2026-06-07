import { useState } from "react";
import { Button } from "@/components/ui/button";

const Reading = () => {
  const [currentPhase, setCurrentPhase] = useState<
    "letter" | "word" | "waiting"
  >("waiting");
  const [currentLetter, setCurrentLetter] = useState("");
  const [currentWord, setCurrentWord] = useState("");
  const [isGameActive, setIsGameActive] = useState(false);
  const [setCount, setSetCount] = useState(0);
  const [totalSets] = useState(156); // 26 letters × 6 rounds = 156 sets minimum
  const [usedWords, setUsedWords] = useState<Set<string>>(new Set());
  const [roundCount, setRoundCount] = useState(0);

  // Expanded word lists for each letter (minimum 6 words per letter for 150+ unique rounds)
  const wordLists: { [key: string]: string[] } = {
    A: [
      "apple",
      "ant",
      "arm",
      "art",
      "ask",
      "able",
      "about",
      "after",
      "again",
      "air",
      "all",
      "also",
      "and",
      "any",
      "are",
      "as",
      "at",
      "away",
    ],
    B: [
      "ball",
      "book",
      "bird",
      "box",
      "big",
      "back",
      "bad",
      "bag",
      "be",
      "bed",
      "been",
      "best",
      "blue",
      "boy",
      "but",
      "buy",
      "by",
      "baby",
    ],
    C: [
      "cat",
      "car",
      "cup",
      "cake",
      "cold",
      "call",
      "came",
      "can",
      "come",
      "cut",
      "city",
      "clean",
      "close",
      "coat",
      "cool",
      "cow",
      "cry",
      "chair",
    ],
    D: [
      "dog",
      "door",
      "duck",
      "day",
      "deep",
      "did",
      "do",
      "down",
      "draw",
      "dry",
      "dark",
      "dear",
      "does",
      "done",
      "drop",
      "drive",
      "dance",
      "desk",
    ],
    E: [
      "egg",
      "eye",
      "ear",
      "eat",
      "end",
      "each",
      "early",
      "easy",
      "even",
      "ever",
      "every",
      "eat",
      "eight",
      "else",
      "empty",
      "enjoy",
      "enter",
      "earth",
    ],
    F: [
      "fish",
      "fire",
      "face",
      "fast",
      "fun",
      "far",
      "feel",
      "feet",
      "few",
      "find",
      "fine",
      "first",
      "five",
      "fly",
      "food",
      "for",
      "four",
      "free",
    ],
    G: [
      "go",
      "good",
      "green",
      "give",
      "game",
      "get",
      "girl",
      "got",
      "great",
      "grow",
      "gave",
      "glad",
      "glass",
      "gold",
      "gone",
      "grass",
      "gray",
      "group",
    ],
    H: [
      "hat",
      "home",
      "hand",
      "help",
      "hot",
      "had",
      "has",
      "have",
      "he",
      "head",
      "hear",
      "here",
      "high",
      "him",
      "his",
      "how",
      "house",
      "happy",
    ],
    I: [
      "ice",
      "in",
      "it",
      "is",
      "ink",
      "if",
      "I",
      "into",
      "its",
      "idea",
      "ill",
      "inch",
      "iron",
      "item",
      "inside",
      "island",
      "invite",
      "image",
    ],
    J: [
      "jump",
      "job",
      "joy",
      "just",
      "jam",
      "join",
      "joke",
      "juice",
      "june",
      "july",
      "jazz",
      "jail",
      "jar",
      "jaw",
      "jet",
      "jewel",
      "jelly",
      "judge",
    ],
    K: [
      "key",
      "kind",
      "keep",
      "know",
      "kit",
      "king",
      "kiss",
      "knee",
      "knew",
      "knife",
      "knock",
      "kick",
      "kill",
      "kite",
      "kitten",
      "kitchen",
      "kept",
      "kid",
    ],
    L: [
      "love",
      "look",
      "light",
      "long",
      "let",
      "last",
      "late",
      "left",
      "life",
      "like",
      "line",
      "live",
      "lot",
      "loud",
      "low",
      "lady",
      "land",
      "large",
    ],
    M: [
      "moon",
      "make",
      "more",
      "man",
      "milk",
      "may",
      "me",
      "my",
      "much",
      "must",
      "made",
      "many",
      "most",
      "move",
      "money",
      "mother",
      "music",
      "meet",
    ],
    N: [
      "new",
      "nice",
      "name",
      "now",
      "no",
      "not",
      "need",
      "next",
      "night",
      "nine",
      "near",
      "never",
      "news",
      "noon",
      "north",
      "note",
      "number",
      "nurse",
    ],
    O: [
      "old",
      "open",
      "over",
      "out",
      "on",
      "of",
      "or",
      "one",
      "only",
      "our",
      "own",
      "off",
      "oil",
      "once",
      "order",
      "other",
      "ocean",
      "often",
    ],
    P: [
      "play",
      "put",
      "park",
      "pen",
      "pet",
      "people",
      "place",
      "please",
      "pull",
      "push",
      "pick",
      "part",
      "page",
      "paint",
      "paper",
      "party",
      "path",
      "peace",
    ],
    Q: [
      "quick",
      "quiet",
      "queen",
      "quiz",
      "quit",
      "quite",
      "quote",
      "quart",
      "quest",
      "queue",
      "quail",
      "quake",
      "qualify",
      "quality",
      "quarrel",
      "quarter",
      "question",
      "quiver",
    ],
    R: [
      "red",
      "run",
      "read",
      "room",
      "rain",
      "right",
      "road",
      "rock",
      "round",
      "real",
      "rest",
      "ride",
      "ring",
      "rise",
      "river",
      "roll",
      "roof",
      "rope",
    ],
    S: [
      "sun",
      "see",
      "say",
      "stop",
      "sit",
      "she",
      "so",
      "some",
      "said",
      "same",
      "saw",
      "school",
      "sea",
      "seem",
      "set",
      "show",
      "side",
      "small",
    ],
    T: [
      "tree",
      "time",
      "take",
      "tell",
      "top",
      "the",
      "to",
      "that",
      "they",
      "this",
      "then",
      "there",
      "think",
      "three",
      "through",
      "turn",
      "two",
      "table",
    ],
    U: [
      "up",
      "use",
      "under",
      "us",
      "until",
      "upon",
      "used",
      "using",
      "usual",
      "uncle",
      "unit",
      "unite",
      "unless",
      "upset",
      "urban",
      "urge",
      "user",
      "useful",
    ],
    V: [
      "very",
      "voice",
      "visit",
      "view",
      "van",
      "value",
      "video",
      "vote",
      "vast",
      "vary",
      "venue",
      "verse",
      "via",
      "vice",
      "villa",
      "vine",
      "virus",
      "vital",
    ],
    W: [
      "water",
      "walk",
      "work",
      "way",
      "want",
      "we",
      "was",
      "were",
      "will",
      "with",
      "what",
      "when",
      "where",
      "who",
      "why",
      "well",
      "went",
      "white",
    ],
    X: [
      "x-ray",
      "box",
      "six",
      "mix",
      "fix",
      "fox",
      "tax",
      "wax",
      "max",
      "axe",
      "exit",
      "exam",
      "exact",
      "extra",
      "oxygen",
      "luxury",
      "galaxy",
      "complex",
    ],
    Y: [
      "yes",
      "you",
      "year",
      "young",
      "yard",
      "yet",
      "your",
      "yellow",
      "yell",
      "yarn",
      "yawn",
      "yoga",
      "youth",
      "yoke",
      "yield",
      "yacht",
      "yummy",
      "yearly",
    ],
    Z: [
      "zoo",
      "zero",
      "zip",
      "zone",
      "zap",
      "zebra",
      "zoom",
      "zest",
      "zinc",
      "zipper",
      "zombie",
      "zonal",
      "zenith",
      "zephyr",
      "zigzag",
      "zodiac",
      "zucchini",
      "zealous",
    ],
  };

  const letters = Object.keys(wordLists);

  const startNewRound = () => {
    setSetCount(0);
    setRoundCount((prev) => prev + 1);
    setUsedWords(new Set()); // Reset used words for new round
    const randomLetter = letters[Math.floor(Math.random() * letters.length)];
    setCurrentLetter(randomLetter);
    setCurrentWord("");
    setCurrentPhase("letter");
    setIsGameActive(true);
  };

  const startNextSet = () => {
    const randomLetter = letters[Math.floor(Math.random() * letters.length)];
    setCurrentLetter(randomLetter);
    setCurrentWord("");
    setCurrentPhase("letter");
  };

  const handleNext = () => {
    if (currentPhase === "letter") {
      // Move to word phase - ensure word starts with the current letter
      const words = wordLists[currentLetter];
      const validWords = words.filter((word) =>
        word.toLowerCase().startsWith(currentLetter.toLowerCase()),
      );
      const randomWord =
        validWords.length > 0
          ? validWords[Math.floor(Math.random() * validWords.length)]
          : words[0]; // fallback to first word if no valid words found
      setCurrentWord(randomWord);
      setCurrentPhase("word");
    } else if (currentPhase === "word") {
      const newSetCount = setCount + 1;
      setSetCount(newSetCount);

      if (newSetCount >= totalSets) {
        // End current round after 10 sets
        setCurrentPhase("waiting");
        setIsGameActive(false);
      } else {
        // Start next set
        startNextSet();
      }
    }
  };

  const stopGame = () => {
    setIsGameActive(false);
    setCurrentPhase("waiting");
    setSetCount(0);
  };

  return (
    <div className="bg-white p-8">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-6xl font-bold mb-8 text-gray-800">
          📖 Reading Practice
        </h1>

        <div className="mb-8">
          <p className="text-2xl text-gray-600 mb-4">
            Practice reading letters and words. Take your time and click "Next"
            when you're ready to continue.
          </p>
          {isGameActive && (
            <div className="text-3xl font-bold text-blue-600">
              Set {setCount + 1} of {totalSets}
            </div>
          )}
        </div>

        {/* Game Controls */}
        <div className="mb-12">
          {!isGameActive ? (
            <Button
              onClick={startNewRound}
              size="lg"
              className="text-3xl px-12 py-6 bg-green-600 hover:bg-green-700"
            >
              Start New Round
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="space-x-6">
                <Button
                  onClick={handleNext}
                  size="lg"
                  className="text-3xl px-12 py-6 bg-blue-600 hover:bg-blue-700"
                >
                  Next
                </Button>
                <Button
                  onClick={stopGame}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-red-600 hover:bg-red-700"
                >
                  Stop Game
                </Button>
              </div>
              {(currentPhase === "letter" || currentPhase === "word") && (
                <div className="text-4xl text-gray-600">
                  {currentPhase === "letter" ? "Letter Phase" : "Word Phase"}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Game Display */}
        <div className="bg-gray-50 rounded-3xl p-8 shadow-lg min-h-[80vh] flex items-center justify-center overflow-hidden">
          {currentPhase === "waiting" && (
            <div className="text-4xl text-gray-500">
              Click "Start New Round" to begin
            </div>
          )}

          {currentPhase === "letter" && (
            <div className="text-center">
              <div className="flex items-center justify-center gap-8">
                <div className="text-[32rem] font-bold text-blue-600 leading-none">
                  {currentLetter}
                </div>
                <div className="text-[32rem] font-bold text-blue-400 leading-none">
                  {currentLetter.toLowerCase()}
                </div>
              </div>
            </div>
          )}

          {currentPhase === "word" && (
            <div className="text-center">
              <div className="text-[16rem] font-bold text-green-600 leading-none">
                {currentWord}
              </div>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-blue-50 rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-4 text-blue-800">How to Play</h2>
          <div className="text-xl text-blue-700 space-y-2">
            <p>1. Click "Start New Round" to begin</p>
            <p>2. A letter will appear - take your time to read it</p>
            <p>3. Click "Next" to see a word starting with that letter</p>
            <p>4. Practice reading both the letter and the word</p>
            <p>5. Click "Next" to continue to the next set</p>
            <p>6. Complete 10 sets of letters and words per round</p>
            <p>7. Click "Start New Round" after completing all 10 sets</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reading;
