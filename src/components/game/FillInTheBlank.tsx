import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const FillInTheBlank = () => {
  const [currentRound, setCurrentRound] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isGameActive, setIsGameActive] = useState(false);
  const [userGuess, setUserGuess] = useState("");
  const [displayWord, setDisplayWord] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);

  // Word list with missing letters (250 words)
  const words = [
    { word: "book", missing: "o", display: "b_ok" },
    { word: "cat", missing: "a", display: "c_t" },
    { word: "dog", missing: "o", display: "d_g" },
    { word: "sun", missing: "u", display: "s_n" },
    { word: "car", missing: "a", display: "c_r" },
    { word: "hat", missing: "a", display: "h_t" },
    { word: "pen", missing: "e", display: "p_n" },
    { word: "cup", missing: "u", display: "c_p" },
    { word: "bed", missing: "e", display: "b_d" },
    { word: "box", missing: "o", display: "b_x" },
    { word: "bag", missing: "a", display: "b_g" },
    { word: "run", missing: "u", display: "r_n" },
    { word: "sit", missing: "i", display: "s_t" },
    { word: "big", missing: "i", display: "b_g" },
    { word: "red", missing: "e", display: "r_d" },
    { word: "top", missing: "o", display: "t_p" },
    { word: "hot", missing: "o", display: "h_t" },
    { word: "wet", missing: "e", display: "w_t" },
    { word: "fun", missing: "u", display: "f_n" },
    { word: "yes", missing: "e", display: "y_s" },
    { word: "map", missing: "a", display: "m_p" },
    { word: "net", missing: "e", display: "n_t" },
    { word: "win", missing: "i", display: "w_n" },
    { word: "zip", missing: "i", display: "z_p" },
    { word: "mix", missing: "i", display: "m_x" },
    { word: "fix", missing: "i", display: "f_x" },
    { word: "six", missing: "i", display: "s_x" },
    { word: "fox", missing: "o", display: "f_x" },
    { word: "tax", missing: "a", display: "t_x" },
    { word: "wax", missing: "a", display: "w_x" },
    { word: "jam", missing: "a", display: "j_m" },
    { word: "job", missing: "o", display: "j_b" },
    { word: "joy", missing: "o", display: "j_y" },
    { word: "key", missing: "e", display: "k_y" },
    { word: "leg", missing: "e", display: "l_g" },
    { word: "log", missing: "o", display: "l_g" },
    { word: "mud", missing: "u", display: "m_d" },
    { word: "nap", missing: "a", display: "n_p" },
    { word: "nut", missing: "u", display: "n_t" },
    { word: "owl", missing: "o", display: "_wl" },
    { word: "pig", missing: "i", display: "p_g" },
    { word: "pot", missing: "o", display: "p_t" },
    { word: "rat", missing: "a", display: "r_t" },
    { word: "sad", missing: "a", display: "s_d" },
    { word: "tap", missing: "a", display: "t_p" },
    { word: "van", missing: "a", display: "v_n" },
    { word: "web", missing: "e", display: "w_b" },
    { word: "zoo", missing: "o", display: "z_o" },
    { word: "arm", missing: "a", display: "_rm" },
    { word: "art", missing: "a", display: "_rt" },
    { word: "ask", missing: "a", display: "_sk" },
    { word: "bad", missing: "a", display: "b_d" },
    { word: "bat", missing: "a", display: "b_t" },
    { word: "bee", missing: "e", display: "b_e" },
    { word: "bet", missing: "e", display: "b_t" },
    { word: "bit", missing: "i", display: "b_t" },
    { word: "boy", missing: "o", display: "b_y" },
    { word: "bug", missing: "u", display: "b_g" },
    { word: "bus", missing: "u", display: "b_s" },
    { word: "buy", missing: "u", display: "b_y" },
    { word: "can", missing: "a", display: "c_n" },
    { word: "cap", missing: "a", display: "c_p" },
    { word: "cow", missing: "o", display: "c_w" },
    { word: "cry", missing: "r", display: "c_y" },
    { word: "cut", missing: "u", display: "c_t" },
    { word: "dad", missing: "a", display: "d_d" },
    { word: "day", missing: "a", display: "d_y" },
    { word: "den", missing: "e", display: "d_n" },
    { word: "dew", missing: "e", display: "d_w" },
    { word: "did", missing: "i", display: "d_d" },
    { word: "dig", missing: "i", display: "d_g" },
    { word: "dim", missing: "i", display: "d_m" },
    { word: "dot", missing: "o", display: "d_t" },
    { word: "dry", missing: "r", display: "d_y" },
    { word: "ear", missing: "a", display: "e_r" },
    { word: "eat", missing: "a", display: "e_t" },
    { word: "egg", missing: "g", display: "e_g" },
    { word: "end", missing: "n", display: "e_d" },
    { word: "eye", missing: "y", display: "e_e" },
    { word: "fan", missing: "a", display: "f_n" },
    { word: "far", missing: "a", display: "f_r" },
    { word: "fat", missing: "a", display: "f_t" },
    { word: "few", missing: "e", display: "f_w" },
    { word: "fig", missing: "i", display: "f_g" },
    { word: "fin", missing: "i", display: "f_n" },
    { word: "fit", missing: "i", display: "f_t" },
    { word: "fly", missing: "l", display: "f_y" },
    { word: "for", missing: "o", display: "f_r" },
    { word: "fur", missing: "u", display: "f_r" },
    { word: "gap", missing: "a", display: "g_p" },
    { word: "gas", missing: "a", display: "g_s" },
    { word: "get", missing: "e", display: "g_t" },
    { word: "got", missing: "o", display: "g_t" },
    { word: "gun", missing: "u", display: "g_n" },
    { word: "guy", missing: "u", display: "g_y" },
    { word: "gym", missing: "y", display: "g_m" },
    { word: "had", missing: "a", display: "h_d" },
    { word: "ham", missing: "a", display: "h_m" },
    { word: "has", missing: "a", display: "h_s" },
    { word: "hen", missing: "e", display: "h_n" },
    { word: "her", missing: "e", display: "h_r" },
    { word: "hid", missing: "i", display: "h_d" },
    { word: "him", missing: "i", display: "h_m" },
    { word: "hip", missing: "i", display: "h_p" },
    { word: "his", missing: "i", display: "h_s" },
    { word: "hit", missing: "i", display: "h_t" },
    { word: "hop", missing: "o", display: "h_p" },
    { word: "how", missing: "o", display: "h_w" },
    { word: "hug", missing: "u", display: "h_g" },
    { word: "hut", missing: "u", display: "h_t" },
    { word: "ice", missing: "i", display: "_ce" },
    { word: "ill", missing: "i", display: "_ll" },
    { word: "ink", missing: "i", display: "_nk" },
    { word: "inn", missing: "i", display: "_nn" },
    { word: "its", missing: "i", display: "_ts" },
    { word: "jar", missing: "a", display: "j_r" },
    { word: "jaw", missing: "a", display: "j_w" },
    { word: "jet", missing: "e", display: "j_t" },
    { word: "jog", missing: "o", display: "j_g" },
    { word: "jug", missing: "u", display: "j_g" },
    { word: "kid", missing: "i", display: "k_d" },
    { word: "kit", missing: "i", display: "k_t" },
    { word: "lab", missing: "a", display: "l_b" },
    { word: "lad", missing: "a", display: "l_d" },
    { word: "lap", missing: "a", display: "l_p" },
    { word: "law", missing: "a", display: "l_w" },
    { word: "lay", missing: "a", display: "l_y" },
    { word: "led", missing: "e", display: "l_d" },
    { word: "let", missing: "e", display: "l_t" },
    { word: "lid", missing: "i", display: "l_d" },
    { word: "lie", missing: "i", display: "l_e" },
    { word: "lip", missing: "i", display: "l_p" },
    { word: "lit", missing: "i", display: "l_t" },
    { word: "lot", missing: "o", display: "l_t" },
    { word: "low", missing: "o", display: "l_w" },
    { word: "mad", missing: "a", display: "m_d" },
    { word: "man", missing: "a", display: "m_n" },
    { word: "mat", missing: "a", display: "m_t" },
    { word: "may", missing: "a", display: "m_y" },
    { word: "men", missing: "e", display: "m_n" },
    { word: "met", missing: "e", display: "m_t" },
    { word: "mom", missing: "o", display: "m_m" },
    { word: "mop", missing: "o", display: "m_p" },
    { word: "mow", missing: "o", display: "m_w" },
    { word: "new", missing: "e", display: "n_w" },
    { word: "nod", missing: "o", display: "n_d" },
    { word: "nor", missing: "o", display: "n_r" },
    { word: "not", missing: "o", display: "n_t" },
    { word: "now", missing: "o", display: "n_w" },
    { word: "nun", missing: "u", display: "n_n" },
    { word: "oak", missing: "a", display: "o_k" },
    { word: "oar", missing: "a", display: "o_r" },
    { word: "odd", missing: "d", display: "o_d" },
    { word: "off", missing: "f", display: "o_f" },
    { word: "oil", missing: "i", display: "o_l" },
    { word: "old", missing: "l", display: "o_d" },
    { word: "one", missing: "n", display: "o_e" },
    { word: "opt", missing: "p", display: "o_t" },
    { word: "orb", missing: "r", display: "o_b" },
    { word: "ore", missing: "r", display: "o_e" },
    { word: "our", missing: "u", display: "o_r" },
    { word: "out", missing: "u", display: "o_t" },
    { word: "owe", missing: "w", display: "o_e" },
    { word: "own", missing: "w", display: "o_n" },
    { word: "pad", missing: "a", display: "p_d" },
    { word: "pal", missing: "a", display: "p_l" },
    { word: "pan", missing: "a", display: "p_n" },
    { word: "pat", missing: "a", display: "p_t" },
    { word: "paw", missing: "a", display: "p_w" },
    { word: "pay", missing: "a", display: "p_y" },
    { word: "pea", missing: "e", display: "p_a" },
    { word: "pet", missing: "e", display: "p_t" },
    { word: "pie", missing: "i", display: "p_e" },
    { word: "pin", missing: "i", display: "p_n" },
    { word: "pit", missing: "i", display: "p_t" },
    { word: "pop", missing: "o", display: "p_p" },
    { word: "pub", missing: "u", display: "p_b" },
    { word: "pup", missing: "u", display: "p_p" },
    { word: "put", missing: "u", display: "p_t" },
    { word: "rag", missing: "a", display: "r_g" },
    { word: "ram", missing: "a", display: "r_m" },
    { word: "ran", missing: "a", display: "r_n" },
    { word: "rap", missing: "a", display: "r_p" },
    { word: "raw", missing: "a", display: "r_w" },
    { word: "ray", missing: "a", display: "r_y" },
    { word: "rib", missing: "i", display: "r_b" },
    { word: "rid", missing: "i", display: "r_d" },
    { word: "rim", missing: "i", display: "r_m" },
    { word: "rip", missing: "i", display: "r_p" },
    { word: "rob", missing: "o", display: "r_b" },
    { word: "rod", missing: "o", display: "r_d" },
    { word: "rot", missing: "o", display: "r_t" },
    { word: "row", missing: "o", display: "r_w" },
    { word: "rub", missing: "u", display: "r_b" },
    { word: "rug", missing: "u", display: "r_g" },
    { word: "rum", missing: "u", display: "r_m" },
    { word: "rut", missing: "u", display: "r_t" },
    { word: "sag", missing: "a", display: "s_g" },
    { word: "sap", missing: "a", display: "s_p" },
    { word: "sat", missing: "a", display: "s_t" },
    { word: "saw", missing: "a", display: "s_w" },
    { word: "say", missing: "a", display: "s_y" },
    { word: "sea", missing: "e", display: "s_a" },
    { word: "see", missing: "e", display: "s_e" },
    { word: "set", missing: "e", display: "s_t" },
    { word: "sew", missing: "e", display: "s_w" },
    { word: "she", missing: "h", display: "s_e" },
    { word: "shy", missing: "h", display: "s_y" },
    { word: "sin", missing: "i", display: "s_n" },
    { word: "sip", missing: "i", display: "s_p" },
    { word: "sir", missing: "i", display: "s_r" },
    { word: "sky", missing: "k", display: "s_y" },
    { word: "sob", missing: "o", display: "s_b" },
    { word: "sod", missing: "o", display: "s_d" },
    { word: "son", missing: "o", display: "s_n" },
    { word: "sow", missing: "o", display: "s_w" },
    { word: "soy", missing: "o", display: "s_y" },
    { word: "spa", missing: "p", display: "s_a" },
    { word: "spy", missing: "p", display: "s_y" },
    { word: "sub", missing: "u", display: "s_b" },
    { word: "sum", missing: "u", display: "s_m" },
    { word: "tab", missing: "a", display: "t_b" },
    { word: "tag", missing: "a", display: "t_g" },
    { word: "tan", missing: "a", display: "t_n" },
    { word: "tar", missing: "a", display: "t_r" },
    { word: "tea", missing: "e", display: "t_a" },
    { word: "ten", missing: "e", display: "t_n" },
    { word: "the", missing: "h", display: "t_e" },
    { word: "tie", missing: "i", display: "t_e" },
    { word: "tin", missing: "i", display: "t_n" },
    { word: "tip", missing: "i", display: "t_p" },
    { word: "toe", missing: "o", display: "t_e" },
    { word: "ton", missing: "o", display: "t_n" },
    { word: "too", missing: "o", display: "t_o" },
    { word: "toy", missing: "o", display: "t_y" },
    { word: "try", missing: "r", display: "t_y" },
    { word: "tub", missing: "u", display: "t_b" },
    { word: "tug", missing: "u", display: "t_g" },
    { word: "two", missing: "w", display: "t_o" },
    { word: "use", missing: "s", display: "u_e" },
    { word: "van", missing: "a", display: "v_n" },
    { word: "vat", missing: "a", display: "v_t" },
    { word: "vet", missing: "e", display: "v_t" },
    { word: "via", missing: "i", display: "v_a" },
    { word: "vie", missing: "i", display: "v_e" },
    { word: "vow", missing: "o", display: "v_w" },
    { word: "wad", missing: "a", display: "w_d" },
    { word: "war", missing: "a", display: "w_r" },
    { word: "was", missing: "a", display: "w_s" },
    { word: "way", missing: "a", display: "w_y" },
    { word: "wed", missing: "e", display: "w_d" },
    { word: "who", missing: "h", display: "w_o" },
    { word: "why", missing: "h", display: "w_y" },
    { word: "wig", missing: "i", display: "w_g" },
    { word: "won", missing: "o", display: "w_n" },
    { word: "wow", missing: "o", display: "w_w" },
    { word: "yam", missing: "a", display: "y_m" },
    { word: "yap", missing: "a", display: "y_p" },
    { word: "yaw", missing: "a", display: "y_w" },
    { word: "yea", missing: "e", display: "y_a" },
    { word: "yen", missing: "e", display: "y_n" },
    { word: "yet", missing: "e", display: "y_t" },
    { word: "yew", missing: "e", display: "y_w" },
    { word: "yin", missing: "i", display: "y_n" },
    { word: "yip", missing: "i", display: "y_p" },
    { word: "you", missing: "o", display: "y_u" },
    { word: "yow", missing: "o", display: "y_w" },
    { word: "zap", missing: "a", display: "z_p" },
    { word: "zed", missing: "e", display: "z_d" },
    { word: "zen", missing: "e", display: "z_n" },
    { word: "zit", missing: "i", display: "z_t" },
  ];

  const currentWord = words[currentRound];

  useEffect(() => {
    if (currentWord) {
      setDisplayWord(currentWord.display);
    }
  }, [currentWord]);

  useEffect(() => {
    if (userGuess && currentWord) {
      const correct = userGuess.toLowerCase() === currentWord.missing.toLowerCase();
      setIsCorrect(correct);
      
      if (correct) {
        // Fill in the missing letter in the display word
        const filledWord = currentWord.word;
        setDisplayWord(filledWord);
        
        // Auto-advance to next word after 2 seconds
        setTimeout(() => {
          nextRound();
        }, 2000);
      }
    }
  }, [userGuess, currentWord]);

  const startGame = () => {
    setIsGameActive(true);
    setCurrentRound(0);
    setShowAnswer(false);
    setUserGuess("");
    setIsCorrect(false);
    if (words[0]) {
      setDisplayWord(words[0].display);
    }
  };

  const nextRound = () => {
    if (currentRound < words.length - 1) {
      setCurrentRound(currentRound + 1);
      setShowAnswer(false);
      setUserGuess("");
      setIsCorrect(false);
      if (words[currentRound + 1]) {
        setDisplayWord(words[currentRound + 1].display);
      }
    } else {
      // Game completed
      setIsGameActive(false);
      setCurrentRound(0);
    }
  };

  const handleGuess = (letter: string) => {
    if (!isCorrect) { // Only allow input if not already correct
      setUserGuess(letter.toLowerCase());
    }
  };

  const stopGame = () => {
    setIsGameActive(false);
    setCurrentRound(0);
    setShowAnswer(false);
    setUserGuess("");
    setIsCorrect(false);
  };

  return (
    <div className="bg-white min-h-screen p-8">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-6xl font-bold mb-8 text-gray-800">
          📝 Fill in the Blank
        </h1>

        <div className="mb-8">
          <p className="text-2xl text-gray-600 mb-4">
            Guess the missing letter to complete the word!
          </p>
          {isGameActive && (
            <div className="text-3xl font-bold text-blue-600">
              Round {currentRound + 1} of {words.length}
            </div>
          )}
        </div>

        {/* Game Controls */}
        <div className="mb-12">
          {!isGameActive ? (
            <Button
              onClick={startGame}
              size="lg"
              className="text-3xl px-12 py-6 bg-green-600 hover:bg-green-700"
            >
              Start Game
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="space-x-6">
                <Button
                  onClick={() => setShowAnswer(!showAnswer)}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-yellow-600 hover:bg-yellow-700"
                >
                  {showAnswer ? "Hide Answer" : "Show Answer"}
                </Button>
                <Button
                  onClick={nextRound}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-blue-600 hover:bg-blue-700"
                >
                  Next Word
                </Button>
                <Button
                  onClick={stopGame}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-red-600 hover:bg-red-700"
                >
                  Stop Game
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Game Display */}
        <div className="bg-gray-50 rounded-3xl p-8 shadow-lg min-h-[60vh] flex flex-col items-center justify-center">
          {!isGameActive ? (
            <div className="text-4xl text-gray-500">
              Click "Start Game" to begin
            </div>
          ) : (
            <div className="text-center space-y-8">
              {/* Word with missing letter or completed word */}
              <div className={`text-[20rem] font-bold leading-none tracking-wider ${
                isCorrect ? 'text-green-600' : 'text-blue-600'
              }`}>
                {displayWord}
              </div>

              {/* Show answer if requested */}
              {showAnswer && (
                <div className="text-3xl font-bold text-red-600 mb-4 p-4 bg-red-100 rounded-xl border-4 border-red-400 shadow-lg">
                  🎯 ANSWER: {currentWord.word}
                </div>
              )}

              {/* Input for guess */}
              {!isCorrect && (
                <div className="space-y-4">
                  <div className="text-3xl text-gray-700">
                    What letter is missing?
                  </div>
                  <input
                    type="text"
                    maxLength={1}
                    value={userGuess}
                    onChange={(e) => handleGuess(e.target.value)}
                    className="text-6xl text-center w-32 h-32 border-4 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                    placeholder="?"
                  />
                  {userGuess && (
                    <div className="text-2xl">
                      {userGuess.toLowerCase() === currentWord.missing.toLowerCase() ? (
                        <span className="text-green-600 font-bold">✓ Correct! Moving to next word...</span>
                      ) : (
                        <span className="text-red-600 font-bold">✗ Try again</span>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Show success message when correct */}
              {isCorrect && (
                <div className="text-4xl font-bold text-green-600">
                  🎉 Perfect! Moving to next word...
                </div>
              )}
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-blue-50 rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-4 text-blue-800">How to Play</h2>
          <div className="text-xl text-blue-700 space-y-2">
            <p>1. Look at the word with the missing letter</p>
            <p>2. Type your guess in the input box</p>
            <p>3. When correct, the word will complete and auto-advance</p>
            <p>4. Click "Show Answer" if you need help</p>
            <p>5. Complete all 250 rounds!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FillInTheBlank;