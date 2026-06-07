import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const HomeFr = () => {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="mb-12 text-center py-8">
        <p className="text-2xl text-gray-600 max-w-4xl mx-auto">
          Jeux spécialement conçus pour aider les aînés ayant des défis visuels
          et de frappe à maintenir leurs compétences cognitives et à profiter de
          divertissements interactifs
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
                Perte de Vision
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-xl text-gray-700 leading-relaxed">
                Nos jeux présentent du texte extra-large, des couleurs à fort
                contraste et des éléments visuels clairs pour aider les aînés
                ayant des déficiences visuelles à profiter des jeux. Les gros
                boutons et les interfaces simplifiées rendent la navigation
                facile et agréable.
              </CardDescription>
            </CardContent>
          </Card>

          {/* Memory Loss Card */}
          <Card className="bg-white shadow-xl border-2 border-green-200 hover:shadow-2xl transition-shadow duration-300">
            <CardHeader className="text-center pb-4">
              <div className="text-6xl mb-4">🧠</div>
              <CardTitle className="text-3xl font-bold text-green-800">
                Perte de Mémoire
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-xl text-gray-700 leading-relaxed">
                Les jeux de mémoire aident à maintenir l'acuité mentale. Nos
                jeux offrent une stimulation mentale douce grâce à la
                reconnaissance de motifs, aux jeux de mots et aux défis de
                mémoire conçus pour être engageants sans être accablants.
              </CardDescription>
            </CardContent>
          </Card>

          {/* Cognitive Impairment Card */}
          <Card className="bg-white shadow-xl border-2 border-purple-200 hover:shadow-2xl transition-shadow duration-300">
            <CardHeader className="text-center pb-4">
              <div className="text-6xl mb-4">🎯</div>
              <CardTitle className="text-3xl font-bold text-purple-800">
                Rééducation Cognitive
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-xl text-gray-700 leading-relaxed">
                Jeux simples et intuitifs qui offrent une stimulation cognitive
                tout en étant faciles à comprendre. Instructions claires, motifs
                prévisibles et renforcement positif aident à maintenir
                l'engagement et à renforcer la confiance.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-600 text-xl space-y-6 pb-8">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-xl font-semibold mb-4">
            À propos des Jeux Grand Écran pour Aînés
          </h3>
          <p className="text-lg leading-relaxed">
            Les Jeux Grand Écran pour Aînés sont des jeux d'entraînement
            cérébral conçus pour les aînés qui ont subi une perte de vision, des
            défis de mémoire ou d'autres problèmes de mobilité et qui ont de la
            difficulté à naviguer sur de petits écrans et téléphones
            cellulaires. Ils sont conçus pour être joués sur le plus grand écran
            de votre maison, comme une télévision HD. Utilisez la barre de
            navigation ci-dessus pour accéder à notre collection de jeux.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomeFr;
