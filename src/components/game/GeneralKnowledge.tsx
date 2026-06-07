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

const GeneralKnowledge = () => {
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

  // 125 Mental Math Questions (No Carrying Required)
  const mathQuestions: Question[] = [
    // Two-digit Addition (1-15)
    { id: 1, question: "What is 20 + 15?", answer: "35", type: "math" },
    { id: 2, question: "What is 30 + 26?", answer: "56", type: "math" },
    { id: 3, question: "What is 40 + 18?", answer: "58", type: "math" },
    { id: 4, question: "What is 50 + 29?", answer: "79", type: "math" },
    { id: 5, question: "What is 30 + 24?", answer: "54", type: "math" },
    { id: 6, question: "What is 40 + 33?", answer: "73", type: "math" },
    { id: 7, question: "What is 50 + 17?", answer: "67", type: "math" },
    { id: 8, question: "What is 20 + 35?", answer: "55", type: "math" },
    { id: 9, question: "What is 40 + 28?", answer: "68", type: "math" },
    { id: 10, question: "What is 60 + 19?", answer: "79", type: "math" },
    { id: 11, question: "What is 20 + 47?", answer: "67", type: "math" },
    { id: 12, question: "What is 30 + 36?", answer: "66", type: "math" },
    { id: 13, question: "What is 50 + 27?", answer: "77", type: "math" },
    { id: 14, question: "What is 40 + 39?", answer: "79", type: "math" },
    { id: 15, question: "What is 60 + 25?", answer: "85", type: "math" },

    // Three-digit Addition (16-25)
    { id: 16, question: "What is 120 + 45?", answer: "165", type: "math" },
    { id: 17, question: "What is 230 + 56?", answer: "286", type: "math" },
    { id: 18, question: "What is 140 + 38?", answer: "178", type: "math" },
    { id: 19, question: "What is 260 + 34?", answer: "294", type: "math" },
    { id: 20, question: "What is 180 + 17?", answer: "197", type: "math" },

    { id: 21, question: "What is 350 + 29?", answer: "379", type: "math" },
    { id: 22, question: "What is 270 + 25?", answer: "295", type: "math" },
    { id: 23, question: "What is 130 + 47?", answer: "177", type: "math" },
    { id: 24, question: "What is 450 + 38?", answer: "488", type: "math" },
    { id: 25, question: "What is 280 + 16?", answer: "296", type: "math" },

    // Two-digit Subtraction (26-40)
    { id: 26, question: "What is 85 - 20?", answer: "65", type: "math" },
    { id: 27, question: "What is 73 - 30?", answer: "43", type: "math" },
    { id: 28, question: "What is 92 - 40?", answer: "52", type: "math" },
    { id: 29, question: "What is 67 - 20?", answer: "47", type: "math" },
    { id: 30, question: "What is 84 - 30?", answer: "54", type: "math" },
    { id: 31, question: "What is 76 - 20?", answer: "56", type: "math" },
    { id: 32, question: "What is 95 - 40?", answer: "55", type: "math" },
    { id: 33, question: "What is 68 - 30?", answer: "38", type: "math" },
    { id: 34, question: "What is 81 - 20?", answer: "61", type: "math" },
    { id: 35, question: "What is 74 - 30?", answer: "44", type: "math" },
    { id: 36, question: "What is 89 - 40?", answer: "49", type: "math" },
    { id: 37, question: "What is 93 - 30?", answer: "63", type: "math" },
    { id: 38, question: "What is 65 - 20?", answer: "45", type: "math" },
    { id: 39, question: "What is 87 - 40?", answer: "47", type: "math" },
    { id: 40, question: "What is 72 - 30?", answer: "42", type: "math" },

    // Multiplication (41-70)
    { id: 41, question: "What is 2 × 2?", answer: "4", type: "math" },
    { id: 42, question: "What is 3 × 2?", answer: "6", type: "math" },
    { id: 43, question: "What is 4 × 2?", answer: "8", type: "math" },
    { id: 44, question: "What is 5 × 2?", answer: "10", type: "math" },
    { id: 45, question: "What is 2 × 3?", answer: "6", type: "math" },
    { id: 46, question: "What is 3 × 3?", answer: "9", type: "math" },
    { id: 47, question: "What is 4 × 3?", answer: "12", type: "math" },
    { id: 48, question: "What is 2 × 4?", answer: "8", type: "math" },
    { id: 49, question: "What is 2 × 5?", answer: "10", type: "math" },
    { id: 50, question: "What is 10% of 100?", answer: "10", type: "math" },
    { id: 51, question: "What is 10% of 200?", answer: "20", type: "math" },
    { id: 52, question: "What is 10% of 300?", answer: "30", type: "math" },
    { id: 53, question: "What is 10% of 50?", answer: "5", type: "math" },
    { id: 54, question: "What is 10% of 80?", answer: "8", type: "math" },
    { id: 55, question: "What is 10% of 125?", answer: "12.5", type: "math" },
    { id: 56, question: "What is 20% of 100?", answer: "20", type: "math" },
    { id: 57, question: "What is 20% of 50?", answer: "10", type: "math" },
    { id: 58, question: "What is 20% of 200?", answer: "40", type: "math" },
    { id: 59, question: "What is 10% of 60?", answer: "6", type: "math" },
    { id: 60, question: "What is 20% of 25?", answer: "5", type: "math" },
    { id: 61, question: "What is 2 × 6?", answer: "12", type: "math" },
    { id: 62, question: "What is 2 × 7?", answer: "14", type: "math" },
    { id: 63, question: "What is 2 × 8?", answer: "16", type: "math" },
    { id: 64, question: "What is 2 × 9?", answer: "18", type: "math" },
    { id: 65, question: "What is 2 × 10?", answer: "20", type: "math" },
    { id: 66, question: "What is 3 × 4?", answer: "12", type: "math" },
    { id: 67, question: "What is 3 × 5?", answer: "15", type: "math" },
    { id: 68, question: "What is 4 × 4?", answer: "16", type: "math" },
    { id: 69, question: "What is 5 × 3?", answer: "15", type: "math" },
    { id: 70, question: "What is 6 × 2?", answer: "12", type: "math" },

    // Division (71-95)
    { id: 71, question: "What is 10 ÷ 2?", answer: "5", type: "math" },
    { id: 72, question: "What is 8 ÷ 2?", answer: "4", type: "math" },
    { id: 73, question: "What is 6 ÷ 2?", answer: "3", type: "math" },
    { id: 74, question: "What is 4 ÷ 2?", answer: "2", type: "math" },
    { id: 75, question: "What is 12 ÷ 3?", answer: "4", type: "math" },
    { id: 76, question: "What is 9 ÷ 3?", answer: "3", type: "math" },
    { id: 77, question: "What is 6 ÷ 3?", answer: "2", type: "math" },
    { id: 78, question: "What is 15 ÷ 3?", answer: "5", type: "math" },
    { id: 79, question: "What is 20 ÷ 4?", answer: "5", type: "math" },
    { id: 80, question: "What is 16 ÷ 4?", answer: "4", type: "math" },
    { id: 81, question: "What is 12 ÷ 4?", answer: "3", type: "math" },
    { id: 82, question: "What is 8 ÷ 4?", answer: "2", type: "math" },
    { id: 83, question: "What is 25 ÷ 5?", answer: "5", type: "math" },
    { id: 84, question: "What is 20 ÷ 5?", answer: "4", type: "math" },
    { id: 85, question: "What is 15 ÷ 5?", answer: "3", type: "math" },
    { id: 86, question: "What is 10 ÷ 5?", answer: "2", type: "math" },
    { id: 87, question: "What is 5 ÷ 5?", answer: "1", type: "math" },
    { id: 88, question: "What is 18 ÷ 2?", answer: "9", type: "math" },
    { id: 89, question: "What is 14 ÷ 2?", answer: "7", type: "math" },
    { id: 90, question: "What is 16 ÷ 2?", answer: "8", type: "math" },
    { id: 91, question: "What is 18 ÷ 3?", answer: "6", type: "math" },
    { id: 92, question: "What is 21 ÷ 3?", answer: "7", type: "math" },
    { id: 93, question: "What is 24 ÷ 4?", answer: "6", type: "math" },
    { id: 94, question: "What is 28 ÷ 4?", answer: "7", type: "math" },
    { id: 95, question: "What is 30 ÷ 5?", answer: "6", type: "math" },

    // Speed and Distance Word Problems (96-105)
    {
      id: 96,
      question:
        "If I am travelling 60 km per hour, how far will I travel in 3 hours?",
      answer: "180 km",
      type: "math",
    },
    {
      id: 97,
      question:
        "If I am travelling 50 km per hour, how far will I travel in 2 hours?",
      answer: "100 km",
      type: "math",
    },
    {
      id: 98,
      question:
        "If I am travelling 40 km per hour, how far will I travel in 4 hours?",
      answer: "160 km",
      type: "math",
    },
    {
      id: 99,
      question:
        "If I am travelling 30 km per hour, how far will I travel in 5 hours?",
      answer: "150 km",
      type: "math",
    },
    {
      id: 100,
      question:
        "If I am travelling 80 km per hour, how far will I travel in 2 hours?",
      answer: "160 km",
      type: "math",
    },

    // Money Doubling Word Problems (101-110)
    {
      id: 101,
      question:
        "If I made $100,000 this year and doubled my money, how much did I make?",
      answer: "$200,000",
      type: "math",
    },
    {
      id: 102,
      question:
        "If I made $50,000 this year and doubled my money, how much did I make?",
      answer: "$100,000",
      type: "math",
    },
    {
      id: 103,
      question:
        "If I made $25,000 this year and doubled my money, how much did I make?",
      answer: "$50,000",
      type: "math",
    },
    {
      id: 104,
      question:
        "If I made $75,000 this year and doubled my money, how much did I make?",
      answer: "$150,000",
      type: "math",
    },
    {
      id: 105,
      question:
        "If I made $200,000 this year and doubled my money, how much did I make?",
      answer: "$400,000",
      type: "math",
    },

    // Basic Math Facts and Counting (106-125)
    {
      id: 106,
      question:
        "If 20 people are coming to my party and I order 5 pizzas with 8 slices each, how many slices can each person have?",
      answer: "2",
      type: "math",
    },
    {
      id: 107,
      question: "How many days are in a week?",
      answer: "7",
      type: "math",
    },
    {
      id: 108,
      question: "How many months are in a year?",
      answer: "12",
      type: "math",
    },
    { id: 109, question: "What is half of 100?", answer: "50", type: "math" },
    { id: 110, question: "What is double 25?", answer: "50", type: "math" },
    {
      id: 111,
      question: "How many wheels does a car have?",
      answer: "4",
      type: "math",
    },
    {
      id: 112,
      question: "How many sides does a triangle have?",
      answer: "3",
      type: "math",
    },
    {
      id: 113,
      question: "How many sides does a square have?",
      answer: "4",
      type: "math",
    },
    {
      id: 114,
      question:
        "If 15 people are coming to my party and I order 3 pizzas with 10 slices each, how many slices can each person have?",
      answer: "2",
      type: "math",
    },
    {
      id: 115,
      question:
        "If 12 people are coming to my party and I order 4 pizzas with 9 slices each, how many slices can each person have?",
      answer: "3",
      type: "math",
    },
    {
      id: 116,
      question: "How many minutes are in one hour?",
      answer: "60",
      type: "math",
    },
    {
      id: 117,
      question: "How many hours are in one day?",
      answer: "24",
      type: "math",
    },
    {
      id: 118,
      question: "How many pennies make a dollar?",
      answer: "100",
      type: "math",
    },
    {
      id: 119,
      question: "How many inches are in a foot?",
      answer: "12",
      type: "math",
    },
    { id: 120, question: "What is 10 + 20 + 30?", answer: "60", type: "math" },
    { id: 121, question: "What is 15 + 15 + 15?", answer: "45", type: "math" },
    { id: 122, question: "What is 25 × 4?", answer: "100", type: "math" },
    { id: 123, question: "What is 50 ÷ 5?", answer: "10", type: "math" },
    { id: 124, question: "What is 12 × 5?", answer: "60", type: "math" },
    { id: 125, question: "What is 100 ÷ 4?", answer: "25", type: "math" },
  ];

  // 125 Super Easy Trivia Questions
  const triviaQuestions: Question[] = [
    // Geography (1-25)
    {
      id: 1,
      question: "What is the capital of France?",
      answer: "Paris",
      type: "trivia",
    },
    {
      id: 2,
      question: "What is the largest ocean?",
      answer: "Pacific Ocean",
      type: "trivia",
    },
    {
      id: 3,
      question: "Which continent is Egypt in?",
      answer: "Africa",
      type: "trivia",
    },
    {
      id: 4,
      question: "What is the capital of England?",
      answer: "London",
      type: "trivia",
    },
    {
      id: 5,
      question: "Which country has the Great Wall?",
      answer: "China",
      type: "trivia",
    },
    {
      id: 6,
      question: "What is the capital of Italy?",
      answer: "Rome",
      type: "trivia",
    },
    {
      id: 7,
      question: "Which continent is Brazil in?",
      answer: "South America",
      type: "trivia",
    },
    {
      id: 8,
      question: "What is the capital of Japan?",
      answer: "Tokyo",
      type: "trivia",
    },
    {
      id: 9,
      question: "Which ocean is between America and Europe?",
      answer: "Atlantic Ocean",
      type: "trivia",
    },
    {
      id: 10,
      question: "What is the smallest continent?",
      answer: "Australia",
      type: "trivia",
    },
    {
      id: 11,
      question: "Which country is famous for pyramids?",
      answer: "Egypt",
      type: "trivia",
    },
    {
      id: 12,
      question: "What is the capital of Spain?",
      answer: "Madrid",
      type: "trivia",
    },
    {
      id: 13,
      question: "Which continent has penguins?",
      answer: "Antarctica",
      type: "trivia",
    },
    {
      id: 14,
      question: "What is the capital of Germany?",
      answer: "Berlin",
      type: "trivia",
    },
    {
      id: 15,
      question: "Which country is shaped like a boot?",
      answer: "Italy",
      type: "trivia",
    },
    {
      id: 16,
      question: "What is the capital of Canada?",
      answer: "Ottawa",
      type: "trivia",
    },
    {
      id: 17,
      question: "Which continent is India in?",
      answer: "Asia",
      type: "trivia",
    },
    {
      id: 18,
      question: "What is the capital of Russia?",
      answer: "Moscow",
      type: "trivia",
    },
    {
      id: 19,
      question: "Which country has kangaroos?",
      answer: "Australia",
      type: "trivia",
    },
    {
      id: 20,
      question: "What is the capital of Mexico?",
      answer: "Mexico City",
      type: "trivia",
    },
    {
      id: 21,
      question: "Which river is the longest in the world?",
      answer: "Nile River",
      type: "trivia",
    },
    {
      id: 22,
      question: "What is the capital of Greece?",
      answer: "Athens",
      type: "trivia",
    },
    {
      id: 23,
      question: "Which mountain range has Mount Everest?",
      answer: "Himalayas",
      type: "trivia",
    },
    {
      id: 24,
      question: "What is the capital of Turkey?",
      answer: "Ankara",
      type: "trivia",
    },
    {
      id: 25,
      question: "Which desert is the largest?",
      answer: "Sahara Desert",
      type: "trivia",
    },

    // Animals (26-50)
    {
      id: 26,
      question: "What sound does a cow make?",
      answer: "Moo",
      type: "trivia",
    },
    {
      id: 27,
      question: "What is the largest land animal?",
      answer: "Elephant",
      type: "trivia",
    },
    { id: 28, question: "What do bees make?", answer: "Honey", type: "trivia" },
    {
      id: 29,
      question: "What is the fastest land animal?",
      answer: "Cheetah",
      type: "trivia",
    },
    {
      id: 30,
      question: "What sound does a dog make?",
      answer: "Bark or Woof",
      type: "trivia",
    },
    {
      id: 31,
      question: "What is the largest sea animal?",
      answer: "Blue Whale",
      type: "trivia",
    },
    {
      id: 32,
      question: "What do cats like to drink?",
      answer: "Milk",
      type: "trivia",
    },
    {
      id: 33,
      question: "What is the king of the jungle?",
      answer: "Lion",
      type: "trivia",
    },
    {
      id: 34,
      question: "What sound does a pig make?",
      answer: "Oink",
      type: "trivia",
    },
    {
      id: 35,
      question: "What animal has a long trunk?",
      answer: "Elephant",
      type: "trivia",
    },
    {
      id: 36,
      question: "What sound does a horse make?",
      answer: "Neigh",
      type: "trivia",
    },
    {
      id: 37,
      question: "What animal hops and has long ears?",
      answer: "Rabbit",
      type: "trivia",
    },
    {
      id: 38,
      question: "What sound does a sheep make?",
      answer: "Baa",
      type: "trivia",
    },
    {
      id: 39,
      question: "What animal is black and white and eats bamboo?",
      answer: "Panda",
      type: "trivia",
    },
    {
      id: 40,
      question: "What sound does a duck make?",
      answer: "Quack",
      type: "trivia",
    },
    {
      id: 41,
      question: "What animal has stripes?",
      answer: "Zebra",
      type: "trivia",
    },
    {
      id: 42,
      question: "What sound does a rooster make?",
      answer: "Cock-a-doodle-doo",
      type: "trivia",
    },
    {
      id: 43,
      question: "What animal swings from trees?",
      answer: "Monkey",
      type: "trivia",
    },
    {
      id: 44,
      question: "What sound does an owl make?",
      answer: "Hoot",
      type: "trivia",
    },
    {
      id: 45,
      question: "What animal has a pouch?",
      answer: "Kangaroo",
      type: "trivia",
    },
    {
      id: 46,
      question: "What do fish use to breathe?",
      answer: "Gills",
      type: "trivia",
    },
    {
      id: 47,
      question: "What animal is man's best friend?",
      answer: "Dog",
      type: "trivia",
    },
    {
      id: 48,
      question: "What do birds use to fly?",
      answer: "Wings",
      type: "trivia",
    },
    {
      id: 49,
      question: "What animal gives us wool?",
      answer: "Sheep",
      type: "trivia",
    },
    {
      id: 50,
      question: "What do spiders make?",
      answer: "Webs",
      type: "trivia",
    },

    // Colors and Basic Knowledge (51-75)
    {
      id: 51,
      question: "What color do you get when you mix red and white?",
      answer: "Pink",
      type: "trivia",
    },
    {
      id: 52,
      question: "What color is the sun?",
      answer: "Yellow",
      type: "trivia",
    },
    {
      id: 53,
      question: "What color is grass?",
      answer: "Green",
      type: "trivia",
    },
    {
      id: 54,
      question: "What color is the sky?",
      answer: "Blue",
      type: "trivia",
    },
    {
      id: 55,
      question: "What color do you get when you mix blue and yellow?",
      answer: "Green",
      type: "trivia",
    },
    {
      id: 56,
      question: "What color is snow?",
      answer: "White",
      type: "trivia",
    },
    {
      id: 57,
      question: "What color do you get when you mix red and yellow?",
      answer: "Orange",
      type: "trivia",
    },
    {
      id: 58,
      question: "What color is coal?",
      answer: "Black",
      type: "trivia",
    },
    {
      id: 59,
      question: "What are the colors of a rainbow?",
      answer: "Red, Orange, Yellow, Green, Blue, Indigo, Violet",
      type: "trivia",
    },
    {
      id: 60,
      question: "What color is an apple usually?",
      answer: "Red or Green",
      type: "trivia",
    },
    {
      id: 61,
      question: "What color is a banana?",
      answer: "Yellow",
      type: "trivia",
    },
    {
      id: 62,
      question: "What color is an orange?",
      answer: "Orange",
      type: "trivia",
    },
    {
      id: 63,
      question: "What color are most leaves?",
      answer: "Green",
      type: "trivia",
    },
    {
      id: 64,
      question: "What color is chocolate?",
      answer: "Brown",
      type: "trivia",
    },
    {
      id: 65,
      question: "What color is milk?",
      answer: "White",
      type: "trivia",
    },
    {
      id: 66,
      question: "What shape has three sides?",
      answer: "Triangle",
      type: "trivia",
    },
    {
      id: 67,
      question: "What shape has four equal sides?",
      answer: "Square",
      type: "trivia",
    },
    {
      id: 68,
      question: "What shape is round?",
      answer: "Circle",
      type: "trivia",
    },
    {
      id: 69,
      question: "How many sides does a rectangle have?",
      answer: "Four",
      type: "trivia",
    },
    {
      id: 70,
      question: "What do we use to see?",
      answer: "Eyes",
      type: "trivia",
    },
    {
      id: 71,
      question: "What do we use to hear?",
      answer: "Ears",
      type: "trivia",
    },
    {
      id: 72,
      question: "What do we use to smell?",
      answer: "Nose",
      type: "trivia",
    },
    {
      id: 73,
      question: "What do we use to taste?",
      answer: "Tongue",
      type: "trivia",
    },
    {
      id: 74,
      question: "What do we use to touch?",
      answer: "Hands or Fingers",
      type: "trivia",
    },
    {
      id: 75,
      question: "What is 10% of 400?",
      answer: "40",
      type: "math",
    },

    // Food and Cooking (76-100)
    {
      id: 76,
      question: "What ingredient in cake starts with F?",
      answer: "Flour",
      type: "trivia",
    },
    {
      id: 77,
      question: "What do you put on bread to make toast?",
      answer: "Butter",
      type: "trivia",
    },
    {
      id: 78,
      question: "What vegetable makes you cry when you cut it?",
      answer: "Onion",
      type: "trivia",
    },
    {
      id: 79,
      question: "What fruit is red and grows on trees?",
      answer: "Apple",
      type: "trivia",
    },
    {
      id: 80,
      question: "What do bees make that we eat?",
      answer: "Honey",
      type: "trivia",
    },
    {
      id: 81,
      question: "What drink comes from cows?",
      answer: "Milk",
      type: "trivia",
    },
    {
      id: 82,
      question: "What grain do we use to make bread?",
      answer: "Wheat",
      type: "trivia",
    },
    {
      id: 83,
      question: "What orange vegetable do rabbits love?",
      answer: "Carrot",
      type: "trivia",
    },
    {
      id: 84,
      question: "What do we call baby chickens?",
      answer: "Chicks",
      type: "trivia",
    },
    {
      id: 85,
      question: "What comes from chickens that we eat for breakfast?",
      answer: "Eggs",
      type: "trivia",
    },
    {
      id: 86,
      question: "What green vegetable looks like a small tree?",
      answer: "Broccoli",
      type: "trivia",
    },
    {
      id: 87,
      question: "What red fruit is used to make ketchup?",
      answer: "Tomato",
      type: "trivia",
    },
    {
      id: 88,
      question: "What yellow fruit do monkeys love?",
      answer: "Banana",
      type: "trivia",
    },
    {
      id: 89,
      question: "What do we call frozen water?",
      answer: "Ice",
      type: "trivia",
    },
    {
      id: 90,
      question: "What meal do we eat in the morning?",
      answer: "Breakfast",
      type: "trivia",
    },
    {
      id: 91,
      question: "What meal do we eat at noon?",
      answer: "Lunch",
      type: "trivia",
    },
    {
      id: 92,
      question: "What meal do we eat in the evening?",
      answer: "Dinner",
      type: "trivia",
    },
    {
      id: 93,
      question: "What do we use to eat soup?",
      answer: "Spoon",
      type: "trivia",
    },
    {
      id: 94,
      question: "What do we use to cut food?",
      answer: "Knife",
      type: "trivia",
    },
    {
      id: 95,
      question: "What do we use to eat salad?",
      answer: "Fork",
      type: "trivia",
    },
    {
      id: 96,
      question: "What white liquid do we put in coffee?",
      answer: "Milk or Cream",
      type: "trivia",
    },
    {
      id: 97,
      question: "What brown drink is made from beans?",
      answer: "Coffee",
      type: "trivia",
    },
    {
      id: 98,
      question: "What hot drink is made from leaves?",
      answer: "Tea",
      type: "trivia",
    },
    {
      id: 99,
      question: "What sweet food is made from cocoa?",
      answer: "Chocolate",
      type: "trivia",
    },
    {
      id: 100,
      question: "What do we call water that bubbles?",
      answer: "Soda or Sparkling Water",
      type: "trivia",
    },

    // Abbreviations and Simple Facts (101-125)
    {
      id: 101,
      question: "What does MD stand for?",
      answer: "Medical Doctor",
      type: "trivia",
    },
    {
      id: 102,
      question: "What does TV stand for?",
      answer: "Television",
      type: "trivia",
    },
    {
      id: 103,
      question: "What does USA stand for?",
      answer: "United States of America",
      type: "trivia",
    },
    {
      id: 104,
      question: "What does AM stand for?",
      answer: "Morning (Ante Meridiem)",
      type: "trivia",
    },
    {
      id: 105,
      question: "What does PM stand for?",
      answer: "Afternoon/Evening (Post Meridiem)",
      type: "trivia",
    },
    {
      id: 106,
      question: "What does FBI stand for?",
      answer: "Federal Bureau of Investigation",
      type: "trivia",
    },
    {
      id: 107,
      question: "What does CEO stand for?",
      answer: "Chief Executive Officer",
      type: "trivia",
    },
    {
      id: 108,
      question: "What does GPS stand for?",
      answer: "Global Positioning System",
      type: "trivia",
    },
    {
      id: 109,
      question: "What does DVD stand for?",
      answer: "Digital Video Disc",
      type: "trivia",
    },
    {
      id: 110,
      question: "What does ATM stand for?",
      answer: "Automated Teller Machine",
      type: "trivia",
    },
    {
      id: 111,
      question: "How many letters are in the alphabet?",
      answer: "26",
      type: "trivia",
    },
    {
      id: 112,
      question: "What is the first letter of the alphabet?",
      answer: "A",
      type: "trivia",
    },
    {
      id: 113,
      question: "What is the last letter of the alphabet?",
      answer: "Z",
      type: "trivia",
    },
    {
      id: 114,
      question: "How many seasons are there in a year?",
      answer: "Four",
      type: "trivia",
    },
    {
      id: 115,
      question: "What season comes after winter?",
      answer: "Spring",
      type: "trivia",
    },
    {
      id: 116,
      question: "What season comes after summer?",
      answer: "Fall or Autumn",
      type: "trivia",
    },
    {
      id: 117,
      question: "What do we call the first day of the week?",
      answer: "Sunday or Monday",
      type: "trivia",
    },
    {
      id: 118,
      question: "What do we call the last day of the week?",
      answer: "Saturday or Sunday",
      type: "trivia",
    },
    {
      id: 119,
      question: "How many days are in February (usually)?",
      answer: "28",
      type: "trivia",
    },
    {
      id: 120,
      question: "What holiday comes in December?",
      answer: "Christmas",
      type: "trivia",
    },
    {
      id: 121,
      question: "What do we celebrate on July 4th in America?",
      answer: "Independence Day",
      type: "trivia",
    },
    {
      id: 122,
      question: "What do we call a baby cat?",
      answer: "Kitten",
      type: "trivia",
    },
    {
      id: 123,
      question: "What do we call a baby dog?",
      answer: "Puppy",
      type: "trivia",
    },
    {
      id: 124,
      question: "What do we call a baby cow?",
      answer: "Calf",
      type: "trivia",
    },
    {
      id: 125,
      question: "What do we call a baby horse?",
      answer: "Foal",
      type: "trivia",
    },
  ];

  // Start game with selected mode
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

  // Reset to mode selection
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

  // Go to next question
  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setShowAnswer(false);
      setTimeLeft(7);
    } else {
      // Game completed
      setShowCelebration(true);
    }
  };

  // Timer effect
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

  // Generate confetti when celebration starts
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

      // Play celebration sound
      const audio = new Audio("/celebration.mp3");
      audio.volume = 0.7;
      audio
        .play()
        .catch((error) => console.error("Error playing audio:", error));
    }
  }, [showCelebration]);

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="bg-white">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-bold text-purple-800">
          Large Screen Seniors' General Knowledge
        </h1>
        <p className="text-lg text-gray-600 mt-2">
          Test your knowledge with easy math and trivia questions!
        </p>
      </header>

      {!gameMode ? (
        /* Mode Selection Screen */
        <div className="text-center">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-gray-700 mb-4">
              Choose Your Challenge
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Select between 125 math questions (including word problems) or 125
              fun trivia questions. Each question will show for 7 seconds before
              revealing the answer.
            </p>
          </div>
          <div className="flex gap-8 justify-center">
            <Button
              onClick={() => startGame("math")}
              size="lg"
              className="text-2xl px-12 py-6 bg-blue-600 hover:bg-blue-700"
            >
              🔢 Math Questions
            </Button>
            <Button
              onClick={() => startGame("trivia")}
              size="lg"
              className="text-2xl px-12 py-6 bg-green-600 hover:bg-green-700"
            >
              🧠 Trivia Questions
            </Button>
          </div>
        </div>
      ) : !gameStarted ? (
        /* Start Screen */
        <div className="text-center">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-gray-700 mb-4">
              {gameMode === "math" ? "Math Challenge" : "Trivia Challenge"}
            </h2>
            <p className="text-xl text-gray-600">
              {gameMode === "math"
                ? "Get ready for 125 math questions including word problems!"
                : "Get ready for 125 fun trivia questions!"}
            </p>
          </div>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => startGame(gameMode)}
              size="lg"
              className="text-2xl px-12 py-6 bg-purple-600 hover:bg-purple-700"
            >
              Start Questions
            </Button>
            <Button
              onClick={resetToModeSelection}
              size="lg"
              variant="outline"
              className="text-2xl px-12 py-6"
            >
              Back to Selection
            </Button>
          </div>
        </div>
      ) : (
        /* Game Screen */
        <>
          {/* Progress */}
          <div className="text-center mb-8">
            <div className="text-2xl font-semibold text-gray-700 mb-4">
              Question {currentQuestionIndex + 1} of {questions.length}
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

          {/* Question Display */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl w-full">
              {/* Timer */}
              {!showAnswer && (
                <div className="text-center mb-6">
                  <div className="text-6xl font-bold text-red-600 mb-2">
                    {timeLeft}
                  </div>
                  <div className="text-xl text-gray-600">seconds remaining</div>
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

                {/* Answer */}
                {showAnswer && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mt-8"
                  >
                    <div className="text-2xl font-semibold text-gray-600 mb-4">
                      Answer:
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
                        ? "Next Question →"
                        : "Finish Game 🎉"}
                    </Button>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Control Buttons */}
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
              Restart Questions
            </Button>
            <Button
              onClick={resetToModeSelection}
              size="lg"
              variant="outline"
              className="text-xl px-8 py-4"
            >
              Change Mode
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
              Next Question →
            </Button>
          </div>
        </>
      )}

      {/* Celebration Dialog */}
      <Dialog open={showCelebration} onOpenChange={setShowCelebration}>
        <DialogContent className="max-w-5xl w-[95vw] h-[85vh] bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 border-4 border-yellow-400">
          <DialogHeader>
            <DialogTitle className="text-center text-7xl font-bold text-yellow-300 mb-8">
              🎉 KNOWLEDGE MASTER! 🎉
            </DialogTitle>
          </DialogHeader>

          <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
            {/* Confetti animation */}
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

            {/* Winner message */}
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
                AMAZING!
              </motion.h1>
              <motion.h2
                className="text-6xl font-bold text-yellow-300 mb-12"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                You completed all 125 {gameMode} questions!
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
                    🔄 PLAY AGAIN 🔄
                  </Button>
                  <Button
                    onClick={() => {
                      setShowCelebration(false);
                      resetToModeSelection();
                    }}
                    className="text-4xl py-8 px-16 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-2xl border-4 border-white"
                  >
                    🎮 CHANGE MODE 🎮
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

export default GeneralKnowledge;
