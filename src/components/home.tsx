import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="mb-12 text-center py-8">
        <p className="text-2xl text-gray-600 max-w-4xl mx-auto">
          Specially designed games to help seniors with visual and typing
          challenges maintain cognitive skills and enjoy interactive
          entertainment
        </p>
      </header>

      {/* Three Cards Section */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Vision Loss Card */}
          <Card className="bg-white shadow-xl border-2 border-blue-200 hover:shadow-2xl transition-shadow duration-300">
            <CardHeader className="text-center pb-4">
              <div className="text-6xl mb-4">👁️</div>
              <CardTitle className="text-3xl font-bold text-blue-800">
                Vision Loss
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-xl text-gray-700 leading-relaxed">
                Our games feature extra-large text, high contrast colors, and
                clear visual elements to help seniors with vision impairments
                enjoy gaming. Large buttons and simplified interfaces make
                navigation easy and enjoyable.
              </CardDescription>
            </CardContent>
          </Card>

          {/* Memory Loss Card */}
          <Card className="bg-white shadow-xl border-2 border-green-200 hover:shadow-2xl transition-shadow duration-300">
            <CardHeader className="text-center pb-4">
              <div className="text-6xl mb-4">🧠</div>
              <CardTitle className="text-3xl font-bold text-green-800">
                Memory Loss
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-xl text-gray-700 leading-relaxed">
                Memory games help maintain mental sharpness. Our games provide
                gentle mental stimulation through pattern recognition, word
                games, and memory challenges designed to be engaging without
                being overwhelming.
              </CardDescription>
            </CardContent>
          </Card>

          {/* Cognitive Impairment Card */}
          <Card className="bg-white shadow-xl border-2 border-purple-200 hover:shadow-2xl transition-shadow duration-300">
            <CardHeader className="text-center pb-4">
              <div className="text-6xl mb-4">🎯</div>
              <CardTitle className="text-3xl font-bold text-purple-800">
                Cognitive Retraining
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-xl text-gray-700 leading-relaxed">
                Simple, intuitive games that provide cognitive stimulation while
                being easy to understand. Clear instructions, predictable
                patterns, and positive reinforcement help maintain engagement
                and build confidence.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-600 text-xl space-y-6 pb-8">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-xl font-semibold mb-4">
            About Large Screen Seniors' Games
          </h3>
          <p className="text-lg leading-relaxed">
            Large Screen Seniors Games are brain training games designed for
            seniors who have suffered vision loss, memory challenges, or other
            mobility issues and have trouble navigating small screens and cell
            phones. They are designed to be played on the biggest screen in your
            house, like an HD TV. Use the navigation bar above to access our
            collection of games.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
