import { useState } from "react";
import { Button } from "@/components/ui/button";

const ShortSentence = () => {
  const [currentRound, setCurrentRound] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);

  // 250 very short sentences (maximum 3 words each, optimized for single line display)
  const sentences = [
    "I am.",
    "You play.",
    "He cares.",
    "She runs.",
    "We go.",
    "They sit.",
    "I see.",
    "You know.",
    "He walks.",
    "She talks.",
    "We eat.",
    "They sleep.",
    "I like.",
    "You help.",
    "He reads.",
    "She sings.",
    "We dance.",
    "They laugh.",
    "I work.",
    "You cook.",
    "He plays.",
    "She draws.",
    "We swim.",
    "They run.",
    "I jump.",
    "You write.",
    "He thinks.",
    "She smiles.",
    "We learn.",
    "They watch.",
    "I listen.",
    "You speak.",
    "He looks.",
    "She feels.",
    "We hope.",
    "They dream.",
    "I try.",
    "You win.",
    "He loses.",
    "She finds.",
    "We start.",
    "They stop.",
    "I come.",
    "You leave.",
    "He stays.",
    "She goes.",
    "We move.",
    "They wait.",
    "I call.",
    "You answer.",
    "He asks.",
    "She tells.",
    "We share.",
    "They give.",
    "I take.",
    "You make.",
    "He builds.",
    "She breaks.",
    "We fix.",
    "They clean.",
    "I wash.",
    "You dry.",
    "He opens.",
    "She closes.",
    "We push.",
    "They pull.",
    "I lift.",
    "You drop.",
    "He throws.",
    "She holds.",
    "We carry.",
    "I drive.",
    "You ride.",
    "He flies.",
    "She walks.",
    "We travel.",
    "They arrive.",
    "I visit.",
    "You meet.",
    "He greets.",
    "She hugs.",
    "We kiss.",
    "They wave.",
    "I point.",
    "You show.",
    "He hides.",
    "She seeks.",
    "We find.",
    "They lose.",
    "I win.",
    "You fail.",
    "He tries.",
    "We begin.",
    "They end.",
    "I start.",
    "You finish.",
    "She pauses.",
    "We rest.",
    "They work.",
    "I play.",
    "You study.",
    "He teaches.",
    "She learns.",
    "We grow.",
    "You change.",
    "We adapt.",
    "They adjust.",
    "I forget.",
    "He recalls.",
    "We discuss.",
    "They argue.",
    "I agree.",
    "He decides.",
    "She chooses.",
    "We select.",
    "They pick.",
    "I want.",
    "You need.",
    "He desires.",
    "She wishes.",
    "We hope.",
    "They expect.",
    "I believe.",
    "You doubt.",
    "He trusts.",
    "We assume.",
    "They guess.",
    "I know.",
    "He realizes.",
    "We notice.",
    "They observe.",
    "I watch.",
    "You see.",
    "He looks.",
    "She stares.",
    "We glance.",
    "They peek.",
    "I hear.",
    "You listen.",
    "He sounds.",
    "We shout.",
    "They scream.",
    "I taste.",
    "You smell.",
    "He touches.",
    "She feels.",
    "We sense.",
    "I love.",
    "You hate.",
    "He likes.",
    "We enjoy.",
    "They prefer.",
    "I care.",
    "You worry.",
    "He fears.",
    "She panics.",
    "We relax.",
    "They calm.",
    "I breathe.",
    "You sigh.",
    "He yawns.",
    "We cough.",
    "They sneeze.",
    "I hurt.",
    "You heal.",
    "We strengthen.",
    "They weaken.",
    "I stand.",
    "You sit.",
    "He lies.",
    "She kneels.",
    "We bend.",
    "They stretch.",
    "I reach.",
    "You grab.",
    "He holds.",
    "We squeeze.",
    "They loosen.",
    "I push.",
    "You pull.",
    "He lifts.",
    "She lowers.",
    "We raise.",
    "They drop.",
    "I climb.",
    "He rises.",
    "She falls.",
    "We jump.",
    "They hop.",
    "I skip.",
    "You dance.",
    "He moves.",
    "She sways.",
    "We rock.",
    "They shake.",
    "I turn.",
    "You spin.",
    "He rotates.",
    "She twists.",
    "We bend.",
    "They flex.",
    "I eat.",
    "You drink.",
    "He chews.",
    "We digest.",
    "They taste.",
    "I cook.",
    "You bake.",
    "He fries.",
    "She boils.",
    "We steam.",
    "They grill.",
    "I cut.",
    "You slice.",
    "He chops.",
    "She dices.",
    "We mince.",
    "They shred.",
    "I mix.",
    "You stir.",
    "He blends.",
    "She whips.",
    "We beat.",
    "They fold.",
    "I pour.",
    "You spill.",
    "He drips.",
    "We spray.",
    "They squirt.",
    "I wash.",
    "You rinse.",
    "He scrubs.",
    "She wipes.",
    "We dry.",
    "They polish.",
    "I run fast.",
    "You walk slow.",
    "He jumps high.",
    "She sits down.",
    "We stand up.",
    "They look up.",
    "I feel good.",
    "You seem happy.",
    "He looks sad.",
    "She feels tired.",
    "We are ready.",
    "They seem busy.",
    "I go home.",
    "You come here.",
    "He goes out.",
    "She stays in.",
    "We move on.",
    "They turn back.",
    "I like cats.",
    "You love dogs.",
    "He feeds birds.",
    "She pets fish.",
    "We see horses.",
    "They hear cows.",
    "I eat apples.",
    "You pick berries.",
    "He grows corn.",
    "She plants seeds.",
    "We water plants.",
    "They cut grass.",
    "I wear blue.",
    "You like red.",
    "He has green.",
    "She wants pink.",
    "We choose black.",
    "They pick white.",
    "I count one.",
    "You have two.",
    "He finds three.",
    "She needs four.",
    "We make five.",
    "They see six.",
  ];

  const startGame = () => {
    setIsGameActive(true);
    setCurrentRound(0);
  };

  const nextSentence = () => {
    if (currentRound < sentences.length - 1) {
      setCurrentRound(currentRound + 1);
    } else {
      // Game completed
      setIsGameActive(false);
      setCurrentRound(0);
    }
  };

  const stopGame = () => {
    setIsGameActive(false);
    setCurrentRound(0);
  };

  return (
    <div className="bg-white min-h-screen p-8">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-6xl font-bold mb-8 text-gray-800">
          📝 Short Sentence
        </h1>

        <div className="mb-8">
          <p className="text-2xl text-gray-600 mb-4">
            Read these super short, simple sentences!
          </p>
          {isGameActive && (
            <div className="text-3xl font-bold text-blue-600">
              Sentence {currentRound + 1} of {sentences.length}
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
              Start Reading
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="space-x-6">
                <Button
                  onClick={nextSentence}
                  size="lg"
                  className="text-3xl px-12 py-6 bg-blue-600 hover:bg-blue-700"
                >
                  Next Sentence
                </Button>
                <Button
                  onClick={stopGame}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-red-600 hover:bg-red-700"
                >
                  Stop Reading
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Game Display */}
        <div className="bg-gray-50 rounded-3xl p-8 shadow-lg min-h-[60vh] flex items-center justify-center">
          {!isGameActive ? (
            <div className="text-4xl text-gray-500">
              Click "Start Reading" to begin
            </div>
          ) : (
            <div className="text-center">
              {/* Display the current sentence in huge text that fits on one line */}
              <div className="text-[12rem] font-bold text-blue-600 leading-none whitespace-nowrap">
                {sentences[currentRound]}
              </div>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-blue-50 rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-4 text-blue-800">How to Play</h2>
          <div className="text-xl text-blue-700 space-y-2">
            <p>1. Click "Start Reading" to begin</p>
            <p>2. Read the short sentence on screen</p>
            <p>3. Take your time - there's no rush!</p>
            <p>4. Click "Next Sentence" when ready</p>
            <p>5. Practice reading all {sentences.length} sentences!</p>
            <p>6. Each sentence has only 1-3 words</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShortSentence;