import { useState } from "react";
import { Button } from "@/components/ui/button";

const ShortSentenceFr = () => {
  const [currentRound, setCurrentRound] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);

  // 250 phrases très courtes en français (maximum 3 mots chacune, optimisées pour affichage sur une ligne)
  const sentences = [
    "Je suis.",
    "Tu joues.",
    "Il mange.",
    "Elle court.",
    "Nous allons.",
    "Ils dorment.",
    "Je vois.",
    "Tu sais.",
    "Il marche.",
    "Elle parle.",
    "Nous mangeons.",
    "Ils dorment.",
    "J'aime.",
    "Tu aides.",
    "Il lit.",
    "Elle chante.",
    "Nous dansons.",
    "Ils rient.",
    "Je travaille.",
    "Tu cuisines.",
    "Il joue.",
    "Elle dessine.",
    "Nous nageons.",
    "Ils courent.",
    "Je saute.",
    "Tu écris.",
    "Il pense.",
    "Elle sourit.",
    "Nous apprenons.",
    "Ils regardent.",
    "J'écoute.",
    "Tu parles.",
    "Il regarde.",
    "Elle ressent.",
    "Nous espérons.",
    "Ils rêvent.",
    "J'essaie.",
    "Tu gagnes.",
    "Il perd.",
    "Elle trouve.",
    "Nous commençons.",
    "Ils s'arrêtent.",
    "Je viens.",
    "Tu pars.",
    "Il reste.",
    "Elle va.",
    "Nous bougeons.",
    "Ils attendent.",
    "J'appelle.",
    "Tu réponds.",
    "Il demande.",
    "Elle raconte.",
    "Nous partageons.",
    "Ils donnent.",
    "Je prends.",
    "Tu fais.",
    "Il construit.",
    "Elle casse.",
    "Nous réparons.",
    "Ils nettoient.",
    "Je lave.",
    "Tu sèches.",
    "Il ouvre.",
    "Elle ferme.",
    "Nous poussons.",
    "Ils tirent.",
    "Je lève.",
    "Tu lâches.",
    "Il lance.",
    "Elle tient.",
    "Nous portons.",
    "Je conduis.",
    "Tu roules.",
    "Il vole.",
    "Elle marche.",
    "Nous voyageons.",
    "Ils arrivent.",
    "Je visite.",
    "Tu rencontres.",
    "Il salue.",
    "Elle embrasse.",
    "Nous embrassons.",
    "Ils saluent.",
    "Je montre.",
    "Tu montres.",
    "Il cache.",
    "Elle cherche.",
    "Nous trouvons.",
    "Ils perdent.",
    "Je gagne.",
    "Tu échoues.",
    "Il essaie.",
    "Nous commençons.",
    "Ils finissent.",
    "Je commence.",
    "Tu termines.",
    "Elle s'arrête.",
    "Nous reposons.",
    "Ils travaillent.",
    "Je joue.",
    "Tu étudies.",
    "Il enseigne.",
    "Elle apprend.",
    "Nous grandissons.",
    "Tu changes.",
    "Nous adaptons.",
    "Ils ajustent.",
    "J'oublie.",
    "Il se souvient.",
    "Nous discutons.",
    "Ils disputent.",
    "Je suis d'accord.",
    "Il décide.",
    "Elle choisit.",
    "Nous sélectionnons.",
    "Ils choisissent.",
    "Je veux.",
    "Tu as besoin.",
    "Il désire.",
    "Elle souhaite.",
    "Nous espérons.",
    "Ils attendent.",
    "Je crois.",
    "Tu doutes.",
    "Il fait confiance.",
    "Nous supposons.",
    "Ils devinent.",
    "Je sais.",
    "Il réalise.",
    "Nous remarquons.",
    "Ils observent.",
    "Je regarde.",
    "Tu vois.",
    "Il regarde.",
    "Elle fixe.",
    "Nous jetons.",
    "Ils jettent.",
    "J'entends.",
    "Tu écoutes.",
    "Il sonne.",
    "Nous crions.",
    "Ils crient.",
    "Je goûte.",
    "Tu sens.",
    "Il touche.",
    "Elle ressent.",
    "Nous sentons.",
    "J'aime.",
    "Tu détestes.",
    "Il aime.",
    "Nous apprécions.",
    "Ils préfèrent.",
    "Je m'inquiète.",
    "Tu t'inquiètes.",
    "Il a peur.",
    "Elle panique.",
    "Nous relaxons.",
    "Ils calment.",
    "Je respire.",
    "Tu soupires.",
    "Il bâille.",
    "Nous toussons.",
    "Ils éternuent.",
    "J'ai mal.",
    "Tu guéris.",
    "Nous renforçons.",
    "Ils affaiblissent.",
    "Je me tiens.",
    "Tu t'assieds.",
    "Il ment.",
    "Elle s'agenouille.",
    "Nous plions.",
    "Ils s'étirent.",
    "J'atteins.",
    "Tu attrapes.",
    "Il tient.",
    "Nous serrons.",
    "Ils desserrent.",
    "Je pousse.",
    "Tu tires.",
    "Il lève.",
    "Elle baisse.",
    "Nous levons.",
    "Ils lâchent.",
    "Je grimpe.",
    "Il se lève.",
    "Elle tombe.",
    "Nous sautons.",
    "Ils sautillent.",
    "Je saute.",
    "Tu danses.",
    "Il bouge.",
    "Elle se balance.",
    "Nous berçons.",
    "Ils secouent.",
    "Je tourne.",
    "Tu tournes.",
    "Il tourne.",
    "Elle tord.",
    "Nous plions.",
    "Ils fléchissent.",
    "Je mange.",
    "Tu bois.",
    "Il mâche.",
    "Nous digérons.",
    "Ils goûtent.",
    "Je cuisine.",
    "Tu fais cuire.",
    "Il fait frire.",
    "Elle fait bouillir.",
    "Nous cuisons.",
    "Ils grillent.",
    "Je coupe.",
    "Tu tranches.",
    "Il hache.",
    "Elle découpe.",
    "Nous hachons.",
    "Ils râpent.",
    "Je mélange.",
    "Tu remues.",
    "Il mélange.",
    "Elle fouette.",
    "Nous battons.",
    "Ils plient.",
    "Je verse.",
    "Tu renverses.",
    "Il goutte.",
    "Nous pulvérisons.",
    "Ils giclent.",
    "Je lave.",
    "Tu rinces.",
    "Il frotte.",
    "Elle essuie.",
    "Nous séchons.",
    "Ils polissent.",
    "Je cours vite.",
    "Tu marches lentement.",
    "Il saute haut.",
    "Elle s'assied.",
    "Nous nous levons.",
    "Ils regardent.",
    "Je me sens bien.",
    "Tu sembles heureux.",
    "Il semble triste.",
    "Elle semble fatiguée.",
    "Nous sommes prêts.",
    "Ils semblent occupés.",
    "Je rentre.",
    "Tu viens ici.",
    "Il sort.",
    "Elle reste.",
    "Nous avançons.",
    "Ils reculent.",
    "J'aime les chats.",
    "Tu aimes chiens.",
    "Il nourrit oiseaux.",
    "Elle caresse poissons.",
    "Nous voyons chevaux.",
    "Ils entendent vaches.",
    "Je mange pommes.",
    "Tu cueilles baies.",
    "Il cultive maïs.",
    "Elle plante graines.",
    "Nous arrosons plantes.",
    "Ils coupent herbe.",
    "Je porte bleu.",
    "Tu aimes rouge.",
    "Il a vert.",
    "Elle veut rose.",
    "Nous choisissons noir.",
    "Ils choisissent blanc.",
    "Je compte un.",
    "Tu as deux.",
    "Il trouve trois.",
    "Elle a besoin quatre.",
    "Nous faisons cinq.",
    "Ils voient six.",
  ];

  const startGame = () => {
    setIsGameActive(true);
    setCurrentRound(0);
  };

  const nextSentence = () => {
    if (currentRound < sentences.length - 1) {
      setCurrentRound(currentRound + 1);
    } else {
      // Jeu terminé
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
          📝 Phrases Courtes
        </h1>

        <div className="mb-8">
          <p className="text-2xl text-gray-600 mb-4">
            Lisez ces phrases très courtes et simples en français !
          </p>
          {isGameActive && (
            <div className="text-3xl font-bold text-blue-600">
              Phrase {currentRound + 1} sur {sentences.length}
            </div>
          )}
        </div>

        {/* Contrôles de jeu */}
        <div className="mb-12">
          {!isGameActive ? (
            <Button
              onClick={startGame}
              size="lg"
              className="text-3xl px-12 py-6 bg-green-600 hover:bg-green-700"
            >
              Commencer la Lecture
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="space-x-6">
                <Button
                  onClick={nextSentence}
                  size="lg"
                  className="text-3xl px-12 py-6 bg-blue-600 hover:bg-blue-700"
                >
                  Phrase Suivante
                </Button>
                <Button
                  onClick={stopGame}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-red-600 hover:bg-red-700"
                >
                  Arrêter la Lecture
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Affichage du jeu */}
        <div className="bg-gray-50 rounded-3xl p-8 shadow-lg min-h-[60vh] flex items-center justify-center">
          {!isGameActive ? (
            <div className="text-4xl text-gray-500">
              Cliquez sur "Commencer la Lecture" pour débuter
            </div>
          ) : (
            <div className="text-center">
              {/* Afficher la phrase actuelle en texte énorme qui tient sur une ligne */}
              <div className="text-[12rem] font-bold text-blue-600 leading-none whitespace-nowrap">
                {sentences[currentRound]}
              </div>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-blue-50 rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-4 text-blue-800">Comment Jouer</h2>
          <div className="text-xl text-blue-700 space-y-2">
            <p>1. Cliquez sur "Commencer la Lecture" pour débuter</p>
            <p>2. Lisez la phrase courte à l'écran</p>
            <p>3. Prenez votre temps - il n'y a pas d'urgence !</p>
            <p>4. Cliquez sur "Phrase Suivante" quand vous êtes prêt</p>
            <p>5. Entraînez-vous à lire toutes les {sentences.length} phrases !</p>
            <p>6. Chaque phrase n'a que 1 à 3 mots</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShortSentenceFr;