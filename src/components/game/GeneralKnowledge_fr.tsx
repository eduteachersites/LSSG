import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Question = {
  id: number;
  question: string;
  answer: string;
  type: "math" | "trivia";
};

const GeneralKnowledgeFr = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(7);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [gameMode, setGameMode] = useState<"math" | "trivia" | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [confetti, setConfetti] = useState<
    Array<{ id: number; x: number; y: number; size: number; color: string }>
  >([]);

  // 125 Questions de Mathématiques Mentales (Sans Retenue Requise)
  const mathQuestions: Question[] = [
    // Addition à deux chiffres (1-15)
    { id: 1, question: "Combien font 20 + 15 ?", answer: "35", type: "math" },
    { id: 2, question: "Combien font 30 + 26 ?", answer: "56", type: "math" },
    { id: 3, question: "Combien font 40 + 18 ?", answer: "58", type: "math" },
    { id: 4, question: "Combien font 50 + 29 ?", answer: "79", type: "math" },
    { id: 5, question: "Combien font 30 + 24 ?", answer: "54", type: "math" },
    { id: 6, question: "Combien font 40 + 33 ?", answer: "73", type: "math" },
    { id: 7, question: "Combien font 50 + 17 ?", answer: "67", type: "math" },
    { id: 8, question: "Combien font 20 + 35 ?", answer: "55", type: "math" },
    { id: 9, question: "Combien font 40 + 28 ?", answer: "68", type: "math" },
    { id: 10, question: "Combien font 60 + 19 ?", answer: "79", type: "math" },
    { id: 11, question: "Combien font 20 + 47 ?", answer: "67", type: "math" },
    { id: 12, question: "Combien font 30 + 36 ?", answer: "66", type: "math" },
    { id: 13, question: "Combien font 50 + 27 ?", answer: "77", type: "math" },
    { id: 14, question: "Combien font 40 + 39 ?", answer: "79", type: "math" },
    { id: 15, question: "Combien font 60 + 25 ?", answer: "85", type: "math" },

    // Addition à trois chiffres (16-25)
    {
      id: 16,
      question: "Combien font 120 + 45 ?",
      answer: "165",
      type: "math",
    },
    {
      id: 17,
      question: "Combien font 230 + 56 ?",
      answer: "286",
      type: "math",
    },
    {
      id: 18,
      question: "Combien font 140 + 38 ?",
      answer: "178",
      type: "math",
    },
    {
      id: 19,
      question: "Combien font 260 + 34 ?",
      answer: "294",
      type: "math",
    },
    {
      id: 20,
      question: "Combien font 180 + 17 ?",
      answer: "197",
      type: "math",
    },
    {
      id: 21,
      question: "Combien font 350 + 29 ?",
      answer: "379",
      type: "math",
    },
    {
      id: 22,
      question: "Combien font 270 + 25 ?",
      answer: "295",
      type: "math",
    },
    {
      id: 23,
      question: "Combien font 130 + 47 ?",
      answer: "177",
      type: "math",
    },
    {
      id: 24,
      question: "Combien font 450 + 38 ?",
      answer: "488",
      type: "math",
    },
    {
      id: 25,
      question: "Combien font 280 + 16 ?",
      answer: "296",
      type: "math",
    },

    // Soustraction à deux chiffres (26-40)
    { id: 26, question: "Combien font 85 - 20 ?", answer: "65", type: "math" },
    { id: 27, question: "Combien font 73 - 30 ?", answer: "43", type: "math" },
    { id: 28, question: "Combien font 92 - 40 ?", answer: "52", type: "math" },
    { id: 29, question: "Combien font 67 - 20 ?", answer: "47", type: "math" },
    { id: 30, question: "Combien font 84 - 30 ?", answer: "54", type: "math" },
    { id: 31, question: "Combien font 76 - 20 ?", answer: "56", type: "math" },
    { id: 32, question: "Combien font 95 - 40 ?", answer: "55", type: "math" },
    { id: 33, question: "Combien font 68 - 30 ?", answer: "38", type: "math" },
    { id: 34, question: "Combien font 81 - 20 ?", answer: "61", type: "math" },
    { id: 35, question: "Combien font 74 - 30 ?", answer: "44", type: "math" },
    { id: 36, question: "Combien font 89 - 40 ?", answer: "49", type: "math" },
    { id: 37, question: "Combien font 93 - 30 ?", answer: "63", type: "math" },
    { id: 38, question: "Combien font 65 - 20 ?", answer: "45", type: "math" },
    { id: 39, question: "Combien font 87 - 40 ?", answer: "47", type: "math" },
    { id: 40, question: "Combien font 72 - 30 ?", answer: "42", type: "math" },

    // Multiplication (41-70)
    { id: 41, question: "Combien font 2 × 2 ?", answer: "4", type: "math" },
    { id: 42, question: "Combien font 3 × 2 ?", answer: "6", type: "math" },
    { id: 43, question: "Combien font 4 × 2 ?", answer: "8", type: "math" },
    { id: 44, question: "Combien font 5 × 2 ?", answer: "10", type: "math" },
    { id: 45, question: "Combien font 2 × 3 ?", answer: "6", type: "math" },
    { id: 46, question: "Combien font 3 × 3 ?", answer: "9", type: "math" },
    { id: 47, question: "Combien font 4 × 3 ?", answer: "12", type: "math" },
    { id: 48, question: "Combien font 2 × 4 ?", answer: "8", type: "math" },
    { id: 49, question: "Combien font 2 × 5 ?", answer: "10", type: "math" },
    {
      id: 50,
      question: "Combien font 10% de 100 ?",
      answer: "10",
      type: "math",
    },
    {
      id: 51,
      question: "Combien font 10% de 200 ?",
      answer: "20",
      type: "math",
    },
    {
      id: 52,
      question: "Combien font 10% de 300 ?",
      answer: "30",
      type: "math",
    },
    { id: 53, question: "Combien font 10% de 50 ?", answer: "5", type: "math" },
    { id: 54, question: "Combien font 10% de 80 ?", answer: "8", type: "math" },
    {
      id: 55,
      question: "Combien font 10% de 125 ?",
      answer: "12,5",
      type: "math",
    },
    {
      id: 56,
      question: "Combien font 20% de 100 ?",
      answer: "20",
      type: "math",
    },
    {
      id: 57,
      question: "Combien font 20% de 50 ?",
      answer: "10",
      type: "math",
    },
    {
      id: 58,
      question: "Combien font 20% de 200 ?",
      answer: "40",
      type: "math",
    },
    { id: 59, question: "Combien font 10% de 60 ?", answer: "6", type: "math" },
    { id: 60, question: "Combien font 20% de 25 ?", answer: "5", type: "math" },
    { id: 61, question: "Combien font 2 × 6 ?", answer: "12", type: "math" },
    { id: 62, question: "Combien font 2 × 7 ?", answer: "14", type: "math" },
    { id: 63, question: "Combien font 2 × 8 ?", answer: "16", type: "math" },
    { id: 64, question: "Combien font 2 × 9 ?", answer: "18", type: "math" },
    { id: 65, question: "Combien font 2 × 10 ?", answer: "20", type: "math" },
    { id: 66, question: "Combien font 3 × 4 ?", answer: "12", type: "math" },
    { id: 67, question: "Combien font 3 × 5 ?", answer: "15", type: "math" },
    { id: 68, question: "Combien font 4 × 4 ?", answer: "16", type: "math" },
    { id: 69, question: "Combien font 5 × 3 ?", answer: "15", type: "math" },
    { id: 70, question: "Combien font 6 × 2 ?", answer: "12", type: "math" },

    // Division (71-95)
    { id: 71, question: "Combien font 10 ÷ 2 ?", answer: "5", type: "math" },
    { id: 72, question: "Combien font 8 ÷ 2 ?", answer: "4", type: "math" },
    { id: 73, question: "Combien font 6 ÷ 2 ?", answer: "3", type: "math" },
    { id: 74, question: "Combien font 4 ÷ 2 ?", answer: "2", type: "math" },
    { id: 75, question: "Combien font 12 ÷ 3 ?", answer: "4", type: "math" },
    { id: 76, question: "Combien font 9 ÷ 3 ?", answer: "3", type: "math" },
    { id: 77, question: "Combien font 6 ÷ 3 ?", answer: "2", type: "math" },
    { id: 78, question: "Combien font 15 ÷ 3 ?", answer: "5", type: "math" },
    { id: 79, question: "Combien font 20 ÷ 4 ?", answer: "5", type: "math" },
    { id: 80, question: "Combien font 16 ÷ 4 ?", answer: "4", type: "math" },
    { id: 81, question: "Combien font 12 ÷ 4 ?", answer: "3", type: "math" },
    { id: 82, question: "Combien font 8 ÷ 4 ?", answer: "2", type: "math" },
    { id: 83, question: "Combien font 25 ÷ 5 ?", answer: "5", type: "math" },
    { id: 84, question: "Combien font 20 ÷ 5 ?", answer: "4", type: "math" },
    { id: 85, question: "Combien font 15 ÷ 5 ?", answer: "3", type: "math" },
    { id: 86, question: "Combien font 10 ÷ 5 ?", answer: "2", type: "math" },
    { id: 87, question: "Combien font 5 ÷ 5 ?", answer: "1", type: "math" },
    { id: 88, question: "Combien font 18 ÷ 2 ?", answer: "9", type: "math" },
    { id: 89, question: "Combien font 14 ÷ 2 ?", answer: "7", type: "math" },
    { id: 90, question: "Combien font 16 ÷ 2 ?", answer: "8", type: "math" },
    { id: 91, question: "Combien font 18 ÷ 3 ?", answer: "6", type: "math" },
    { id: 92, question: "Combien font 21 ÷ 3 ?", answer: "7", type: "math" },
    { id: 93, question: "Combien font 24 ÷ 4 ?", answer: "6", type: "math" },
    { id: 94, question: "Combien font 28 ÷ 4 ?", answer: "7", type: "math" },
    { id: 95, question: "Combien font 30 ÷ 5 ?", answer: "6", type: "math" },

    // Problèmes de vitesse et distance (96-105)
    {
      id: 96,
      question:
        "Si je voyage à 60 km par heure, quelle distance parcourrai-je en 3 heures ?",
      answer: "180 km",
      type: "math",
    },
    {
      id: 97,
      question:
        "Si je voyage à 50 km par heure, quelle distance parcourrai-je en 2 heures ?",
      answer: "100 km",
      type: "math",
    },
    {
      id: 98,
      question:
        "Si je voyage à 40 km par heure, quelle distance parcourrai-je en 4 heures ?",
      answer: "160 km",
      type: "math",
    },
    {
      id: 99,
      question:
        "Si je voyage à 30 km par heure, quelle distance parcourrai-je en 5 heures ?",
      answer: "150 km",
      type: "math",
    },
    {
      id: 100,
      question:
        "Si je voyage à 80 km par heure, quelle distance parcourrai-je en 2 heures ?",
      answer: "160 km",
      type: "math",
    },

    // Problèmes de doublement d'argent (101-110)
    {
      id: 101,
      question:
        "Si j'ai gagné 100 000 $ cette année et que j'ai doublé mon argent, combien ai-je gagné ?",
      answer: "200 000 $",
      type: "math",
    },
    {
      id: 102,
      question:
        "Si j'ai gagné 50 000 $ cette année et que j'ai doublé mon argent, combien ai-je gagné ?",
      answer: "100 000 $",
      type: "math",
    },
    {
      id: 103,
      question:
        "Si j'ai gagné 25 000 $ cette année et que j'ai doublé mon argent, combien ai-je gagné ?",
      answer: "50 000 $",
      type: "math",
    },
    {
      id: 104,
      question:
        "Si j'ai gagné 75 000 $ cette année et que j'ai doublé mon argent, combien ai-je gagné ?",
      answer: "150 000 $",
      type: "math",
    },
    {
      id: 105,
      question:
        "Si j'ai gagné 200 000 $ cette année et que j'ai doublé mon argent, combien ai-je gagné ?",
      answer: "400 000 $",
      type: "math",
    },

    // Faits mathématiques de base et comptage (106-125)
    {
      id: 106,
      question:
        "Si 20 personnes viennent à ma fête et que je commande 5 pizzas avec 8 tranches chacune, combien de tranches chaque personne peut-elle avoir ?",
      answer: "2",
      type: "math",
    },
    {
      id: 107,
      question: "Combien de jours y a-t-il dans une semaine ?",
      answer: "7",
      type: "math",
    },
    {
      id: 108,
      question: "Combien de mois y a-t-il dans une année ?",
      answer: "12",
      type: "math",
    },
    {
      id: 109,
      question: "Combien font la moitié de 100 ?",
      answer: "50",
      type: "math",
    },
    {
      id: 110,
      question: "Combien font le double de 25 ?",
      answer: "50",
      type: "math",
    },
    {
      id: 111,
      question: "Combien de roues a une voiture ?",
      answer: "4",
      type: "math",
    },
    {
      id: 112,
      question: "Combien de côtés a un triangle ?",
      answer: "3",
      type: "math",
    },
    {
      id: 113,
      question: "Combien de côtés a un carré ?",
      answer: "4",
      type: "math",
    },
    {
      id: 114,
      question:
        "Si 15 personnes viennent à ma fête et que je commande 3 pizzas avec 10 tranches chacune, combien de tranches chaque personne peut-elle avoir ?",
      answer: "2",
      type: "math",
    },
    {
      id: 115,
      question:
        "Si 12 personnes viennent à ma fête et que je commande 4 pizzas avec 9 tranches chacune, combien de tranches chaque personne peut-elle avoir ?",
      answer: "3",
      type: "math",
    },
    {
      id: 116,
      question: "Combien de minutes y a-t-il dans une heure ?",
      answer: "60",
      type: "math",
    },
    {
      id: 117,
      question: "Combien d'heures y a-t-il dans une journée ?",
      answer: "24",
      type: "math",
    },
    {
      id: 118,
      question: "Combien de centimes font un dollar ?",
      answer: "100",
      type: "math",
    },
    {
      id: 119,
      question: "Combien de pouces y a-t-il dans un pied ?",
      answer: "12",
      type: "math",
    },
    {
      id: 120,
      question: "Combien font 10 + 20 + 30 ?",
      answer: "60",
      type: "math",
    },
    {
      id: 121,
      question: "Combien font 15 + 15 + 15 ?",
      answer: "45",
      type: "math",
    },
    { id: 122, question: "Combien font 25 × 4 ?", answer: "100", type: "math" },
    { id: 123, question: "Combien font 50 ÷ 5 ?", answer: "10", type: "math" },
    { id: 124, question: "Combien font 12 × 5 ?", answer: "60", type: "math" },
    { id: 125, question: "Combien font 100 ÷ 4 ?", answer: "25", type: "math" },
  ];

  // 125 Questions de Culture Générale Super Faciles
  const triviaQuestions: Question[] = [
    // Géographie (1-25)
    {
      id: 1,
      question: "Quelle est la capitale de la France ?",
      answer: "Paris",
      type: "trivia",
    },
    {
      id: 2,
      question: "Quel est le plus grand océan ?",
      answer: "Océan Pacifique",
      type: "trivia",
    },
    {
      id: 3,
      question: "Sur quel continent se trouve l'Égypte ?",
      answer: "Afrique",
      type: "trivia",
    },
    {
      id: 4,
      question: "Quelle est la capitale de l'Angleterre ?",
      answer: "Londres",
      type: "trivia",
    },
    {
      id: 5,
      question: "Quel pays a la Grande Muraille ?",
      answer: "Chine",
      type: "trivia",
    },
    {
      id: 6,
      question: "Quelle est la capitale de l'Italie ?",
      answer: "Rome",
      type: "trivia",
    },
    {
      id: 7,
      question: "Sur quel continent se trouve le Brésil ?",
      answer: "Amérique du Sud",
      type: "trivia",
    },
    {
      id: 8,
      question: "Quelle est la capitale du Japon ?",
      answer: "Tokyo",
      type: "trivia",
    },
    {
      id: 9,
      question: "Quel océan se trouve entre l'Amérique et l'Europe ?",
      answer: "Océan Atlantique",
      type: "trivia",
    },
    {
      id: 10,
      question: "Quel est le plus petit continent ?",
      answer: "Australie",
      type: "trivia",
    },
    {
      id: 11,
      question: "Quel pays est célèbre pour ses pyramides ?",
      answer: "Égypte",
      type: "trivia",
    },
    {
      id: 12,
      question: "Quelle est la capitale de l'Espagne ?",
      answer: "Madrid",
      type: "trivia",
    },
    {
      id: 13,
      question: "Quel continent a des pingouins ?",
      answer: "Antarctique",
      type: "trivia",
    },
    {
      id: 14,
      question: "Quelle est la capitale de l'Allemagne ?",
      answer: "Berlin",
      type: "trivia",
    },
    {
      id: 15,
      question: "Quel pays a la forme d'une botte ?",
      answer: "Italie",
      type: "trivia",
    },
    {
      id: 16,
      question: "Quelle est la capitale du Canada ?",
      answer: "Ottawa",
      type: "trivia",
    },
    {
      id: 17,
      question: "Sur quel continent se trouve l'Inde ?",
      answer: "Asie",
      type: "trivia",
    },
    {
      id: 18,
      question: "Quelle est la capitale de la Russie ?",
      answer: "Moscou",
      type: "trivia",
    },
    {
      id: 19,
      question: "Quel pays a des kangourous ?",
      answer: "Australie",
      type: "trivia",
    },
    {
      id: 20,
      question: "Quelle est la capitale du Mexique ?",
      answer: "Mexico",
      type: "trivia",
    },
    {
      id: 21,
      question: "Quelle rivière est la plus longue du monde ?",
      answer: "Nil",
      type: "trivia",
    },
    {
      id: 22,
      question: "Quelle est la capitale de la Grèce ?",
      answer: "Athènes",
      type: "trivia",
    },
    {
      id: 23,
      question: "Quelle chaîne de montagnes a l'Everest ?",
      answer: "Himalaya",
      type: "trivia",
    },
    {
      id: 24,
      question: "Quelle est la capitale de la Turquie ?",
      answer: "Ankara",
      type: "trivia",
    },
    {
      id: 25,
      question: "Quel désert est le plus grand ?",
      answer: "Sahara",
      type: "trivia",
    },

    // Animaux (26-50)
    {
      id: 26,
      question: "Quel son fait une vache ?",
      answer: "Meuh",
      type: "trivia",
    },
    {
      id: 27,
      question: "Quel est le plus grand animal terrestre ?",
      answer: "Éléphant",
      type: "trivia",
    },
    {
      id: 28,
      question: "Que font les abeilles ?",
      answer: "Miel",
      type: "trivia",
    },
    {
      id: 29,
      question: "Quel est l'animal terrestre le plus rapide ?",
      answer: "Guépard",
      type: "trivia",
    },
    {
      id: 30,
      question: "Quel son fait un chien ?",
      answer: "Aboie ou Ouaf",
      type: "trivia",
    },
    {
      id: 31,
      question: "Quel est le plus grand animal marin ?",
      answer: "Baleine bleue",
      type: "trivia",
    },
    {
      id: 32,
      question: "Qu'aiment boire les chats ?",
      answer: "Lait",
      type: "trivia",
    },
    {
      id: 33,
      question: "Quel est le roi de la jungle ?",
      answer: "Lion",
      type: "trivia",
    },
    {
      id: 34,
      question: "Quel son fait un cochon ?",
      answer: "Groin",
      type: "trivia",
    },
    {
      id: 35,
      question: "Quel animal a une longue trompe ?",
      answer: "Éléphant",
      type: "trivia",
    },
    {
      id: 36,
      question: "Quel son fait un cheval ?",
      answer: "Hennit",
      type: "trivia",
    },
    {
      id: 37,
      question: "Quel animal saute et a de longues oreilles ?",
      answer: "Lapin",
      type: "trivia",
    },
    {
      id: 38,
      question: "Quel son fait un mouton ?",
      answer: "Bêle",
      type: "trivia",
    },
    {
      id: 39,
      question: "Quel animal est noir et blanc et mange du bambou ?",
      answer: "Panda",
      type: "trivia",
    },
    {
      id: 40,
      question: "Quel son fait un canard ?",
      answer: "Coin-coin",
      type: "trivia",
    },
    {
      id: 41,
      question: "Quel animal a des rayures ?",
      answer: "Zèbre",
      type: "trivia",
    },
    {
      id: 42,
      question: "Quel son fait un coq ?",
      answer: "Cocorico",
      type: "trivia",
    },
    {
      id: 43,
      question: "Quel animal se balance dans les arbres ?",
      answer: "Singe",
      type: "trivia",
    },
    {
      id: 44,
      question: "Quel son fait un hibou ?",
      answer: "Hou-hou",
      type: "trivia",
    },
    {
      id: 45,
      question: "Quel animal a une poche ?",
      answer: "Kangourou",
      type: "trivia",
    },
    {
      id: 46,
      question: "Qu'utilisent les poissons pour respirer ?",
      answer: "Branchies",
      type: "trivia",
    },
    {
      id: 47,
      question: "Quel animal est le meilleur ami de l'homme ?",
      answer: "Chien",
      type: "trivia",
    },
    {
      id: 48,
      question: "Qu'utilisent les oiseaux pour voler ?",
      answer: "Ailes",
      type: "trivia",
    },
    {
      id: 49,
      question: "Quel animal nous donne la laine ?",
      answer: "Mouton",
      type: "trivia",
    },
    {
      id: 50,
      question: "Que font les araignées ?",
      answer: "Toiles",
      type: "trivia",
    },

    // Couleurs et connaissances de base (51-75)
    {
      id: 51,
      question: "Quelle couleur obtient-on en mélangeant rouge et blanc ?",
      answer: "Rose",
      type: "trivia",
    },
    {
      id: 52,
      question: "De quelle couleur est le soleil ?",
      answer: "Jaune",
      type: "trivia",
    },
    {
      id: 53,
      question: "De quelle couleur est l'herbe ?",
      answer: "Verte",
      type: "trivia",
    },
    {
      id: 54,
      question: "De quelle couleur est le ciel ?",
      answer: "Bleu",
      type: "trivia",
    },
    {
      id: 55,
      question: "Quelle couleur obtient-on en mélangeant bleu et jaune ?",
      answer: "Vert",
      type: "trivia",
    },
    {
      id: 56,
      question: "De quelle couleur est la neige ?",
      answer: "Blanche",
      type: "trivia",
    },
    {
      id: 57,
      question: "Quelle couleur obtient-on en mélangeant rouge et jaune ?",
      answer: "Orange",
      type: "trivia",
    },
    {
      id: 58,
      question: "De quelle couleur est le charbon ?",
      answer: "Noir",
      type: "trivia",
    },
    {
      id: 59,
      question: "Quelles sont les couleurs de l'arc-en-ciel ?",
      answer: "Rouge, Orange, Jaune, Vert, Bleu, Indigo, Violet",
      type: "trivia",
    },
    {
      id: 60,
      question: "De quelle couleur est généralement une pomme ?",
      answer: "Rouge ou Verte",
      type: "trivia",
    },
    {
      id: 61,
      question: "De quelle couleur est une banane ?",
      answer: "Jaune",
      type: "trivia",
    },
    {
      id: 62,
      question: "De quelle couleur est une orange ?",
      answer: "Orange",
      type: "trivia",
    },
    {
      id: 63,
      question: "De quelle couleur sont la plupart des feuilles ?",
      answer: "Verte",
      type: "trivia",
    },
    {
      id: 64,
      question: "De quelle couleur est le chocolat ?",
      answer: "Brun",
      type: "trivia",
    },
    {
      id: 65,
      question: "De quelle couleur est le lait ?",
      answer: "Blanc",
      type: "trivia",
    },
    {
      id: 66,
      question: "Quelle forme a trois côtés ?",
      answer: "Triangle",
      type: "trivia",
    },
    {
      id: 67,
      question: "Quelle forme a quatre côtés égaux ?",
      answer: "Carré",
      type: "trivia",
    },
    {
      id: 68,
      question: "Quelle forme est ronde ?",
      answer: "Cercle",
      type: "trivia",
    },
    {
      id: 69,
      question: "Combien de côtés a un rectangle ?",
      answer: "Quatre",
      type: "trivia",
    },
    {
      id: 70,
      question: "Qu'utilisons-nous pour voir ?",
      answer: "Yeux",
      type: "trivia",
    },
    {
      id: 71,
      question: "Qu'utilisons-nous pour entendre ?",
      answer: "Oreilles",
      type: "trivia",
    },
    {
      id: 72,
      question: "Qu'utilisons-nous pour sentir ?",
      answer: "Nez",
      type: "trivia",
    },
    {
      id: 73,
      question: "Qu'utilisons-nous pour goûter ?",
      answer: "Langue",
      type: "trivia",
    },
    {
      id: 74,
      question: "Qu'utilisons-nous pour toucher ?",
      answer: "Mains ou Doigts",
      type: "trivia",
    },
    {
      id: 75,
      question: "Combien font 10% de 400 ?",
      answer: "40",
      type: "math",
    },

    // Nourriture et cuisine (76-100)
    {
      id: 76,
      question: "Quel ingrédient dans le gâteau commence par F ?",
      answer: "Farine",
      type: "trivia",
    },
    {
      id: 77,
      question: "Que met-on sur le pain pour faire du pain grillé ?",
      answer: "Beurre",
      type: "trivia",
    },
    {
      id: 78,
      question: "Quel légume vous fait pleurer quand vous le coupez ?",
      answer: "Oignon",
      type: "trivia",
    },
    {
      id: 79,
      question: "Quel fruit est rouge et pousse sur les arbres ?",
      answer: "Pomme",
      type: "trivia",
    },
    {
      id: 80,
      question: "Que font les abeilles que nous mangeons ?",
      answer: "Miel",
      type: "trivia",
    },
    {
      id: 81,
      question: "Quelle boisson vient des vaches ?",
      answer: "Lait",
      type: "trivia",
    },
    {
      id: 82,
      question: "Quel grain utilisons-nous pour faire le pain ?",
      answer: "Blé",
      type: "trivia",
    },
    {
      id: 83,
      question: "Quel légume orange les lapins adorent ?",
      answer: "Carotte",
      type: "trivia",
    },
    {
      id: 84,
      question: "Comment appelle-t-on les bébés poules ?",
      answer: "Poussins",
      type: "trivia",
    },
    {
      id: 85,
      question:
        "Qu'est-ce qui vient des poules que nous mangeons au petit-déjeuner ?",
      answer: "Œufs",
      type: "trivia",
    },
    {
      id: 86,
      question: "Quel légume vert ressemble à un petit arbre ?",
      answer: "Brocoli",
      type: "trivia",
    },
    {
      id: 87,
      question: "Quel fruit rouge est utilisé pour faire le ketchup ?",
      answer: "Tomate",
      type: "trivia",
    },
    {
      id: 88,
      question: "Quel fruit jaune les singes adorent ?",
      answer: "Banane",
      type: "trivia",
    },
    {
      id: 89,
      question: "Comment appelle-t-on l'eau gelée ?",
      answer: "Glace",
      type: "trivia",
    },
    {
      id: 90,
      question: "Quel repas mangeons-nous le matin ?",
      answer: "Petit-déjeuner",
      type: "trivia",
    },
    {
      id: 91,
      question: "Quel repas mangeons-nous à midi ?",
      answer: "Déjeuner",
      type: "trivia",
    },
    {
      id: 92,
      question: "Quel repas mangeons-nous le soir ?",
      answer: "Dîner",
      type: "trivia",
    },
    {
      id: 93,
      question: "Qu'utilisons-nous pour manger la soupe ?",
      answer: "Cuillère",
      type: "trivia",
    },
    {
      id: 94,
      question: "Qu'utilisons-nous pour couper la nourriture ?",
      answer: "Couteau",
      type: "trivia",
    },
    {
      id: 95,
      question: "Qu'utilisons-nous pour manger la salade ?",
      answer: "Fourchette",
      type: "trivia",
    },
    {
      id: 96,
      question: "Quel liquide blanc met-on dans le café ?",
      answer: "Lait ou Crème",
      type: "trivia",
    },
    {
      id: 97,
      question: "Quelle boisson brune est faite à partir de grains ?",
      answer: "Café",
      type: "trivia",
    },
    {
      id: 98,
      question: "Quelle boisson chaude est faite à partir de feuilles ?",
      answer: "Thé",
      type: "trivia",
    },
    {
      id: 99,
      question: "Quelle nourriture sucrée est faite à partir de cacao ?",
      answer: "Chocolat",
      type: "trivia",
    },
    {
      id: 100,
      question: "Comment appelle-t-on l'eau qui fait des bulles ?",
      answer: "Soda ou Eau pétillante",
      type: "trivia",
    },

    // Abréviations et faits simples (101-125)
    {
      id: 101,
      question: "Que signifie MD ?",
      answer: "Médecin",
      type: "trivia",
    },
    {
      id: 102,
      question: "Que signifie TV ?",
      answer: "Télévision",
      type: "trivia",
    },
    {
      id: 103,
      question: "Que signifie USA ?",
      answer: "États-Unis d'Amérique",
      type: "trivia",
    },
    {
      id: 104,
      question: "Que signifie AM ?",
      answer: "Matin (Ante Meridiem)",
      type: "trivia",
    },
    {
      id: 105,
      question: "Que signifie PM ?",
      answer: "Après-midi/Soir (Post Meridiem)",
      type: "trivia",
    },
    {
      id: 106,
      question: "Que signifie FBI ?",
      answer: "Bureau Fédéral d'Investigation",
      type: "trivia",
    },
    {
      id: 107,
      question: "Que signifie CEO ?",
      answer: "Directeur Général",
      type: "trivia",
    },
    {
      id: 108,
      question: "Que signifie GPS ?",
      answer: "Système de Positionnement Global",
      type: "trivia",
    },
    {
      id: 109,
      question: "Que signifie DVD ?",
      answer: "Disque Vidéo Numérique",
      type: "trivia",
    },
    {
      id: 110,
      question: "Que signifie ATM ?",
      answer: "Guichet Automatique",
      type: "trivia",
    },
    {
      id: 111,
      question: "Combien de lettres y a-t-il dans l'alphabet ?",
      answer: "26",
      type: "trivia",
    },
    {
      id: 112,
      question: "Quelle est la première lettre de l'alphabet ?",
      answer: "A",
      type: "trivia",
    },
    {
      id: 113,
      question: "Quelle est la dernière lettre de l'alphabet ?",
      answer: "Z",
      type: "trivia",
    },
    {
      id: 114,
      question: "Combien de saisons y a-t-il dans une année ?",
      answer: "Quatre",
      type: "trivia",
    },
    {
      id: 115,
      question: "Quelle saison vient après l'hiver ?",
      answer: "Printemps",
      type: "trivia",
    },
    {
      id: 116,
      question: "Quelle saison vient après l'été ?",
      answer: "Automne",
      type: "trivia",
    },
    {
      id: 117,
      question: "Comment appelle-t-on le premier jour de la semaine ?",
      answer: "Dimanche ou Lundi",
      type: "trivia",
    },
    {
      id: 118,
      question: "Comment appelle-t-on le dernier jour de la semaine ?",
      answer: "Samedi ou Dimanche",
      type: "trivia",
    },
    {
      id: 119,
      question: "Combien de jours y a-t-il en février (habituellement) ?",
      answer: "28",
      type: "trivia",
    },
    {
      id: 120,
      question: "Quelle fête vient en décembre ?",
      answer: "Noël",
      type: "trivia",
    },
    {
      id: 121,
      question: "Que célébrons-nous le 14 juillet en France ?",
      answer: "Fête Nationale",
      type: "trivia",
    },
    {
      id: 122,
      question: "Comment appelle-t-on un bébé chat ?",
      answer: "Chaton",
      type: "trivia",
    },
    {
      id: 123,
      question: "Comment appelle-t-on un bébé chien ?",
      answer: "Chiot",
      type: "trivia",
    },
    {
      id: 124,
      question: "Comment appelle-t-on un bébé vache ?",
      answer: "Veau",
      type: "trivia",
    },
    {
      id: 125,
      question: "Comment appelle-t-on un bébé cheval ?",
      answer: "Poulain",
      type: "trivia",
    },
  ];

  // Commencer le jeu avec le mode sélectionné
  const startGame = (mode: "math" | "trivia") => {
    setGameMode(mode);
    const selectedQuestions = mode === "math" ? mathQuestions : triviaQuestions;
    setQuestions(selectedQuestions);
    setCurrentQuestionIndex(0);
    setShowAnswer(false);
    setTimeLeft(7);
    setGameStarted(true);
    setShowCelebration(false);
    setConfetti([]);
  };

  // Réinitialiser à la sélection de mode
  const resetToModeSelection = () => {
    setGameMode(null);
    setGameStarted(false);
    setCurrentQuestionIndex(0);
    setShowAnswer(false);
    setTimeLeft(7);
    setQuestions([]);
    setShowCelebration(false);
    setConfetti([]);
  };

  // Aller à la question suivante
  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setShowAnswer(false);
      setTimeLeft(7);
    } else {
      // Jeu terminé
      setShowCelebration(true);
    }
  };

  // Effet de minuterie
  useEffect(() => {
    if (gameStarted && !showAnswer && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showAnswer) {
      setShowAnswer(true);
    }
  }, [gameStarted, showAnswer, timeLeft]);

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

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="bg-white">
      {/* En-tête */}
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-bold text-purple-800">
          Culture Générale Grand Écran pour Aînés
        </h1>
        <p className="text-lg text-gray-600 mt-2">
          Testez vos connaissances avec des questions faciles de mathématiques
          et de culture générale !
        </p>
      </header>

      {!gameMode ? (
        /* Écran de sélection de mode */
        <div className="text-center">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-gray-700 mb-4">
              Choisissez votre défi
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Sélectionnez entre 125 questions de mathématiques (incluant des
              problèmes de mots) ou 125 questions amusantes de culture générale.
              Chaque question s'affichera pendant 7 secondes avant de révéler la
              réponse.
            </p>
          </div>
          <div className="flex gap-8 justify-center">
            <Button
              onClick={() => startGame("math")}
              size="lg"
              className="text-2xl px-12 py-6 bg-blue-600 hover:bg-blue-700"
            >
              🔢 Questions de Mathématiques
            </Button>
            <Button
              onClick={() => startGame("trivia")}
              size="lg"
              className="text-2xl px-12 py-6 bg-green-600 hover:bg-green-700"
            >
              🧠 Questions de Culture Générale
            </Button>
          </div>
        </div>
      ) : !gameStarted ? (
        /* Écran de démarrage */
        <div className="text-center">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-gray-700 mb-4">
              {gameMode === "math"
                ? "Défi Mathématiques"
                : "Défi Culture Générale"}
            </h2>
            <p className="text-xl text-gray-600">
              {gameMode === "math"
                ? "Préparez-vous pour 125 questions de mathématiques incluant des problèmes de mots !"
                : "Préparez-vous pour 125 questions amusantes de culture générale !"}
            </p>
          </div>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => startGame(gameMode)}
              size="lg"
              className="text-2xl px-12 py-6 bg-purple-600 hover:bg-purple-700"
            >
              Commencer les Questions
            </Button>
            <Button
              onClick={resetToModeSelection}
              size="lg"
              variant="outline"
              className="text-2xl px-12 py-6"
            >
              Retour à la Sélection
            </Button>
          </div>
        </div>
      ) : (
        /* Écran de jeu */
        <>
          {/* Progrès */}
          <div className="text-center mb-8">
            <div className="text-2xl font-semibold text-gray-700 mb-4">
              Question {currentQuestionIndex + 1} sur {questions.length}
            </div>
            <div className="w-full max-w-2xl mx-auto bg-gray-200 rounded-full h-4">
              <div
                className="bg-purple-600 h-4 rounded-full transition-all duration-300"
                style={{
                  width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          {/* Affichage de la question */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl w-full">
              {/* Minuterie */}
              {!showAnswer && (
                <div className="text-center mb-6">
                  <div className="text-6xl font-bold text-red-600 mb-2">
                    {timeLeft}
                  </div>
                  <div className="text-xl text-gray-600">
                    secondes restantes
                  </div>
                </div>
              )}

              {/* Question */}
              <div className="text-center mb-8">
                <motion.h2
                  key={currentQuestionIndex}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-4xl font-bold text-gray-800 mb-6"
                >
                  {currentQuestion?.question}
                </motion.h2>

                {/* Réponse */}
                {showAnswer && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mt-8"
                  >
                    <div className="text-2xl font-semibold text-gray-600 mb-4">
                      Réponse :
                    </div>
                    <div className="text-5xl font-bold text-green-600 mb-8">
                      {currentQuestion?.answer}
                    </div>
                    <Button
                      onClick={nextQuestion}
                      size="lg"
                      className="text-2xl px-12 py-6 bg-purple-600 hover:bg-purple-700"
                    >
                      {currentQuestionIndex < questions.length - 1
                        ? "Question Suivante →"
                        : "Terminer le Jeu 🎉"}
                    </Button>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Boutons de contrôle */}
          <div className="text-center flex gap-4 justify-center">
            <Button
              onClick={() => {
                setCurrentQuestionIndex(0);
                setShowAnswer(false);
                setTimeLeft(7);
              }}
              size="lg"
              variant="outline"
              className="text-xl px-8 py-4"
            >
              Recommencer les Questions
            </Button>
            <Button
              onClick={resetToModeSelection}
              size="lg"
              variant="outline"
              className="text-xl px-8 py-4"
            >
              Changer de Mode
            </Button>
            <Button
              onClick={() => {
                if (currentQuestionIndex < questions.length - 1) {
                  setCurrentQuestionIndex((prev) => prev + 1);
                  setShowAnswer(false);
                  setTimeLeft(7);
                } else {
                  setShowCelebration(true);
                }
              }}
              size="lg"
              variant="outline"
              className="text-xl px-8 py-4"
            >
              Question Suivante →
            </Button>
          </div>
        </>
      )}

      {/* Dialogue de célébration */}
      <Dialog open={showCelebration} onOpenChange={setShowCelebration}>
        <DialogContent className="max-w-5xl w-[95vw] h-[85vh] bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 border-4 border-yellow-400">
          <DialogHeader>
            <DialogTitle className="text-center text-7xl font-bold text-yellow-300 mb-8">
              🎉 MAÎTRE DES CONNAISSANCES ! 🎉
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

            {/* Message de victoire */}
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
                INCROYABLE !
              </motion.h1>
              <motion.h2
                className="text-6xl font-bold text-yellow-300 mb-12"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Vous avez terminé toutes les 125 questions de{" "}
                {gameMode === "math" ? "mathématiques" : "culture générale"} !
              </motion.h2>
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
                    className="text-4xl py-8 px-16 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold rounded-2xl shadow-2xl border-4 border-white"
                  >
                    🔄 REJOUER 🔄
                  </Button>
                  <Button
                    onClick={() => {
                      setShowCelebration(false);
                      resetToModeSelection();
                    }}
                    className="text-4xl py-8 px-16 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-2xl border-4 border-white"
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

export default GeneralKnowledgeFr;
