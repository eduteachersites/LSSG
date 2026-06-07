import { useState } from "react";
import { Button } from "@/components/ui/button";

const CompoundMatcher = () => {
  const [currentRound, setCurrentRound] = useState(0);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [matches, setMatches] = useState<Set<string>>(new Set());
  const [isGameActive, setIsGameActive] = useState(false);
  const [currentSet, setCurrentSet] = useState(0);
  const [showCompletionBanner, setShowCompletionBanner] = useState(false);

  // Color palette for matching pairs
  const matchColors = [
    { bg: "bg-purple-600", text: "text-white", border: "border-purple-600" },
    { bg: "bg-green-600", text: "text-white", border: "border-green-600" },
    { bg: "bg-blue-600", text: "text-white", border: "border-blue-600" },
    { bg: "bg-orange-600", text: "text-white", border: "border-orange-600" },
    { bg: "bg-yellow-600", text: "text-white", border: "border-yellow-600" },
    { bg: "bg-pink-600", text: "text-white", border: "border-pink-600" },
    { bg: "bg-indigo-600", text: "text-white", border: "border-indigo-600" },
    { bg: "bg-teal-600", text: "text-white", border: "border-teal-600" },
  ];

  // 250 rounds of compound word matching (62+ sets of 4 words each)
  const wordSets = [
    // Set 1
    [
      { left: "book", right: "bag", compound: "bookbag" },
      { left: "hair", right: "clip", compound: "hairclip" },
      { left: "sun", right: "light", compound: "sunlight" },
      { left: "rain", right: "bow", compound: "rainbow" },
    ],
    // Set 2
    [
      { left: "snow", right: "ball", compound: "snowball" },
      { left: "door", right: "bell", compound: "doorbell" },
      { left: "tooth", right: "brush", compound: "toothbrush" },
      { left: "cup", right: "cake", compound: "cupcake" },
    ],
    // Set 3
    [
      { left: "foot", right: "ball", compound: "football" },
      { left: "key", right: "board", compound: "keyboard" },
      { left: "mail", right: "box", compound: "mailbox" },
      { left: "sand", right: "box", compound: "sandbox" },
    ],
    // Set 4
    [
      { left: "sea", right: "shell", compound: "seashell" },
      { left: "star", right: "fish", compound: "starfish" },
      { left: "butter", right: "fly", compound: "butterfly" },
      { left: "water", right: "fall", compound: "waterfall" },
    ],
    // Set 5
    [
      { left: "base", right: "ball", compound: "baseball" },
      { left: "basket", right: "ball", compound: "basketball" },
      { left: "play", right: "ground", compound: "playground" },
      { left: "class", right: "room", compound: "classroom" },
    ],
    // Set 6
    [
      { left: "air", right: "plane", compound: "airplane" },
      { left: "fire", right: "truck", compound: "firetruck" },
      { left: "ice", right: "cream", compound: "icecream" },
      { left: "pan", right: "cake", compound: "pancake" },
    ],
    // Set 7
    [
      { left: "sun", right: "flower", compound: "sunflower" },
      { left: "gold", right: "fish", compound: "goldfish" },
      { left: "house", right: "boat", compound: "houseboat" },
      { left: "tree", right: "house", compound: "treehouse" },
    ],
    // Set 8
    [
      { left: "cow", right: "boy", compound: "cowboy" },
      { left: "news", right: "paper", compound: "newspaper" },
      { left: "wall", right: "paper", compound: "wallpaper" },
      { left: "note", right: "book", compound: "notebook" },
    ],
    // Set 9
    [
      { left: "hand", right: "bag", compound: "handbag" },
      { left: "lunch", right: "box", compound: "lunchbox" },
      { left: "tool", right: "box", compound: "toolbox" },
      { left: "shoe", right: "box", compound: "shoebox" },
    ],
    // Set 10
    [
      { left: "rain", right: "coat", compound: "raincoat" },
      { left: "life", right: "boat", compound: "lifeboat" },
      { left: "speed", right: "boat", compound: "speedboat" },
      { left: "row", right: "boat", compound: "rowboat" },
    ],
    // Set 11
    [
      { left: "back", right: "pack", compound: "backpack" },
      { left: "camp", right: "fire", compound: "campfire" },
      { left: "wild", right: "fire", compound: "wildfire" },
      { left: "gun", right: "fire", compound: "gunfire" },
    ],
    // Set 12
    [
      { left: "earth", right: "worm", compound: "earthworm" },
      { left: "book", right: "worm", compound: "bookworm" },
      { left: "silk", right: "worm", compound: "silkworm" },
      { left: "glow", right: "worm", compound: "glowworm" },
    ],
    // Set 13
    [
      { left: "honey", right: "bee", compound: "honeybee" },
      { left: "bumble", right: "bee", compound: "bumblebee" },
      { left: "worker", right: "bee", compound: "workerbee" },
      { left: "queen", right: "bee", compound: "queenbee" },
    ],
    // Set 14
    [
      { left: "dragon", right: "fly", compound: "dragonfly" },
      { left: "house", right: "fly", compound: "housefly" },
      { left: "fruit", right: "fly", compound: "fruitfly" },
      { left: "horse", right: "fly", compound: "horsefly" },
    ],
    // Set 15
    [
      { left: "lady", right: "bug", compound: "ladybug" },
      { left: "june", right: "bug", compound: "junebug" },
      { left: "bed", right: "bug", compound: "bedbug" },
      { left: "love", right: "bug", compound: "lovebug" },
    ],
    // Set 16
    [
      { left: "snow", right: "man", compound: "snowman" },
      { left: "milk", right: "man", compound: "milkman" },
      { left: "post", right: "man", compound: "postman" },
      { left: "fire", right: "man", compound: "fireman" },
    ],
    // Set 17
    [
      { left: "dish", right: "washer", compound: "dishwasher" },
      { left: "wind", right: "shield", compound: "windshield" },
      { left: "side", right: "walk", compound: "sidewalk" },
      { left: "cross", right: "walk", compound: "crosswalk" },
    ],
    // Set 18
    [
      { left: "finger", right: "nail", compound: "fingernail" },
      { left: "thumb", right: "nail", compound: "thumbnail" },
      { left: "toe", right: "nail", compound: "toenail" },
      { left: "horse", right: "shoe", compound: "horseshoe" },
    ],
    // Set 19
    [
      { left: "eye", right: "ball", compound: "eyeball" },
      { left: "meat", right: "ball", compound: "meatball" },
      { left: "moth", right: "ball", compound: "mothball" },
      { left: "fire", right: "ball", compound: "fireball" },
    ],
    // Set 20
    [
      { left: "tooth", right: "pick", compound: "toothpick" },
      { left: "chop", right: "stick", compound: "chopstick" },
      { left: "drum", right: "stick", compound: "drumstick" },
      { left: "yard", right: "stick", compound: "yardstick" },
    ],
    // Set 21
    [
      { left: "light", right: "house", compound: "lighthouse" },
      { left: "green", right: "house", compound: "greenhouse" },
      { left: "club", right: "house", compound: "clubhouse" },
      { left: "farm", right: "house", compound: "farmhouse" },
    ],
    // Set 22
    [
      { left: "bird", right: "cage", compound: "birdcage" },
      { left: "rib", right: "cage", compound: "ribcage" },
      { left: "stage", right: "coach", compound: "stagecoach" },
      { left: "head", right: "coach", compound: "headcoach" },
    ],
    // Set 23
    [
      { left: "space", right: "ship", compound: "spaceship" },
      { left: "battle", right: "ship", compound: "battleship" },
      { left: "friend", right: "ship", compound: "friendship" },
      { left: "leader", right: "ship", compound: "leadership" },
    ],
    // Set 24
    [
      { left: "moon", right: "light", compound: "moonlight" },
      { left: "flash", right: "light", compound: "flashlight" },
      { left: "spot", right: "light", compound: "spotlight" },
      { left: "candle", right: "light", compound: "candlelight" },
    ],
    // Set 25
    [
      { left: "water", right: "melon", compound: "watermelon" },
      { left: "honey", right: "melon", compound: "honeymelon" },
      { left: "musk", right: "melon", compound: "muskmelon" },
      { left: "rock", right: "melon", compound: "rockmelon" },
    ],
    // Set 26
    [
      { left: "blue", right: "berry", compound: "blueberry" },
      { left: "straw", right: "berry", compound: "strawberry" },
      { left: "rasp", right: "berry", compound: "raspberry" },
      { left: "black", right: "berry", compound: "blackberry" },
    ],
    // Set 27
    [
      { left: "grape", right: "fruit", compound: "grapefruit" },
      { left: "passion", right: "fruit", compound: "passionfruit" },
      { left: "dragon", right: "fruit", compound: "dragonfruit" },
      { left: "kiwi", right: "fruit", compound: "kiwifruit" },
    ],
    // Set 28
    [
      { left: "pine", right: "apple", compound: "pineapple" },
      { left: "crab", right: "apple", compound: "crabapple" },
      { left: "love", right: "apple", compound: "loveapple" },
      { left: "may", right: "apple", compound: "mayapple" },
    ],
    // Set 29
    [
      { left: "pea", right: "nut", compound: "peanut" },
      { left: "wal", right: "nut", compound: "walnut" },
      { left: "chest", right: "nut", compound: "chestnut" },
      { left: "hazel", right: "nut", compound: "hazelnut" },
    ],
    // Set 30
    [
      { left: "sun", right: "rise", compound: "sunrise" },
      { left: "moon", right: "rise", compound: "moonrise" },
      { left: "high", right: "rise", compound: "highrise" },
      { left: "up", right: "rise", compound: "uprise" },
    ],
    // Set 31
    [
      { left: "sun", right: "set", compound: "sunset" },
      { left: "mind", right: "set", compound: "mindset" },
      { left: "head", right: "set", compound: "headset" },
      { left: "off", right: "set", compound: "offset" },
    ],
    // Set 32
    [
      { left: "out", right: "side", compound: "outside" },
      { left: "in", right: "side", compound: "inside" },
      { left: "up", right: "side", compound: "upside" },
      { left: "hill", right: "side", compound: "hillside" },
    ],
    // Set 33
    [
      { left: "up", right: "stairs", compound: "upstairs" },
      { left: "down", right: "stairs", compound: "downstairs" },
      { left: "back", right: "stairs", compound: "backstairs" },
      { left: "spiral", right: "stairs", compound: "spiralstairs" },
    ],
    // Set 34
    [
      { left: "bed", right: "room", compound: "bedroom" },
      { left: "bath", right: "room", compound: "bathroom" },
      { left: "living", right: "room", compound: "livingroom" },
      { left: "dining", right: "room", compound: "diningroom" },
    ],
    // Set 35
    [
      { left: "door", right: "way", compound: "doorway" },
      { left: "drive", right: "way", compound: "driveway" },
      { left: "walk", right: "way", compound: "walkway" },
      { left: "path", right: "way", compound: "pathway" },
    ],
    // Set 36
    [
      { left: "high", right: "way", compound: "highway" },
      { left: "free", right: "way", compound: "freeway" },
      { left: "cause", right: "way", compound: "causeway" },
      { left: "gate", right: "way", compound: "gateway" },
    ],
    // Set 37
    [
      { left: "work", right: "shop", compound: "workshop" },
      { left: "book", right: "shop", compound: "bookshop" },
      { left: "toy", right: "shop", compound: "toyshop" },
      { left: "coffee", right: "shop", compound: "coffeeshop" },
    ],
    // Set 38
    [
      { left: "super", right: "market", compound: "supermarket" },
      { left: "flea", right: "market", compound: "fleamarket" },
      { left: "stock", right: "market", compound: "stockmarket" },
      { left: "night", right: "market", compound: "nightmarket" },
    ],
    // Set 39
    [
      { left: "school", right: "yard", compound: "schoolyard" },
      { left: "church", right: "yard", compound: "churchyard" },
      { left: "grave", right: "yard", compound: "graveyard" },
      { left: "ship", right: "yard", compound: "shipyard" },
    ],
    // Set 40
    [
      { left: "back", right: "yard", compound: "backyard" },
      { left: "front", right: "yard", compound: "frontyard" },
      { left: "court", right: "yard", compound: "courtyard" },
      { left: "barn", right: "yard", compound: "barnyard" },
    ],
    // Set 41
    [
      { left: "work", right: "place", compound: "workplace" },
      { left: "birth", right: "place", compound: "birthplace" },
      { left: "fire", right: "place", compound: "fireplace" },
      { left: "market", right: "place", compound: "marketplace" },
    ],
    // Set 42
    [
      { left: "some", right: "where", compound: "somewhere" },
      { left: "any", right: "where", compound: "anywhere" },
      { left: "no", right: "where", compound: "nowhere" },
      { left: "else", right: "where", compound: "elsewhere" },
    ],
    // Set 43
    [
      { left: "some", right: "thing", compound: "something" },
      { left: "any", right: "thing", compound: "anything" },
      { left: "no", right: "thing", compound: "nothing" },
      { left: "every", right: "thing", compound: "everything" },
    ],
    // Set 44
    [
      { left: "some", right: "one", compound: "someone" },
      { left: "any", right: "one", compound: "anyone" },
      { left: "no", right: "one", compound: "noone" },
      { left: "every", right: "one", compound: "everyone" },
    ],
    // Set 45
    [
      { left: "some", right: "time", compound: "sometime" },
      { left: "any", right: "time", compound: "anytime" },
      { left: "bed", right: "time", compound: "bedtime" },
      { left: "lunch", right: "time", compound: "lunchtime" },
    ],
    // Set 46
    [
      { left: "day", right: "time", compound: "daytime" },
      { left: "night", right: "time", compound: "nighttime" },
      { left: "meal", right: "time", compound: "mealtime" },
      { left: "play", right: "time", compound: "playtime" },
    ],
    // Set 47
    [
      { left: "week", right: "end", compound: "weekend" },
      { left: "book", right: "end", compound: "bookend" },
      { left: "dead", right: "end", compound: "deadend" },
      { left: "year", right: "end", compound: "yearend" },
    ],
    // Set 48
    [
      { left: "over", right: "time", compound: "overtime" },
      { left: "half", right: "time", compound: "halftime" },
      { left: "full", right: "time", compound: "fulltime" },
      { left: "part", right: "time", compound: "parttime" },
    ],
    // Set 49
    [
      { left: "grand", right: "mother", compound: "grandmother" },
      { left: "grand", right: "father", compound: "grandfather" },
      { left: "step", right: "mother", compound: "stepmother" },
      { left: "step", right: "father", compound: "stepfather" },
    ],
    // Set 50
    [
      { left: "god", right: "mother", compound: "godmother" },
      { left: "god", right: "father", compound: "godfather" },
      { left: "foster", right: "mother", compound: "fostermother" },
      { left: "foster", right: "father", compound: "fosterfather" },
    ],
    // Set 51
    [
      { left: "grand", right: "son", compound: "grandson" },
      { left: "grand", right: "daughter", compound: "granddaughter" },
      { left: "step", right: "son", compound: "stepson" },
      { left: "step", right: "daughter", compound: "stepdaughter" },
    ],
    // Set 52
    [
      { left: "brother", right: "hood", compound: "brotherhood" },
      { left: "sister", right: "hood", compound: "sisterhood" },
      { left: "neighbor", right: "hood", compound: "neighborhood" },
      { left: "parent", right: "hood", compound: "parenthood" },
    ],
    // Set 53
    [
      { left: "child", right: "hood", compound: "childhood" },
      { left: "adult", right: "hood", compound: "adulthood" },
      { left: "mother", right: "hood", compound: "motherhood" },
      { left: "father", right: "hood", compound: "fatherhood" },
    ],
    // Set 54
    [
      { left: "friend", right: "ly", compound: "friendly" },
      { left: "love", right: "ly", compound: "lovely" },
      { left: "live", right: "ly", compound: "lively" },
      { left: "lone", right: "ly", compound: "lonely" },
    ],
    // Set 55
    [
      { left: "kind", right: "ly", compound: "kindly" },
      { left: "quick", right: "ly", compound: "quickly" },
      { left: "slow", right: "ly", compound: "slowly" },
      { left: "soft", right: "ly", compound: "softly" },
    ],
    // Set 56
    [
      { left: "care", right: "ful", compound: "careful" },
      { left: "help", right: "ful", compound: "helpful" },
      { left: "hope", right: "ful", compound: "hopeful" },
      { left: "peace", right: "ful", compound: "peaceful" },
    ],
    // Set 57
    [
      { left: "color", right: "ful", compound: "colorful" },
      { left: "wonder", right: "ful", compound: "wonderful" },
      { left: "power", right: "ful", compound: "powerful" },
      { left: "beauty", right: "ful", compound: "beautiful" },
    ],
    // Set 58
    [
      { left: "care", right: "less", compound: "careless" },
      { left: "help", right: "less", compound: "helpless" },
      { left: "hope", right: "less", compound: "hopeless" },
      { left: "harm", right: "less", compound: "harmless" },
    ],
    // Set 59
    [
      { left: "fear", right: "less", compound: "fearless" },
      { left: "end", right: "less", compound: "endless" },
      { left: "use", right: "less", compound: "useless" },
      { left: "point", right: "less", compound: "pointless" },
    ],
    // Set 60
    [
      { left: "dark", right: "ness", compound: "darkness" },
      { left: "kind", right: "ness", compound: "kindness" },
      { left: "sad", right: "ness", compound: "sadness" },
      { left: "happy", right: "ness", compound: "happiness" },
    ],
    // Set 61
    [
      { left: "sick", right: "ness", compound: "sickness" },
      { left: "weak", right: "ness", compound: "weakness" },
      { left: "thick", right: "ness", compound: "thickness" },
      { left: "fresh", right: "ness", compound: "freshness" },
    ],
    // Set 62
    [
      { left: "good", right: "ness", compound: "goodness" },
      { left: "mad", right: "ness", compound: "madness" },
      { left: "wild", right: "ness", compound: "wildness" },
      { left: "bold", right: "ness", compound: "boldness" },
    ],
    // Set 63 (extra to reach 252 total)
    [
      { left: "fair", right: "ness", compound: "fairness" },
      { left: "cool", right: "ness", compound: "coolness" },
      { left: "loud", right: "ness", compound: "loudness" },
      { left: "soft", right: "ness", compound: "softness" },
    ],
  ];

  const currentWords = wordSets[currentSet] || [];
  const leftWords = currentWords.map(w => w.left).sort(() => Math.random() - 0.5);
  const rightWords = currentWords.map(w => w.right).sort(() => Math.random() - 0.5);

  const startGame = () => {
    setIsGameActive(true);
    setCurrentSet(0);
    setCurrentRound(0);
    setMatches(new Set());
    setSelectedItems([]);
  };

  const getWordColor = (word: string) => {
    if (!matches.has(word)) return null;
    
    // Find which pair this word belongs to
    const pairIndex = currentWords.findIndex(w => 
      w.left === word || w.right === word
    );
    
    return matchColors[pairIndex % matchColors.length];
  };

  const handleWordClick = (word: string) => {
    if (matches.has(word)) return;

    if (selectedItems.includes(word)) {
      // Deselect if already selected
      setSelectedItems(selectedItems.filter(item => item !== word));
    } else if (selectedItems.length < 2) {
      const newSelected = [...selectedItems, word];
      setSelectedItems(newSelected);

      // Check for match when 2 items are selected
      if (newSelected.length === 2) {
        setTimeout(() => {
          checkMatch(newSelected[0], newSelected[1]);
        }, 300);
      }
    }
  };

  const checkMatch = (word1: string, word2: string) => {
    const isMatch = currentWords.some(w => 
      (w.left === word1 && w.right === word2) || 
      (w.left === word2 && w.right === word1)
    );

    if (isMatch) {
      // Match found!
      setMatches(prev => new Set([...prev, word1, word2]));
      setSelectedItems([]);

      // Check if all matches are found (4 pairs = 8 items)
      if (matches.size + 2 >= currentWords.length * 2) {
        setTimeout(() => {
          setShowCompletionBanner(true);
          setTimeout(() => {
            nextSet();
          }, 2500); // Show banner for 2.5 seconds
        }, 1500);
      }
    } else {
      // No match, clear selection
      setSelectedItems([]);
    }
  };

  const nextSet = () => {
    setShowCompletionBanner(false);
    if (currentSet < wordSets.length - 1) {
      setCurrentSet(currentSet + 1);
      setCurrentRound(currentRound + 1);
      setMatches(new Set());
      setSelectedItems([]);
    } else {
      // Game completed
      setIsGameActive(false);
      setCurrentSet(0);
      setCurrentRound(0);
    }
  };

  const stopGame = () => {
    setIsGameActive(false);
    setCurrentSet(0);
    setCurrentRound(0);
    setMatches(new Set());
    setSelectedItems([]);
    setShowCompletionBanner(false);
  };

  return (
    <div className="bg-white min-h-screen p-8">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-6xl font-bold mb-8 text-gray-800">
          🔗 Compound Matcher
        </h1>

        <div className="mb-8">
          <p className="text-2xl text-gray-600 mb-4">
            Click two words that make a compound word!
          </p>
          {isGameActive && (
            <div className="text-3xl font-bold text-blue-600">
              Set {currentSet + 1} of {wordSets.length} | Round {currentRound + 1}
            </div>
          )}
        </div>

        {/* Completion Banner */}
        {showCompletionBanner && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-12 shadow-2xl text-center animate-pulse">
              <div className="text-8xl mb-6">🎉</div>
              <h2 className="text-6xl font-bold text-green-600 mb-4">ALL MATCHED!</h2>
              <p className="text-3xl text-gray-700">Get ready for the next set...</p>
            </div>
          </div>
        )}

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
                  onClick={nextSet}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-blue-600 hover:bg-blue-700"
                >
                  Next Set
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
        <div className="bg-gray-50 rounded-3xl p-8 shadow-lg min-h-[60vh]">
          {!isGameActive ? (
            <div className="text-4xl text-gray-500 flex items-center justify-center h-full">
              Click "Start Game" to begin
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-12 h-full">
              {/* Left Column */}
              <div className="space-y-6">
                <h3 className="text-4xl font-bold text-blue-600 mb-8">First Part</h3>
                {leftWords.map((word, index) => {
                  const wordColor = getWordColor(word);
                  return (
                    <div
                      key={`left-${word}-${index}`}
                      onClick={() => handleWordClick(word)}
                      className={`
                        w-full text-6xl font-bold py-8 px-6 rounded-2xl border-4 transition-all min-h-[120px] flex items-center justify-center cursor-pointer relative
                        ${matches.has(word) 
                          ? `${wordColor?.bg} ${wordColor?.text} ${wordColor?.border} shadow-lg cursor-not-allowed` 
                          : selectedItems.includes(word)
                          ? 'bg-yellow-500 text-white border-yellow-500 shadow-lg'
                          : 'bg-white text-gray-800 border-gray-300 hover:bg-blue-50 hover:border-blue-300'
                        }
                      `}
                    >
                      {word}
                      {matches.has(word) && (
                        <div className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-lg">
                          <div className="text-2xl">✅</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <h3 className="text-4xl font-bold text-purple-600 mb-8">Second Part</h3>
                {rightWords.map((word, index) => {
                  const wordColor = getWordColor(word);
                  return (
                    <div
                      key={`right-${word}-${index}`}
                      onClick={() => handleWordClick(word)}
                      className={`
                        w-full text-6xl font-bold py-8 px-6 rounded-2xl border-4 transition-all min-h-[120px] flex items-center justify-center cursor-pointer relative
                        ${matches.has(word) 
                          ? `${wordColor?.bg} ${wordColor?.text} ${wordColor?.border} shadow-lg cursor-not-allowed` 
                          : selectedItems.includes(word)
                          ? 'bg-yellow-500 text-white border-yellow-500 shadow-lg'
                          : 'bg-white text-gray-800 border-gray-300 hover:bg-purple-50 hover:border-purple-200'
                        }
                      `}
                    >
                      {word}
                      {matches.has(word) && (
                        <div className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-lg">
                          <div className="text-2xl">✅</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Show completed matches */}
        {isGameActive && matches.size > 0 && (
          <div className="mt-8 bg-gray-50 rounded-2xl p-6">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Completed Matches:</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {currentWords
                .filter(w => matches.has(w.left) && matches.has(w.right))
                .map((match, index) => {
                  const color = matchColors[index % matchColors.length];
                  return (
                    <div key={index} className={`text-2xl font-bold ${color.text} ${color.bg} px-4 py-2 rounded-lg`}>
                      ✅ {match.compound}
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-12 bg-blue-50 rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-4 text-blue-800">How to Play</h2>
          <div className="text-xl text-blue-700 space-y-2">
            <p>1. Click on a word from either column</p>
            <p>2. Click on another word that makes a compound word</p>
            <p>3. If they match, both words turn the same color with a checkmark</p>
            <p>4. Each matching pair gets its own unique color</p>
            <p>5. Match all 4 pairs to complete the set</p>
            <p>6. Complete all {wordSets.length} sets!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompoundMatcher;