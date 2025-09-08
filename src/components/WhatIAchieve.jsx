import React from "react";

const headingFont = { fontFamily: "'Montserrat', 'Nunito', sans-serif" };
const textFont = { fontFamily: "'Open Sans', sans-serif" };

const items = [
  {
    title: "Personalized Plans",
    text: "A custom diet and workout plan tailored to your body, schedule, and goals—including specific medical conditions like PCOS, thyroid, or diabetes.",
    image: "/1.jpg",
  },
  {
    title: "24/7 Guidance & Accountability",
    text: "Daily check-ins, meal and photo logs, form feedback, and support—available day or night.",
    image: "/2.jpg",
  },
  {
    title: "Holistic Health Focus",
    text: "Beyond workouts: stress and sleep management, emotional health, lifestyle tweaks, and family routines.",
    image: "/3.jpg",
  },
  {
    title: "Family-Friendly Fitness",
    text: "Include your spouse or kids—get the whole family healthy and motivated.",
    image: "/4.jpg",
  },
];

export default function WhatIAchieveSingleLine() {
  return (
    <section className="bg-white py-20 px-6 md:px-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-12 text-center text-blue-800" style={headingFont}>
          What I Help You <span className="text-cyan-600">Achieve</span>
        </h2>
        <div className="flex flex-col gap-6 md:flex-row md:justify-between">
          {items.map(({ title, text, image }, idx) => (
            <div key={idx} className="flex-1 bg-blue-50 rounded-lg p-6 shadow border border-blue-100 text-center cursor-pointer hover:bg-blue-100 transition">
              <img src={image} alt={title} className="w-full h-40 object-cover rounded mb-4 border border-blue-200" />
              <h4 className="text-xl font-semibold text-blue-700 mb-2" style={headingFont}>
                {title}
              </h4>
              <p className="text-blue-700" style={textFont}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

