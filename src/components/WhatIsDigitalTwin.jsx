import React from "react";
import { motion } from "framer-motion";

const headingFont = { fontFamily: "'Montserrat', 'Nunito', sans-serif" }; // Matches Meet Coach Biglee
const textFont = { fontFamily: "'Open Sans', sans-serif" };

export default function WhatIsDigitalTwinSection() {
  const titleWords = ["What", "is", "the", "Digital", "Twin?"];

  return (
    <section className="w-full py-10 md:py-12 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-0">
        {/* Left: Text */}
        <div className="w-full md:w-1/2 md:pr-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.13 } }
            }}
            className="mb-8 flex flex-wrap gap-2"
          >
            {titleWords.map((word, idx) => (
              <motion.span
                key={word}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
                }}
                className="text-4xl md:text-5xl font-extrabold text-blue-700"
                style={headingFont}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
          <div className="text-lg md:text-xl text-blue-700 leading-relaxed mb-3" style={textFont}>
            My Digital Twin is “Coach Biglee on-demand”—a digital coaching assistant powered by my knowledge, methods, and personality, available 24/7.<br /><br />
            You connect with my Digital Twin on WhatsApp. Log meals (snap a photo), ask for feedback on your form, get help with cravings, stress, or sleep—my Digital Twin responds instantly, just as I would, with real, personalized support.<br /><br />
            All the while, I monitor your progress directly and personally update your plan. You’re never alone—my Digital Twin and I are with you every step of the way, ensuring you always have guidance, accountability, and encouragement.
          </div>
        </div>
        {/* Right: Image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-8 md:mt-0">
          <img
            src="/twin.jpg"
            alt="Digital Twin"
            className="rounded-xl shadow-2xl object-cover w-full max-w-md md:max-w-xl border-4 border-blue-100"
          />
        </div>
      </div>
    </section>
  );
}


