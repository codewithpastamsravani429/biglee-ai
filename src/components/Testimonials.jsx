import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const headingFont = { fontFamily: "'Montserrat', 'Nunito', sans-serif" };
const textFont = { fontFamily: "'Open Sans', sans-serif" };

const testimonials = [
  {
    quote: "In just 3 months, I lost 21 kg and reversed my diabetes. This new lifestyle became an addiction!",
    author: "Ishwaryaa",
  },
  {
    quote: "He made my dreams come true. You can trust him completely, he's the Transformation King.",
    author: "Anuradha Rao",
  },
  {
    quote: "Biglee brought me back from a depressed, overweight state. Now I feel strong and energetic!",
    author: "Dr. Premkumar B.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 3500);
    return () => clearTimeout(timer);
  }, [current]);

  return (
    <section className="bg-blue-50 py-10 px-4 flex flex-col items-center justify-center min-h-[70vh]">
      <h1
        className="mb-8 text-center text-blue-900"
        style={{ ...headingFont, fontSize: "2.6rem", fontWeight: 800 }}
      >
        Client Success Stories
      </h1>
      <div className="relative w-full max-w-xl min-h-[180px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="absolute top-0 left-0 w-full bg-white rounded-xl shadow-lg p-8 flex flex-col items-center"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -36 }}
            transition={{ duration: 0.6 }}
            style={textFont}
          >
            <p className="italic text-xl text-blue-800 mb-4 font-semibold text-center">
              “{testimonials[current].quote}”
            </p>
            <span className="text-blue-600 font-bold mt-1">
              – {testimonials[current].author}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex gap-2 mt-4">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            className={`w-3.5 h-3.5 rounded-full transition-colors ${
              current === idx ? "bg-blue-700" : "bg-blue-200"
            }`}
            aria-label={`Show testimonial ${idx + 1}`}
            onClick={() => setCurrent(idx)}
          />
        ))}
      </div>
      <p className="mt-6 max-w-xl text-blue-700 text-center text-base" style={textFont}>
        And many more inspiring stories from people just like you.
      </p>
    </section>
  );
}


