import { useState } from "react";
import { Button } from "@/components/ui/button";

const ReadingFr = () => {
  const [currentPhase, setCurrentPhase] = useState<
    "letter" | "word" | "waiting"
  >("waiting");
  const [currentLetter, setCurrentLetter] = useState("");
  const [currentWord, setCurrentWord] = useState("");
  const [isGameActive, setIsGameActive] = useState(false);
  const [setCount, setSetCount] = useState(0);
  const [totalSets] = useState(156); // 26 lettres × 6 tours = 156 ensembles minimum
  const [usedWords, setUsedWords] = useState<Set<string>>(new Set());
  const [roundCount, setRoundCount] = useState(0);

  // Listes de mots étendues pour chaque lettre (minimum 6 mots par lettre pour 150+ tours uniques)
  const wordLists: { [key: string]: string[] } = {
    A: [
      "ami",
      "arbre", 
      "art",
      "aide",
      "air",
      "alors",
      "après",
      "aussi",
      "autre",
      "avant",
      "avec",
      "avoir",
      "année",
      "âge",
      "âme",
      "août",
      "animal",
      "amour",
    ],
    B: [
      "belle",
      "balle",
      "livre",
      "boîte",
      "beau",
      "bon",
      "bleu",
      "blanc",
      "boire",
      "bras",
      "bébé",
      "bateau",
      "banane",
      "bâtiment",
      "bureau",
      "beurre",
      "bête",
      "bonheur",
    ],
    C: [
      "chat",
      "chien",
      "voiture",
      "café",
      "couleur",
      "ciel",
      "coeur",
      "chaud",
      "cher",
      "chose",
      "corps",
      "coin",
      "côté",
      "château",
      "chanter",
      "courir",
      "créer",
      "cuisine",
    ],
    D: [
      "dans",
      "deux",
      "dire",
      "donc",
      "dont",
      "doux",
      "droit",
      "dur",
      "dame",
      "date",
      "dernier",
      "désir",
      "dormir",
      "donner",
      "devant",
      "derrière",
      "dehors",
      "dedans",
    ],
    E: [
      "eau",
      "enfant",
      "elle",
      "être",
      "école",
      "entre",
      "encore",
      "étoile",
      "été",
      "étude",
      "élève",
      "époque",
      "espoir",
      "écouter",
      "écrire",
      "église",
      "énergie",
      "équipe",
    ],
    F: [
      "famille",
      "femme",
      "fille",
      "fils",
      "fois",
      "forme",
      "fort",
      "France",
      "frère",
      "fruit",
      "feu",
      "fleur",
      "faire",
      "fête",
      "froid",
      "facile",
      "fermer",
      "finir",
    ],
    G: [
      "grand",
      "groupe",
      "guerre",
      "gens",
      "goût",
      "garde",
      "gare",
      "garçon",
      "gauche",
      "général",
      "gentil",
      "glace",
      "gouvernement",
      "grave",
      "gris",
      "gros",
      "gagner",
      "garder",
    ],
    H: [
      "homme",
      "haut",
      "heure",
      "hier",
      "histoire",
      "hiver",
      "hôtel",
      "hôpital",
      "habiter",
      "heureux",
      "herbe",
      "huile",
      "humain",
      "habitude",
      "hasard",
      "honneur",
      "horizon",
      "humble",
    ],
    I: [
      "idée",
      "image",
      "important",
      "intérêt",
      "italien",
      "île",
      "instant",
      "inviter",
      "indiquer",
      "installer",
      "instrument",
      "intérieur",
      "international",
      "internet",
      "industrie",
      "information",
      "imagination",
      "impression",
    ],
    J: [
      "jour",
      "jeu",
      "jeune",
      "joie",
      "juste",
      "jamais",
      "jardin",
      "jaune",
      "janvier",
      "juillet",
      "juin",
      "jouer",
      "joli",
      "journal",
      "justice",
      "juge",
      "jumeau",
      "jurer",
    ],
    K: [
      "kilomètre",
      "kilo",
      "kayak",
      "karaté",
      "kiosque",
      "klaxon",
      "képi",
      "kimono",
      "kiwi",
      "koala",
      "kung-fu",
      "karma",
      "kidnapper",
      "kit",
      "knock-out",
      "ketchup",
      "kidnapping",
      "kinésithérapeute",
    ],
    L: [
      "livre",
      "lieu",
      "ligne",
      "long",
      "loin",
      "lors",
      "lune",
      "lumière",
      "langue",
      "lettre",
      "liberté",
      "laisser",
      "lever",
      "légère",
      "laver",
      "lourd",
      "large",
      "lent",
    ],
    M: [
      "maison",
      "mais",
      "main",
      "matin",
      "même",
      "mère",
      "midi",
      "mieux",
      "mille",
      "moins",
      "mois",
      "monde",
      "mort",
      "mot",
      "musique",
      "manger",
      "marcher",
      "montrer",
    ],
    N: [
      "nouveau",
      "notre",
      "nous",
      "nuit",
      "nom",
      "nombre",
      "nord",
      "nature",
      "noir",
      "niveau",
      "national",
      "nécessaire",
      "naître",
      "nez",
      "neige",
      "nuage",
      "normal",
      "noter",
    ],
    O: [
      "ou",
      "où",
      "oui",
      "oeil",
      "oeuf",
      "oeuvre",
      "ordre",
      "ouvrir",
      "objet",
      "obtenir",
      "occasion",
      "océan",
      "octobre",
      "odeur",
      "officiel",
      "offrir",
      "oiseau",
      "ombre",
    ],
    P: [
      "pour",
      "plus",
      "peut",
      "petit",
      "père",
      "pays",
      "peau",
      "peine",
      "peur",
      "photo",
      "pied",
      "pierre",
      "place",
      "plan",
      "point",
      "porte",
      "premier",
      "prendre",
    ],
    Q: [
      "quatre",
      "que",
      "qui",
      "quand",
      "quelque",
      "question",
      "quoi",
      "qualité",
      "quartier",
      "quitter",
      "quotidien",
      "quinze",
      "quatorze",
      "quantité",
      "quasi",
      "quête",
      "queue",
      "quiconque",
    ],
    R: [
      "rouge",
      "raison",
      "regard",
      "rendre",
      "reste",
      "retour",
      "rire",
      "route",
      "rue",
      "région",
      "résultat",
      "rêve",
      "rivière",
      "réalité",
      "répéter",
      "répondre",
      "recevoir",
      "reconnaître",
    ],
    S: [
      "sagesse",
      "sans",
      "savoir",
      "semaine",
      "sens",
      "seul",
      "soir",
      "soleil",
      "sortir",
      "sous",
      "souvent",
      "suite",
      "sûr",
      "système",
      "société",
      "service",
      "situation",
      "silence",
    ],
    T: [
      "temps",
      "tout",
      "très",
      "trois",
      "trop",
      "trouver",
      "table",
      "tant",
      "tard",
      "tenir",
      "terre",
      "tête",
      "train",
      "travail",
      "théâtre",
      "tomber",
      "tourner",
      "toujours",
    ],
    U: [
      "un",
      "une",
      "université",
      "utiliser",
      "usage",
      "usine",
      "utile",
      "urgent",
      "unique",
      "union",
      "unir",
      "uniforme",
      "univers",
      "urbain",
      "user",
      "usuel",
      "ustensile",
      "unanime",
    ],
    V: [
      "voir",
      "venir",
      "vent",
      "vers",
      "vert",
      "ville",
      "visage",
      "vivre",
      "voix",
      "votre",
      "vous",
      "voyage",
      "vrai",
      "vérité",
      "vieux",
      "vie",
      "voiture",
      "vouloir",
    ],
    W: [
      "wagon",
      "western",
      "whisky",
      "wifi",
      "weekend",
      "web",
      "watt",
      "waltz",
      "water-polo",
      "wok",
      "webcam",
      "widget",
      "workshop",
      "walkman",
      "windsurf",
      "wapiti",
      "wasabi",
      "wigwam",
    ],
    X: [
      "xylophone",
      "xénophobe",
      "xérès",
      "xénon",
      "xylocope",
      "xanthine",
      "xérus",
      "xiphoïde",
      "xylème",
      "xystique",
      "xanthome",
      "xérophyte",
      "xylographie",
      "xénolithe",
      "xanthophylle",
      "xérophtalmie",
      "xylophage",
      "xénogamie",
    ],
    Y: [
      "yeux",
      "yoga",
      "yaourt",
      "yacht",
      "yak",
      "yen",
      "yéti",
      "yole",
      "yourte",
      "yucca",
      "yearling",
      "yiddish",
      "yin",
      "yang",
      "yodel",
      "yearbook",
      "yuppie",
      "yo-yo",
    ],
    Z: [
      "zoo",
      "zéro",
      "zone",
      "zèbre",
      "zinc",
      "zoom",
      "zeste",
      "zigzag",
      "zodiaque",
      "zombie",
      "zénith",
      "zéphyr",
      "zélé",
      "zonal",
      "zapper",
      "zouave",
      "zygote",
      "zyeuter",
    ],
  };

  const letters = Object.keys(wordLists);

  const startNewRound = () => {
    setSetCount(0);
    setRoundCount((prev) => prev + 1);
    setUsedWords(new Set()); // Réinitialiser les mots utilisés pour un nouveau tour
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
      // Passer à la phase mot - s'assurer que le mot commence par la lettre actuelle
      const words = wordLists[currentLetter];
      const validWords = words.filter((word) =>
        word.toLowerCase().startsWith(currentLetter.toLowerCase()),
      );
      const randomWord =
        validWords.length > 0
          ? validWords[Math.floor(Math.random() * validWords.length)]
          : words[0]; // solution de repli vers le premier mot si aucun mot valide trouvé
      setCurrentWord(randomWord);
      setCurrentPhase("word");
    } else if (currentPhase === "word") {
      const newSetCount = setCount + 1;
      setSetCount(newSetCount);

      if (newSetCount >= totalSets) {
        // Terminer le tour actuel après 10 ensembles
        setCurrentPhase("waiting");
        setIsGameActive(false);
      } else {
        // Commencer l'ensemble suivant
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
          📖 Pratique de Lecture
        </h1>

        <div className="mb-8">
          <p className="text-2xl text-gray-600 mb-4">
            Pratiquez la lecture des lettres et des mots. Prenez votre temps et
            cliquez sur "Suivant" quand vous êtes prêt à continuer.
          </p>
          {isGameActive && (
            <div className="text-3xl font-bold text-blue-600">
              Ensemble {setCount + 1} sur {totalSets}
            </div>
          )}
        </div>

        {/* Contrôles de jeu */}
        <div className="mb-12">
          {!isGameActive ? (
            <Button
              onClick={startNewRound}
              size="lg"
              className="text-3xl px-12 py-6 bg-green-600 hover:bg-green-700"
            >
              Commencer un Nouveau Tour
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="space-x-6">
                <Button
                  onClick={handleNext}
                  size="lg"
                  className="text-3xl px-12 py-6 bg-blue-600 hover:bg-blue-700"
                >
                  Suivant
                </Button>
                <Button
                  onClick={stopGame}
                  size="lg"
                  className="text-2xl px-8 py-4 bg-red-600 hover:bg-red-700"
                >
                  Arrêter le Jeu
                </Button>
              </div>
              {(currentPhase === "letter" || currentPhase === "word") && (
                <div className="text-4xl text-gray-600">
                  {currentPhase === "letter" ? "Phase Lettre" : "Phase Mot"}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Affichage du jeu */}
        <div className="bg-gray-50 rounded-3xl p-8 shadow-lg min-h-[80vh] flex items-center justify-center overflow-hidden">
          {currentPhase === "waiting" && (
            <div className="text-4xl text-gray-500">
              Cliquez sur "Commencer un Nouveau Tour" pour commencer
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
          <h2 className="text-3xl font-bold mb-4 text-blue-800">
            Comment Jouer
          </h2>
          <div className="text-xl text-blue-700 space-y-2">
            <p>1. Cliquez sur "Commencer un Nouveau Tour" pour commencer</p>
            <p>2. Une lettre apparaîtra - prenez votre temps pour la lire</p>
            <p>
              3. Cliquez sur "Suivant" pour voir un mot commençant par cette
              lettre
            </p>
            <p>4. Pratiquez la lecture de la lettre et du mot</p>
            <p>
              5. Cliquez sur "Suivant" pour continuer vers l'ensemble suivant
            </p>
            <p>6. Complétez 10 ensembles de lettres et mots par tour</p>
            <p>
              7. Cliquez sur "Commencer un Nouveau Tour" après avoir terminé
              tous les 10 ensembles
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadingFr;