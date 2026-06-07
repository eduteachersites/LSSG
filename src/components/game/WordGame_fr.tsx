import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Letter = {
  id: number;
  letter: string;
  isUsed: boolean;
};

const WordGameFr = () => {
  const [availableLetters, setAvailableLetters] = useState<Letter[]>([]);
  const [currentWord, setCurrentWord] = useState<string>("");
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [confetti, setConfetti] = useState<
    Array<{ id: number; x: number; y: number; size: number; color: string }>
  >([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [feedback, setFeedback] = useState<string>("");
  const [gameMode, setGameMode] = useState<"single" | "two-player" | null>(
    null,
  );
  const [currentPlayer, setCurrentPlayer] = useState<"A" | "B">("A");
  const [playerAScore, setPlayerAScore] = useState(0);
  const [playerBScore, setPlayerBScore] = useState(0);
  const [playerAWords, setPlayerAWords] = useState<string[]>([]);
  const [playerBWords, setPlayerBWords] = useState<string[]>([]);
  const [showAnswer, setShowAnswer] = useState(false);
  const [currentTargetWord, setCurrentTargetWord] = useState<string>("");

  // Distribution des lettres françaises avec accents
  const frenchLetters = [
    // Voyelles communes (fréquence élevée)
    "A",
    "A",
    "A",
    "A",
    "A",
    "A",
    "A",
    "A",
    "A",
    "E",
    "E",
    "E",
    "E",
    "E",
    "E",
    "E",
    "E",
    "E",
    "E",
    "E",
    "E",
    "E",
    "E",
    "E",
    "E",
    "I",
    "I",
    "I",
    "I",
    "I",
    "I",
    "I",
    "I",
    "O",
    "O",
    "O",
    "O",
    "O",
    "O",
    "O",
    "U",
    "U",
    "U",
    "U",
    "U",
    "U",
    // Consonnes communes
    "N",
    "N",
    "N",
    "N",
    "N",
    "N",
    "R",
    "R",
    "R",
    "R",
    "R",
    "R",
    "T",
    "T",
    "T",
    "T",
    "T",
    "T",
    "L",
    "L",
    "L",
    "L",
    "L",
    "S",
    "S",
    "S",
    "S",
    "S",
    "D",
    "D",
    "D",
    "D",
    "M",
    "M",
    "M",
    "M",
    "P",
    "P",
    "P",
    "C",
    "C",
    "C",
    "B",
    "B",
    "B",
    "V",
    "V",
    "V",
    "H",
    "H",
    "H",
    "F",
    "F",
    "F",
    "G",
    "G",
    "Y",
    "Y",
    // Lettres avec accents
    "À",
    "É",
    "È",
    "Ê",
    "Ë",
    "Î",
    "Ï",
    "Ô",
    "Ù",
    "Û",
    "Ü",
    "Ÿ",
    "Ç",
    // Consonnes moins communes
    "J",
    "K",
    "Q",
    "W",
    "X",
    "Z",
  ];

  // Liste de mots français de 5 lettres pour garantir qu'un mot valide soit toujours possible
  const fiveLetterWords = [
    "MAISON",
    "CHIEN",
    "CHAT",
    "LIVRE",
    "TEMPS",
    "MONDE",
    "HOMME",
    "FEMME",
    "ENFANT",
    "VILLE",
    "PAYS",
    "ROUTE",
    "VOITURE",
    "TRAIN",
    "AVION",
    "BATEAU",
    "FLEUR",
    "ARBRE",
    "SOLEIL",
    "LUNE",
    "ETOILE",
    "OCEAN",
    "MONTAGNE",
    "RIVIERE",
    "MUSIQUE",
    "DANSE",
    "SPORT",
    "ECOLE",
    "TRAVAIL",
    "FAMILLE",
    "AMOUR",
    "BONHEUR",
    "COULEUR",
    "ROUGE",
    "BLEU",
    "VERT",
    "JAUNE",
    "BLANC",
    "NOIR",
    "ORANGE",
    "MANGER",
    "BOIRE",
    "DORMIR",
    "MARCHER",
    "COURIR",
    "SAUTER",
    "DANSER",
    "CHANTER",
    "PARLER",
    "ECOUTER",
    "REGARDER",
    "TOUCHER",
    "SENTIR",
    "GOUTER",
    "PENSER",
    "REVER",
    "JOUER",
    "RIRE",
    "PLEURER",
    "SOURIRE",
    "AIMER",
    "DETESTER",
    "ESPERER",
    "CRAINDRE",
    "GRAND",
    "PETIT",
    "GROS",
    "MINCE",
    "LONG",
    "COURT",
    "LARGE",
    "ETROIT",
    "CHAUD",
    "FROID",
    "TIEDE",
    "FRAIS",
    "HUMIDE",
    "SEC",
    "MOUILLE",
    "PROPRE",
    "SALE",
    "NEUF",
    "VIEUX",
    "JEUNE",
    "ANCIEN",
    "MODERNE",
    "SIMPLE",
    "COMPLIQUE",
    "FACILE",
    "DIFFICILE",
    "RAPIDE",
    "LENT",
    "FORT",
    "FAIBLE",
    "LOURD",
    "LEGER",
    "PLEIN",
    "VIDE",
    "OUVERT",
    "FERME",
    "HAUT",
    "BAS",
    "PROCHE",
    "LOIN",
    "DEDANS",
    "DEHORS",
    "DESSUS",
    "DESSOUS",
    "DEVANT",
    "DERRIERE",
    "GAUCHE",
    "DROITE",
    "DEBUT",
    "FIN",
    "MILIEU",
    "CENTRE",
    "BORD",
    "COIN",
    "COTE",
    "PLACE",
    "MOMENT",
    "HEURE",
    "JOUR",
    "NUIT",
    "MATIN",
    "SOIR",
    "SEMAINE",
    "MOIS",
    "ANNEE",
    "SAISON",
    "PRINTEMPS",
    "ETE",
    "AUTOMNE",
    "HIVER",
    "PLUIE",
    "NEIGE",
    "VENT",
    "NUAGE",
    "CIEL",
    "TERRE",
    "MER",
    "LAC",
    "FORET",
    "JARDIN",
    "PARC",
    "RUE",
    "AVENUE",
    "PLACE",
    "PONT",
    "TUNNEL",
    "GARE",
    "AEROPORT",
    "HOTEL",
    "RESTAURANT",
    "CAFE",
    "BAR",
    "MAGASIN",
    "MARCHE",
    "BANQUE",
    "POSTE",
    "HOPITAL",
    "ECOLE",
    "UNIVERSITE",
    "BIBLIOTHEQUE",
    "MUSEE",
    "THEATRE",
    "CINEMA",
    "STADE",
    "PISCINE",
    "PLAGE",
    "CAMPING",
    "MONTAGNE",
    "VALLEE",
    "COLLINE",
    "PLAINE",
    "DESERT",
    "ILE",
    "PENINSULE",
    "CONTINENT",
    "PLANETE",
    "GALAXIE",
    "UNIVERS",
    "ATOME",
    "MOLECULE",
    "CELLULE",
    "ORGANE",
    "CORPS",
    "TETE",
    "VISAGE",
    "OEIL",
    "NEZ",
    "BOUCHE",
    "OREILLE",
    "CHEVEU",
    "DENT",
    "LANGUE",
    "GORGE",
    "COU",
    "EPAULE",
    "BRAS",
    "MAIN",
    "DOIGT",
    "ONGLE",
    "POITRINE",
    "DOS",
    "VENTRE",
    "JAMBE",
    "PIED",
    "ORTEIL",
    "PEAU",
    "SANG",
    "COEUR",
    "POUMON",
    "FOIE",
    "REIN",
    "CERVEAU",
    "MUSCLE",
    "OS",
    "NERF",
    "VEINE",
    "ARTERE",
    "ESTOMAC",
    "INTESTIN",
    "DENT",
    "POMME",
    "POIRE",
    "BANANE",
    "ORANGE",
    "CITRON",
    "FRAISE",
    "CERISE",
    "PECHE",
    "PRUNE",
    "RAISIN",
    "MELON",
    "PASTEQUE",
    "ANANAS",
    "KIWI",
    "MANGUE",
    "PAPAYE",
    "CAROTTE",
    "TOMATE",
    "SALADE",
    "EPINARD",
    "HARICOT",
    "PETIT",
    "POIS",
    "MAIS",
    "POMME",
    "TERRE",
    "OIGNON",
    "AIL",
    "PERSIL",
    "BASILIC",
    "THYM",
    "ROMARIN",
    "PAIN",
    "BEURRE",
    "FROMAGE",
    "LAIT",
    "YAOURT",
    "CREME",
    "SUCRE",
    "SEL",
    "POIVRE",
    "HUILE",
    "VINAIGRE",
    "MOUTARDE",
    "KETCHUP",
    "MAYONNAISE",
    "SAUCE",
    "SOUPE",
    "VIANDE",
    "POISSON",
    "POULET",
    "BOEUF",
    "PORC",
    "AGNEAU",
    "LAPIN",
    "CANARD",
    "OEUF",
    "RIZ",
    "PATES",
    "PIZZA",
    "SANDWICH",
    "SALADE",
    "DESSERT",
    "GATEAU",
    "GLACE",
    "CHOCOLAT",
    "BONBON",
    "BISCUIT",
    "TARTE",
    "CREPE",
    "CONFITURE",
    "MIEL",
    "THE",
    "CAFE",
    "JUS",
    "EAU",
    "VIN",
    "BIERE",
    "SODA",
    "LAIT",
    "VOITURE",
    "MOTO",
    "VELO",
    "BUS",
    "METRO",
    "TRAM",
    "TAXI",
    "CAMION",
    "AVION",
    "HELICOPTERE",
    "BATEAU",
    "YACHT",
    "CANOE",
    "KAYAK",
    "PLANCHE",
    "SURF",
    "CHAUSSURE",
    "BOTTE",
    "SANDALE",
    "BASKET",
    "TALON",
    "CHAUSSETTE",
    "COLLANT",
    "JEAN",
    "PANTALON",
    "SHORT",
    "JUPE",
    "ROBE",
    "CHEMISE",
    "TSHIRT",
    "PULL",
    "VESTE",
    "MANTEAU",
    "BLOUSON",
    "IMPERMEABLE",
    "ECHARPE",
    "BONNET",
    "CASQUETTE",
    "CHAPEAU",
    "GANT",
    "CEINTURE",
    "CRAVATE",
    "NOEUD",
    "PAPILLON",
    "BIJOU",
    "BAGUE",
    "COLLIER",
    "BRACELET",
    "BOUCLE",
    "OREILLE",
    "MONTRE",
    "LUNETTE",
    "SOLEIL",
    "SAC",
    "VALISE",
    "CARTABLE",
    "PORTEFEUILLE",
    "CLE",
    "TELEPHONE",
    "ORDINATEUR",
    "TABLETTE",
    "TELEVISION",
    "RADIO",
    "MUSIQUE",
    "LIVRE",
    "JOURNAL",
    "MAGAZINE",
    "LETTRE",
    "CARTE",
    "POSTALE",
    "TIMBRE",
    "ENVELOPPE",
    "STYLO",
    "CRAYON",
    "GOMME",
    "REGLE",
    "CISEAUX",
    "COLLE",
    "PAPIER",
    "CAHIER",
    "CLASSEUR",
    "DOSSIER",
    "FICHIER",
    "DOCUMENT",
    "PHOTO",
    "IMAGE",
    "DESSIN",
    "PEINTURE",
    "SCULPTURE",
    "STATUE",
    "MONUMENT",
    "BATIMENT",
    "MAISON",
    "APPARTEMENT",
    "CHAMBRE",
    "SALON",
    "CUISINE",
    "SALLE",
    "BAIN",
    "TOILETTE",
    "GARAGE",
    "JARDIN",
    "TERRASSE",
    "BALCON",
    "FENETRE",
    "PORTE",
    "ESCALIER",
    "ASCENSEUR",
    "TOIT",
    "MUR",
    "SOL",
    "PLAFOND",
    "TABLE",
    "CHAISE",
    "FAUTEUIL",
    "CANAPE",
    "LIT",
    "ARMOIRE",
    "PLACARD",
    "ETAGERE",
    "BUREAU",
    "ORDINATEUR",
    "IMPRIMANTE",
    "SCANNER",
    "PHOTOCOPIEUSE",
    "TELEPHONE",
    "FAX",
    "INTERNET",
    "EMAIL",
    "SITE",
    "WEB",
    "BLOG",
    "FORUM",
    "CHAT",
    "VIDEO",
    "AUDIO",
    "MUSIQUE",
    "CHANSON",
    "MELODIE",
    "RYTHME",
    "TEMPO",
    "ACCORD",
    "NOTE",
    "GAMME",
    "INSTRUMENT",
    "PIANO",
    "GUITARE",
    "VIOLON",
    "FLUTE",
    "TROMPETTE",
    "BATTERIE",
    "SAXOPHONE",
    "CONCERT",
    "SPECTACLE",
    "THEATRE",
    "OPERA",
    "BALLET",
    "DANSE",
    "CIRQUE",
    "FESTIVAL",
    "FETE",
    "ANNIVERSAIRE",
    "MARIAGE",
    "BAPTEME",
    "COMMUNION",
    "NOEL",
    "PAQUES",
    "VACANCES",
    "VOYAGE",
    "TOURISME",
    "VISITE",
    "EXCURSION",
    "PROMENADE",
    "RANDONNEE",
    "CAMPING",
    "PIQUE",
    "NIQUE",
    "BARBECUE",
    "REPAS",
    "DEJEUNER",
    "DINER",
    "GOUTER",
    "PETIT",
    "DEJEUNER",
    "SPORT",
    "FOOTBALL",
    "TENNIS",
    "BASKET",
    "VOLLEY",
    "HANDBALL",
    "RUGBY",
    "NATATION",
    "COURSE",
    "SAUT",
    "LANCER",
    "GYMNASTIQUE",
    "DANSE",
    "YOGA",
    "FITNESS",
    "MUSCULATION",
    "VELO",
    "MOTO",
    "AUTO",
    "KARTING",
    "FORMULE",
    "RALLYE",
    "MOTOCROSS",
    "TRIAL",
    "ESCALADE",
    "ALPINISME",
    "SKI",
    "SNOWBOARD",
    "SURF",
    "PLANCHE",
    "VOILE",
    "KITE",
    "PARACHUTE",
    "PLANEUR",
    "DELTAPLANE",
    "MONTGOLFIERE",
    "HELICOPTERE",
    "AVION",
    "FUSEE",
    "SATELLITE",
    "PLANETE",
    "ETOILE",
    "SOLEIL",
    "LUNE",
    "TERRE",
    "MARS",
    "VENUS",
    "JUPITER",
    "SATURNE",
    "URANUS",
    "NEPTUNE",
    "PLUTON",
    "COMETE",
    "ASTEROIDE",
    "METEORITE",
    "GALAXIE",
    "UNIVERS",
    "COSMOS",
    "ESPACE",
    "TEMPS",
    "MATIERE",
    "ENERGIE",
    "FORCE",
    "VITESSE",
    "ACCELERATION",
    "GRAVITE",
    "MAGNETISME",
    "ELECTRICITE",
    "LUMIERE",
    "COULEUR",
    "SON",
    "BRUIT",
    "SILENCE",
    "MUSIQUE",
    "VOIX",
    "PAROLE",
    "LANGUE",
    "DIALECTE",
    "ACCENT",
    "PRONONCIATION",
    "GRAMMAIRE",
    "VOCABULAIRE",
    "DICTIONNAIRE",
    "TRADUCTION",
    "INTERPRETATION",
    "COMMUNICATION",
    "INFORMATION",
    "MESSAGE",
    "SIGNAL",
    "CODE",
    "SYMBOLE",
    "SIGNE",
    "GESTE",
    "MIMIQUE",
    "EXPRESSION",
    "EMOTION",
    "SENTIMENT",
    "PASSION",
    "AMOUR",
    "HAINE",
    "COLERE",
    "JOIE",
    "TRISTESSE",
    "PEUR",
    "COURAGE",
    "LACHETE",
    "FIERTE",
    "HONTE",
    "JALOUSIE",
    "ENVIE",
    "DESIR",
    "BESOIN",
    "VOLONTE",
    "DECISION",
    "CHOIX",
    "OPTION",
    "POSSIBILITE",
    "PROBABILITE",
    "CHANCE",
    "RISQUE",
    "DANGER",
    "SECURITE",
    "PROTECTION",
    "DEFENSE",
    "ATTAQUE",
    "GUERRE",
    "PAIX",
    "CONFLIT",
    "ACCORD",
    "TRAITE",
    "CONTRAT",
    "ENGAGEMENT",
    "PROMESSE",
    "SERMENT",
    "VERITE",
    "MENSONGE",
    "HONNETETE",
    "MALHONNETETE",
    "JUSTICE",
    "INJUSTICE",
    "LEGALITE",
    "ILLEGALITE",
    "DROIT",
    "DEVOIR",
    "LIBERTE",
    "ESCLAVAGE",
    "EGALITE",
    "INEGALITE",
    "FRATERNITE",
    "SOLIDARITE",
    "ENTRAIDE",
    "COOPERATION",
    "COMPETITION",
    "CONCURRENCE",
    "RIVALITE",
    "AMITIE",
    "INIMITIE",
    "ALLIANCE",
    "OPPOSITION",
    "NEUTRALITE",
  ];

  // Générer des lettres avec un mot français caché + lettres parasites (7-10 lettres total)
  const generateRandomLetters = () => {
    // Choisir un mot français au hasard
    const targetWord =
      fiveLetterWords[Math.floor(Math.random() * fiveLetterWords.length)];
    const wordLetters = targetWord.split("");

    // Stocker le mot cible pour le bouton "Montrer la réponse"
    setCurrentTargetWord(targetWord);

    // Déterminer le nombre total de lettres (7-10)
    const totalLetters = Math.floor(Math.random() * 4) + 7;
    const numOutliers = totalLetters - wordLetters.length;

    // Ajouter des lettres parasites aléatoires
    const outlierLetters = [];
    const availableOutliers = ["Z", "X", "Q", "W", "K", "J", "Y"];

    for (let i = 0; i < numOutliers; i++) {
      const randomOutlier =
        availableOutliers[Math.floor(Math.random() * availableOutliers.length)];
      outlierLetters.push(randomOutlier);
    }

    // Combiner les lettres du mot et les lettres parasites
    const allLetters = [...wordLetters, ...outlierLetters];

    // Mélanger toutes les lettres
    return allLetters.sort(() => Math.random() - 0.5);
  };

  // Dictionnaire français complet pour la validation des mots
  const frenchWords = new Set([
    // Mots de 2 lettres
    "AI",
    "AN",
    "AS",
    "AU",
    "AY",
    "BI",
    "BU",
    "CA",
    "CE",
    "CI",
    "DA",
    "DE",
    "DO",
    "DU",
    "EH",
    "EN",
    "ES",
    "ET",
    "EU",
    "EX",
    "FA",
    "FI",
    "GO",
    "HA",
    "HE",
    "HI",
    "IF",
    "IL",
    "IN",
    "JE",
    "LA",
    "LE",
    "LI",
    "MA",
    "ME",
    "MI",
    "MU",
    "MY",
    "NE",
    "NI",
    "NO",
    "NU",
    "OH",
    "ON",
    "OR",
    "OS",
    "OU",
    "PI",
    "PU",
    "QI",
    "RE",
    "RI",
    "RU",
    "SA",
    "SE",
    "SI",
    "SO",
    "SU",
    "TA",
    "TE",
    "TI",
    "TO",
    "TU",
    "UN",
    "US",
    "UT",
    "VA",
    "VE",
    "VS",
    "VU",
    "WU",
    "XI",
    "YE",
    "ZE",
    "ZU",

    // Mots de 3 lettres
    "ACE",
    "ADA",
    "AGE",
    "AID",
    "AIL",
    "AIR",
    "AIT",
    "ALE",
    "AME",
    "AMI",
    "ANA",
    "ANE",
    "ARC",
    "ARE",
    "ART",
    "AUX",
    "AVE",
    "BAC",
    "BAD",
    "BAG",
    "BAI",
    "BAL",
    "BAN",
    "BAR",
    "BAS",
    "BAT",
    "BAY",
    "BEL",
    "BEN",
    "BET",
    "BEY",
    "BIC",
    "BID",
    "BIE",
    "BIG",
    "BIN",
    "BIS",
    "BIT",
    "BLE",
    "BOA",
    "BOB",
    "BOL",
    "BON",
    "BOP",
    "BOT",
    "BOX",
    "BOY",
    "BRU",
    "BUG",
    "BUN",
    "BUS",
    "BUT",
    "BUY",
    "CAB",
    "CAD",
    "CAF",
    "CAL",
    "CAP",
    "CAR",
    "CAS",
    "CAT",
    "CET",
    "CHI",
    "CHU",
    "CIL",
    "CIS",
    "CLE",
    "COB",
    "COD",
    "COL",
    "CON",
    "COQ",
    "COR",
    "COT",
    "COU",
    "COW",
    "COX",
    "CRI",
    "CRU",
    "CUB",
    "CUE",
    "CUL",
    "CUM",
    "CUP",
    "CUT",
    "DAB",
    "DAM",
    "DAN",
    "DEB",
    "DEN",
    "DES",
    "DEY",
    "DIA",
    "DIN",
    "DIT",
    "DIX",
    "DOC",
    "DOM",
    "DON",
    "DOS",
    "DOT",
    "DRU",
    "DUB",
    "DUC",
    "DUD",
    "DUE",
    "DUG",
    "DUO",
    "DUR",
    "DUT",
    "DUX",
    "DYE",
    "EAU",
    "ECU",
    "ELF",
    "ELU",
    "EMU",
    "EON",
    "ERE",
    "ERG",
    "EST",
    "ETA",
    "ETE",
    "EUE",
    "EUH",
    "EUS",
    "EUT",
    "EUX",
    "EVE",
    "EWE",
    "FAC",
    "FAN",
    "FAQ",
    "FAR",
    "FAT",
    "FAX",
    "FEE",
    "FEU",
    "FEZ",
    "FIC",
    "FIE",
    "FIG",
    "FIL",
    "FIN",
    "FIR",
    "FIT",
    "FIX",
    "FLA",
    "FLU",
    "FOB",
    "FOC",
    "FOG",
    "FOI",
    "FOL",
    "FON",
    "FOR",
    "FOU",
    "FOX",
    "FRU",
    "FUG",
    "FUN",
    "FUR",
    "FUS",
    "FUT",
    "GAG",
    "GAI",
    "GAL",
    "GAN",
    "GAP",
    "GAR",
    "GAZ",
    "GEL",
    "GEN",
    "GEO",
    "GEY",
    "GHI",
    "GIG",
    "GIN",
    "GIS",
    "GIT",
    "GNU",
    "GOB",
    "GOD",
    "GOL",
    "GON",
    "GOT",
    "GOY",
    "GRE",
    "GRU",
    "GUE",
    "GUI",
    "GUN",
    "GUS",
    "GUY",
    "GYM",
    "HAD",
    "HAG",
    "HAI",
    "HAL",
    "HAN",
    "HAP",
    "HAS",
    "HAT",
    "HAY",
    "HEM",
    "HEP",
    "HER",
    "HEU",
    "HEX",
    "HIC",
    "HIE",
    "HIM",
    "HIP",
    "HIT",
    "HOB",
    "HOC",
    "HOG",
    "HOP",
    "HOT",
    "HOU",
    "HOY",
    "HUA",
    "HUB",
    "HUE",
    "HUI",
    "HUM",
    "HUN",
    "HUP",
    "HUT",
    "HYP",
    "ICE",
    "ICI",
    "IDE",
    "IEL",
    "IFS",
    "ILE",
    "ILS",
    "ION",
    "IRE",
    "ISO",
    "ITE",
    "IVE",
    "JAB",
    "JAG",
    "JAM",
    "JAR",
    "JAS",
    "JAW",
    "JAY",
    "JET",
    "JEU",
    "JIG",
    "JOB",
    "JOG",
    "JOT",
    "JOY",
    "JUG",
    "JUS",
    "JUT",
    "KAN",
    "KAT",
    "KAY",
    "KEA",
    "KEN",
    "KEP",
    "KET",
    "KEY",
    "KHI",
    "KID",
    "KIF",
    "KIN",
    "KIP",
    "KIR",
    "KIT",
    "KOB",
    "KOP",
    "KOT",
    "KRU",
    "KUE",
    "LAB",
    "LAC",
    "LAD",
    "LAG",
    "LAI",
    "LAK",
    "LAM",
    "LAO",
    "LAP",
    "LAR",
    "LAS",
    "LAT",
    "LAV",
    "LAW",
    "LAX",
    "LAY",
    "LEA",
    "LED",
    "LEG",
    "LEI",
    "LEK",
    "LES",
    "LET",
    "LEU",
    "LEV",
    "LEX",
    "LEY",
    "LEZ",
    "LIA",
    "LIB",
    "LID",
    "LIE",
    "LIN",
    "LIP",
    "LIS",
    "LIT",
    "LOB",
    "LOG",
    "LOI",
    "LOL",
    "LOP",
    "LOT",
    "LOU",
    "LOV",
    "LOW",
    "LOX",
    "LUA",
    "LUB",
    "LUC",
    "LUD",
    "LUE",
    "LUG",
    "LUI",
    "LUO",
    "LUS",
    "LUT",
    "LUV",
    "LUX",
    "LUZ",
    "LYE",
    "LYS",
    "MAC",
    "MAD",
    "MAG",
    "MAI",
    "MAL",
    "MAN",
    "MAO",
    "MAP",
    "MAR",
    "MAS",
    "MAT",
    "MAX",
    "MAY",
    "MEC",
    "MED",
    "MEL",
    "MEN",
    "MER",
    "MES",
    "MET",
    "MEU",
    "MEW",
    "MIB",
    "MIC",
    "MID",
    "MIE",
    "MIG",
    "MIL",
    "MIM",
    "MIN",
    "MIR",
    "MIS",
    "MIT",
    "MIX",
    "MOB",
    "MOD",
    "MOI",
    "MOL",
    "MON",
    "MOP",
    "MOR",
    "MOT",
    "MOU",
    "MOW",
    "MOX",
    "MUD",
    "MUE",
    "MUG",
    "MUN",
    "MUR",
    "MUS",
    "MUT",
    "MUX",
    "MYC",
    "NAB",
    "NAG",
    "NAM",
    "NAN",
    "NAP",
    "NAY",
    "NEB",
    "NEC",
    "NEE",
    "NEF",
    "NET",
    "NEU",
    "NEW",
    "NEZ",
    "NIA",
    "NIB",
    "NID",
    "NIE",
    "NIM",
    "NIT",
    "NIX",
    "NOB",
    "NOD",
    "NOG",
    "NOM",
    "NON",
    "NOR",
    "NOT",
    "NOU",
    "NOW",
    "NTH",
    "NUB",
    "NUD",
    "NUE",
    "NUI",
    "NUL",
    "NUN",
    "NUT",
    "OBA",
    "OBE",
    "OBI",
    "OCA",
    "OCR",
    "ODE",
    "ODS",
    "OEF",
    "OES",
    "OEU",
    "OFF",
    "OFT",
    "OHE",
    "OHM",
    "OIE",
    "OIL",
    "OKA",
    "OLE",
    "OMS",
    "ONE",
    "ONS",
    "ONT",
    "OOH",
    "OPE",
    "OPS",
    "OPT",
    "ORB",
    "ORC",
    "ORE",
    "ORF",
    "ORS",
    "ORT",
    "OSE",
    "OTA",
    "OTE",
    "OUD",
    "OUF",
    "OUI",
    "OUP",
    "OUR",
    "OUT",
    "OUX",
    "OVE",
    "OWL",
    "OWN",
    "OXO",
    "OXY",
    "OYE",
    "OZO",
    "PAC",
    "PAD",
    "PAF",
    "PAH",
    "PAL",
    "PAN",
    "PAP",
    "PAR",
    "PAS",
    "PAT",
    "PAW",
    "PAX",
    "PAY",
    "PEA",
    "PEC",
    "PED",
    "PEG",
    "PEH",
    "PEL",
    "PEN",
    "PEP",
    "PER",
    "PES",
    "PET",
    "PEU",
    "PEW",
    "PEX",
    "PHI",
    "PIC",
    "PIE",
    "PIF",
    "PIG",
    "PIN",
    "PIP",
    "PIR",
    "PIS",
    "PIT",
    "PIU",
    "PIX",
    "PLI",
    "PLU",
    "POC",
    "POD",
    "POF",
    "POG",
    "POI",
    "POL",
    "POM",
    "PON",
    "POP",
    "POR",
    "POS",
    "POT",
    "POU",
    "POW",
    "POX",
    "PRE",
    "PRO",
    "PRU",
    "PSI",
    "PUB",
    "PUD",
    "PUE",
    "PUG",
    "PUN",
    "PUP",
    "PUR",
    "PUS",
    "PUT",
    "PUY",
    "PYA",
    "QAT",
    "QIN",
    "QUA",
    "QUE",
    "QUI",
    "QUO",
    "RAB",
    "RAC",
    "RAD",
    "RAG",
    "RAH",
    "RAI",
    "RAJ",
    "RAM",
    "RAN",
    "RAP",
    "RAS",
    "RAT",
    "RAV",
    "RAW",
    "RAX",
    "RAY",
    "RAZ",
    "REB",
    "REC",
    "RED",
    "REF",
    "REG",
    "REI",
    "REM",
    "REP",
    "RES",
    "RET",
    "REV",
    "REW",
    "REX",
    "REZ",
    "RHO",
    "RIB",
    "RIC",
    "RID",
    "RIE",
    "RIF",
    "RIG",
    "RIM",
    "RIN",
    "RIP",
    "RIR",
    "RIS",
    "RIT",
    "RIV",
    "RIX",
    "RIZ",
    "ROB",
    "ROC",
    "ROD",
    "ROG",
    "ROI",
    "ROM",
    "RON",
    "ROP",
    "ROT",
    "ROU",
    "ROW",
    "ROX",
    "ROY",
    "ROZ",
    "RUB",
    "RUC",
    "RUD",
    "RUE",
    "RUG",
    "RUM",
    "RUN",
    "RUP",
    "RUS",
    "RUT",
    "RUX",
    "RYA",
    "RYE",
    "SAC",
    "SAD",
    "SAG",
    "SAI",
    "SAL",
    "SAN",
    "SAP",
    "SAR",
    "SAS",
    "SAT",
    "SAU",
    "SAV",
    "SAW",
    "SAX",
    "SAY",
    "SAZ",
    "SEC",
    "SED",
    "SEG",
    "SEI",
    "SEL",
    "SEN",
    "SEP",
    "SER",
    "SES",
    "SET",
    "SEU",
    "SEW",
    "SEX",
    "SEY",
    "SEZ",
    "SHI",
    "SIC",
    "SIG",
    "SIL",
    "SIM",
    "SIN",
    "SIP",
    "SIR",
    "SIS",
    "SIT",
    "SIX",
    "SKA",
    "SKI",
    "SOB",
    "SOC",
    "SOD",
    "SOG",
    "SOI",
    "SOL",
    "SOM",
    "SON",
    "SOP",
    "SOS",
    "SOT",
    "SOU",
    "SOW",
    "SOX",
    "SOY",
    "SOZ",
    "SPA",
    "SPY",
    "STY",
    "SUB",
    "SUC",
    "SUD",
    "SUE",
    "SUF",
    "SUG",
    "SUI",
    "SUK",
    "SUM",
    "SUN",
    "SUP",
    "SUR",
    "SUS",
    "SUT",
    "SUV",
    "SUX",
    "SUZ",
    "SYL",
    "TAB",
    "TAC",
    "TAD",
    "TAG",
    "TAI",
    "TAJ",
    "TAK",
    "TAL",
    "TAM",
    "TAN",
    "TAO",
    "TAP",
    "TAR",
    "TAS",
    "TAT",
    "TAU",
    "TAV",
    "TAW",
    "TAX",
    "TAY",
    "TEA",
    "TEC",
    "TED",
    "TEE",
    "TEF",
    "TEG",
    "TEL",
    "TEN",
    "TEP",
    "TER",
    "TES",
    "TET",
    "TEU",
    "TEW",
    "TEX",
    "THE",
    "THU",
    "TIC",
    "TIE",
    "TIF",
    "TIG",
    "TIL",
    "TIN",
    "TIP",
    "TIR",
    "TIS",
    "TIT",
    "TIX",
    "TOC",
    "TOD",
    "TOE",
    "TOF",
    "TOG",
    "TOI",
    "TOL",
    "TOM",
    "TON",
    "TOP",
    "TOR",
    "TOS",
    "TOT",
    "TOU",
    "TOW",
    "TOX",
    "TOY",
    "TOZ",
    "TRI",
    "TRU",
    "TSE",
    "TUB",
    "TUC",
    "TUD",
    "TUE",
    "TUF",
    "TUG",
    "TUI",
    "TUL",
    "TUM",
    "TUN",
    "TUP",
    "TUR",
    "TUS",
    "TUT",
    "TUX",
    "TUY",
    "TWA",
    "TYE",
    "TYP",
    "UDE",
    "UDS",
    "UGH",
    "ULE",
    "ULS",
    "UME",
    "UNE",
    "UNI",
    "UNS",
    "UPE",
    "UPS",
    "URD",
    "URE",
    "URS",
    "USE",
    "UTA",
    "UTE",
    "UTS",
    "UVE",
    "VAC",
    "VAG",
    "VAL",
    "VAN",
    "VAR",
    "VAS",
    "VAT",
    "VAU",
    "VAV",
    "VAW",
    "VAX",
    "VAY",
    "VEL",
    "VER",
    "VET",
    "VEU",
    "VEX",
    "VIA",
    "VIB",
    "VIC",
    "VID",
    "VIE",
    "VIF",
    "VIG",
    "VIL",
    "VIM",
    "VIN",
    "VIP",
    "VIR",
    "VIS",
    "VIT",
    "VIV",
    "VIX",
    "VOC",
    "VOG",
    "VOI",
    "VOL",
    "VOM",
    "VON",
    "VOR",
    "VOS",
    "VOT",
    "VOU",
    "VOW",
    "VOX",
    "VOY",
    "VUE",
    "VUG",
    "VUM",
    "VUS",
    "VUT",
    "WAD",
    "WAG",
    "WAN",
    "WAP",
    "WAR",
    "WAS",
    "WAT",
    "WAW",
    "WAX",
    "WAY",
    "WEB",
    "WED",
    "WEE",
    "WEN",
    "WET",
    "WEX",
    "WEY",
    "WHA",
    "WHO",
    "WHY",
    "WIG",
    "WIN",
    "WIS",
    "WIT",
    "WIZ",
    "WOG",
    "WOK",
    "WON",
    "WOO",
    "WOP",
    "WOS",
    "WOT",
    "WOW",
    "WRY",
    "WUD",
    "WYE",
    "WYN",
    "XAT",
    "XER",
    "XHO",
    "XIS",
    "XUS",
    "YAG",
    "YAH",
    "YAK",
    "YAM",
    "YAP",
    "YAR",
    "YAS",
    "YAT",
    "YAW",
    "YAY",
    "YEA",
    "YEH",
    "YEN",
    "YEP",
    "YER",
    "YES",
    "YET",
    "YEW",
    "YEX",
    "YID",
    "YIN",
    "YIP",
    "YOB",
    "YOD",
    "YOG",
    "YOK",
    "YOM",
    "YON",
    "YOP",
    "YOU",
    "YOW",
    "YUG",
    "YUK",
    "YUM",
    "YUP",
    "YUS",
    "ZAG",
    "ZAK",
    "ZAP",
    "ZAR",
    "ZAS",
    "ZAT",
    "ZAW",
    "ZAX",
    "ZEA",
    "ZED",
    "ZEE",
    "ZEG",
    "ZEK",
    "ZEN",
    "ZEP",
    "ZER",
    "ZES",
    "ZET",
    "ZEU",
    "ZEW",
    "ZEX",
    "ZHO",
    "ZIG",
    "ZIN",
    "ZIP",
    "ZIS",
    "ZIT",
    "ZIZ",
    "ZOA",
    "ZOB",
    "ZOD",
    "ZOE",
    "ZOG",
    "ZOL",
    "ZOM",
    "ZON",
    "ZOO",
    "ZOP",
    "ZOR",
    "ZOS",
    "ZOT",
    "ZOU",
    "ZOW",
    "ZUG",
    "ZUK",
    "ZUL",
    "ZUM",
    "ZUN",
    "ZUP",
    "ZUR",
    "ZUS",
    "ZUT",
    "ZUZ",
    "ZYG",
    "THÉ",
    "THE",

    // Mots de 4+ lettres (sélection commune)
    "ABLE",
    "ABRI",
    "ACTE",
    "AIDE",
    "AILE",
    "AIME",
    "AIRE",
    "AISE",
    "ALLER",
    "ALORS",
    "AMIE",
    "AMIS",
    "AMOUR",
    "ANGE",
    "ANNE",
    "ANTE",
    "AOÛT",
    "ARME",
    "ARTE",
    "AVEC",
    "AVOIR",
    "BAIN",
    "BALLE",
    "BANC",
    "BANDE",
    "BASE",
    "BEAU",
    "BIEN",
    "BIÈRE",
    "BLEU",
    "BOIS",
    "BOÎTE",
    "BONNE",
    "BORD",
    "BOUT",
    "BRAS",
    "CAFÉ",
    "CAGE",
    "CAKE",
    "CAMP",
    "CAPE",
    "CARE",
    "CARTE",
    "CASE",
    "CAVE",
    "CENT",
    "CETTE",
    "CHAMP",
    "CHAT",
    "CHEF",
    "CHER",
    "CHIEN",
    "CHOSE",
    "CIEL",
    "CINQ",
    "CITE",
    "CLAIR",
    "CLEF",
    "COEUR",
    "COIN",
    "COLE",
    "COME",
    "COMME",
    "CONTE",
    "CORPS",
    "CÔTE",
    "COUP",
    "COUR",
    "COURS",
    "COURT",
    "COÛT",
    "DAME",
    "DANS",
    "DATE",
    "DEUX",
    "DIRE",
    "DONC",
    "DONT",
    "DOUX",
    "DROIT",
    "DURE",
    "ÉCOLE",
    "ELLE",
    "ENFANT",
    "ENTRE",
    "ÊTRE",
    "FACE",
    "FAIRE",
    "FAIT",
    "FAMILLE",
    "FEMME",
    "FÊTE",
    "FILLE",
    "FILS",
    "FOIS",
    "FORME",
    "FORT",
    "FRANCE",
    "FRÈRE",
    "FRUIT",
    "GARDE",
    "GARE",
    "GENS",
    "GOÛT",
    "GRAND",
    "GROUPE",
    "GUERRE",
    "HAUT",
    "HEURE",
    "HIER",
    "HISTOIRE",
    "HIVER",
    "HOMME",
    "HÔTEL",
    "IDÉE",
    "JEUX",
    "JOIE",
    "JOUR",
    "JUSTE",
    "LAIT",
    "LANGUE",
    "LETTRE",
    "LIEU",
    "LIGNE",
    "LIVRE",
    "LOIN",
    "LONG",
    "LORS",
    "LUNE",
    "MAIN",
    "MAIS",
    "MAISON",
    "MAÎTRE",
    "MAMAN",
    "MANGER",
    "MARIE",
    "MATIN",
    "MÊME",
    "MÈRE",
    "MIDI",
    "MIEUX",
    "MILLE",
    "MOINS",
    "MOIS",
    "MONDE",
    "MORT",
    "MOTS",
    "MUSIQUE",
    "NAISSANCE",
    "NATURE",
    "NOIR",
    "NOMBRE",
    "NORD",
    "NOTRE",
    "NOUS",
    "NOUVEAU",
    "NUIT",
    "OEIL",
    "OEUF",
    "OEUVRE",
    "ORDRE",
    "PAIN",
    "PAIX",
    "PAPA",
    "PAPIER",
    "PARCE",
    "PARLER",
    "PART",
    "PARTIR",
    "PAYS",
    "PEAU",
    "PEINE",
    "PÈRE",
    "PETIT",
    "PEUT",
    "PEUR",
    "PHOTO",
    "PIED",
    "PIERRE",
    "PLACE",
    "PLAIRE",
    "PLAN",
    "PLUS",
    "POINT",
    "PORTE",
    "POUR",
    "PREMIER",
    "PRENDRE",
    "PRÈS",
    "PRIX",
    "PUIS",
    "QUAND",
    "QUATRE",
    "QUELQUE",
    "QUESTION",
    "RAISON",
    "REGARD",
    "RENDRE",
    "RESTE",
    "RETOUR",
    "RIRE",
    "ROUGE",
    "ROUTE",
    "SAISON",
    "SANS",
    "SAVOIR",
    "SEMAINE",
    "SENS",
    "SEUL",
    "SOIR",
    "SOLEIL",
    "SORTIR",
    "SOUS",
    "SOUVENT",
    "SUITE",
    "SÛRE",
    "TABLE",
    "TANT",
    "TARD",
    "TEMPS",
    "TENIR",
    "TERRE",
    "TÊTE",
    "TOUT",
    "TRAIN",
    "TRAVAIL",
    "TRÈS",
    "TROIS",
    "TROP",
    "TROUVER",
    "VENIR",
    "VENT",
    "VERS",
    "VERT",
    "VILLE",
    "VISAGE",
    "VIVRE",
    "VOIR",
    "VOIX",
    "VOTRE",
    "VOUS",
    "VOYAGE",
    "VRAI",
    "YEUX",

    // Mots avec accents
    "ÂGE",
    "ÂME",
    "ANNÉE",
    "APRÈS",
    "ARRÊT",
    "AOÛT",
    "BÂTIR",
    "BÊTE",
    "CAFÉ",
    "CHÂTEAU",
    "CHÈRE",
    "CÔTÉ",
    "CRÉER",
    "DÉJÀ",
    "DERNIÈRE",
    "DÉSIR",
    "ÉCOLE",
    "ÉLÈVE",
    "ÉPOQUE",
    "ÊTRE",
    "ÉTOILE",
    "ÉTUDE",
    "FÊTE",
    "FIÈRE",
    "FRÈRE",
    "GÉNÉRAL",
    "HÔPITAL",
    "HÔTEL",
    "IDÉE",
    "INTÉRÊT",
    "LÉGÈRE",
    "MÈRE",
    "MÉTIER",
    "MÊME",
    "NAÎTRE",
    "NÉCESSAIRE",
    "PÈRE",
    "PÉRIODE",
    "PIÈCE",
    "PREMIÈRE",
    "PRÈS",
    "PRÊT",
    "PROBLÈME",
    "QUALITÉ",
    "RÉALITÉ",
    "RÉGION",
    "RÉPÉTER",
    "RÉPONDRE",
    "RÉSULTAT",
    "RÊVE",
    "RIVIÈRE",
    "SOCIÉTÉ",
    "SYSTÈME",
    "THÉÂTRE",
    "UNIVERSITÉ",
    "VÉRITÉ",
    "VOILÀ",
    "NOËL",
    "NOEL",
  ]);

  // Commencer un nouveau jeu
  const startGame = (mode?: "single" | "two-player") => {
    const randomSet = generateRandomLetters();
    const letters: Letter[] = randomSet.map((letter, index) => ({
      id: index,
      letter,
      isUsed: false,
    }));

    setAvailableLetters(letters);
    setCurrentWord("");
    setFoundWords([]);
    setScore(0);
    setGameStarted(true);
    setShowCelebration(false);
    setConfetti([]);
    setFeedback("");
    setShowAnswer(false);
    setCurrentTargetWord("");
    setShowAnswer(false);
    setCurrentTargetWord("");

    if (mode) {
      setGameMode(mode);
      if (mode === "two-player") {
        setCurrentPlayer("A");
        setPlayerAScore(0);
        setPlayerBScore(0);
        setPlayerAWords([]);
        setPlayerBWords([]);
      }
    }
  };

  // Réinitialiser à la sélection de mode
  const resetToModeSelection = () => {
    setGameMode(null);
    setGameStarted(false);
    setCurrentPlayer("A");
    setPlayerAScore(0);
    setPlayerBScore(0);
    setPlayerAWords([]);
    setPlayerBWords([]);
    setFoundWords([]);
    setScore(0);
    setCurrentWord("");
    setAvailableLetters([]);
    setShowCelebration(false);
    setConfetti([]);
    setFeedback("");
  };

  // Ajouter une lettre au mot actuel
  const addLetter = (letterId: number) => {
    const letter = availableLetters.find((l) => l.id === letterId);
    if (!letter || letter.isUsed) return;

    setCurrentWord((prev) => prev + letter.letter);
    setAvailableLetters((prev) =>
      prev.map((l) => (l.id === letterId ? { ...l, isUsed: true } : l)),
    );
  };

  // Supprimer la dernière lettre du mot actuel
  const removeLastLetter = () => {
    if (currentWord.length === 0) return;

    const lastLetter = currentWord[currentWord.length - 1];
    setCurrentWord((prev) => prev.slice(0, -1));

    // Trouver la dernière lettre utilisée et la marquer comme non utilisée
    const letterIndex = availableLetters.findIndex(
      (l) => l.letter === lastLetter && l.isUsed,
    );

    if (letterIndex !== -1) {
      setAvailableLetters((prev) =>
        prev.map((l, index) =>
          index === letterIndex ? { ...l, isUsed: false } : l,
        ),
      );
    }
  };

  // Effacer le mot actuel
  const clearWord = () => {
    setCurrentWord("");
    setAvailableLetters((prev) => prev.map((l) => ({ ...l, isUsed: false })));
  };

  // Passer les lettres actuelles et en obtenir de nouvelles
  const skipLetters = () => {
    const randomSet = generateRandomLetters();
    const letters: Letter[] = randomSet.map((letter, index) => ({
      id: index,
      letter,
      isUsed: false,
    }));
    setAvailableLetters(letters);
    setCurrentWord("");
    setFeedback("Nouvelles lettres générées!");
    setTimeout(() => setFeedback(""), 1500);
  };

  // Vérifier si le mot peut être formé à partir des lettres disponibles
  const canFormWord = (word: string): boolean => {
    const availableLetterCounts: { [key: string]: number } = {};

    // Compter les lettres disponibles
    availableLetters.forEach((letter) => {
      availableLetterCounts[letter.letter] =
        (availableLetterCounts[letter.letter] || 0) + 1;
    });

    // Compter les lettres nécessaires pour le mot
    const neededLetterCounts: { [key: string]: number } = {};
    for (const letter of word) {
      neededLetterCounts[letter] = (neededLetterCounts[letter] || 0) + 1;
    }

    // Vérifier si nous avons assez de chaque lettre
    for (const [letter, needed] of Object.entries(neededLetterCounts)) {
      if ((availableLetterCounts[letter] || 0) < needed) {
        return false;
      }
    }

    return true;
  };

  // Soumettre le mot actuel
  const submitWord = () => {
    if (currentWord.length < 2) {
      setFeedback("Les mots doivent avoir au moins 2 lettres!");
      setTimeout(() => setFeedback(""), 2000);
      return;
    }

    if (foundWords.includes(currentWord)) {
      setFeedback("Vous avez déjà trouvé ce mot!");
      setTimeout(() => setFeedback(""), 2000);
      return;
    }

    // Vérifier si le mot peut être formé à partir des lettres disponibles
    if (!canFormWord(currentWord)) {
      setFeedback("Vous ne pouvez pas faire ce mot avec ces lettres!");
      setTimeout(() => setFeedback(""), 2000);
      clearWord();
      return;
    }

    // Vérifier si c'est un mot français valide
    if (frenchWords.has(currentWord.toUpperCase())) {
      const wordScore = currentWord.length * 10;

      if (gameMode === "two-player") {
        if (currentPlayer === "A") {
          setPlayerAWords((prev) => [...prev, currentWord]);
          setPlayerAScore((prev) => prev + wordScore);
          setFeedback(
            `Joueur A: Excellent! +${wordScore} points! Tour du joueur B...`,
          );
        } else {
          setPlayerBWords((prev) => [...prev, currentWord]);
          setPlayerBScore((prev) => prev + wordScore);
          setFeedback(
            `Joueur B: Excellent! +${wordScore} points! Tour du joueur A...`,
          );
        }

        // Vérifier si l'un des joueurs a trouvé beaucoup de mots (déclencheur de célébration)
        const totalWords =
          (currentPlayer === "A"
            ? playerAWords.length + 1
            : playerAWords.length) +
          (currentPlayer === "B"
            ? playerBWords.length + 1
            : playerBWords.length);
        if (totalWords >= 300) {
          setShowCelebration(true);
        }

        // Changer de joueur et obtenir de nouvelles lettres immédiatement après un mot
        setTimeout(() => {
          setCurrentPlayer(currentPlayer === "A" ? "B" : "A");
          const randomSet = generateRandomLetters();
          const letters: Letter[] = randomSet.map((letter, index) => ({
            id: index,
            letter,
            isUsed: false,
          }));
          setAvailableLetters(letters);
          setCurrentWord("");
          setFeedback("");
        }, 2000);
      } else {
        setFoundWords((prev) => [...prev, currentWord]);
        setScore((prev) => prev + wordScore);
        setFeedback(`Excellent! +${wordScore} points! Nouvelles lettres...`);

        // Vérifier si le joueur a trouvé beaucoup de mots (déclencheur de célébration)
        if (foundWords.length + 1 >= 300) {
          setShowCelebration(true);
        }

        // Toujours commencer un nouveau tour avec de nouvelles lettres après un mot
        setTimeout(() => {
          const randomSet = generateRandomLetters();
          const letters: Letter[] = randomSet.map((letter, index) => ({
            id: index,
            letter,
            isUsed: false,
          }));
          setAvailableLetters(letters);
          setCurrentWord("");
          setFeedback("");
        }, 1500);
      }
    } else {
      setFeedback("Mot français non valide. Essayez encore!");
      setTimeout(() => setFeedback(""), 2000);
      clearWord();
    }
  };

  // Générer des confettis quand la célébration commence
  useEffect(() => {
    if (showCelebration) {
      const newConfetti = [];
      for (let i = 0; i < 150; i++) {
        newConfetti.push({
          id: i,
          x: Math.random() * 100,
          y: -20 - Math.random() * 80,
          size: 8 + Math.random() * 25,
          color: [
            "#FF0000",
            "#00FF00",
            "#0000FF",
            "#FFFF00",
            "#FF00FF",
            "#00FFFF",
            "#FFA500",
            "#800080",
          ][Math.floor(Math.random() * 8)],
        });
      }
      setConfetti(newConfetti);

      // Jouer le son de célébration
      const audio = new Audio("/celebration.mp3");
      audio.volume = 0.7;
      audio
        .play()
        .catch((error) =>
          console.error("Erreur lors de la lecture audio:", error),
        );
    }
  }, [showCelebration]);

  return (
    <div className="bg-white">
      {/* En-tête */}
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-bold text-green-800">
          Jeu de Mots Grand Écran pour Aînés
        </h1>
        <p className="text-lg text-gray-600 mt-2">
          Ce jeu contient quelques milliers de mots français. Ne pleurez pas
          s'il rejette l'un de vos mots. Il rejette parfois de vrais mots !
          Essayez simplement un autre mot ou sélectionnez passer pour obtenir de
          nouvelles lettres.
        </p>
      </header>

      {!gameMode ? (
        /* Écran de sélection de mode */
        <div className="text-center">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-gray-700 mb-4">
              Choisissez votre mode de jeu
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Créez n'importe quel mot français valide en utilisant les lettres
              disponibles! Vous n'avez pas besoin d'utiliser toutes les lettres
              - faites simplement n'importe quel vrai mot d'au moins 2 lettres.
              Chaque lettre ne peut être utilisée qu'une fois par mot.
            </p>
          </div>
          <div className="flex gap-8 justify-center">
            <Button
              onClick={() => startGame("single")}
              size="lg"
              className="text-2xl px-12 py-6 bg-blue-600 hover:bg-blue-700"
            >
              🎯 Un Joueur
            </Button>
            <Button
              onClick={() => startGame("two-player")}
              size="lg"
              className="text-2xl px-12 py-6 bg-purple-600 hover:bg-purple-700"
            >
              👥 Deux Joueurs
            </Button>
          </div>
        </div>
      ) : !gameStarted ? (
        /* Écran de démarrage */
        <div className="text-center">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-gray-700 mb-4">
              {gameMode === "two-player"
                ? "Mode Deux Joueurs"
                : "Mode Un Joueur"}
            </h2>
            <p className="text-xl text-gray-600">
              {gameMode === "two-player"
                ? "Alternez pour faire des mots! Le joueur A utilise les lettres bleues, le joueur B utilise les lettres vertes."
                : "Faites des mots en utilisant n'importe laquelle des lettres fournies!"}
            </p>
          </div>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => startGame(gameMode)}
              size="lg"
              className="text-2xl px-12 py-6 bg-green-600 hover:bg-green-700"
            >
              Commencer le Jeu
            </Button>
            <Button
              onClick={resetToModeSelection}
              size="lg"
              variant="outline"
              className="text-2xl px-12 py-6"
            >
              Retour à la Sélection de Mode
            </Button>
          </div>
        </div>
      ) : (
        /* Écran de jeu */
        <>
          {/* Statistiques du jeu */}
          <div className="text-center mb-8">
            {gameMode === "two-player" ? (
              <div className="flex justify-center gap-12 mb-4">
                <div
                  className={`text-2xl font-semibold p-4 rounded-lg ${
                    currentPlayer === "A"
                      ? "bg-blue-100 border-2 border-blue-500"
                      : "bg-gray-100"
                  }`}
                >
                  <div className="text-blue-600 font-bold">Joueur A</div>
                  <div>Score: {playerAScore}</div>
                  <div>Mots: {playerAWords.length}</div>
                </div>
                <div
                  className={`text-2xl font-semibold p-4 rounded-lg ${
                    currentPlayer === "B"
                      ? "bg-green-100 border-2 border-green-500"
                      : "bg-gray-100"
                  }`}
                >
                  <div className="text-green-600 font-bold">Joueur B</div>
                  <div>Score: {playerBScore}</div>
                  <div>Mots: {playerBWords.length}</div>
                </div>
              </div>
            ) : (
              <div className="flex justify-center gap-8 mb-4">
                <div className="text-2xl font-semibold text-gray-700">
                  Score: <span className="text-green-600">{score}</span>
                </div>
                <div className="text-2xl font-semibold text-gray-700">
                  Mots Trouvés:{" "}
                  <span className="text-blue-600">{foundWords.length}</span>
                </div>
              </div>
            )}
            {gameMode === "two-player" && (
              <div className="text-3xl font-bold mb-4">
                <span
                  className={
                    currentPlayer === "A" ? "text-blue-600" : "text-green-600"
                  }
                >
                  Tour du Joueur {currentPlayer}
                </span>
              </div>
            )}
            {feedback && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-2xl font-bold text-purple-600"
              >
                {feedback}
              </motion.div>
            )}
          </div>

          {/* Lettres disponibles */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-2xl font-semibold text-center mb-4 text-gray-700">
                Lettres Disponibles
              </h3>
              <div className="flex gap-3 justify-center">
                {availableLetters.map((letter) => {
                  const getLetterColor = () => {
                    if (letter.isUsed)
                      return "bg-gray-300 text-gray-500 cursor-not-allowed";
                    if (gameMode === "two-player") {
                      return currentPlayer === "A"
                        ? "bg-blue-500 text-white hover:bg-blue-600 cursor-pointer"
                        : "bg-green-500 text-white hover:bg-green-600 cursor-pointer";
                    }
                    return "bg-blue-500 text-white hover:bg-blue-600 cursor-pointer";
                  };

                  return (
                    <motion.button
                      key={letter.id}
                      whileHover={{ scale: letter.isUsed ? 1 : 1.1 }}
                      whileTap={{ scale: letter.isUsed ? 1 : 0.9 }}
                      onClick={() => addLetter(letter.id)}
                      className={`w-16 h-16 text-3xl font-bold rounded-lg transition-all duration-200 ${getLetterColor()}`}
                      disabled={letter.isUsed}
                    >
                      {letter.letter}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mot actuel */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 min-w-96">
              <h3 className="text-2xl font-semibold text-center mb-4 text-gray-700">
                Mot Actuel
              </h3>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-4 min-h-12">
                  {currentWord || "_"}
                </div>
                {showAnswer && (
                  <div className="text-3xl font-bold text-red-600 mb-4 p-4 bg-red-100 rounded-xl border-4 border-red-400 shadow-lg">
                    🎯 RÉPONSE:{" "}
                    {currentTargetWord || "Aucun mot caché disponible"}
                  </div>
                )}
                <div className="flex gap-3 justify-center">
                  <Button
                    onClick={removeLastLetter}
                    variant="outline"
                    size="lg"
                    disabled={currentWord.length === 0}
                    className="text-lg px-6"
                  >
                    ← Supprimer
                  </Button>
                  <Button
                    onClick={clearWord}
                    variant="outline"
                    size="lg"
                    disabled={currentWord.length === 0}
                    className="text-lg px-6"
                  >
                    Effacer
                  </Button>
                  <Button
                    onClick={skipLetters}
                    variant="outline"
                    size="lg"
                    className="text-lg px-6 bg-orange-100 hover:bg-orange-200 text-orange-700 border-orange-300"
                  >
                    Passer les Lettres
                  </Button>
                  <Button
                    onClick={() => setShowAnswer(!showAnswer)}
                    variant="outline"
                    size="lg"
                    className="text-lg px-6 bg-yellow-100 hover:bg-yellow-200 text-yellow-700 border-yellow-300"
                  >
                    {showAnswer ? "Cacher" : "Montrer"} Réponse
                  </Button>
                  <Button
                    onClick={submitWord}
                    size="lg"
                    disabled={currentWord.length < 2}
                    className="text-lg px-6 bg-green-600 hover:bg-green-700"
                  >
                    Soumettre
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Mots trouvés */}
          {(foundWords.length > 0 ||
            playerAWords.length > 0 ||
            playerBWords.length > 0) && (
            <div className="flex justify-center mb-8">
              <div className="bg-white rounded-2xl shadow-lg p-6 max-w-6xl">
                {gameMode === "two-player" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-2xl font-semibold text-center mb-4 text-blue-600">
                        Mots du Joueur A
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {playerAWords.map((word, index) => (
                          <motion.div
                            key={index}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-center font-semibold"
                          >
                            {word}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-center mb-4 text-green-600">
                        Mots du Joueur B
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {playerBWords.map((word, index) => (
                          <motion.div
                            key={index}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="bg-green-100 text-green-800 px-3 py-2 rounded-lg text-center font-semibold"
                          >
                            {word}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-semibold text-center mb-4 text-gray-700">
                      Mots Trouvés
                    </h3>
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                      {foundWords.map((word, index) => (
                        <motion.div
                          key={index}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="bg-green-100 text-green-800 px-3 py-2 rounded-lg text-center font-semibold"
                        >
                          {word}
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Bouton Nouveau Jeu */}
          <div className="text-center flex gap-4 justify-center">
            <Button
              onClick={() => startGame(gameMode!)}
              size="lg"
              className="text-xl px-8 py-4 bg-green-600 hover:bg-green-700"
            >
              Nouveau Jeu
            </Button>
            <Button
              onClick={resetToModeSelection}
              size="lg"
              variant="outline"
              className="text-xl px-8 py-4"
            >
              Changer de Mode
            </Button>
          </div>
        </>
      )}

      {/* Dialogue de célébration */}
      <Dialog open={showCelebration} onOpenChange={setShowCelebration}>
        <DialogContent className="max-w-5xl w-[95vw] h-[85vh] bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 border-4 border-yellow-400">
          <DialogHeader>
            <DialogTitle className="text-center text-7xl font-bold text-yellow-300 mb-8">
              🎉 MAÎTRE DES MOTS! 🎉
            </DialogTitle>
          </DialogHeader>

          <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
            {/* Animation de confettis */}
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
                  x: [
                    `${piece.x}vw`,
                    `${piece.x + (Math.random() * 30 - 15)}vw`,
                  ],
                }}
                transition={{
                  duration: 3 + Math.random() * 4,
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

            {/* Message du gagnant */}
            <motion.div
              className="text-center z-10"
              initial={{ scale: 0.3, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring", bounce: 0.6 }}
            >
              <motion.h1
                className="text-8xl font-bold text-white mb-6 text-shadow-lg"
                animate={{
                  textShadow: [
                    "0 0 20px #fff",
                    "0 0 30px #ff0",
                    "0 0 40px #f0f",
                    "0 0 30px #0ff",
                    "0 0 20px #fff",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                EXCELLENT!
              </motion.h1>
              {gameMode === "two-player" ? (
                <>
                  <motion.h2
                    className="text-6xl font-bold text-yellow-300 mb-6"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    {playerAScore > playerBScore
                      ? "Le Joueur A Gagne!"
                      : playerBScore > playerAScore
                        ? "Le Joueur B Gagne!"
                        : "C'est une Égalité!"}
                  </motion.h2>
                  <motion.div className="text-4xl font-bold mb-6">
                    <div className="text-blue-300 mb-2">
                      Joueur A: {playerAWords.length} mots, {playerAScore}{" "}
                      points
                    </div>
                    <div className="text-green-300">
                      Joueur B: {playerBWords.length} mots, {playerBScore}{" "}
                      points
                    </div>
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.h2
                    className="text-6xl font-bold text-yellow-300 mb-6"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    Vous avez trouvé {foundWords.length} mots!
                  </motion.h2>
                  <motion.h3 className="text-4xl font-bold text-green-300 mb-12">
                    Score Final: {score} points
                  </motion.h3>
                </>
              )}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex gap-6">
                  <Button
                    onClick={() => {
                      setShowCelebration(false);
                      startGame(gameMode!);
                    }}
                    className="text-4xl py-8 px-16 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-2xl shadow-2xl border-4 border-white"
                  >
                    📝 REJOUER 📝
                  </Button>
                  <Button
                    onClick={() => {
                      setShowCelebration(false);
                      resetToModeSelection();
                    }}
                    className="text-4xl py-8 px-16 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-2xl border-4 border-white"
                  >
                    🎮 CHANGER DE MODE 🎮
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default WordGameFr;
