import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          About Large Screen Seniors' Games
        </h1>
        <div className="bg-white rounded-lg shadow-lg p-8">
          <p className="text-xl text-gray-700 leading-relaxed">
            I made this page for my mom after she had a stroke. Large Screen
            Seniors Games are brain training games designed for seniors who have
            suffered vision loss, memory challenges, or other mobility issues
            and have trouble navigating small screens and cell phones. They are
            designed to be played on the biggest screen in your house, like an
            HD TV. Use the navigation bar above to access our collection of
            games.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
